# Community Services Directory

A hands-on React learning project for building a directory that helps people find local support and services. The React + Vite directory now has reusable components, live search and a Supabase-backed service and category catalogue. It supports client-side routing, category browsing, a fallback page, compact homepage search previews and a unified database-powered results page, with a shared category icon component and 15 distinct database-driven category icons.

## Live directory

[Open Derbyshire Directory](https://itsorh.github.io/community-services-directory/). GitHub Pages builds and deploys on pushes to `main`. See [Setup](docs/SETUP.md) for the deployment and Mac/Windows workflow.

**Demo only:** the catalogue contains historical, unverified listings. Do not rely on it as a current directory of support or service eligibility.

## Run locally

From the project folder, use the following commands. Open the local URL printed by Vite.

```sh
npm ci
npm run dev
```

Configure `.env.local` before starting the dev server. See [Setup](docs/SETUP.md) for macOS and Windows instructions and the versions used on the original Mac.

## Learning documents

| Document | What it covers |
| --- | --- |
| [Learning plan](docs/LEARNING_PLAN.md) | How we learn and where the project is headed |
| [Progress](docs/PROGRESS.md) | Milestones, evidence and next checks |
| [Backlog](docs/BACKLOG.md) | Future development challenges |
| [Learning log](docs/LEARNING_LOG.md) | Session discoveries and debugging |
| [Reference](docs/REFERENCE.md) | Commands, React, JavaScript and database examples |
| [Pocket learning](docs/POCKET_LEARNING.md) | Short practice exercises for iPhone |

## Original Vite starter notes

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
