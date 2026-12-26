# ePassport NFT

The website of ePassport NFT: static pages made with Next.js and served by a
Cloudflare Worker.

## Commands

- `npm run dev` starts the site on your own computer.
- `npm run build` writes the pages to `out`.
- `npm test` runs the tests. Build first, so that the built pages are checked too.
- `npm run typecheck` checks the types.

## Settings

`.env.example` names every setting. They are read when the site is built, and a
feature stays hidden until its settings are filled in.

## Plan for the major dependency upgrades

Take one step at a time. After each step, run the type check, the build and the
tests, and look at the home page in light and dark theme. `npm outdated` shows
the current versions.

1. **Node types**: `@types/node` to the major version in `.nvmrc`. This only
   affects the type check.
2. **TypeScript**: `typescript` to the newest major version that the installed
   Next.js supports.
3. **Libraries that block React 19**: the installed `react-confetti` and
   `typewriter-effect` only accept React 18 or older. Upgrade `react-confetti`
   first. If `typewriter-effect` has no version for React 19, use its core
   without the React wrapper (`typewriter-effect/dist/core`) in
   `components/TypeWriterText`.
4. **React**: `react`, `react-dom` and `@types/react` together, to version 19.
   Next.js 17 will no longer support React 18, so do this before that upgrade.
5. **next-themes**: check the light and dark theme and the saved choice after it.
6. **Next.js**: `package.json` asks for `latest`, so a new major version can
   arrive without notice. Set it to the installed major version, and move to the
   next one only after step 4.
