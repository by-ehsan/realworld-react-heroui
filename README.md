# realworld-react-heroui

A React and TypeScript implementation of the RealWorld/Conduit frontend, built with HeroUI and a custom light/dark theme. The project connects to the RealWorld API and provides a focused social publishing experience for authentication, articles, profiles, comments, favorites, and follows.

## Demo

[Open the live demo](https://realworld-react-heroui.vercel.app/)

## Stack

- React 19 and React DOM 19
- TypeScript 7, Vite 8, and Tailwind CSS 4
- HeroUI React and HeroUI Styles 3
- React Router DOM 7
- Axios for API requests
- React Markdown for article rendering and previews
- Framer Motion and Lucide React for interaction and icons
- Yup for authentication form validation
- Oxlint for linting

## Prerequisites

- Node.js 22.x (`.nvmrc` pins the repository to `22.22.3`)
- npm `12.0.2` (the version declared by `packageManager` in `package.json`)
- Network access to the RealWorld API

The API base URL is currently defined in `src/api/api_routes.ts` as `https://api.realworld.show/api/`. The application does not read an API URL from an environment variable, so no runtime environment file is required.

## Run locally

From the repository root:

```bash
npm ci
npm run dev
```

Vite will print the local development URL, usually `http://localhost:5173/`.

## Quality and build commands

```bash
npm run lint    # Run Oxlint
npm test        # Run the native Node.js test runner
npm run build   # Type-check and create the production Vite build
npm run preview # Preview the production build locally
```

The unit tests use Node's built-in `node:test` runner, so no additional test dependency is required.

## Project map

```text
src/
├── app/         Routing, layouts, and authentication guards
├── api/         Axios client, interceptors, routes, and API services
├── components/  Shared application components and UI kit wrappers
├── features/    Authentication and light/dark theme state
├── pages/       Home, auth, articles, profiles, and settings screens
├── styles/      Tailwind and HeroUI theme tokens
└── utility/     Small shared utilities such as dates and storage
tests/           Node.js unit tests
public/          Static public assets
```

## References

- [RealWorld implementation expectations](https://docs.realworld.show/implementation-creation/expectations/)
- [RealWorld frontend features](https://docs.realworld.show/implementation-creation/features/)
- [RealWorld frontend routing](https://docs.realworld.show/specifications/frontend/routing/)
