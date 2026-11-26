# Development backlog

Start with the remaining [Milestone 1 challenges](PROGRESS.md). These later exercises are proposals and can be tackled one at a time.

| Challenge | What to build | How to check it |
| --- | --- | --- |
| Model a service | Create a few fictional entries with a stable ID, name, category and short description. | Each entry has the fields the directory needs. |
| Render service cards | Pass one service into a `ServiceCard` component, then render the list with `.map()`. | Adding a sample entry produces one additional card. |
| Search by name | Connect a search input to React state and filter the sample data. | A partial match works regardless of capitalisation. Clearing the input restores the list. |
| Filter by category | Add a category control and a message for zero results. | Search and category filters work together and can be reset. |
| Improve access | Check headings, form labels, keyboard focus and the layout on a narrow screen. | A visitor can search and clear a filter using only the keyboard. |
| Explore CMS-backed data | Sketch the service fields an editor would maintain, then try reading sample JSON through the app. | Explain what belongs in the content store, what React renders and how the UI handles a failed fetch. |
