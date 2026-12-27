# React learning plan

Build a community services directory and learn React by making each part work. Use small challenges with an observable result, such as a heading changing in the browser or a search showing fewer services.

## How we work

1. Pick one challenge and agree what success looks like.
2. Predict what a command or code change will do, then try it yourself.
3. Check the browser, terminal or Git output and explain one thing you noticed.
4. Ask for a hint when stuck. Use a worked example when a hint still leaves you blocked.
5. Record the discovery in the [learning log](LEARNING_LOG.md) and update [progress](PROGRESS.md) when the result is verified.

The learner runs the commands, edits React, and stages and commits their work. Project documentation can be prepared from the session notes so practice time goes into building and understanding the app.

## Roadmap

| Stage | Practice | Observable result |
| --- | --- | --- |
| 1. Get a website running | Node.js, npm, Vite, JSX, the terminal and Git | The customised app runs locally and the learner makes the first commit |
| 2. Display services | Components, props, lists and stable keys | A reusable service card displays entries from local sample data |
| 3. Find services with live search | Controlled inputs, state and filtering | Matching listings update below the field as the visitor types |
| 4. Improve the directory | Semantic HTML, keyboard access and responsive layout | The main tasks work on a narrow screen and with a keyboard |
| 5. Explore content management | Data fetching and the boundary between React and a headless CMS | Explain how an editor could update service information and how React would display it |

Stages after Milestone 1 are a proposed sequence. Pick the next exercise from the [backlog](BACKLOG.md) as the app develops.

## Homepage styling and responsive review

The desktop styling is complete. Use the current homepage as the reference for the phone layout.

1. At 390px, check the logo, title and Menu, then check whether the search field and button need to stack.
2. At 320px, check heading and tile labels for comfortable wrapping and confirm there is no horizontal scrolling. Keep the icons beside the category labels.
3. Resize back to desktop and use Tab to check visible focus on the header, search and tile controls.

Once the layout feels right, practise extracting a reusable component, then continue with the service listings and the Stage 3 live-search exercise.

## Stage 3 exercise — Live search

Start after Stage 2, once the page can render a list of fictional services and activities. Reuse that list for the search results.

1. Add a labelled, single-line search field and store what the visitor types in React state.
2. Filter the sample listings using the current query and show every match directly below the field. Start with case-insensitive title matching. The list updates while you type, without submitting a form.
3. When the query is empty, show **Explore by interest**. When a query has no matches, show a short message such as “No matches. Try a different word.”

### Check your work

- Type **walking** and check that only the walking group appears. Try **WALKING** and check that the result is the same.
- Type a word that matches nothing and check that the empty-results message appears.
- Clear the field and check that **Explore by interest** returns.
- Explain in your own words what React stores in state and how the results are calculated from it.

Add category filters later, once live search works on its own.

## Working roadmap update — 16 December 2026

The practical sequence evolved as the app developed: reusable components and search, then data modules (milestone 4), Supabase setup (milestone 5), and live database integration with service loading/error states (milestone 6). The earlier stage table remains historical. See [progress](PROGRESS.md) for verified and reported outcomes. Next, consider category filtering and individual service pages, then accessibility and responsive review. Supabase provides a database and API here, not an editorial headless CMS; Contensis integration remains a separate learning goal.

## Working roadmap update — 20 December 2026

| Milestone | Status / purpose |
| --- | --- |
| 6 | Live Supabase data and service feedback — complete |
| 6.5 | GitHub Pages deployment and Mac/Windows workflow — complete |
| 7 | Component refactor, client-side routing, URL category filters and fallback page — implemented and deployed; final manual checks remain |
| 8 | Individual service pages: dynamic route, useParams, matching a stable ID, optional website and missing/loading/error states — next |
| Later | Shared search/category controls, navigation/accessibility and responsive checks, fetching/data-model improvements, Contensis exploration |

Continue using small independent tasks and hints before worked examples. Prefer free tools and flag possible costs before adding hosting, paid services, APIs or database features. No paid extension is needed for Milestone 8 using existing data.

## Revised working roadmap — 22 December 2026

This supersedes the next-lesson order above. The learner wants a limited live-search preview on the homepage and a single full results page, accessible through both search and category tiles. The existing ServicesPage is that page; do not create a duplicate results route.

### Target user journeys

- Home: live matching service preview while typing, initially up to three cards (a configurable starting point).
- View all results: show the total number of matches and link to /services?q=... with the original search text safely URL-encoded. Proposed: submit/Enter from the homepage also navigates to the full results, rather than only scrolling.
- Category tile: /services?category=... opens the same results page with the relevant filter preselected.
- Full results: /services shows all services; /services?q=family&category=children-and-families combines text search and category. Filters update the URL, so refreshing, bookmarking and browser history retain meaningful state. Start with one category selection; multiple selections can be added if needed.
- Individual details: /services/:id remains planned, using the same cards and a stable ID.

### Active milestone sequence

| Milestone | Lesson sequence and observable result |
| --- | --- |
| 8 — Search preview and full results | Practise slice, full match count, safe URL construction, Link and useSearchParams; extract a shared pure text-matching helper so both pages use the same logic. The full page reads q and category, combines them, displays all matches and supports no-query browse-all. Reuse SearchResults and ServiceCard. |
| 9 — Results filters and sorting | Build labelled, keyboard-accessible category controls; update query parameters without discarding unrelated filters; add clear filters and result count; sort A–Z/Z–A; decide further filters based on real user needs and available data. Responsive filter layout and meaningful empty/invalid-category feedback. |
| 10 — Individual service pages | Dynamic route /services/:id, useParams, stable ID comparison, loading/error/missing-record states, optional external website link; keep navigation back to results useful. |
| 11 — Pagination and scale | Learn pagination after combined filters and sorting; assess whether to move filtering/paging into Supabase before growing the catalogue beyond the API's returned dataset. Evaluate indexes and request patterns only when needed. |
| 12 — Accessibility and responsive review | Consolidate keyboard, focus, route announcements, live regions, contrast, small-screen and browser history tests; accessibility is practised throughout. |
| 13 — Content management and administration | Agree data requirements, safe editorial permissions, and content workflow before building administration or adding fields. |
| 14 — Contensis transfer | Map reusable React skills to the actual work platform, its content types, Delivery API and routing/deployment conventions. |

Reuse existing App data fetching, HashRouter, HomePage, ServicesPage, SearchForm, SearchResults, CategoryGrid and ServiceCard. Do not rebuild a separate category results page or add a new database table simply for the preview. Keep filter logic reusable rather than duplicating it across pages. Initial preview and filters work on existing loaded records; location, age, eligibility and other filters are examples only until the underlying data is defined. No new paid package or service is required for milestones 8–10; assess limits and potential costs before expanding the data model or server-side search.

The actual React implementation is still a hands-on learner exercise. The revised roadmap is a plan, not a claim that these features already exist.

## Revised working roadmap — 23 December 2026

The historical catalogue import made minimising data transfer a priority. Search now belongs in Supabase, not in a client-side filter of the entire catalogue. The earlier slice and filter exercises remain useful JavaScript practice, not the target data architecture.

| Milestone | Current learning sequence |
| --- | --- |
| 8 — Search and efficient retrieval | Compact cards, three-record debounced homepage preview, exact total count, URL query hand-off, database-side search/category filtering, maximum 20 records per results request. Finish submit/Enter navigation, cancellation and network verification. |
| 9 — Filters and sorting | One unified results page, URL-backed category controls and clear/reset, combine q and category, then add verified filter dimensions as appropriate. Implement deterministic sorting and relevance ranking; a full-text match alone is not a relevance sort. |
| 10 — Service details | Query one service by stable ID; fetch optional longer content/contact fields only when requested. |
| 11 — Pagination and scale | Implement page/range controls on the database query, preserve filters and order, verify counts and bandwidth. Consider short server-returned excerpts, reuse/caching and whether exact counts remain appropriate at scale. |
| 12 — Accessibility and responsive review | Keyboard, screen-reader feedback, contrast, focus, narrow-width layouts, and semantic structure. |
| 13 — Administration | Safe editorial permissions, verification workflow and data quality; never treat inferred tags as verified eligibility. |
| 14 — Contensis transfer | Compare database/API retrieval with Contensis content types and Delivery API; transfer component and routing skills. |

Prioritise a visible demo-data notice before wider sharing, since historical service information may be out of date. All these lessons can use the existing services; do not enable paid features without checking costs first.

## 24 December — Reusability mini-lesson complete

The learner extracted a shared CategoryIcon component, rendered it across tiles and service cards, and approved 15 distinct database-driven category symbols. The code was deployed before changing the live database, with local lint, successful CI and all 15 mappings verified. Continue Milestone 8 verification and the demo-data notice, then Milestone 9 filters/sorting. A small optional logo demo with category-icon fallback is recorded in the backlog for later; it does not alter the current milestone sequence.

## 27 December — Responsive hero and performance mini-lessons complete

The learner implemented the chosen floating white panel with Flexbox, border shorthand, responsive heading typography and natural wrapping. Optimised the new photo with macOS sips, verified the build references the 407.81 kB JPEG rather than the original 2,943.91 kB asset, and pushed. The overall sequence is unchanged: complete Milestone 8 with the Search/Enter navigation challenge, historical-demo notice and regression/network verification, then start Milestone 9 filters and sorting. Broader responsive/accessibility regression and route-level code splitting remain later exercises.

## 27 December — Search navigation checkpoint; begin Milestone 9

SearchForm now uses useNavigate with the trimmed live query, and SearchPanel guards the all-results link using loading/error/count. The learner reported passing the specified navigation tests and pushed the source. The demo-data notice is deferred at the learner's request until wider sharing; remaining Milestone 8 regression and network checks are still recorded in progress. Start Milestone 9 by constructing an accessible responsive results layout with a roughly one-third filter sidebar and two-thirds results column on desktop, followed by URL-backed category filtering, clear/reset, counts, and sorting. Experiment with sticky controls once the base layout is stable; mobile starts with a natural single-column flow.
