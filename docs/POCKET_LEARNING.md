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
