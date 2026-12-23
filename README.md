# greeting-cards

A collection of interactive greeting cards built with Vite, TypeScript, HTML, and CSS.

## Available cards

- [`/christmas`](http://localhost:5173/christmas) — Christmas card with an animated gift, photo, and greeting.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/christmas`. Run `npm test` for unit tests, `npm run build` to generate `dist/`, and `npm run preview` to serve the production build locally.

GitHub Actions runs the tests and builds `dist/` before uploading it to Azure Static Web Apps. Pushes to `main` deploy to production. Pull requests from branches in this repository receive preview deployments.
