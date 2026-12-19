# Site search audit

Generated 2026-12-19T01:07:29.370Z from commit `69933ff` by `node scripts/site-audit.mjs`.

Source of truth: the prerendered HTML from a fresh build of the site, read file by file. Nothing here is inferred from components, except the `component` column, which comes from the route table in `src/App.tsx`.

Unless a line says otherwise, counts cover the **1011 prerendered pages**. The 55 routes that are not prerendered have blank rendered columns (see "Could not be measured").

## Headline counts

| Measure | Count | How it was measured |
|---|---|---|
| Total routes (rows) | 1066 | Every prerendered page file in the build, every address in the built sitemap, every fixed address in `src/App.tsx`, and any address another page links to that the app has a route for |
| Prerendered | 1011 | An `index.html` exists for the address in the built site |
| In sitemap | 1011 | Address appears in the built `sitemap.xml` — the file itself, no exclusion list and no filtering by noindex |
| Titles over 60 characters | 54 | Characters in the first rendered `<title>`, entities decoded |
| Titles under 30 characters | 28 | Same |
| Descriptions over 160 characters | 17 | Characters in the first rendered meta description |
| Descriptions under 70 characters | 5 | Same |
| No title at all | 1 | No `<title>` in the rendered page, or an empty one |
| No description at all | 1 | No meta description in the rendered page, or an empty one |
| No h1 | 1 | `<h1>` elements in the rendered body |
| More than one h1 | 1 | Same |
| Under 300 words (whole page) | 36 | `word_count`: all rendered text in the body, site header and footer included |
| Under 300 words (page content only) | 37 | `word_count_main`: the same text without the site-wide header, navigation and footer |
| Carrying noindex | 0 | Rendered `robots` or `googlebot` meta containing noindex |
| Canonical not pointing at itself | 1 | Rendered canonical compared exactly with `https://filmmakergenius.com` + the address (includes pages with no canonical: 1) |
| In sitemap and noindex | 0 | Both of the above true — should be zero |
| No internal links pointing at them | 57 | Rendered `<a href>` links on other prerendered pages; counts distinct linking pages |
| No internal links from page content | 61 | Same, ignoring links in the site-wide header, navigation and footer |
| No JSON-LD | 28 | No parseable `application/ld+json` block with an `@type` |
| Duplicate titles | 0 titles shared by 0 pages | Exact same title string on more than one prerendered page |
| Duplicate descriptions | 0 descriptions shared by 0 pages | Exact same description string on more than one prerendered page |
| Duplicate h1 headings (extra) | 9 headings shared by 19 pages | Exact same first h1 text on more than one prerendered page |

## Routes by section

| Section | Routes | Prerendered | In sitemap |
|---|---|---|---|
| academy-chapter | 763 | 763 | 763 |
| academy-course | 63 | 63 | 63 |
| academy-hub | 6 | 5 | 5 |
| blog | 23 | 23 | 23 |
| library | 96 | 96 | 96 |
| monetization | 18 | 18 | 18 |
| other | 52 | 15 | 15 |
| standard | 11 | 9 | 9 |
| tool | 34 | 19 | 19 |

Sections come from the shape of the address. `academy-hub` is `/academy` plus `/academy/education`, `/academy/education-modules`, `/academy/aggregators`, `/academy/distributors`, `/academy/vod`; every other `/academy/x` is `academy-course`; `/academy/x/y` is `academy-chapter`, except under aggregators, distributors and vod, which are `monetization`. Green Light Engine pages and signed-in or admin areas fall under `other`.

## Duplicate titles (0 titles, 0 pages)

None.

## Duplicate descriptions (0 descriptions, 0 pages)

None.

## Duplicate h1 headings (9 headings, 19 pages)

| Pages | Text |
|---|---|
| 3 | On-Set Workflow & Mistakes |
| 2 | 404 |
| 2 | Arthouse & Prestige |
| 2 | Building a Look |
| 2 | Developing the Look |
| 2 | Documentary |
| 2 | The Long Game |
| 2 | The Spotting Session |
| 2 | Understanding Streaming Revenue Models |

Every group, with the addresses in it, is in `site-audit-duplicates.csv`.

## Lists behind the smaller counts

**In sitemap and noindex**
- none

**Carrying noindex**
- none

**Canonical not pointing at itself**
- `/call-sheet-template` → (no canonical)

**No h1**
- `/storyboarding`

**More than one h1**
- `/blog/call-sheet-guide-everything-filmmakers-need-to-know` (2)

**Titles over 60 characters, longest first**
- `/blog/screenplay-title-page-how-to-format-it-right-and-what-to-leave-off` (87)
- `/blog/screenplay-act-structure-the-map-that-stops-scripts-sagging` (78)
- `/academy/roberts-filmmaking/ch6` (75)
- `/blog/microbudget-filmmaking-make-a-feature-for-under-50000` (74)
- `/blog/shooting-schedule-how-to-build-one-that-actually-works` (73)
- `/blog/shot-list-how-to-build-one-that-keeps-your-set-moving` (72)
- `/academy/film-crowdfunding/crowdfunding-for-independent-films` (71)
- `/blog/apple-tv-itunes-delivery-specs` (71)
- `/blog/best-apple-tv-aggregators-for-indie-filmmakers-2026` (71)
- `/blog/camera-angle-types-the-complete-guide-for-filmmakers` (71)
- …and 44 more (see the CSV)

**No title / no description**
- `/call-sheet-template` — no title
- `/call-sheet-template` — no description

**No internal links pointing at them**
- `/call-sheet-template`
- `/contact-cast-crew`
- `/library/adult-talent-release`
- `/library/background-extra-release`
- `/library/budget-top-sheet`
- `/library/check-request`
- `/library/cinematographer-agreement`
- `/library/clearance-log`
- `/library/co-production-agreement`
- `/library/collaboration-agreement`
- `/library/continuity-report`
- `/library/credit-card-log`
- `/library/credits-title-list`
- `/library/crew-contact-list`
- `/library/crew-deal-memo`
- `/library/crew-timecard`
- `/library/crowd-notice-signage`
- `/library/daily-production-report`
- `/library/day-out-of-days`
- `/library/deferred-compensation-agreement`
- `/library/detailed-budget`
- `/library/director-agreement`
- `/library/directors-statement`
- `/library/epk-short`
- `/library/equipment-inventory`
- …and 32 more (see the CSV)

**No JSON-LD**
- `/academy/education`
- `/blog`
- `/call-sheet`
- `/call-sheet-template`
- `/contact`
- `/contact-cast-crew`
- `/contract-assistant`
- `/crew-hire`
- `/distribution-readiness`
- `/funding-strategy`
- `/launch`
- `/library`
- `/marketing`
- `/membership`
- `/movie-in-a-box`
- `/pitch-deck`
- `/privacy`
- `/production-notes`
- `/receipts-expenses`
- `/recut`
- `/scene-analysis`
- `/script-analysis`
- `/script-breakdown`
- `/set-translator`
- `/storyboarding`
- …and 3 more (see the CSV)

**Prerendered but not in the sitemap**
- none

**In the sitemap but not prerendered**
- none

## Other things the audit noticed

- Links on prerendered pages that lead to an address the app has no page for: 0
- none
- Addresses found only because another page links to them (real pages, not prerendered, not in the sitemap): 0
- none
- Prerendered pages whose HTML is the Not Found page, because the route is missing from the prerender route file (`src/AppRoutes.eager.tsx`) — visitors see the real page once scripts run, crawlers reading the HTML see "404": 2
- `/call-sheet-template`
- `/library/screenplay-title-page`
- Route addresses declared more than once in `src/App.tsx`: `/calendar`
- Pages that failed to prerender and fell back to the bare template: 0
- Sitemap entries pointing at another host: 0

## Could not be measured, and what the numbers mean

- **Routes that are not prerendered (55).** Title, description, h1, word count, noindex, canonical, social tags and JSON-LD are blank for these. There is no rendered file for them: the host answers with the homepage's HTML, so a crawler that does not run scripts sees the homepage title ("Filmmaker Genius — AI Tools & Training for Indie Film") and a canonical pointing at `https://filmmakergenius.com/`. What a crawler sees after running scripts was not measured.
- **Addresses with a variable part and no known value (15 route patterns).** They have no row because the audit cannot know which addresses exist: `/f/:slug`, `/audition/:id`, `/b/:token`, `/training/:courseId`, `/verify-certificate/:certificateNumber`, `/table-read/shared/:id`, `/animatic/:projectId`, `/movie-in-a-box/save-the-cat/:stop`, `/movie-in-a-box/three-act/:stop`, `/movie-in-a-box/heros-journey/:stop`, `/movie-in-a-box/story-circle/:stop`, `/movie-in-a-box/:structure/beat/:slug`, `/movie-in-a-box/movie/:slug`, `/movie-in-a-box/:structure/shots/:beat`, `/movie-in-a-box/:structure/scene/:beat`.
- **`internal_links_in`** counts real rendered links (`<a href>`) found in the prerendered HTML of other pages — distinct linking pages, the page's own links to itself excluded. It is not a source-code scan. It cannot see links that only appear after scripts run (for example inside menus that open on click, or content loaded after sign-in), nor links on pages that are not prerendered.
- **Word counts** cover text in the rendered HTML. Styling is not evaluated, so text hidden by a style class is still counted; scripts, styles, icons and elements marked `hidden` are left out. Text that appears only after scripts run (gated tools, data loaded in the browser) is not counted.
- **`component`** is read from `src/App.tsx`, the route table the browser uses. Where the prerender route file (`src/AppRoutes.eager.tsx`) renders something different for the same address, the row's notes say so.
- **`in_sitemap`** is the built sitemap file as written. The sitemap is generated from the prerender route list without looking at each page's robots tag, which is why "in sitemap and noindex" is checked separately.
- **Blog** rows reflect the posts published in the database at the moment of the build.
