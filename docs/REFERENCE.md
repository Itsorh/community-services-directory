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
