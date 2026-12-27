
# Project progress

Last updated: 27 December 2026

## Overall progress

- Current working roadmap: Milestone 9 — Interactive filters and sorting (starting; Milestone 8 core feature checkpoint reached, residual verification tracked below)
- The original 14-item checklist below is retained as a historical roadmap, not a current completion percentage.
- Project status: In development

## Milestone 1 — Get a website running

**Status: Complete — 9 of 9 challenges (100%).**

| Challenge | Status | Evidence |
| --- | --- | --- |
| 1.1 — Project workspace | Complete | Project directory created and accessed through Terminal. |
| 1.2 — Development tools | Complete | Homebrew, Node.js, npm, Git and VS Code installed and verified. |
| 1.3 — Scaffold React | Complete | React application created using Vite and JavaScript. |
| 1.4 — Install dependencies | Complete | Project dependencies installed using npm. |
| 1.5 — Run the starter | Complete | Application successfully launched at localhost:5173. |
| 1.6 — Modify a React component | Complete | Browser title and visible homepage heading updated. |
| 1.7 — Establish the Git repository | Complete | Git initialised and .gitignore explored. |
| 1.8 — Establish project documentation | Complete | README and seven Markdown documentation files created. |
| 1.9 — Make the first Git commit | Complete | Initial commit created and verified. |

### GitHub integration

- [x] Create a private GitHub repository
- [x] Connect local repository to GitHub
- [x] Push initial commit
- [x] Verify remote connection
- [x] Verify clean working tree

Repository: https://github.com/Itsorh/community-services-directory

Initial commit: `acec768`

### Skills acquired

- Terminal navigation
- Absolute and relative file paths
- Homebrew package management
- Node.js and npm fundamentals
- Vite project creation
- ESLint fundamentals
- React project structure
- Introduction to JSX
- Hot Module Replacement (HMR)
- Git repositories, staging and commits
- Git ignore rules and wildcards
- GitHub remote repositories
- Markdown project documentation

## Milestone 2 — Make the website your own

**Status: In progress — 6 of 8 challenges (75%).**

- [x] 2.1 — Remove the Vite starter content
- [ ] 2.2 — Understand how React renders the application
- [x] 2.3 — Create a basic directory homepage
- [x] 2.4 — Explore JSX syntax
- [x] 2.5 — Establish global styles and colours
- [x] 2.6 — Create the first custom React component
- [x] 2.7 — Build a reusable header and footer
- [ ] 2.8 — Make the layout responsive

### Homepage styling checkpoint

Desktop homepage styling is complete. The learner reviewed their screenshot and chose wide, rounded category tiles with icons beside the labels. The page has a Derbyshire-branded header, a pale blue search panel and a full-width deep-purple footer. ESLint passed on 2 December 2026.

The mobile layout and explicit render-entry-point checks remain unverified. Header and footer have since been extracted; live search is implemented.

## Original milestone checklist (historical numbering)

- [x] 1. Get a website running
- [ ] 2. Make the website your own
- [x] 3. Create reusable service cards
- [x] 4. Populate the directory with service data
- [x] 5. Implement search functionality
- [x] 6. Add interactive category filters (category navigation; combined filters remain a follow-up)
- [ ] 7. Create individual service pages
- [x] 8. Retrieve services from an API
- [ ] 9. Integrate a headless CMS
- [x] 10. Handle errors and loading states (services; categories remain a follow-up)
- [ ] 11. Improve accessibility and usability
- [ ] 12. Test and optimise the application
- [x] 13. Publish the directory online
- [ ] 14. Complete an independent development challenge

## Next actions

1. Pull this documentation update before starting the next session.
2. Complete any remaining production browser checks below.
3. Start Milestone 9: responsive two-column results layout, URL-backed category controls and sorting. Remaining Milestone 8 network/regression checks remain open; learner deferred the demo-data notice until wider sharing. See LEARNING_PLAN.md.
4. Revisit responsive layout, keyboard focus, route-change announcements and category error handling.

## Blockers

The category projection and service description typos identified on 23 December have been corrected. The learner reported the new icons work, and local lint and GitHub Pages deployment passed. The historical catalogue still needs a visible demo notice before wider use; full search regression, network and accessibility checks remain open.

## Documentation routine

At the end of each development session:

- Update completed challenges and milestone progress.
- Record new skills in LEARNING_LOG.md.
- Add useful commands and concepts to REFERENCE.md.
- Update BACKLOG.md where necessary.
- Identify the next practical challenge.
- Commit and push documentation and code changes to GitHub.

## Related documentation

- [Learning plan](LEARNING_PLAN.md)
- [Development setup](SETUP.md)
- [Learning log](LEARNING_LOG.md)
- [Technical reference](REFERENCE.md)
- [Development backlog](BACKLOG.md)
- [Pocket learning](POCKET_LEARNING.md)

## Current session milestones (working numbering)

- [x] Milestone 3 — Reusable components and live search foundations
- [x] Milestone 4 — Data modules, imports and exports
- [x] Milestone 5 — Supabase project, relational tables, seed data, read permissions, RLS and frontend client
- [x] Milestone 6 — Live database integration
- [x] Milestone 6.5 — GitHub Pages deployment and cross-platform workflow
- [x] Milestone 7 — Routing and category browsing (core implementation complete)
- [x] Milestone 8 — Homepage search preview and full results page (core feature checkpoint; remaining regression checks below)
- [ ] Milestone 9 — Interactive filters and sorting
- [ ] Milestone 10 — Individual service pages

### Milestone 6 checklist

- [x] Retrieve live categories
- [x] Dynamically assign category icons
- [x] Retrieve live services
- [x] Retrieve related category data
- [x] Search live records
- [x] Update ServiceCard
- [x] Implement service loading state
- [x] Implement service error handling
- [x] Remove redundant static data
- [x] Functionality tests and ESLint (learner reported)
- [x] Simulated network failure and loading (learner observed loading then error)
- [x] Update learning documentation
- [x] Commit and push local application changes

Do not confuse the current session numbering with the original 14-item roadmap. Responsive checks and combined search/category filtering remain open.


### Milestone 6.5 — Deploy and work across devices (17–19 December)

- [x] Vite repository base and imported assets work on GitHub Pages.
- [x] GitHub Actions builds dist and deploys it on pushes to main.
- [x] Supply Supabase publishable client configuration through Actions repository variables.
- [x] Reproduce local setup on Windows and return to macOS using Git and npm ci.

### Milestone 7 — Routing and component architecture (19–20 December)

- [x] Install pinned react-router-dom 7.18.8 and wrap App with HashRouter.
- [x] Organise eight reusable components under src/components.
- [x] Compose HomePage from Hero, SearchForm, SearchResults and CategoryGrid.
- [x] Keep shared header/footer, state and data retrieval in App; pass props to pages.
- [x] Define / and /services routes; use Link for category navigation.
- [x] Read category with useSearchParams; filter by slug and reuse SearchResults.
- [x] Find the category's display name and handle browsing without a category.
- [x] Add wildcard NotFoundPage and home link.
- [x] Commit and push source: [f93b2ab](https://github.com/Itsorh/community-services-directory/commit/f93b2aba62701fed4083b6a9dff26fec90afe637).
- [x] Deployment workflow run [#3](https://github.com/Itsorh/community-services-directory/actions/runs/50682845810) completed successfully.
- [x] Record learning and update documentation.

The learner reported working category navigation, filtered results, browse-all and fallback implementation. The build succeeded in CI; the final separate local lint result was not reported.

#### Remaining verification

- [ ] Confirm final lint locally.
- [ ] Test live GitHub Pages home, search and category links, refreshing deep links, back/forward, and the wildcard page's home link.
- [ ] Review keyboard focus, screen-reader announcements on route changes and narrow layouts.

### Milestone 8 — Search preview and full results page (core implemented)

Scope revised 22 December after the learner described their intended directory experience. Milestone 7 remains complete, with manual verification still outstanding.

- [x] Compact homepage preview: at most three records and exact total count from Supabase.
- [x] Add View all N results link carrying URL-encoded q; test special characters in browser.
- [x] Make homepage submit/Enter navigate to the results page (uses raw input, trims and encodes it; empty submission stays on homepage).
- [x] Read q in existing ServicesPage using useSearchParams.
- [x] Search/filter in Supabase and combine q with the category parameter, limiting requests to 20 records.
- [ ] Verify search-only, category-only, combined, browse-all, zero-results, refresh and browser history.
- [x] Commit and push source: [09af580](https://github.com/Itsorh/community-services-directory/commit/09af580e10a1d28d66fa4eba4e6490c92e586701).
- [x] Confirm local lint and successful CI build/deploy for the current code (24 December, commit 564eb5d).
- [ ] Complete the remaining comprehensive browser and search regression checks.

Milestone 9 adds interactive category filtering, clearing, sorting and accessible responsive results layout. Milestone 10 retains the planned individual service detail page (dynamic route/useParams, existing data and appropriate feedback). 

#### Data migration and efficiency — 22–23 December

- [x] Replace four fictional sample records with 574 published historical demo listings, 15 categories and a tag model (54 tags, 2,227 associations).
- [x] Add searchable document/index and retain read-only public permissions and private staging.
- [x] Remove the global full-service download from App; request only categories on initial homepage load (fix projection typo below).
- [x] Debounce text for 400 ms and only query with at least two characters.
- [x] Abort obsolete homepage preview requests; distinguish results count from returned record count.
- [x] Move full results retrieval into ServicesPage; request at most 20 records, with selected columns.
- [ ] Measure actual request sizes in DevTools and verify no bulk services request on homepage refresh.
- [ ] Add full-results request cancellation and verify rapid navigation, empty searches and failed requests.
- [ ] Verify relevance ordering, safe link encoding, link visibility on zero/loading/error and accurate counts.
- [ ] Add pagination; currently only the first 20 matches can be displayed.
- [ ] Display historical/unverified demo notice before wider sharing (deferred by learner for the private learning exercise).

The database search matches words using PostgreSQL full-text search; it does not yet rank cards by relevance. Historical/inferred tags are not verified service eligibility. The record limits reduce row transfer; full descriptions are still returned to the browser and no measured bandwidth reduction is claimed.

- [x] Correct `select('is, name, slug, icon')` to `select('id, name, slug, icon')` and `service.descriotion` to `service.description`; use optional chaining before checking description length.
- [ ] Verify both card variants, all tile links and null-description handling, as part of the full browser regression checks.
- [ ] Show full-results count (currently only the compact count is rendered).

#### 24 December — Reusable category icons (completed mini-lesson)

- [x] Create CategoryIcon.jsx with a module-scoped icon map, object property shorthand, dynamic JSX component and guard clause.
- [x] Refactor CategoryGrid/CategoryTile to pass icon names rather than component references.
- [x] Select the related category icon in both preview and full-results Supabase queries; render it beside each service title.
- [x] Expand support to all 15 approved icons plus the four previous icon identifiers, with no new package.
- [x] Pass local ESLint; rebase over remote documentation commit; push [564eb5d](https://github.com/Itsorh/community-services-directory/commit/564eb5d71b10138b21cb08ef066bbe72b0ccee9b) and verify successful Pages deployment before updating the live data.
- [x] Update the icon column of 15 categories through Supabase using slug-based UPDATE FROM VALUES; independent read-only check verified all 15 match the approved mapping.
- [x] Learner reported the updated icons work.
- [ ] Keep the previous four mappings for compatibility for now; remove them only after checking no records or other consumers require them.

Next practical challenge: add the prominent historical-demo notice and finish search submit/Enter and URL-backed results behaviour. Optional logo assets and a category-icon fallback are a later demo enhancement, not implemented storage or upload functionality.

#### 27 December — Responsive floating hero and image optimisation (completed mini-lessons)

- [x] Adapt the existing Hero/App.css rather than creating another component: align-items: flex-end, 2rem bottom padding, remove the 502px hero minimum width.
- [x] Style the floating white panel with an 8px purple left border, 12px corners and a 36rem maximum width.
- [x] Move fluid typography onto the h1 with clamp(), line-height 1.15 and margin 0; inherit the font size and reset link padding to resolve the first-line indentation.
- [x] Learner reported satisfactory responsive/zoom and keyboard-focus checks after testing and refining the panel. Broader page and route accessibility regression remains pending; this is not an independently verified accessibility audit.
- [x] Resize the 7490 × 4996 JPEG using macOS sips, preserving aspect ratio and the original source locally. Use the separate optimised asset in CSS.
- [x] Verify local production output: image reduced from 2,943.91 kB to 407.81 kB (86.1% smaller, around 2.54 MB saved for an uncached image request). Vite build passed; its existing 501.15 kB minified JS chunk triggers a non-blocking 500 kB warning.
- [x] Commit and push source; verified [cf91c19](https://github.com/Itsorh/community-services-directory/commit/cf91c19c148c919cb1a5f0e51b0ecb9773d1d4c2) and the updated CSS/asset on GitHub.
- [x] Verify successful source deployment for the hero change (GitHub Actions run #11).
- [ ] Independently verify representative responsive layouts during the broader regression pass. Local lint output for that session was not supplied separately.
- [x] Learner chose to keep the full-size original education photo for future use. It is tracked in GitHub but not included in the Vite production output; keeping it increases repository storage/clone size but not the current hero image transfer.
- [ ] Later: investigate code splitting and more efficient image formats/sizes after measuring real performance; do not change warning thresholds merely to hide the warning.

Next lesson: wire Search/Enter to the existing results route, including URL-encoded q and an appropriate empty-query behaviour; retain the immediate live preview. Add the demo-data notice before wider sharing. No new paid service or package is needed.

#### 27 December — Search submission and conditional preview link

- [x] Import useNavigate from react-router-dom and call the hook inside SearchForm before return.
- [x] Prevent default form submission, read raw query rather than delayed searchTerm, trim it, and navigate to /services?q=... using encodeURIComponent. Empty or whitespace-only submissions stay on the homepage.
- [x] Remove searchTerm from SearchForm's consumed props; the parent still passes an unnecessary searchTerm prop, a harmless cleanup opportunity.
- [x] Render the preview link only when !servicesLoading && !servicesError && totalResults > 0, inside the existing minimum-length condition.
- [x] Learner reported successful fast Enter, encoded ampersand/spaces, empty input, no matches, reload and Back tests. The encoded query example was health%20%26%20wellbeing. Do not equate these checks with complete search/network regression.
- [x] Verify source pushed: [c001ac9](https://github.com/Itsorh/community-services-directory/commit/c001ac9d87a094557a01a1b02ce1c9ddca78204e).
- [ ] Footer links currently use ordinary href paths rather than router Link. With HashRouter the pre-hash pathname can retain /privacy-policy on the development server; implement corresponding routes and links during the navigation lesson.
- [ ] Full-result cancellation, counts, stale preview edge cases, combined category/regression and network verification remain outstanding.
- [ ] Demo-data notice explicitly deferred by learner for the private learning exercise; revisit before wider sharing. No component was added.

### Milestone 9 — Responsive results layout, filters and sorting (starting)

- [ ] Establish the desktop two-column layout (roughly 1/3 filters, 2/3 results), with a single-column sensible reading order on mobile.
- [ ] Develop labelled category control(s) using existing category data and the query parameter already read in ServicesPage; preserve q.
- [ ] Clear/reset filters and show meaningful full-results count, loading/error and empty state.
- [ ] Implement deterministic A–Z/Z–A sorting; consider relevance ranking separately.
- [ ] Explore sticky compact header/filter behaviour without trapping scrolling or obscuring focus; check mobile reflow and keyboard access.
- [ ] Verify and document, then commit/push.

No new paid package or service is required. Build structural layout first, then wire the filters.
