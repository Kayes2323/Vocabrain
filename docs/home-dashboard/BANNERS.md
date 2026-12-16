# Home spotlight banners

53 finished poster banners (52 show today, see below) now rotate in the Home spotlight, in place of the earlier text-drawn slides. They were cut one by one from
the nine collage sheets the owner supplied (the earlier 7-asset ZIP was discarded on the owner's instruction).

## What was done to the art
- Each banner was cut out of its collage at its own edges (tight, with a small inset so no rounded corner or shadow of the sheet
  remains), 54 cuts in all.
- The baked-in carousel arrows (the round left and right buttons) were removed from the 16 banners that had them (hero strip of
  sheet 4, all of sheets 5 and 6, the first strips of sheets 2, 7 and 8), and the baked pagination dots from five of them. They were
  removed by filling just the disc with its surroundings, then every result was checked at 100%. Where an arrow sat on top of fine
  detail (for example the edge of the Big Ben tower, a speech bubble) a faint softening is possible. The brand art itself (Mino,
  logo, text, buttons) was never redrawn.
- Output: WebP at 1600 px wide (the wide hero strips keep their own size), mild sharpening, about 40 KB each, 2.2 MB in all, in
  `public/home/banners/`. The source banners are only about 790 px wide, so this is a clean 2x enlargement, not new detail. A true
  HD pass needs the original artwork or an AI upscaler (see "Needs the owner").

## How the carousel shows them
- A poster is the picture plus one link; the headline and button are part of the picture. The whole poster is the link, with an
  accessible name made from its description and button label (English and Bangla button labels).
- Desktop frame is 16:5 (1600x500). Phone frame follows each poster (1.7:1 to 2.9:1), so tall art is big and wide art has no empty bands. The picture is fitted whole
  (`object-fit: contain`), never cropped; a blurred copy of the same picture fills any spare space.
- Only the current poster and its two neighbours load their picture, so 53 posters cost the page three images.
- Autoplay every 3 s, one slide at a time, wrapping around endlessly. It pauses on hover, keyboard focus, a hidden tab, a manual move
  (10 s) and when reduced motion is on. Arrow buttons (desktop, on hover), swipe, the Left and Right arrow keys, and on a phone a
  counter with arrow buttons. With 8 or fewer slides it shows dots instead of the counter.
- Two posters are conditional: the Video Library poster shows only while published videos exist (none yet), and the Install poster only
  where the browser can install MINO (it runs the browser prompt, or opens the install steps on Home; hidden once installed).

## Where each poster goes
All links are existing routes: `/abroad`, `/abroad/countries`, `/abroad/country-match`, `/abroad/universities`, `/abroad/journey`,
`/ielts`, `/ielts/reading`, `/ielts/foundation`, `/ielts/writing-studio`, `/ielts/tests`, `/mino`, `/updates`. The unit test fails if
a poster has no picture, no alt text, a duplicate id or a route without a page. The full list is `lib/home/banner-slides.ts`.

## Future Admin Content Studio
A poster is one `HomeSlide` record (`lib/home/types.ts`): `imageUrl` (upload or replace), `sortOrder` (reorder), `status`
(`published` / `draft` / `archived` = disable), `startsAt` / `endsAt` (schedule), `ctaHref`, `imageAlt`, `imageAspect`. The carousel reads
only that, so the studio needs no change to it. `MAX_SLIDES` is a safety cap of 60, not a design limit.

## Needs the owner
1. **Excluded: "From IELTS to Landing!"** (sheet 1, fourth strip). Its baked Bangla line reads "Meno পাশে…", which is a misspelling of
   Mino. It needs corrected art.
2. **Text in the art is marketing copy, not verified fact.** "Explore 29+ Countries", the "7.0" and "8.0 Target" score cards, "Your Study
   Abroad AI Mentor" and similar lines are in the pictures. Confirm each, or replace the art.
3. **Mascot variants.** Some posters show Mino with a graduation cap, a pilot hat, sunglasses or a flag, and a few show a different
   graduation-cap logo. These may not match the approved rig and logo.
4. **Passport text** in a few pictures is garbled by the generator ("PASSPORT" glyphs). Cosmetic, but visible at desktop size.
5. **HD quality.** Real HD needs original art or an AI upscaler. That costs credits; not done without approval.
6. **Phones.** On a 390 px phone the ten widest strips (3.8:1 to 6:1) keep their small text legible only barely. The model can take a
   separate phone picture per poster later (`imageMobileUrl`); not built yet.
7. Several posters repeat the same message in different art ("Study Abroad with MINO", "Read Smarter"). Consider trimming for a
   shorter loop.
