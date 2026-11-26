# Learning log

## 26 November 2026 — First local React site

- **React and Vite.** React describes the interface through components. Vite runs the local development server and builds the app. Changing the `h1` inside `src/App.jsx` put “Community Services Directory” on the homepage. The browser tab title lives separately in `index.html`.
- **Git.** The first `git status` reported that the folder was outside a Git repository. Initialising Git gave the project a local repository. The next status showed files ready to be considered for the first commit.
- **Ignore rules.** `node_modules` can be recreated with npm. Logs, editor settings and `.DS_Store` are examples of files that usually stay local. `.idea` comes from JetBrains editors such as WebStorm. `*` matches zero or more characters, `?` matches one character within a path segment, and `!` introduces an exception.
- **Headless CMS.** Content editors can maintain service records in a CMS, while React controls how visitors see and use those records. The two can communicate through an API. The current starter is the place to practise React with local data first.

For a future entry, write the change you tried, what you observed, and one question or idea to follow up.
