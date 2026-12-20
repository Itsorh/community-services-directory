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
