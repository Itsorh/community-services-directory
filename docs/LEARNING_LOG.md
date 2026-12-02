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
