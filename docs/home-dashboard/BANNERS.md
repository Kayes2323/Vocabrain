# Home spotlight banners

The spotlight shows twelve finished poster banners, in the owner's order. They replace the earlier set (53 banners cut from the
collage sheets and three single images), which was removed on the owner's instruction. Source: the owner's
`MINO_Feature_Banners_and_Claude_Prompt.zip` (ten posters) plus the "IELTS to your dream country" image.

| # | Poster | Opens | Note |
|---|---|---|---|
| 1 | Listening Practice | `/ielts/practice/listening` | |
| 2 | Reading Practice | `/ielts/reading` | |
| 3 | Writing Studio | `/ielts/writing-studio` | |
| 4 | My Brain | `/ielts/vocabulary/notebook` | |
| 5 | MINO AI Mentor | `/mino` | |
| 6 | Study Abroad | `/abroad` | |
| 7 | IELTS Band Calculator | `/ielts/band-calculator` | |
| 8 | Video Library | `/videos` | Hidden until a published video exists (see below) |
| 9 | Reading Passage Library | `/ielts/reading` | Same page as #2: the reading library is the only reading page |
| 10 | Speaking Practice | `/ielts/practice/speaking` | |
| 11 | IELTS to your dream country | `/ielts` | |

## How the carousel shows them
- One poster at a time, the whole poster is the link (accessible name from its description and button label). No count, no
  dots, no numbered pagination and no arrows baked into the art.
- One steady frame so the page below never jumps: 2:1 on a phone (about 180 px tall at 390 px), 21:8 from tablet up and never taller
  than 360 px. The art is fitted whole (`object-fit: contain`), never cropped; a blurred copy of the same picture fills any spare edge.
- Autoplay every 2 seconds, wrapping around. It pauses on hover, keyboard focus, a hidden tab, a manual move (10 s) and when reduced
  motion is on. Swipe, the Left and Right arrow keys, and on desktop small side arrows on hover move it by hand. The interval is
  `AUTOPLAY_MS` in `lib/home/carousel.ts`.
- Only the current poster and its two neighbours load their picture.

## Video Library poster
The brief asks for all ten posters, but `/videos` is an empty page until real videos are published, so the poster is hidden until
then (`requires: 'videos'` in `lib/home/banner-slides.ts`). Delete that one line to show it always.

## Future Admin Content Studio
A poster is one `HomeSlide` record (`lib/home/types.ts`): `imageUrl` (upload or replace), `sortOrder` (reorder), `status`
(`published` / `draft` / `archived` = disable), `startsAt` / `endsAt` (schedule), `ctaHref`, `imageAlt`, `imageAspect`. The carousel reads
only that.

## Limits to know
- The art is wide (1.78:1 to 2.4:1) with small chips inside. On a 390 px phone the headline and button read well but the small
  feature chips are tiny. A taller phone version of each poster would fix this: 1200 x 800 px (3:2). The model can take a separate
  phone picture later.
- Ten posters carry feature claims in their pictures ("31 Countries", the 7.5 score card). Confirm they match the product.
