# Site search audit

Generated 2026-12-19T02:06:35.714Z from commit `072e20d` by `node scripts/site-audit.mjs`.

Source of truth: the prerendered HTML from a fresh build of the site, read file by file. Nothing here is inferred from components, except the `component` column, which comes from the route table in `src/App.tsx`.

Unless a line says otherwise, counts cover the **1013 prerendered, indexable pages** (1066 prerendered, less 53 that carry noindex). The 8 routes that are not prerendered have blank rendered columns (see "Could not be measured").

## Headline counts

| Measure | Count | How it was measured |
|---|---|---|
| Total routes (rows) | 1074 | Every prerendered page file in the build, every address in the built sitemap, every fixed address in `src/App.tsx`, and any address another page links to that the app has a route for |
| Prerendered | 1066 | An `index.html` exists for the address in the built site |
| Prerendered and indexable | 1013 | Prerendered and not carrying noindex — every count below this line except the noindex ones covers these pages |
| In sitemap | 1013 | Address appears in the built `sitemap.xml` — the file itself, no exclusion list and no filtering by noindex |
| Titles over 60 characters | 0 | Characters in the first rendered `<title>`, entities decoded |
| Titles under 30 characters | 0 | Same |
| Descriptions over 160 characters | 0 | Characters in the first rendered meta description |
| Descriptions under 70 characters | 0 | Same |
| Descriptions ending in a truncation mark | 0 | Rendered description ends with … or ... — should be zero |
| No title at all | 0 | No `<title>` in the rendered page, or an empty one |
| No description at all | 0 | No meta description in the rendered page, or an empty one |
| No h1 | 0 | `<h1>` elements in the rendered body |
| More than one h1 | 0 | Same |
| Under 300 words (whole page) | 31 | `word_count`: all rendered text in the body, site header and footer included |
| Under 300 words (page content only) | 33 | `word_count_main`: the same text without the site-wide header, navigation and footer |
| Carrying noindex | 53 | Rendered `robots` or `googlebot` meta containing noindex |
| Canonical not pointing at itself | 0 | Rendered canonical compared exactly with `https://filmmakergenius.com` + the address (includes pages with no canonical: 0) |
| In sitemap and noindex | 0 | Both of the above true — should be zero |
| No internal links pointing at them | 3 | Rendered `<a href>` links on other prerendered pages; counts distinct linking pages |
| No internal links from page content | 7 | Same, ignoring links in the site-wide header, navigation and footer |
| No JSON-LD | 0 | No parseable `application/ld+json` block with an `@type` |
| Duplicate titles | 0 titles shared by 0 pages | Exact same title string on more than one prerendered page |
| Duplicate descriptions | 0 descriptions shared by 0 pages | Exact same description string on more than one prerendered page |
| Duplicate h1 headings (extra) | 0 headings shared by 0 pages | Exact same first h1 text on more than one prerendered page |

## Routes by section

| Section | Routes | Prerendered | In sitemap |
|---|---|---|---|
| academy-chapter | 763 | 763 | 763 |
| academy-course | 63 | 63 | 63 |
| academy-hub | 6 | 6 | 5 |
| blog | 23 | 23 | 23 |
| library | 96 | 96 | 96 |
| monetization | 18 | 18 | 18 |
| other | 52 | 52 | 15 |
| standard | 11 | 11 | 9 |
| tool | 42 | 34 | 21 |

Sections come from the shape of the address. `academy-hub` is `/academy` plus `/academy/education`, `/academy/education-modules`, `/academy/aggregators`, `/academy/distributors`, `/academy/vod`; every other `/academy/x` is `academy-course`; `/academy/x/y` is `academy-chapter`, except under aggregators, distributors and vod, which are `monetization`. Green Light Engine pages and signed-in or admin areas fall under `other`.

## Duplicate titles (0 titles, 0 pages)

None.

## Duplicate descriptions (0 descriptions, 0 pages)

None.

## Duplicate h1 headings (0 headings, 0 pages)

None.

Every group, with the addresses in it, is in `site-audit-duplicates.csv`.

## Lists behind the smaller counts

**In sitemap and noindex**
- none

**Carrying noindex**
- `/academy/education-modules`
- `/actor`
- `/actor-dashboard`
- `/actor/profile`
- `/admin`
- `/admin-login`
- `/admin/applications`
- `/admin/auditions`
- `/admin/blog`
- `/admin/courses`
- `/admin/credit-usage`
- `/admin/credits`
- `/admin/festivals`
- `/admin/homepage`
- `/admin/members`
- `/admin/projects`
- `/admin/quiz-analytics`
- `/admin/quizzes`
- `/admin/users`
- `/applications`
- `/auditions`
- `/auth`
- `/calendar`
- `/consulting`
- `/contract-filler`
- `/create-audition`
- `/create-festival`
- `/create-project`
- `/crew`
- `/dashboard`
- `/festivals`
- `/filmmaker`
- `/movie-in-a-box/heros-journey`
- `/movie-in-a-box/save-the-cat`
- `/movie-in-a-box/story-circle`
- `/movie-in-a-box/three-act`
- `/pitch-deck/preview`
- `/pricing`
- `/refill`
- `/social`
- `/storyboarding/pricing`
- `/submit`
- `/toolbox/distribution`
- `/toolbox/film-release`
- `/toolbox/post-production`
- `/toolbox/pre-production`
- `/toolbox/production`
- `/training`
- `/training/certifications`
- `/training/my-learning`
- `/upload-auditions`
- `/video-evaluation`
- `/welcome`

**Canonical not pointing at itself**
- none

**No h1**
- none

**More than one h1**
- none

**Titles over 60 characters, longest first**
- none

**No title / no description**
- none

**No internal links pointing at them**
- `/marketing`
- `/movie-in-a-box/compare`
- `/movie-in-a-box/engine-room`

**No JSON-LD**
- none

**Prerendered but not in the sitemap**
- none

(Indexable pages only; noindex pages are meant to be absent from the sitemap.)

**In the sitemap but not prerendered**
- none

## Other things the audit noticed

- Links on prerendered pages that lead to an address the app has no page for: 0
- none
- Addresses found only because another page links to them (real pages, not prerendered, not in the sitemap): 8
- `/movie-in-a-box/heros-journey/structure`
- `/movie-in-a-box/movie/forrest-gump`
- `/movie-in-a-box/movie/gladiator`
- `/movie-in-a-box/movie/the-godfather`
- `/movie-in-a-box/movie/the-silence-of-the-lambs`
- `/movie-in-a-box/save-the-cat/structure`
- `/movie-in-a-box/story-circle/structure`
- `/movie-in-a-box/three-act/structure`
- Prerendered pages whose HTML is the Not Found page, because the route is missing from the prerender route file (`src/AppRoutes.eager.tsx`) — visitors see the real page once scripts run, crawlers reading the HTML see "404": 0
- none
- Route addresses declared more than once in `src/App.tsx`: none
- Pages that failed to prerender and fell back to the bare template: 0
- Sitemap entries pointing at another host: 0

## Could not be measured, and what the numbers mean

- **Routes that are not prerendered (8).** Title, description, h1, word count, noindex, canonical, social tags and JSON-LD are blank for these. There is no rendered file for them: the host answers with the homepage's HTML, so a crawler that does not run scripts sees the homepage title ("Filmmaker Genius — AI Tools & Training for Indie Film") and a canonical pointing at `https://filmmakergenius.com/`. What a crawler sees after running scripts was not measured.
- **Addresses with a variable part and no known value (10 route patterns).** They have no row because the audit cannot know which addresses exist: `/f/:slug`, `/audition/:id`, `/b/:token`, `/training/:courseId`, `/verify-certificate/:certificateNumber`, `/table-read/shared/:id`, `/animatic/:projectId`, `/movie-in-a-box/:structure/beat/:slug`, `/movie-in-a-box/:structure/shots/:beat`, `/movie-in-a-box/:structure/scene/:beat`.
- **`internal_links_in`** counts real rendered links (`<a href>`) found in the prerendered HTML of other pages — distinct linking pages, the page's own links to itself excluded. It is not a source-code scan. It cannot see links that only appear after scripts run (for example inside menus that open on click, or content loaded after sign-in), nor links on pages that are not prerendered.
- **Word counts** cover text in the rendered HTML. Styling is not evaluated, so text hidden by a style class is still counted; scripts, styles, icons and elements marked `hidden` are left out. Text that appears only after scripts run (gated tools, data loaded in the browser) is not counted.
- **`component`** is read from `src/App.tsx`, the route table the browser uses. Where the prerender route file (`src/AppRoutes.eager.tsx`) renders something different for the same address, the row's notes say so.
- **`in_sitemap`** is the built sitemap file as written. The sitemap is generated from the prerender route list without looking at each page's robots tag, which is why "in sitemap and noindex" is checked separately.
- **Blog** rows reflect the posts published in the database at the moment of the build.
