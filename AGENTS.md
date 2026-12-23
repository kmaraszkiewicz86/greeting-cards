# Project guide

## Stack and layout

- This project serves interactive greeting cards using Vite, TypeScript, HTML, and CSS without a frontend framework.
- `src/main.ts` loads pages registered in `src/app/pages.ts`. `src/styles.css` contains shared styles.
- Keep each card in `src/app/pages/<occasion>/` with separate HTML, CSS, and TypeScript files.
- Store images and attachments in `src/assets/`. Use `src/assets/<occasion>/` for card-specific files.
- To add a card, export `mount(container: HTMLElement)` from its TypeScript entry and register its URL and lazy import in `src/app/pages.ts`.

## Code and documentation

- Follow **Responsive Web Design (RWD)** principles so every page works on desktops and phones.
- Use English for code, names, comments, and technical documentation. Keep card text in its intended language.
- Use camelCase for variables and functions, PascalCase for types and classes, and kebab-case for multiword file names.
- Document TypeScript functions and methods with full English JSDoc. Add a short English comment at calls to newly introduced methods explaining their purpose.
- Keep documentation brief and focused on setup, behavior, and decisions that affect contributors.

## Tests and deployment

- Use Vitest for small, deterministic unit tests. Put `*.test.ts` alongside the code and cover the main behavior and relevant edge cases.
- Use Node.js 24. Run `npm ci`, `npm test`, and `npm run build` to validate changes.
- GitHub Actions runs tests and builds the app before deploying `dist/` to Azure Static Web Apps. Failed tests block production and preview uploads.
- Use Git in read-only mode. Commands such as `git --no-optional-locks status`, `git diff`, and `git log` are allowed. Never stage, commit, push, create or switch branches, or open pull requests.
