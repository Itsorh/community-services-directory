
# Project progress

Last updated: 16 December 2026

## Overall progress

- Current working roadmap: Milestone 6 — Live database integration (implementation and learner testing complete; source commit pending)
- The original 14-item checklist below is retained as a historical roadmap, not a current completion percentage.
- Project status: In development

## Milestone 1 — Get a website running

**Status: Complete — 9 of 9 challenges (100%).**

| Challenge | Status | Evidence |
| --- | --- | --- |
| 1.1 — Project workspace | Complete | Project directory created and accessed through Terminal. |
| 1.2 — Development tools | Complete | Homebrew, Node.js, npm, Git and VS Code installed and verified. |
| 1.3 — Scaffold React | Complete | React application created using Vite and JavaScript. |
| 1.4 — Install dependencies | Complete | Project dependencies installed using npm. |
| 1.5 — Run the starter | Complete | Application successfully launched at localhost:5173. |
| 1.6 — Modify a React component | Complete | Browser title and visible homepage heading updated. |
| 1.7 — Establish the Git repository | Complete | Git initialised and .gitignore explored. |
| 1.8 — Establish project documentation | Complete | README and seven Markdown documentation files created. |
| 1.9 — Make the first Git commit | Complete | Initial commit created and verified. |

### GitHub integration

- [x] Create a private GitHub repository
- [x] Connect local repository to GitHub
- [x] Push initial commit
- [x] Verify remote connection
- [x] Verify clean working tree

Repository: https://github.com/Itsorh/community-services-directory

Initial commit: `acec768`

### Skills acquired

- Terminal navigation
- Absolute and relative file paths
- Homebrew package management
- Node.js and npm fundamentals
- Vite project creation
- ESLint fundamentals
- React project structure
- Introduction to JSX
- Hot Module Replacement (HMR)
- Git repositories, staging and commits
- Git ignore rules and wildcards
- GitHub remote repositories
- Markdown project documentation

## Milestone 2 — Make the website your own

**Status: In progress — 6 of 8 challenges (75%).**

- [x] 2.1 — Remove the Vite starter content
- [ ] 2.2 — Understand how React renders the application
- [x] 2.3 — Create a basic directory homepage
- [x] 2.4 — Explore JSX syntax
- [x] 2.5 — Establish global styles and colours
- [x] 2.6 — Create the first custom React component
- [x] 2.7 — Build a reusable header and footer
- [ ] 2.8 — Make the layout responsive

### Homepage styling checkpoint

Desktop homepage styling is complete. The learner reviewed their screenshot and chose wide, rounded category tiles with icons beside the labels. The page has a Derbyshire-branded header, a pale blue search panel and a full-width deep-purple footer. ESLint passed on 2 December 2026.

The mobile layout and explicit render-entry-point checks remain unverified. Header and footer have since been extracted; live search is implemented.

## Original milestone checklist (historical numbering)

- [x] 1. Get a website running
- [ ] 2. Make the website your own
- [x] 3. Create reusable service cards
- [x] 4. Populate the directory with service data
- [x] 5. Implement search functionality
- [ ] 6. Add interactive category filters
- [ ] 7. Create individual service pages
- [x] 8. Retrieve services from an API
- [ ] 9. Integrate a headless CMS
- [x] 10. Handle errors and loading states (services; categories remain a follow-up)
- [ ] 11. Improve accessibility and usability
- [ ] 12. Test and optimise the application
- [ ] 13. Publish the directory online
- [ ] 14. Complete an independent development challenge

## Next actions

1. Disable request blocking, verify normal operation and commit/push the local application changes.
2. Review category navigation/filtering: links exist but destination behaviour is not yet implemented.
3. Revisit responsive layout, input labelling, keyboard focus and category error handling.

## Blockers

No reported application blockers. Latest local source changes have not been independently inspected; tests are learner-reported.

## Documentation routine

At the end of each development session:

- Update completed challenges and milestone progress.
- Record new skills in LEARNING_LOG.md.
- Add useful commands and concepts to REFERENCE.md.
- Update BACKLOG.md where necessary.
- Identify the next practical challenge.
- Commit and push documentation and code changes to GitHub.

## Related documentation

- [Learning plan](LEARNING_PLAN.md)
- [Development setup](SETUP.md)
- [Learning log](LEARNING_LOG.md)
- [Technical reference](REFERENCE.md)
- [Development backlog](BACKLOG.md)
- [Pocket learning](POCKET_LEARNING.md)

## Current session milestones (working numbering)

- [x] Milestone 3 — Reusable components and live search foundations
- [x] Milestone 4 — Data modules, imports and exports
- [x] Milestone 5 — Supabase project, relational tables, seed data, read permissions, RLS and frontend client
- [ ] Milestone 6 — Live database integration (12 of 13 tasks including this documentation update; code push pending)

### Milestone 6 checklist

- [x] Retrieve live categories
- [x] Dynamically assign category icons
- [x] Retrieve live services
- [x] Retrieve related category data
- [x] Search live records
- [x] Update ServiceCard
- [x] Implement service loading state
- [x] Implement service error handling
- [x] Remove redundant static data
- [x] Functionality tests and ESLint (learner reported)
- [x] Simulated network failure and loading (learner observed loading then error)
- [x] Update learning documentation
- [ ] Commit and push local application changes

Do not confuse the current session numbering with the original 14-item roadmap. Responsive checks and category filters remain open.
