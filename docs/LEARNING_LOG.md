# Learning log

## 26 November 2026 — First local React site

- **React and Vite.** React describes the interface through components. Vite runs the local development server and builds the app. Changing the `h1` inside `src/App.jsx` put “Community Services Directory” on the homepage. The browser tab title lives separately in `index.html`.
- **Git.** The first `git status` reported that the folder was outside a Git repository. Initialising Git gave the project a local repository. The next status showed files ready to be considered for the first commit.
- **Ignore rules.** `node_modules` can be recreated with npm. Logs, editor settings and `.DS_Store` are examples of files that usually stay local. `.idea` comes from JetBrains editors such as WebStorm. `*` matches zero or more characters, `?` matches one character within a path segment, and `!` introduces an exception.
- **Headless CMS.** Content editors can maintain service records in a CMS, while React controls how visitors see and use those records. The two can communicate through an API. The current starter is the place to practise React with local data first.

## 2 December 2026 — Styled the directory homepage

- **Page width.** Use a centred inner container to align the content. Full-width backgrounds belong on the outer section or footer. Putting the width cap on `main` stopped its search section stretching edge to edge.
- **Layout and spacing.** Flexbox arranged the header items. An auto inline-start margin pushed Menu to the right. The search section can grow as text wraps using padding and natural height. Margin gives separate elements room, and padding creates space inside a panel.
- **Design choices.** The finished desktop uses a white page, a pale blue search panel (`#D9EDF4`), a purple Search button, and a deep-purple footer (`#42153F`). The wide category tiles use amber, blue, green and raspberry borders, with purple Lucide icons beside their labels. Reviewing the real page led to keeping the wide tiles after exploring a square version.
- **Dependencies and the dev server.** npm needs to run in the directory containing `package.json`. Installing `lucide-react` there resolved Vite's missing import error.
- **Next check.** Try the actual homepage at 390px and 320px and see which elements need to wrap or stack.

For a future entry, write the change you tried, what you observed, and one question or idea to follow up.

## 16 December 2026 — Components, data and live database integration

- Revisited reusable SiteHeader, SiteFooter, CategoryTile and ServiceCard components, props and stable list keys. Extracted local service and category arrays into modules, practising default versus named exports and module scope.
- Created a dedicated Supabase project with categories and services tables. A service belongs to a category through a foreign key. Public visitors can read categories and published services only; RLS and explicit SELECT grants control access.
- Installed the pinned Supabase client and configured the URL and publishable key in ignored .env.local. Moved the client module to src/lib/supabase.js; fixed an undefined URL by checking environment configuration.
- Learned that an async function returns a Promise. Await pauses that function until the response arrives, not the whole interface. Destructuring extracts the response properties data and error; aliases use data: data1, not data1 alone.
- Used useEffect with an empty dependency array for initial data retrieval, and useState to store arrays. An effect without a dependency array runs after each committed render; [query] reruns when query changes. Development Strict Mode can repeat initial effects.
- Connected database icon strings to actual Lucide components using iconMap. Debugged undefined icons and used console.table to inspect names and mappings.
- Replaced static services with liveServices. Selected nested categories(name, slug) through the foreign key and updated filtering and ServiceCard to use the related category. Fixed a typo (date instead of data); the console's Array(0) prototype was not the returned array's length.
- Practised Boolean state (loading starts true), string state (error starts ''), array state (records start []), truthiness and logical NOT. Combined three conditions independently to prevent misleading no-results messages.
- Used role="status" for loading and role="alert" for error feedback. Removed unused static modules after checking references and combined React imports.
- Learner reported normal functionality tests and ESLint complete. Chrome DevTools request blocking demonstrated loading followed by the custom error message. Restore request blocking and verify normal operation before final commit.
- The current implementation handles returned API errors. A future refinement is try/catch/finally for thrown exceptions, cancellation/cleanup, category-specific loading/error feedback, and a permanently mounted live region for more robust screen-reader announcements.

See [technical reference](REFERENCE.md) for worked examples and [pocket learning](POCKET_LEARNING.md) for revision.

## 17–18 December — Deployment, devices and homepage design

- Switched GitHub Pages from publishing the source branch to a GitHub Actions build of Vite's dist folder. A raw /src/main.jsx request had produced a 404; the compiled deployment resolved this.
- Configured Vite's repository base, Actions variables for the Supabase URL/publishable key and imported logo assets rather than relying on root-relative source paths.
- Practised the Mac/Windows workflow: pull, npm ci, recreate ignored .env.local, restart Vite. Windows PATH refresh and the PowerShell npm.ps1 policy were separate issues; npm.cmd is an alternative. On macOS, angle brackets in npm's suggested command were placeholder notation, not characters to type.
- Improved homepage with a photo hero, white rounded text panel and integrated search input/icon/button. CSS property names use US spelling (background-color, box-sizing).
- Preserved live search and restored the JSX rendering matchingServices after accidentally removing it. The submit button prevents a reload and scrolls to results when a query exists.

## 19–20 December — Milestone 7

- Installed React Router (react-router-dom 7.18.8). Chose HashRouter for GitHub Pages; the hash route is client-side and avoids needing a server rewrite for a deep link. A future Contensis integration may use a different routing architecture; component, props and filtering skills transfer.
- Independently researched HashRouter and learned the distinction between an API's TypeScript function signature and using an imported JSX component.
- Extracted Hero, SearchForm, SearchResults and CategoryGrid; moved existing components into src/components and built HomePage in src/pages. Kept App's shared layout, state and fetches.
- Passed query and setQuery to SearchForm. Calling the setter in the child updates state owned by App. Passed all eight homepage props through HomePage (prop drilling). Missing or misspelled props caused undefined errors; importing a component is not the same as passing data.
- Removed accidentally destructured ServiceCard from SearchResults: it shadowed the imported component and caused an invalid element type error when matches rendered. CategoryTile is likewise imported directly where used.
- Fixed asset import after moving SiteHeader (../assets/logo.svg); fixed inconsistent SearchForm filename casing by renaming and reloading VS Code. Linux CI is case-sensitive.
- Defined / for HomePage and /services for ServicesPage. A URL path is not a component filename; a missing route produced a warning and only the shared layout rendered. Replaced category anchors with capitalised Link and its to attribute; removed the Vite base from router destinations.
- useSearchParams inside ServicesPage retrieves the category slug. Filtered liveServices by service.categories?.slug, reused SearchResults with matchingServices={filteredServices}, and used .find() on liveCategories for the display name. The missing category array prop initially caused a .find() error.
- Used a ternary to filter when a category exists or return the entire array otherwise. Added wildcard path * and NotFoundPage with a home link.
- Recognised a missing ServicesPage import from lint independently, corrected misspelled props, and reported working results.
- Verified on GitHub: milestone source commit f93b2ab and successful Pages workflow run #3. Next: individual service detail pages. Complete final lint and live-browser check list in PROGRESS.md.

## 22–23 December — Search previews, real demo data and bandwidth

- Extracted SearchPanel, wrapping SearchForm and SearchResults within one expanding bordered container. Shared a ServiceCard between compact and detailed contexts with a variant prop and template-literal CSS class. Compact text is shortened for display; this does not shorten the database payload.
- Practised slice(0, 3), array.length, default props and distinguishing a preview count from the full count. Passed totalResults through the component chain rather than counting only three returned rows. Put the count under the results heading and used a Link carrying q to the shared ServicesPage.
- Replaced the sample catalogue with approved historical demo data after reviewing categorisation. The import uses general service categories plus separate tags/provenance, rather than treating every entry as SEND-specific. Historical rows are published for demo purposes, not verified for current use.
- Learned why selecting specific columns is more efficient than select('*') for service records; a nested relation uses categories(name, slug).
- Built controlled input debounce with an effect, setTimeout and cleanup via clearTimeout. The input changes immediately; the query waits 400 ms, with a two-character minimum. Comparing a string directly to 2 is not the same as checking its length.
- Replaced client-side filtering with Supabase textSearch on an indexed search_document. Requested three preview rows and count: 'exact' so the total is independent of the limit. Full-text search matches words rather than arbitrary substrings; ranking is a separate lesson.
- Practised AbortController cleanup, its signal and avoiding state updates from an aborted request. Removed the initial all-services fetch and its unused state.
- Moved results state and API retrieval to ServicesPage. useSearchParams reads q and category; let request enables conditional query chaining before awaiting it. categories!inner and eq on categories.slug constrain the parent service records. The results are limited to 20 and ordered by ID.
- Debugged scope: data/error/count exist inside the asynchronous function where destructured, not outside it. Corrected setter spelling, quote placement, and state types; unused-variable lint identified unfinished connections.
- Next: verify bandwidth in Network, finish link/submit behaviour, add URL-backed filters, deterministic/relevant sorting and pagination.

- GitHub source commit 09af580 verified. Review identified two valid-JavaScript typos that lint may not detect: the category select column is (should be id) and service.descriotion (should be service.description). Correct locally and test before considering the milestone complete.

## 24 December — Reusability, category icons and backwards-compatible rollout

- Diagnosed earlier errors by reviewing the Git diff and running ESLint: CategoryTile was missing its Icon prop, ServiceCard attempted to map an undefined liveCategories prop, and iconMap was outside ServiceCard's scope. Corrected category projection is to id and the misspelt service.description property; fixed the preview-count margin selector using CSS specificity.
- Extracted CategoryIcon into src/components; moved iconMap to module scope since it does not depend on props/state. Destructure the name prop, look up the matching imported component, capitalise Icon for JSX and return null when the name is not in the map. The icon is decorative (aria-hidden) beside a readable label.
- Refactored category tiles to receive a lowercase icon string and delegate rendering to CategoryIcon. Extended both service projections (categories(name, slug, icon) and categories!inner(name, slug, icon)) and used service.categories?.icon inside the ServiceCard heading. Flexbox aligns the icon with the service name, including the compact preview.
- Practised object property shorthand (Palette: Palette becomes Palette). Expanded the map to 19 supported exports: the 15 approved symbols plus the original four. No new package required. Saved files before inspecting them; editor-buffer changes are not available to Git or the terminal until saved.
- Learner approved a distinct symbol for each of the 15 existing categories. Ran local ESLint successfully, committed the source, and encountered a non-fast-forward push because GitHub had one docs-only commit. Used git pull --rebase origin main, then git push; verified commit 564eb5d and successful Pages deployment.
- Deployment order matters: support both old and new icon names in the app before changing the live database. The assistant executed the approved slug-based UPDATE FROM VALUES via the Supabase connector after the deployment succeeded. The update returned all 15 categories; an independent SELECT verified 15/15 exact matches. No service data or other columns were modified. Learner reported the result works; comprehensive browser checks were not independently performed.
- Discussed a future optional logo for a service, with its category icon as fallback. Prototype with two or three demo assets first; any upload, storage or administration feature needs a cost and permission review. Corporate API/database/storage arrangements would be an IT decision.

## 27 December 2026 — Floating hero panel and asset optimisation

- Reviewed three desktop/mobile designs and chose the floating white panel over the photograph. Reused Hero and App.css; the CSS changes did not require a new React component.
- Practised the flexbox cross axis: with the default row direction, align-items: flex-end places the title at the bottom. Used padding-bottom for spacing inside the hero rather than margin that moves things outside it. Removed a hard 502px minimum width to allow narrower screens.
- Added a one-sided border using width, style and colour (the style is required because its default is none), a 12px corner radius and a 36rem maximum panel width. With border-box, padding and border are included in the width.
- Used clamp(1.5rem, 1rem + 2vw, 2.5rem) on the h1 itself, with a tighter 1.15 line-height and inherited font size on the link. Debugged a screenshot showing the first line offset: padding on an inline anchor can affect the start of the first fragment but not later lines. Reset its padding rather than adding further indentation. Let headings wrap naturally at narrow widths or zoom. Learner reported the responsive checks were sorted.
- The new source photo was 7490 × 4996 pixels (around 37.4 megapixels). Used the built-in macOS sips utility to constrain the longest dimension to 1920 pixels and export 80% quality JPEG to a new filename; retained the source rather than overwriting it. The original source is still tracked remotely; the learner chose to keep it for future use. This does not make the build bundle the original.
- First build still output the full-size JPEG because CSS had not yet been changed to reference hero-optimised.jpg. Corrected the reference and rebuilt; the output changed from 2,943.91 kB to 407.81 kB (86.1% reduction). Compared the image visually and the learner was happy. This is a measured asset-size reduction, not a measured page-load time.
- Vite warned about a 501.15 kB JavaScript chunk (147.14 kB gzip). A warning does not indicate a failed build; retain it as a future code-splitting/performance learning task rather than hiding it. Local build completed, source commit cf91c19 verified. No new dependencies or paid services.
- Next: use React Router to submit the homepage query to the existing ServicesPage without losing the live preview; test the encoded URL and complete the outstanding demo-data and search checks before the next milestone.

## 27 December — Search form navigation and compound conditions

- Learned the difference between declarative Link navigation and programmatic useNavigate in an event handler. Keep event.preventDefault() to stop the browser's ordinary form submission and use the raw controlled query instead of the delayed searchTerm. Trim and encode it before navigating to the existing ServicesPage. This preserves immediate submission even before the 400 ms preview debounce completes.
- Used ! (logical NOT), > 0 and && to express three conditions for showing View all results: not loading, no error, at least one result. JSX conditional rendering requires a final && before its parenthesised element. A boolean comparison prevents an accidental numeric 0 appearing in JSX.
- Verified by learner report: rapid Enter, special characters (health%20%26%20wellbeing), empty search, no matches, reload and browser Back. The unexpected privacy-policy segment came from testing ordinary footer links with Vite's fallback and HashRouter, not an encoding error. Fix the footer routes and Link components later.
- Verified source commit c001ac9. Learner requested no demonstration notice for this private exercise; defer the work until wider sharing. Comprehensive network and query regression checks remain open.
- Next: learn responsive CSS Grid, build the one-third/two-thirds filter/results layout, then connect category and sorting controls to existing query parameters.
