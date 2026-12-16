# AGENTS.md

## Project overview

This repository is the React and Next.js project for the Web Interfaces course (DIW 26/27). It accumulates Labs 9, 10 and 11: a Next.js (App Router) app in TypeScript with Tailwind CSS, local pages (home, about, features, technologies, counter, input) and a DEISI Shop store that consumes the API at `https://deisishop.pw.deisi.ulusofona.pt`.

## Key conventions

- Keep the implementation simple and educational: follow the lab steps from the GitBook, no extra libraries beyond `swr` and the shadcn components already installed (`button`, `dialog`).
- Use Portuguese for the interface, labels, comments and user-facing errors.
- Use semantic HTML and accessible attributes (`label`, `alt`, `aria-*`, `role="alert"` for errors).
- Organise the code of each component with the comment sections from the Lab 9 GitBook: `A. Gestão de Estados`, `B. Fetch de Dados`, `C. Transformação/processamento de Dados`, `D. Funções utilitárias`, `E. Handlers`, `F. Efeitos`, `G. Renderização` (only the sections that are used).
- One folder per component in `components/<Nome>/<Nome>.tsx`; one folder per route in `app/<rota>/page.tsx`.
- Keep `RECEITA:` comments: they mark reusable patterns (fetch, useSWR, localStorage, useEffect) for exam consultation.
- Do not commit `.mcp.json` or `.claude/`; they are local tooling.

## File structure

- Routes: [app/](app/) (`/`, `/sobre`, `/caracteristicas`, `/tecnologias`, `/contador`, `/input`, `/produtos`, `/categorias`)
- Components: [components/](components/) (`components/ui/` holds the shadcn components)
- API helpers, interfaces and the localStorage hook: [lib/](lib/), [models/](models/), [hooks/](hooks/)
- Local data and logos: [app/data/tecnologias.json](app/data/tecnologias.json), [public/](public/)
- Project overview: [README.md](README.md)

## Decisions worth knowing

- `cacheComponents` and `partialPrefetching` are off in [next.config.ts](next.config.ts) so that `new Date()` in the layout and dynamic routes work as in the GitBook.
- API images use `unoptimized`: the Node server does not validate the API certificate chain, but browsers do.
- The API returns `price` as text and `image` as a relative path; convert with `Number()` and `urlImagem()` ([lib/deisishop.ts](lib/deisishop.ts)).
- `useLocalStorage` ([hooks/useLocalStorage.ts](hooks/useLocalStorage.ts)) follows the pattern from the classes: `useState` plus one `useEffect` that reads `localStorage` on load and another that saves it when the value changes. It carries an `eslint-disable` for `react-hooks/set-state-in-effect`, as does the search effect in `app/produtos/page.tsx` (Lab 11 GitBook). Both explain the reason in the comment.

## Validation

The CI workflow runs Prettier, ESLint and `next build` (which also type-checks). Locally:

```bash
npm run format:check
npm run lint
npm run build
```

Then check the pages in the browser with `npm run dev` (http://localhost:3000).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
