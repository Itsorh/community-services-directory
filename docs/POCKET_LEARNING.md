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
