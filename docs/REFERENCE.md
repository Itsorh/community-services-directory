# Project reference

Run the project commands from the folder containing `package.json`. They work in macOS Terminal and Windows PowerShell.

| Command | What it does |
| --- | --- |
| `node --version`, `npm --version`, `git --version`, `code --version` | Show installed tool versions. |
| `npm ls --depth=0` | Lists the installed top-level project packages. |
| `npm create vite@latest community-services-directory` | Starts the scaffold wizard for a new project. Choose React and JavaScript to practise from scratch. |
| `npm install` | Installs dependencies and can update the lockfile as needed. |
| `npm ci` | Installs dependencies from the existing lockfile and fails if it disagrees with the manifest. |
| `npm install lucide-react` | Adds the React icon package used by the category tiles. Run it from the project folder. |
| `npm run dev` | Starts Vite’s development server. Use Ctrl+C to stop it. |
| `npm run lint` | Runs the project’s ESLint checks. |
| `npm run build` | Creates the production build in `dist/`. |
| `npm run preview` | Serves a local preview of the production build. Run the build first. |
| `git init` | Creates a local repository. This has already been done on the original Mac. |
| `git status` | Shows the branch, untracked files and which changes are staged. |
| `git add -- path/to/file` | Selects a file’s current changes for the next commit. Replace the example path. |
| `git diff --cached` | Shows the changes selected for the next commit. |
| `git commit -m "Start community services directory"` | Records the staged changes in local history. |
| `git log -1 --oneline` | Shows the latest commit in one line. |

The **working tree** is the set of files you work on. The **staging area** holds the changes you choose to include in your next **commit**, a snapshot in the **repository’s** history. A **remote** is another repository, typically hosted on a service like GitHub.

## Patterns in this project’s `.gitignore`

| Pattern | What it matches |
| --- | --- |
| `logs`, `*.log`, `npm-debug.log*` and similar rules | Log directories, files ending in `.log` and package-manager debug logs |
| `node_modules`, `dist`, `dist-ssr` | Installed dependencies and generated build output |
| `*.local` | Files ending in `.local` |
| `.vscode/*`, `!.vscode/extensions.json` | VS Code settings under that folder, with an exception for the project’s extension recommendations |
| `.idea`, `.DS_Store` | JetBrains IDE settings and macOS Finder metadata |
| `*.suo`, `*.ntvs*`, `*.njsproj`, `*.sln` | Visual Studio settings, tooling, project and solution files |
| `*.sw?` | Editor swap files such as `.swp` and `.swo` |

## First commit practice

1. Read `git status` and open the files you expect to include. Git can also list ignored files with `git status --short --ignored`.
2. Stage the intended files by path. For example, `git add -- README.md docs/` stages the docs. Review and stage the intended starter files too, including `package-lock.json` and `.gitignore`.
3. Run `git status` and `git diff --cached` to check the selection. If you staged a file by accident on this first commit, `git rm --cached -- path/to/file` removes it from staging and keeps the working file.
4. Make the commit yourself, then run `git log -1 --oneline` and `git status` to verify what happened.

## React and JavaScript: 16 December 2026

| Concept | Meaning / example |
| --- | --- |
| Component / prop | Reusable UI function; `<ServiceCard service={service} />` passes a record. |
| Named export | `export const categories = []`; import with braces. |
| Default export | `export default services`; import without braces. |
| Array map | Creates a new array by transforming each entry; stable key={service.id} identifies rendered siblings. |
| Array filter | Returns entries that satisfy a predicate. |
| Array length | Number of entries; not a Boolean property. |
| && / logical AND | Both conditions must be truthy to reach the right operand. |
| Logical OR | Two vertical bars; evaluates the second operand if the first is falsy. |
| ! / logical NOT | Converts to Boolean and reverses it. |
| === / !== | Strict equality / inequality. |
| ?. | Optional chaining; returns undefined if the preceding value is nullish. |
| ?? | Fallback only for null or undefined. |
| Truthy / falsy | Nonempty strings and arrays (even []) are truthy; '', false, 0, null, undefined and NaN are falsy. |
| Destructuring | `const { data, error } = response`; alias with `{ data: records }`. |
| Promise | Pending, fulfilled or rejected; await pauses the async function. |
| useState | Stores state and schedules a render when its setter updates it. |
| useEffect | Synchronises with external systems after rendering; [] means initial mount (development Strict Mode may repeat it), [query] depends on query, omitted array means every committed render. |

### Supabase client and data flow

Install with `npm install --save-exact @supabase/supabase-js`; commit package.json and package-lock.json. The client module at src/lib/supabase.js:

```jsx
import { createClient } from '@supabase/supabase-js'
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
export const supabase = createClient(supabaseUrl, supabaseKey)
```

The project uses two relational tables:

- categories: id (bigint identity primary key), name, slug (unique), icon (text).
- services: id (bigint identity primary key), category_id (foreign key to categories.id, delete restrict), name, description, optional website, published (Boolean default false), created_at (timestamptz default now()).
- A category can have many services. The four initial categories are Children and families, Adult services, Health and wellbeing, Community activities. Four sample published services belong to Children and families.
- Explicit SELECT grants for anon and authenticated; no write grants for those roles; RLS enabled. Categories policy permits reads, services policy permits published=true. Grants control table access; RLS controls which rows are visible. Never expose secret or service_role keys in Vite.

SQL relationship example (read-only):

```sql
select s.name, c.name as category
from public.services s
join public.categories c on c.id = s.category_id;
```

### Fetch services and track state

Worked example based on the session, not a verbatim snapshot of the unpushed source:

```jsx
const [liveServices, setLiveServices] = useState([])
const [servicesLoading, setServicesLoading] = useState(true)
const [servicesError, setServicesError] = useState('')

useEffect(() => {
  async function getServices() {
    const { data, error } = await supabase
      .from('services')
      .select('*, categories(name, slug)')

    setServicesLoading(false)
    if (error) {
      console.error(error)
      setServicesError('Unable to load services. Please try again later.')
      return
    }
    setLiveServices(data)
  }
  getServices()
}, [])
```

Setting loading false after await handles both normal returned success and error. If the call throws, that line will not run; future improvement: try/catch/finally. The nested categories object is not the same as the old category string. Read it with service.categories?.name; a fallback for a card could be service.categories?.name ?? 'Uncategorised'.

```jsx
const searchTerm = query.trim().toLowerCase()
const matchingServices = liveServices.filter(service =>
  service.name.toLowerCase().includes(searchTerm) ||
  service.categories?.name?.toLowerCase().includes(searchTerm) ||
  service.description.toLowerCase().includes(searchTerm)
)
```

Database icon values are strings. The original approach passed a component reference through CategoryGrid. On 24 December this was refactored into a shared CategoryIcon that receives an icon name, maps it to an imported Lucide component and returns null for a missing mapping. See the reusable component example below.

### Conditional rendering and accessible feedback

```jsx
{servicesLoading && (
  <p role="status">Loading services...</p>
)}
{servicesError && (
  <p role="alert">{servicesError}</p>
)}
{!servicesLoading && !servicesError && matchingServices.length === 0 && (
  <p>No services match your search. Try a different word.</p>
)}
```

The no-results message requires all three conditions: not loading, no error and zero matches. An empty string is falsy, so !servicesError is true when no error is stored. For more robust announcements, test an always-mounted live region with assistive technology.

### Debugging and network tests

Use console.table to inspect arrays and console.error for technical errors. In Chrome DevTools Network > Fetch/XHR, refresh, find the services?select= request and right-click Block request URL (wording varies by Chrome version). Refresh and search: loading should precede the error, with no misleading no-results message. Unblock and restore normal throttling. Slow network throttling can also demonstrate loading. Run npm run lint and check normal searches, case insensitivity, clearing and no matches.

### Git synchronisation

Use git status, git diff and git diff --cached to review changes; never stage .env.local. Commit local code, then if documentation was committed remotely in the meantime, use git pull --rebase origin main and git push origin main. If a conflict appears, inspect it rather than force-pushing.

## 19–20 December — Components and routing

### Imports, props and scope

```jsx
// src/components/SearchResults.jsx
import ServiceCard from './ServiceCard' // same folder

// src/pages/HomePage.jsx
import SearchResults from '../components/SearchResults' // go up to src
```

A named export uses braces on import; a default export does not. Match filename case exactly (Linux CI is case-sensitive). A component declared as a function must return its JSX. Import reusable components directly; pass values/functions through props instead of shadowing imported component names in the function parameters.

```jsx
<SearchForm query={query} setQuery={setQuery} searchTerm={searchTerm} />
// Child receives:
function SearchForm({ query, setQuery, searchTerm }) {
  // input onChange={(event) => setQuery(event.target.value)}
}
```

Left of = is the prop name; right is a JavaScript expression in braces. Names may differ: matchingServices={filteredServices}. App owns query and its setter; child calls setter, App re-renders and passes updated values. Prop drilling is passing props through intermediary components. A missing or mistyped prop can yield undefined; an empty array is a defined value with length 0.

### Project layout

```text
src/
  main.jsx                # StrictMode + HashRouter
  App.jsx                 # state, fetching, header/main/routes/footer
  App.css
  index.css
  assets/
  lib/supabase.js
  components/             # Hero, SiteHeader, SiteFooter, SearchPanel, SearchForm,
                          # SearchResults, CategoryGrid, CategoryTile, ServiceCard
  pages/                  # HomePage, ServicesPage, NotFoundPage
```

### Router examples

```jsx
import { HashRouter } from 'react-router-dom'
// main.jsx, within StrictMode:
<HashRouter><App /></HashRouter>

// App.jsx (illustrative; retain real page props):
import { Routes, Route } from 'react-router-dom'
<Routes>
  <Route path="/" element={<HomePage />} />
  <Route path="/services" element={<ServicesPage />} />
  <Route path="*" element={<NotFoundPage />} />
</Routes>
```

Route paths are logical URL paths, not filenames. The wildcard is a client-side fallback, not an HTTP 404 status. One shared main landmark wraps the routes. For in-app links, use Link:

```jsx
import { Link } from 'react-router-dom'
<Link to={'/services?category=' + category.slug}>{category.name}</Link>
<Link to="/">Return to homepage</Link>
```

With HashRouter the URL becomes /community-services-directory/#/services?category=children-and-families. Vite's BASE_URL still matters for hosting/assets but is not added to Link destinations. BrowserRouter uses ordinary paths and typically needs server fallback routing; HashRouter suits this static host. Contensis React Base can have its own routing/SSR requirements.

### Find, filter and the ternary (historical client-side example)

In the earlier version of ServicesPage, liveServices, liveCategories, servicesLoading and servicesError came from App. These were superseded by the database-query approach below.

```jsx
const [searchParams] = useSearchParams()
const selectedCategory = searchParams.get('category')
const filteredServices = selectedCategory
  ? liveServices.filter(service =>
      service.categories?.slug === selectedCategory
    )
  : liveServices

const category = liveCategories.find(category =>
  category.slug === selectedCategory
)
```

Import useSearchParams from react-router-dom and call it inside the component, not at module scope. get returns a string or null when absent. filter returns an array of all matches; find returns one matching object or undefined. The ternary condition ? trueValue : falseValue chooses one value. Optional chaining prevents reading properties from a nullish category.

```jsx
<h1>{category?.name || 'Browse services'}</h1>
<SearchResults
  servicesLoading={servicesLoading}
  servicesError={servicesError}
  matchingServices={filteredServices}
/>
```

Current limitation: an unknown nonempty category slug produces zero matches and the generic heading; category-specific missing/loading feedback can be improved.

### Debugging reminders

- Cannot read properties of undefined (reading length/map/filter/find): trace the array prop from the owning component through every intermediate component.
- Invalid element type: check named/default exports, capitalisation and whether a parameter shadows an imported component.
- No routes matched location: check the logical path and route registration; the category query string is separate.
- Vite cannot resolve import: check relative path, file existence and casing. VS Code Problems shows lint/diagnostics; M means modified and U means untracked in Git.

## 22–23 December — Search architecture (supersedes the earlier full-array retrieval example)

### State, debounce and cleanup

```jsx
const [query, setQuery] = useState('')
const [debouncedQuery, setDebouncedQuery] = useState('')
useEffect(() => {
  const timer = setTimeout(() => setDebouncedQuery(query), 400)
  return () => clearTimeout(timer)
}, [query])
const searchTerm = debouncedQuery.trim().toLowerCase()
```

A controlled input still uses query. Only the database query waits. Check searchTerm.length >= 2, not searchTerm >= 2. Timer cleanup prevents every keystroke triggering its own request. In the separate request effect, create an AbortController after the minimum-length guard, chain .abortSignal(controller.signal), check controller.signal.aborted before updating state, and return () => controller.abort().

### Database queries and counts

```js
const { data, error, count } = await supabase
  .from('services')
  .select('id, name, description, categories(name, slug)', { count: 'exact' })
  .textSearch('search_document', searchTerm, {
    config: 'english', type: 'websearch'
  })
  .limit(3)
```

data.length is the number of returned records; count is the total matching the query. A limit is not a relevance ranking. The weighted full-text index supports matching; rank-based sorting is a separate database operation. Full descriptions still cross the network even if CSS/JS truncates display.

On ServicesPage, obtain searchParams before calling .get('q') or .get('category'). Start a query builder in let request; conditionally assign request = request.eq('categories.slug', selectedCategory) and request = request.textSearch(...). Select categories!inner(name, slug) for parent filtering through its related category. Await once, after the conditions, with .order('id').limit(20). Without q or category both conditions are skipped, so the first 20 published services are returned. Paging remains to be implemented. A query builder is not the returned data.

### Catalogue schema (demo import)

- categories: id, name, unique slug, icon.
- services: stable ID, category_id foreign key, name, description, optional website, published, created_at; plus unique source_reference, verification_status, postcode_district, search_keywords, generated search_document (tsvector).
- tags: id, kind, label; unique kind/label. Kinds include service_type, audience, accessibility and disability.
- service_tags: composite key (service_id, tag_id), evidence, verified. Inferred tags must not be treated as verified eligibility.
- Search uses English full-text matching with weighted name, keywords and description and a GIN index. Category and postcode indexes support retrieval. Anonymous/authenticated public access is read-only under grants/RLS; published services are visible. Staging, editorial source material and sample backups are in non-exposed directory_private.
- Imported 574 historical, unverified demo listings in 15 categories, 54 tags and 2,227 associations. Do not use as a verified current directory. No credentials or private source workbook belong in the repository.

### Verify efficiency rather than assume it

Open DevTools Network > Fetch/XHR. Refresh the homepage with an empty search, confirm categories load and there is no full-catalogue services request. Type a query quickly, pause, look for the text-search request and up to three rows in its response; compare count with the result list. Navigate via View all and a category tile and inspect up to 20 returned rows with appropriate q/category filters. Record the transferred sizes and number of requests. Cancellation prevents stale preview updates but cannot guarantee that a server has done no work. Review Supabase usage before enabling paid features.

## 24 December — Reusable icons and release order

A shortened example (the real map currently has 19 entries):

```jsx
import { Palette, Bike, Baby } from 'lucide-react'

const iconMap = { Palette, Bike, Baby }

export default function CategoryIcon({ name }) {
  const Icon = iconMap[name]
  if (!Icon) {
    return null
  }
  return <Icon className="category-icon" aria-hidden="true" />
}
```

Object property shorthand avoids repeating identical property and variable names. Module scope allows the constant to be created once when the module loads. A capitalised JSX tag resolves to a component; a lowercase tag is ordinarily a native element. A guard clause returns early rather than rendering an undefined icon. For untrusted arbitrary icon names, a future hardening step is to check Object.hasOwn(iconMap, name) before lookup to exclude inherited object properties.

- CategoryGrid passes icon={category.icon} to CategoryTile; CategoryTile renders <CategoryIcon name={icon} />.
- Preview query selects categories(name, slug, icon); full search selects categories!inner(name, slug, icon). This uses the existing relationship without another API request.
- ServiceCard renders <CategoryIcon name={service.categories?.icon} /> beside the service's title. Icons are decorative because the nearby text conveys the category/service meaning.
- Use display: flex, align-items: center and gap on .service-card-title to align the icon and text.
- A SQL UPDATE can match stable slugs against a VALUES relation instead of issuing 15 separate requests. RETURNING shows affected records. Verify the resulting mapping with a separate read-only SELECT.

```sql
UPDATE public.categories AS c
SET icon = v.icon
FROM (VALUES
  ('activities-arts-and-social-groups', 'Palette'),
  ('sport-and-physical-activity', 'Bike')
) AS v(slug, icon)
WHERE c.slug = v.slug
RETURNING c.name, c.icon;
```

This is a **two-row example only**; the actual approved update affected 15 categories. The complete applied mapping is below:

| Category slug | Lucide export |
| --- | --- |
| activities-arts-and-social-groups | Palette |
| sport-and-physical-activity | Bike |
| family-parenting-and-early-years | Baby |
| carers-and-caring-support | HeartHandshake |
| health-and-therapy | Stethoscope |
| mental-health-and-emotional-wellbeing | Brain |
| alcohol-drugs-and-addiction | LifeBuoy |
| disability-and-neurodivergence | Accessibility |
| care-and-independent-living | House |
| accessibility-equipment-and-transport | BusFront |
| money-food-and-essentials | Wallet |
| housing-and-homelessness | KeyRound |
| advice-rights-and-safety | MessagesSquare |
| education-skills-and-employment | GraduationCap |
| community-connections-and-volunteering | Handshake |

**Safe rollout:** deploy frontend support for both original and new identifiers first, verify GitHub Actions, then update data. Keep old identifiers until no consumers need them. When a push is rejected, inspect the remote changes and run git pull --rebase origin main if appropriate; do not force push. If a docs-only commit was made remotely and your working tree is clean, git pull --ff-only origin main keeps devices synchronised.

## 27 December — Responsive hero and optimising local images

### CSS layout and typography

- In row-direction flexbox, align-items controls the vertical/cross axis: flex-start (top), center (middle), flex-end (bottom). Add padding to create space within a background; margin creates space outside an element.
- A fixed min-width can prevent a narrow layout from reflowing. Let the header container shrink; don't force two lines at narrow screen widths or higher zoom levels.
- Border shorthand includes width, style and colour: `border-left: 8px solid #8d2e88;`. Without a border style, the default none means the border does not appear. box-sizing: border-box includes padding and border within the specified width.
- clamp(minimum, preferred, maximum) gives fluid type with bounds. Apply it to the heading so that its line boxes respond as well as its linked text.

```css
.site-title h1 {
  font-size: clamp(1.5rem, 1rem + 2vw, 2.5rem);
  line-height: 1.15;
  margin: 0;
}
.page-container-hero a {
  font-size: inherit;
  padding: 0;
}
```

An inline link's start padding can indent the first line but not subsequent fragments. Keep panel padding on the containing block. Verify the layout at 320/390/768/1440 CSS pixels, zoom to 200%, and check for horizontal scrolling and visible keyboard focus; repeat across the full application during the accessibility milestone.

### Resize and compress a photograph (macOS)

Run from the project root. These commands are built into macOS and do not require a new dependency.

```bash
sips -g pixelWidth -g pixelHeight src/assets/engin_akyurt-education-4520228.jpg
sips -Z 1920 -s format jpeg -s formatOptions 80 \
  src/assets/engin_akyurt-education-4520228.jpg \
  --out src/assets/hero-optimised.jpg
ls -lh src/assets/*.jpg
```

- -Z 1920 constrains the longest dimension and preserves the aspect ratio; formatOptions 80 specifies JPEG quality.
- --out writes a separate file; keep the original as a backup. The learner chose to keep the full-size source in Git for future use; this affects repository storage/clone size but does not bundle an unreferenced asset into the production build.
- Update the CSS background-image URL to the new filename, save, then run npm run build and inspect the actual dist asset names and sizes. A source file present in the repo is not necessarily bundled in the build.
- Compare the image quality in normal desktop/mobile layouts. The 27 December build produced 407.81 kB versus 2,943.91 kB before optimisation: (1 - 407.81 / 2943.91) × 100 ≈ 86.1% reduction. The result depends on image content and quality; there is no universal target file size. Verify real network performance separately.
- A Vite chunk-size warning is not a build failure. Distinguish minified JS size (501.15 kB here) from compressed transfer estimates (147.14 kB gzip). Later, measure and consider route-level lazy loading/code splitting instead of increasing the warning threshold to suppress it.
- Stage explicit files when only some local assets should be committed: git add src/App.css src/assets/hero-optimised.jpg. Review git status --short before committing. If an unused original was already tracked, preserve a backup and confirm references before removing it from the working tree; Git history retains old versions.

## 27 December — Programmatic navigation and compound JSX conditions

```jsx
import { useNavigate } from 'react-router-dom'

// Inside a component rendered within a router:
const navigate = useNavigate()

// In the form's onSubmit event:
event.preventDefault()
if (query.trim() !== '') {
  navigate(`/services?q=${encodeURIComponent(query.trim())}`)
}
```

- Link is appropriate for links the visitor can activate. useNavigate provides a navigation function for events like a form submission. Like other React hooks, call it unconditionally at the top level of the component.
- Use the raw controlled input for submit; the debounced value may still be stale. encodeURIComponent encodes reserved characters, e.g. an ampersand as %26 and a space as %20. ServicesPage uses useSearchParams to read decoded q.
- HashRouter stores the app route after #. The base pathname remains outside the hash; an ordinary HTML href can cause a full document load and change that pathname. Use Link for internal routes once those routes exist.
- The logical NOT operator ! reverses truthiness. The && operator evaluates its right-hand side only if the left side is truthy. Chain them to guard JSX:

```jsx
{!servicesLoading && !servicesError && totalResults > 0 && (
  <Link to={`/services?q=${encodeURIComponent(searchTerm)}`}>
    View all {totalResults} results
  </Link>
)}
```

Use a comparison such as totalResults > 0 to avoid rendering a bare 0. Verify loading, error, zero-result and successful-result conditions with a browser; full-results and stale-preview edge cases need further regression testing.
