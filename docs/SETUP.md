# Development setup

## Versions verified on the original Mac

Checked on 26 November 2026.

| Tool or package | Version |
| --- | --- |
| macOS | 27.2.1 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.54.0 (Apple Git-157) |
| VS Code | 1.148.0 (arm64) |
| React and React DOM | 19.3.1 |
| Vite | 8.4.0 |
| Vite React plugin | 6.3.0 |
| ESLint | 10.15.0 |

Tool versions come from their version commands. Package versions come from `npm ls --depth=0`. For the closest match on a new machine, use Node 26.13.1 and install from the existing `package-lock.json`.

## macOS

1. Use the existing Node.js, Git and VS Code installations, or install them if setting up another Mac.
2. Open the project folder through **File → Open Folder** in VS Code. Choose the folder containing `package.json`. Open **Terminal → New Terminal**.
3. For the original Mac, this also opens the folder from a terminal if the VS Code command is available.

   ```sh
   cd ~/Developer/community-services-directory
   code .
   ```

## Windows

1. Install Node.js and npm, Git for Windows, and VS Code. Open a fresh VS Code window after installation so the terminal picks up the updated PATH.
2. Copy the source project including `package-lock.json`, or clone it once a remote exists. Dependencies can be installed again on Windows.
3. Open the folder containing `package.json` in VS Code and select **Terminal → New Terminal**. PowerShell works for the commands below. If PowerShell blocks the npm script shim, run `npm.cmd` in place of `npm` or choose **Command Prompt** as the terminal profile.

## Install and run on either platform

```sh
node --version
npm --version
git --version
npm ci
npm run dev
```

Open the URL printed by Vite. Save a change to `src/App.jsx` and check the browser to practise the edit-and-refresh cycle. Use Ctrl+C to stop the server. See the [command reference](REFERENCE.md) for linting, building and working with Git.

The macOS versions above were verified locally in November. Windows setup and return to macOS were subsequently completed by the learner in December.

## Supabase connection (16 December 2026)

The project now uses @supabase/supabase-js. npm ci installs the version recorded in package-lock.json. Create a file named .env.local beside package.json (not in src):

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Replace placeholders with the project's actual URL and publishable key. Restart Vite after changing environment variables. The VITE_ prefix exposes values to browser code: never use a secret or service_role key here. .env.local is ignored by the existing *.local rule. Verify with git check-ignore .env.local; recreate it separately on another machine. Database access is enforced by explicit grants and row-level security, not by hiding the publishable key.

The existing Supabase project contains categories, services, tags and service_tags. The historical demo catalogue uses an indexed search_document column; use the existing project rather than recreating sample records. See the reference for schema notes. Database schema/data changes are separate from the frontend Git deployment. See [reference](REFERENCE.md) for schema and access notes. No production database credentials are recorded in these docs.


## GitHub Pages deployment (verified 20 December 2026)

Live URL: https://itsorh.github.io/community-services-directory/

- Settings → Pages: source GitHub Actions, not a raw source branch. The Vite build output is dist; do not commit dist or serve src/main.jsx directly.
- Vite base is the repository path (/community-services-directory/). Imported images are resolved by Vite.
- Settings → Secrets and variables → Actions → Variables: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY (public client configuration only; never a secret/service_role key).
- .github/workflows/deploy.yml triggers on main pushes or manual dispatch. It runs on Ubuntu with Node 26, npm ci, npm run build (with those variables), uploads dist and deploys to Pages. The current workflow does not run lint automatically.
- HashRouter handles logical paths after #; a category deep link looks like /community-services-directory/#/services?category=children-and-families. Don't add the repository prefix to React Router Link destinations.
- Check GitHub Actions for the deployment status, then visit the live URL. One successful deployment verified for milestone 7 (run #3; source f93b2ab). Docs-only pushes also trigger the existing workflow.
- No new paid service was added in this milestone; flag usage limits and possible charges before adding one.

## Moving between Mac and Windows

At the start of a session, from the project directory:

```sh
git status
git pull --ff-only origin main
npm ci
npm run dev
```

Pull only when your working tree is clean, or commit/reconcile your work first. Each device needs its own ignored .env.local; check it is beside package.json and restart Vite after edits. Use the exact localhost URL shown by Vite (the repository base may be present).

At the end:

```sh
npm run lint
npm run build
git status
git diff
git add .
git diff --cached
git commit -m "Describe the completed change"
git push origin main
```

Review all staged content; never commit .env.local, credentials or node_modules. If documentation has been committed remotely while you were working, reconcile the remote changes (e.g. git pull --rebase origin main after committing locally) and resolve conflicts before pushing; never force-push to fix a routine divergence.

### Troubleshooting

- Windows: node/npm not recognised after install — restart VS Code/terminal for updated PATH, verify node --version and npm --version. If PowerShell blocks npm.ps1, use npm.cmd.
- macOS: npm ci restores pinned versions across devices. npm funding notices are optional; fsevents is macOS-specific and install-script warnings should be reviewed before approving. Angle brackets in a command example denote placeholders.
- Supabase URL required — check the exact .env.local filename, variable spelling and restart Vite. Do not paste credentials into chat.
- Imports after moving components — use VS Code move support, but verify relative asset paths and exact filename case manually.
