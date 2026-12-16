# Data Grid Explorer

Search, filter and sort 10,000 generated sessions using a windowed list of fixed-height rows.

## Run locally

Requires Node.js 18 or newer and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Checks

```sh
npm test
npm run build
```

## Implementation

- `app.ts` manages the browser interface and interactions.
- `core.ts` contains typed, independently tested logic.
- `style.css` provides responsive styles and visible keyboard focus.
- `tests.mjs` runs core tests with the Node.js test runner.

## Scope

The dataset is generated locally. The viewport renders only visible rows plus overscan.

This is an independent portfolio prototype.
