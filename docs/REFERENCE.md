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

Database icon values are strings. An iconMap maps these strings to imported Lucide components, e.g. `const iconMap = { Users, HandHeart, HeartPulse, CalendarDays }`. Pass `Icon={iconMap[category.icon]}` to CategoryTile and use `<Icon />` inside. Consider a fallback for unknown strings.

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
