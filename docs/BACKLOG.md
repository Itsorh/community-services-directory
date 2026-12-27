# Development backlog

Start with the [current next actions](PROGRESS.md#next-actions). The later exercises can be tackled one at a time.

| Challenge | What to build | How to check it |
| --- | --- | --- |
| Review the mobile homepage | Resize the styled page to 390px and 320px and adjust layout where needed. | Header, search and category tiles fit without clipping or horizontal scrolling. |
| Model a service | Create a few fictional entries with a stable ID, name, category and short description. | Each entry has the fields the directory needs. |
| Render service cards | Pass one service into a `ServiceCard` component, then render the list with `.map()`. | Adding a sample entry produces one additional card. |
| Search by name | Connect a search input to React state and filter the sample data. | A partial match works regardless of capitalisation. Clearing the input restores the list. |
| Filter by category | Add a category control and a message for zero results. | Search and category filters work together and can be reset. |
| Improve access | Check headings, form labels, keyboard focus and the layout on a narrow screen. | A visitor can search and clear a filter using only the keyboard. |
| Explore CMS-backed data | Sketch the service fields an editor would maintain, then try reading sample JSON through the app. | Explain what belongs in the content store, what React renders and how the UI handles a failed fetch. |

## Historical priorities — 16 December 2026

Local service modelling, cards and live search have been implemented; the earlier table is retained for reference.

| Challenge | Success check |
| --- | --- |
| Category navigation and filtering | Category links actually show the matching services; search and category filters combine and reset. |
| Individual service pages | A stable identifier opens the correct service and supports refresh/deep links. |
| More robust fetching | Category loading and error feedback; thrown exceptions handled; consider cleanup and retries. |
| Accessibility and responsive review | Explicit search label, visible keyboard focus, robust live announcements, no overflow at 320px/390px. |
| Content management | Compare Supabase database/API with Contensis editorial workflows; keep secrets server-side. |
| Deployment and independent challenge | Reproduce setup on Windows, build, deploy and independently implement a feature. |


## Historical priorities — 20 December 2026

| Priority | Success check |
| --- | --- |
| Next: individual service pages | Dynamic route /services/:id, useParams, stable ID comparison, loading/error/missing record and optional website; refresh/deep link works. |
| Production verification | Complete the remaining Milestone 7 browser and lint checks in PROGRESS.md. |
| Shared search/category controls | Filter and reset together; neutral results headings and empty messages for category browsing. |
| Navigation | Implement Menu, home links and page titles; test keyboard and screen-reader route changes. |
| Accessibility and responsive design | Test 320px/390px, visible focus and announcements; check semantic landmarks and image/text contrast. |
| More robust data handling | Category loading/error state, unknown slugs and icons, thrown errors and retry/cleanup. |
| Content management and scale | Review service contact fields, pagination and Contensis editorial workflow before implementation; warn about any potential charges first. |

## Current priorities — 22 December 2026

| Priority | Success check |
| --- | --- |
| Next: preview and full results | Limit homepage matches, show total and link to encoded query; reuse ServicesPage for both search and category entry points. |
| Shared text and category logic | Search result counts agree across pages; q and category compose and survive a refresh. |
| Interactive filters and sorting | Reflect URL state, clear/reset, A–Z sorting, meaningful result count and no matches. Start with existing categories; confirm further filter data requirements before adding fields. |
| Individual service details | Stable ID route, useParams, loading/error/missing record and optional website; access from either results view. |
| Pagination and scale | Combine filtering, sorting and pagination correctly; decide on server-side queries based on catalogue size and platform limits. |
| Accessibility, navigation and responsive design | Keyboard focus, route announcements, labelled filters, Menu, page titles and 320px/390px checks; test each feature as it is built. |
| Data and content management | Category error handling, data fields, authorised editorial workflows and Contensis transfer. Warn about costs before introducing new services. |

The design is inspired by familiar faceted search layouts, not a request to copy an existing website. Use our existing Derbyshire Directory design language.

## Current priorities — 23 December 2026

1. Category projection and ServiceCard description typos were corrected on 24 December. Add a prominent demo/unverified data notice and complete search regression/network checks.
2. Finish homepage submit/Enter behaviour, hide the all-results link during loading/error/no matches, confirm encoded queries and cancellation.
3. Build URL-backed category filters, clear/reset controls, combined search and category, then sorting/relevance. Add additional tag filters only with clear definitions and provenance; inferred tags do not verify eligibility.
4. Fetch individual service details by ID, then add server-side pagination for results beyond 20.
5. Investigate returning short excerpts instead of full descriptions for preview, category projection, count expense and caching; measure before adding complexity or cost.
6. Continue keyboard, focus, live announcements, narrow layout, error states, admin and Contensis transfer exercises.

## 24 December — Additional demo enhancement

| Priority | Success check |
| --- | --- |
| Optional service logos (later) | Add two or three fictional/demo-approved logos as local assets first; use the shared CategoryIcon when logo is absent or fails to load. Keep logo size consistent, avoid redundant alt text beside the service name, and verify both search-card variants. No upload/storage functionality yet. |
| Potential editorial logo upload | Only if needed after the prototype: choose approved storage/API, validate file type and size, authorise editor-only uploads, deletion and replacement, and review limits and possible charges before enabling. Production database, API, hosting and storage arrangements would be agreed with corporate IT. |
| Icon-map maintenance | Verify no records or other consumers need Users, HandHeart, HeartPulse or CalendarDays before removing these backward-compatible entries. |

## 27 December — Hero and image optimisation checkpoint

- Completed the floating-panel redesign, responsive typography and optimised JPEG build (learner-reported responsive checks; broader production accessibility regression remains open).
- Next hands-on lesson: make Search and Enter submit to /services?q=... with a safely encoded query. Preserve immediate previews, handle empty input and confirm browser refresh/back/forward and special characters. Add the historical-demo notice before wider sharing.
- The learner chose to retain the original education photo in Git for future creative use. Vite already uses the smaller JPEG; no original-photo cleanup is planned.
- Later optimisation: measure real cache/transfer and load metrics, consider alternative image formats or responsive variants and route-level code splitting for the existing chunk warning. No new package or paid feature is needed for the next lesson.

## 27 December — Start Milestone 9

The search-submit and conditional-link core features are complete (learner-reported browser checks; comprehensive regression remains open). The learner deferred the demo-data notice until wider sharing.

1. Build responsive filter/results layout using CSS Grid: desktop 1/3 + 2/3; stack in a logical order on mobile. Explore sticky sidebar/compact header once the static layout works, avoiding inaccessible nested scroll areas.
2. Use existing live categories to build labelled URL-backed controls; maintain q and category together, support clear/reset and accurate result counts.
3. Add reliable sort controls, then pagination; keep the database query efficient.
4. Follow up on footer routes and replace ordinary internal anchors with router links, plus the remaining cancellation and network checks.
