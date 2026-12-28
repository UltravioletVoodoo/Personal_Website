# Personal Website

A personal website for presenting and linking to my other web projects, built with Next.js, React, and CSS Modules.

It is hosted live [here](https://jonbezeau.dev/).

## Running Locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Your local instance should now be running at http://localhost:3000/.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
- `npm run format` formats the project with Prettier.
- `npm run format:check` checks formatting without writing changes.

## Project Structure

- `pages/` contains the Pages Router routes.
- `components/` contains reusable UI components.
- `data/` contains project content.
- `styles/` contains global CSS and CSS Modules.
- `public/` contains images, the resume, favicon, and other static files.
