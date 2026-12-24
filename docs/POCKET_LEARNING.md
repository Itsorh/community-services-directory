# Pocket learning

Short iPhone-friendly exercises. Answer in Notes or say your answer aloud. Each takes about two to five minutes.

1. **Trace a heading.** Picture the text in the page and the text on its browser tab. Which project file controls each one?
2. **Read a wildcard.** Write a `.gitignore` rule for every filename ending in `.tmp`. Which of `notes.tmp`, `notes.tmp.txt` and `notes.txt` would match?
3. **Explain a commit.** A friend has edited three files and wants to record just one. Describe what staging lets them do.
4. **Sketch a service card.** Pick a fictional service and list the fields you would pass to a React component as props.
5. **Explain a headless CMS.** Imagine a service changes its opening hours. What does an editor change and what does React display?

## Check your answers

- The page heading is in `src/App.jsx`. The tab title is in `index.html`.
- `*.tmp` matches `notes.tmp`.
- Stage the chosen file and review the staged changes before committing.
- A card might receive a name, category, short description and website.
- The editor changes the opening hours in the CMS. A connected React app reads and displays the updated content.

## 16 December revision — React and live data

Try one question at a time before reading the answers.

1. Which initial state fits each: a list of services, a loading flag, an error message?
2. What does !servicesLoading mean? What does !servicesError mean when the error is ''?
3. Write the three conditions needed to display a no-results message.
4. What is the difference between useEffect with [], [query] and no dependency array?
5. Why is await needed before setting loading false? Does it stop the entire app?
6. Extract data and error from a response. How would you rename data to records?
7. Why did service.category change to service.categories.name?
8. Why is a database icon string not itself a React component?
9. What is the difference between a foreign key, SELECT grant and RLS policy?
10. Why can a Vite publishable key be exposed but not a secret key?
11. How would you simulate a failed service request without taking the whole website offline?

### Answers

1. [], true, ''.
2. Not loading; no error message (empty string is falsy).
3. !servicesLoading && !servicesError && matchingServices.length === 0.
4. Initial mount (Strict Mode may repeat); when query changes; after every committed render.
5. Wait for the response; only the async function pauses.
6. const { data, error } = response; const { data: records, error } = response.
7. Supabase returns the related category object via the foreign key.
8. Map its name to an imported component using iconMap.
9. Relationship integrity, table-level permission, row-level visibility respectively.
10. Browser code is visible; grants and RLS enforce access. A secret key bypasses RLS and must stay server-side.
11. Block the services API URL in Chrome DevTools, refresh and search, then remove the block.

## 20 December revision — Components and routing

1. In query={query}, what does each side mean? Could the two names differ?
2. A child calls setQuery. Who owns the state?
3. Why import ServiceCard rather than include it as an unused prop of SearchResults?
4. From pages/HomePage.jsx, what path imports components/Hero.jsx?
5. Why might a capitalisation mismatch work on your Mac but fail in CI?
6. What do HashRouter, Routes, Route and Link each do?
7. In #/services?category=health, what is the route and what is the parameter?
8. What does searchParams.get('category') return when it is absent?
9. When would you use .find() rather than .filter()?
10. Read selectedCategory ? filteredArray : liveServices aloud.
11. Why might .length fail on a prop but work on []?
12. What does path="*" do? Does it send an HTTP 404?
13. After documentation is updated remotely, how do you sync your clean local copy?

### Answers

1. Prop name and value expression; yes.
2. App, where useState was declared.
3. An import makes the component available; a same-name prop can shadow it.
4. ../components/Hero.
5. Linux build filesystems are generally case-sensitive.
6. Track hash navigation; choose a match; define path/element; navigate without full reload.
7. /services and category=health.
8. null.
9. One category object versus an array of all matching services.
10. If a category exists use the filtered array; otherwise all services.
11. undefined has no length property; [] has length 0.
12. Match otherwise unmatched client routes; no.
13. git status, then git pull --ff-only origin main.

## 23 December revision — Efficient database search

1. Why does the input use query rather than debouncedQuery?
2. What does the cleanup return from the debounce effect?
3. A response has three rows but count 184. What does each number represent?
4. Does .limit(3) mean the three most relevant results?
5. Why use categories!inner for category filtering?
6. Why use let request for optional filters and await once after them?
7. Does shortening text in ServiceCard reduce database bandwidth?
8. Why abort an old search?
9. If 20 of 184 full results are displayed, what feature is still missing?

### Answers

1. Input reacts immediately; database retrieval waits for typing to pause.
2. A function that clears the old timeout.
3. Returned records and total matching records.
4. No; explicit ordering/ranking is needed.
5. It restricts parent records to matching joined categories.
6. Compose the conditional query before executing it.
7. No, the full description was already downloaded.
8. Avoid stale responses overwriting newer ones and reduce unnecessary transfer where possible.
9. Pagination.

## 24 December revision — Reusable components and compatibility

1. Why did we move the icon map out of CategoryGrid?
2. What does const iconMap = { Palette } mean?
3. Why capitalise Icon when rendering it in JSX?
4. What happens when a mapping is missing and the component returns null?
5. Why is service.categories?.icon different from service.categories.icon?
6. Why select icon through the existing category relationship?
7. Why deploy the React icon map before updating Supabase?
8. What does the WHERE clause do in UPDATE FROM VALUES?
9. What is the safe first command before coding on another machine when only documentation has changed remotely?

### Answers

1. Share the rendering logic between tiles and cards; avoid dependency on another component's local scope.
2. The property Palette has the value of the imported Palette component.
3. Uppercase identifies a React component, not a native element.
4. No icon is rendered; the parent label remains.
5. Optional chaining returns undefined instead of throwing if categories is null or undefined.
6. Retrieve the related icon with the service query; no extra request per service.
7. Both old and new database identifiers must be understood by the published frontend.
8. Match the intended existing row by stable slug; update only matching rows.
9. Check git status, then git pull --ff-only origin main if clean.
