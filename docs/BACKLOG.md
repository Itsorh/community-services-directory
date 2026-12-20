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


## Current priorities — 20 December 2026

| Priority | Success check |
| --- | --- |
| Next: individual service pages | Dynamic route /services/:id, useParams, stable ID comparison, loading/error/missing record and optional website; refresh/deep link works. |
| Production verification | Complete the remaining Milestone 7 browser and lint checks in PROGRESS.md. |
| Shared search/category controls | Filter and reset together; neutral results headings and empty messages for category browsing. |
| Navigation | Implement Menu, home links and page titles; test keyboard and screen-reader route changes. |
| Accessibility and responsive design | Test 320px/390px, visible focus and announcements; check semantic landmarks and image/text contrast. |
| More robust data handling | Category loading/error state, unknown slugs and icons, thrown errors and retry/cleanup. |
| Content management and scale | Review service contact fields, pagination and Contensis editorial workflow before implementation; warn about any potential charges first. |
