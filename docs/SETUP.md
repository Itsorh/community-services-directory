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

The macOS versions above were verified locally. The Windows steps describe how to reproduce the setup and have not been run in this session.

## Supabase connection (16 December 2026)

The project now uses @supabase/supabase-js. npm ci installs the version recorded in package-lock.json. Create a file named .env.local beside package.json (not in src):

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Replace placeholders with the project's actual URL and publishable key. Restart Vite after changing environment variables. The VITE_ prefix exposes values to browser code: never use a secret or service_role key here. .env.local is ignored by the existing *.local rule. Verify with git check-ignore .env.local; recreate it separately on another machine. Database access is enforced by explicit grants and row-level security, not by hiding the publishable key.

The existing Supabase project contains categories and services. See [reference](REFERENCE.md) for schema and access notes. No production database credentials are recorded in these docs.
