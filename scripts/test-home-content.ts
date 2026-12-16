// Home content rules and the carousel state machine.
import assert from 'node:assert/strict';
import { activeSlides, isLive, latestUpdates, latestVideos, localized, MAX_SLIDES } from '../lib/home/select';
import { AUTOPLAY_MS, MANUAL_PAUSE_MS, advance, goTo, initialCarousel, next, prev, resize, shouldAutoplay, swipeDirection } from '../lib/home/carousel';
import { DEFAULT_SLIDES, DEFAULT_UPDATES } from '../lib/home/default-content';
import type { HomeSlide, HomeUpdate, HomeVideo } from '../lib/home/types';

let pass = 0;
const ok = (name: string, fn: () => void) => { fn(); pass++; console.log('PASS', name); };
const NOW = Date.parse('2026-12-16T10:00:00Z');
const slide = (o: Partial<HomeSlide>): HomeSlide => ({ id: 'a', title: { en: 'A' }, category: 'feature', ctaLabel: { en: 'Go' }, ctaHref: '/ielts', status: 'published', sortOrder: 1, ...o });

ok('only published slides inside their window show', () => {
  const list = [
    slide({ id: 'live' }),
    slide({ id: 'draft', status: 'draft' }),
    slide({ id: 'scheduled', status: 'scheduled' }),
    slide({ id: 'archived', status: 'archived' }),
    slide({ id: 'future', startsAt: '2026-12-20T00:00:00Z' }),
    slide({ id: 'expired', endsAt: '2026-12-01T00:00:00Z' }),
    slide({ id: 'now', startsAt: '2026-12-16T10:00:00Z', endsAt: '2026-12-17T10:00:00Z' }),
  ];
  assert.deepEqual(activeSlides(list, NOW).map((s) => s.id).sort(), ['live', 'now']);
});
ok('an expired offer is never live', () => assert.equal(isLive({ status: 'published', endsAt: '2026-12-16T09:59:59Z' }, NOW), false));
ok('at most five slides, in sort order', () => {
  const many = Array.from({ length: 9 }, (_, i) => slide({ id: `s${i}`, sortOrder: 9 - i }));
  const out = activeSlides(many, NOW);
  assert.equal(out.length, MAX_SLIDES);
  assert.deepEqual(out.map((s) => s.sortOrder), [1, 2, 3, 4, 5]);
});
ok('a slide only links inside the app', () => {
  assert.equal(activeSlides([slide({ ctaHref: 'https://example.com' }), slide({ id: 'p', ctaHref: '//evil.example' }), slide({ id: 'ok', ctaHref: '/abroad' })], NOW).length, 1);
});
ok('missing Bangla falls back to English and says so', () => {
  assert.deepEqual(localized({ en: 'Hello' }, 'bn'), { text: 'Hello', fellBack: true });
  assert.deepEqual(localized({ en: 'Hello', bn: 'হ্যালো' }, 'bn'), { text: 'হ্যালো', fellBack: false });
  assert.deepEqual(localized({ en: 'Hello', bn: '  ' }, 'bn'), { text: 'Hello', fellBack: true });
  assert.deepEqual(localized({ en: 'Hello' }, 'en'), { text: 'Hello', fellBack: false });
});
ok('updates: pinned first, then newest, drafts and expired hidden, at most three', () => {
  const u = (o: Partial<HomeUpdate>): HomeUpdate => ({ id: 'u', category: 'announcement', title: { en: 't' }, summary: { en: 's' }, ctaHref: '/updates', publishedAt: '2026-12-10T00:00:00Z', status: 'published', ...o });
  const out = latestUpdates([u({ id: 'old', publishedAt: '2026-12-01T00:00:00Z' }), u({ id: 'new', publishedAt: '2026-12-15T00:00:00Z' }), u({ id: 'pin', pinned: true, publishedAt: '2026-11-01T00:00:00Z' }), u({ id: 'draft', status: 'draft' }), u({ id: 'gone', endsAt: '2026-12-02T00:00:00Z' }), u({ id: 'mid', publishedAt: '2026-12-08T00:00:00Z' })], NOW);
  assert.deepEqual(out.map((x) => x.id), ['pin', 'new', 'mid']);
});
ok('videos: published only, not dated in the future', () => {
  const v = (o: Partial<HomeVideo>): HomeVideo => ({ id: 'v', title: { en: 't' }, category: 'ielts', youtubeId: 'abc', publishedAt: '2026-12-10T00:00:00Z', status: 'published', ...o });
  assert.deepEqual(latestVideos([v({ id: 'a' }), v({ id: 'b', status: 'draft' }), v({ id: 'c', publishedAt: '2027-01-01T00:00:00Z' })], NOW).map((x) => x.id), ['a']);
});
ok('the shipped default content is real: in-app links, published, dated updates, Bangla present', () => {
  assert.ok(DEFAULT_SLIDES.length >= 3 && DEFAULT_SLIDES.length <= MAX_SLIDES);
  for (const s of DEFAULT_SLIDES) { assert.equal(s.status, 'published'); assert.ok(s.ctaHref.startsWith('/')); assert.ok(s.title.bn && s.ctaLabel.bn); assert.equal(s.startsAt, undefined); }
  for (const u of DEFAULT_UPDATES) { assert.ok(!Number.isNaN(Date.parse(u.publishedAt))); assert.ok(u.title.bn && u.summary.bn); assert.notEqual(u.category, 'offer'); }
  assert.equal(activeSlides(DEFAULT_SLIDES, NOW).length, DEFAULT_SLIDES.length);
});

// ---- carousel
ok('autoplay interval is 5 seconds', () => assert.equal(AUTOPLAY_MS, 5000));
ok('autoplay advances and wraps; it does not start a manual pause', () => {
  let s = initialCarousel(3);
  s = advance(s); s = advance(s); s = advance(s);
  assert.equal(s.index, 0);
  assert.equal(s.pausedUntil, 0);
});
ok('next and previous wrap and start a manual pause', () => {
  let s = initialCarousel(3);
  s = prev(s, 1000);
  assert.equal(s.index, 2);
  assert.equal(s.pausedUntil, 1000 + MANUAL_PAUSE_MS);
  s = next(s, 2000);
  assert.equal(s.index, 0);
  assert.equal(goTo(s, 7, 0).index, 1);
});
ok('autoplay stops for hover, focus, a hidden tab, reduced motion, a manual pause and a single slide', () => {
  const base = { count: 3, hovered: false, focused: false, hidden: false, reducedMotion: false, now: 20_000, pausedUntil: 0 };
  assert.equal(shouldAutoplay(base), true);
  assert.equal(shouldAutoplay({ ...base, hovered: true }), false);
  assert.equal(shouldAutoplay({ ...base, focused: true }), false);
  assert.equal(shouldAutoplay({ ...base, hidden: true }), false);
  assert.equal(shouldAutoplay({ ...base, reducedMotion: true }), false);
  assert.equal(shouldAutoplay({ ...base, pausedUntil: 25_000 }), false);
  assert.equal(shouldAutoplay({ ...base, pausedUntil: 20_000 }), true);
  assert.equal(shouldAutoplay({ ...base, count: 1 }), false);
  assert.equal(shouldAutoplay({ ...base, count: 0 }), false);
});
ok('when a slide expires the position stays valid', () => {
  const s = resize({ index: 3, count: 4, pausedUntil: 0 }, 2);
  assert.equal(s.index, 1);
  assert.equal(resize(initialCarousel(2), 0).index, 0);
});
ok('swipe: horizontal moves count, vertical scrolls and tiny moves do not', () => {
  assert.equal(swipeDirection(-80, 5), -1);
  assert.equal(swipeDirection(80, 5), 1);
  assert.equal(swipeDirection(-80, 70), 0);
  assert.equal(swipeDirection(-10, 0), 0);
  assert.equal(swipeDirection(5, 90), 0);
});
console.log(`${pass} passed`);

// ---- Updates Center
import { PAGE_SIZE, categoryCounts, currentUpdates, endedUpdates, findUpdate, isUnread, markAllRead, markRead, unreadCount } from '../lib/home/updates';
{
  const u = (o: Partial<HomeUpdate>): HomeUpdate => ({ id: 'u', category: 'announcement', title: { en: 't' }, summary: { en: 's' }, ctaHref: '/ielts', publishedAt: '2026-12-10T00:00:00Z', status: 'published', ...o });
  const list = [
    u({ id: 'a1', category: 'announcement', publishedAt: '2026-12-15T00:00:00Z' }),
    u({ id: 'f1', category: 'feature', publishedAt: '2026-12-14T00:00:00Z' }),
    u({ id: 's1', category: 'system', publishedAt: '2026-12-13T00:00:00Z', pinned: true }),
    u({ id: 'o-ended', category: 'offer', publishedAt: '2026-11-01T00:00:00Z', endsAt: '2026-12-01T00:00:00Z' }),
    u({ id: 'o-live', category: 'offer', publishedAt: '2026-12-12T00:00:00Z', endsAt: '2026-12-31T00:00:00Z' }),
    u({ id: 'draft', status: 'draft' }),
    u({ id: 'future', publishedAt: '2027-01-01T00:00:00Z' }),
  ];
  ok('updates: current excludes drafts, future and ended; pinned first then newest', () => {
    assert.deepEqual(currentUpdates(list, NOW).map((x) => x.id), ['s1', 'a1', 'f1', 'o-live']);
  });
  ok('updates: category filter', () => {
    assert.deepEqual(currentUpdates(list, NOW, 'offer').map((x) => x.id), ['o-live']);
    assert.deepEqual(currentUpdates(list, NOW, 'event'), []);
  });
  ok('updates: an ended offer is archived, never current', () => {
    assert.deepEqual(endedUpdates(list, NOW).map((x) => x.id), ['o-ended']);
    assert.ok(!currentUpdates(list, NOW).some((x) => x.id === 'o-ended'));
  });
  ok('updates: counts per category (current only)', () => {
    const c = categoryCounts(list, NOW);
    assert.equal(c.all, 4);
    assert.equal(c.offer, 1);
    assert.equal(c.event, 0);
  });
  ok('read state: unread by default, read after opening, and per update', () => {
    const cur = currentUpdates(list, NOW);
    assert.equal(unreadCount(cur, undefined), 4);
    const s = markRead(undefined, 'a1');
    assert.equal(isUnread(list[0], s), false);
    assert.equal(unreadCount(cur, s), 3);
    assert.deepEqual(markRead(s, 'a1'), s);
  });
  ok('read state: mark all read covers earlier updates only; later ones are unread again', () => {
    const s = markAllRead(markRead(undefined, 'a1'), '2026-12-15T12:00:00Z');
    assert.equal(unreadCount(currentUpdates(list, NOW), s), 0);
    assert.equal(s.readIds.length, 0);
    assert.equal(isUnread({ id: 'new', publishedAt: '2026-12-16T01:00:00Z' }, s), true);
  });
  ok('read state: a student with no state at all (an old profile) loads as all unread', () => {
    assert.equal(isUnread(list[0], undefined), true);
  });
  ok('detail lookup: only published and already-published items; a draft id is not found', () => {
    assert.equal(findUpdate(list, 'a1', NOW)?.id, 'a1');
    assert.equal(findUpdate(list, 'draft', NOW), undefined);
    assert.equal(findUpdate(list, 'future', NOW), undefined);
    assert.equal(findUpdate(list, 'nope', NOW), undefined);
    assert.equal(findUpdate(list, 'o-ended', NOW)?.id, 'o-ended', 'an ended item can still be opened from the archive (marked ended on the page)');
  });
  ok('page size is 10', () => assert.equal(PAGE_SIZE, 10));
  console.log(`${pass} passed`);
}
