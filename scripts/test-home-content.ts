// Home content rules and the carousel state machine.
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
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
ok('slides come back in sort order, and any count up to the safety cap shows', () => {
  const many = Array.from({ length: 9 }, (_, i) => slide({ id: `s${i}`, sortOrder: 9 - i }));
  const out = activeSlides(many, NOW);
  assert.equal(out.length, 9);
  assert.deepEqual(out.map((s) => s.sortOrder), [1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(activeSlides(Array.from({ length: MAX_SLIDES + 5 }, (_, i) => slide({ id: `x${i}`, sortOrder: i })), NOW).length, MAX_SLIDES);
});
ok('a poster that needs videos or installability shows only when that is true', () => {
  const list = [slide({ id: 'plain' }), slide({ id: 'vid', requires: 'videos' }), slide({ id: 'inst', requires: 'install', action: 'install' })];
  assert.deepEqual(activeSlides(list, NOW, { hasVideos: false, canInstall: false }).map((s) => s.id), ['plain']);
  assert.deepEqual(activeSlides(list, NOW, { hasVideos: true, canInstall: false }).map((s) => s.id), ['plain', 'vid']);
  assert.deepEqual(activeSlides(list, NOW, { hasVideos: false, canInstall: true }).map((s) => s.id), ['plain', 'inst']);
});
ok('a scheduled, disabled or reordered poster is only a data change (status, window, sortOrder)', () => {
  const list = [slide({ id: 'b', sortOrder: 2 }), slide({ id: 'a', sortOrder: 1 }), slide({ id: 'off', status: 'draft', sortOrder: 0 }), slide({ id: 'soon', startsAt: '2027-01-01T00:00:00Z', sortOrder: 0 })];
  assert.deepEqual(activeSlides(list, NOW).map((s) => s.id), ['a', 'b']);
  assert.deepEqual(activeSlides(list, Date.parse('2027-02-01T00:00:00Z')).map((s) => s.id), ['soon', 'a', 'b']);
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
  for (const s of DEFAULT_SLIDES) { assert.equal(s.status, 'published'); assert.ok(s.ctaHref.startsWith('/')); assert.ok(s.ctaLabel.bn); assert.equal(s.startsAt, undefined); }
  for (const u of DEFAULT_UPDATES) { assert.ok(!Number.isNaN(Date.parse(u.publishedAt))); assert.ok(u.title.bn && u.summary.bn); assert.notEqual(u.category, 'offer'); }
  assert.equal(activeSlides(DEFAULT_SLIDES, NOW).length, DEFAULT_SLIDES.length);
});
/** A route has a page when its folders exist under app/(app), where a folder named [x] stands for any one segment. */
function routeExists(href: string): boolean {
  const path = href.split('?')[0].split('#')[0];
  const walk = (dir: string, parts: string[]): boolean => {
    if (parts.length === 0) return existsSync(join(dir, 'page.tsx'));
    const [head, ...rest] = parts;
    if (existsSync(join(dir, head)) && walk(join(dir, head), rest)) return true;
    return readdirSync(dir, { withFileTypes: true }).some((e) => e.isDirectory() && /^\[[^\]]+\]$/.test(e.name) && walk(join(dir, e.name), rest));
  };
  return walk(join(process.cwd(), 'app', '(app)'), path.split('/').filter(Boolean));
}
ok('every poster has its picture file, alt text, a shape, a unique id and a route that exists in the app', () => {
  const ids = new Set<string>();
  for (const s of DEFAULT_SLIDES) {
    assert.ok(!ids.has(s.id), `duplicate id ${s.id}`); ids.add(s.id);
    assert.ok(s.imageUrl && existsSync(join(process.cwd(), 'public', s.imageUrl)), `missing art for ${s.id}`);
    assert.ok(s.imageAlt?.en && s.imageAlt.en.length > 8, `alt for ${s.id}`);
    assert.ok(s.imageAspect && s.imageAspect > 1.5 && s.imageAspect < 8, `aspect for ${s.id}`);
    assert.equal(s.artOnly, true);
    assert.ok(routeExists(s.ctaHref), `route ${s.ctaHref} has no page`);
  }
});
ok('the posters are the owner\'s original twelve plus the Cambridge announcement, in order, each with its own page; the video one waits for videos', () => {
  assert.deepEqual(DEFAULT_SLIDES.map((x) => x.id.replace('banner-', '')), ['cambridge-ielts-15-21', 'ielts-to-dream-country', 'explore-universities-europe', 'listening-practice', 'reading-practice', 'writing-studio', 'my-brain', 'mino-ai-mentor', 'study-abroad', 'ielts-band-calculator', 'video-library', 'reading-passage-library', 'speaking-practice']);
  assert.equal(activeSlides(DEFAULT_SLIDES, NOW)[0]?.id, 'banner-cambridge-ielts-15-21');
  assert.equal(DEFAULT_SLIDES[0]?.ctaHref, '/ielts/cambridge');
  assert.equal(DEFAULT_SLIDES.find((x) => x.ctaHref === '/videos')?.requires, 'videos');
  assert.equal(DEFAULT_SLIDES.find((x) => x.ctaHref === '/ielts/practice/speaking')?.id, 'banner-speaking-practice');
  assert.equal(DEFAULT_SLIDES.find((x) => x.id === 'banner-explore-universities-europe')?.ctaHref, '/abroad/universities');
  assert.equal(DEFAULT_SLIDES.find((x) => x.id === 'banner-explore-universities-europe')?.ctaHref, '/abroad/universities');
});

// ---- carousel
ok('autoplay interval is 2 seconds', () => assert.equal(AUTOPLAY_MS, 2000));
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

// ---- Video library
import { embedUrl, filterVideos, findVideo, isYouTubeId, relatedVideos, thumbnailUrl, videoCounts, watchUrl } from '../lib/home/videos';
import { safeHref } from '../lib/home/select';
{
  const v = (o: Partial<HomeVideo>): HomeVideo => ({ id: 'v', title: { en: 'Writing Task 2 guide', bn: 'রাইটিং গাইড' }, description: { en: 'Essay structure' }, category: 'ielts', youtubeId: 'abcdefghijk', publishedAt: '2026-12-10T00:00:00Z', status: 'published', ...o });
  const list = [v({ id: 'a' }), v({ id: 'b', category: 'abroad', title: { en: 'Study in Germany' }, publishedAt: '2026-12-12T00:00:00Z' }), v({ id: 'c', status: 'draft' }), v({ id: 'd', category: 'ielts', title: { en: 'Speaking tips' }, publishedAt: '2026-12-11T00:00:00Z' })];
  ok('video ids: only well-formed YouTube ids become URLs', () => {
    assert.equal(isYouTubeId('abcdefghijk'), true);
    for (const bad of ['', 'short', 'abcdefghijkl', 'abc defghij', 'abc"onerror=x', '<script>aaa', 'preview']) assert.equal(isYouTubeId(bad), false, bad);
    assert.equal(embedUrl('bad id'), undefined);
    assert.equal(watchUrl('x'), undefined);
    assert.equal(thumbnailUrl('x'), undefined);
    assert.equal(embedUrl('abcdefghijk')!.startsWith('https://www.youtube-nocookie.com/embed/abcdefghijk'), true);
  });
  ok('video library: drafts hidden, newest first, category filter, search in either language', () => {
    assert.deepEqual(filterVideos(list, NOW, 'all', '').map((x) => x.id), ['b', 'd', 'a']);
    assert.deepEqual(filterVideos(list, NOW, 'abroad', '').map((x) => x.id), ['b']);
    assert.deepEqual(filterVideos(list, NOW, 'all', 'speaking').map((x) => x.id), ['d']);
    assert.deepEqual(filterVideos(list, NOW, 'all', 'রাইটিং').map((x) => x.id), ['a', 'd'].filter((id) => id === 'a'));
    assert.deepEqual(filterVideos(list, NOW, 'all', 'nothing like this'), []);
    assert.equal(videoCounts(list, NOW).all, 3);
    assert.equal(videoCounts(list, NOW).features, 0);
  });
  ok('video detail and related: a draft is not found; related shares the category and skips itself', () => {
    assert.equal(findVideo(list, 'c', NOW), undefined);
    assert.deepEqual(relatedVideos(list, list[0], NOW).map((x) => x.id), ['d']);
  });
  ok('safe links: in-app paths and https only', () => {
    assert.equal(safeHref('/updates'), '/updates');
    assert.equal(safeHref('https://example.com/a'), 'https://example.com/a');
    for (const bad of ['javascript:alert(1)', 'data:text/html,x', 'http://example.com', '//evil.example', 'ftp://x', '', undefined]) assert.equal(safeHref(bad as string | undefined), undefined, String(bad));
  });
  console.log(`${pass} passed`);
}

// ---- Notification inbox
import { MUTABLE_KINDS, buildInbox, inboxUnread, isMuted, toggleMute } from '../lib/home/notifications';
{
  const u = (o: Partial<HomeUpdate>): HomeUpdate => ({ id: 'u', category: 'announcement', title: { en: 't' }, summary: { en: 's' }, ctaHref: '/ielts', publishedAt: '2026-12-10T00:00:00Z', status: 'published', ...o });
  const vid = (o: Partial<HomeVideo>): HomeVideo => ({ id: 'v', title: { en: 'Video' }, category: 'ielts', youtubeId: 'abcdefghijk', publishedAt: '2026-12-14T00:00:00Z', status: 'published', ...o });
  const ups = [u({ id: 'f1', category: 'feature', publishedAt: '2026-12-15T00:00:00Z' }), u({ id: 'sys', category: 'system', publishedAt: '2026-12-11T00:00:00Z' }), u({ id: 'draft', status: 'draft' }), u({ id: 'old', category: 'event', publishedAt: '2026-12-01T00:00:00Z' })];
  ok('inbox: updates and videos, newest first; an unread important notice leads', () => {
    const items = buildInbox(ups, [vid({})], NOW, undefined);
    assert.deepEqual(items.map((i) => i.key), ['update:sys', 'update:f1', 'video:v', 'update:old']);
    assert.equal(items[0].important, true);
    assert.equal(items.find((i) => i.key === 'video:v')!.href, '/videos/v');
    assert.equal(items.find((i) => i.key === 'update:f1')!.href, '/updates/f1');
  });
  ok('inbox: once the important notice is read it sorts by date like the rest', () => {
    const items = buildInbox(ups, [vid({})], NOW, { readIds: ['sys'] });
    assert.deepEqual(items.map((i) => i.key), ['update:f1', 'video:v', 'update:sys', 'update:old']);
  });
  ok('inbox: drafts never appear; unread counts per item; read state is shared with the Updates pages', () => {
    const items = buildInbox(ups, [vid({})], NOW, undefined);
    assert.ok(!items.some((i) => i.key === 'update:draft'));
    assert.equal(inboxUnread(items, undefined), 4);
    assert.equal(inboxUnread(items, markRead(undefined, 'f1')), 3);
    assert.equal(inboxUnread(items, markRead(undefined, 'video:v')), 3);
  });
  ok('inbox: a muted kind disappears and stops counting, but a system notice can never be muted', () => {
    const muted = toggleMute(undefined, 'video');
    assert.equal(isMuted(muted, 'video'), true);
    assert.ok(!buildInbox(ups, [vid({})], NOW, muted).some((i) => i.kind === 'video'));
    assert.deepEqual(toggleMute(undefined, 'system'), { readIds: [] });
    assert.equal(isMuted({ readIds: [], mutedKinds: ['system'] }, 'system'), false);
    assert.deepEqual(toggleMute(muted, 'video').mutedKinds, []);
    assert.ok(!MUTABLE_KINDS.includes('system'));
  });
  ok('inbox: mark all read keeps the mute choices', () => {
    const s = markAllRead(toggleMute(undefined, 'offer'), '2026-12-16T00:00:00Z');
    assert.deepEqual(s.mutedKinds, ['offer']);
    assert.equal(inboxUnread(buildInbox(ups, [vid({})], NOW, s), s), 0);
  });
  ok('inbox: nothing published means an empty inbox, not made-up items', () => assert.deepEqual(buildInbox([], [], NOW, undefined), []));
  console.log(`${pass} passed`);
}
