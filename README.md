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

Three things are filled in elsewhere:

- `lib/stories.ts` holds real stories of customers who agreed to be named.
- `lib/video.ts` names the product video and its captions in `public/assets`.
- `public/.well-known/security.txt` has an end date. Move it a year ahead before
  it passes.

## Languages

English pages have no prefix and Turkish pages start with `/tr`. Short texts are
in `lib/tr/texts.ts`, guides in `lib/tr`, and longer pages in `pages/tr`. The
type check and the tests fail when a translation is missing. After adding a page,
also add it to `public/sitemap.xml` and `lib/pictures.ts`.

Guides, how-to pages and glossary pages all have the shape in `lib/resources.ts`.
A new one only needs its text in both languages and its lines in the sitemap. The
`answer` is shown first on the page, so it has to make sense when quoted alone.

## Email tool

All contacts and what they agreed to are kept in one email tool, and not on this
site. The sign-up form stays hidden until the tool is connected.

1. Open an account with an email tool that accepts a normal HTML form, and turn on
   its confirmation email.
2. In the tool, make a text field for each of these: `consent`, `consent_text`,
   `consent_page`, `language`, `utm_source`, `utm_medium` and `utm_campaign`. Most
   tools drop what they have no field for.
3. Fill in `NEXT_PUBLIC_NEWSLETTER_FORM_URL` and
   `NEXT_PUBLIC_NEWSLETTER_UNSUBSCRIBE_URL`, and
   `NEXT_PUBLIC_NEWSLETTER_EMAIL_FIELD` when the tool does not call it `email`.
4. Build the site, sign up with your own address, and check that every field
   arrived.

Add people from elsewhere only when they agreed to the news, and note in
`consent_text` what they agreed to.

## Live chat

The chat uses Crisp. Nothing of Crisp is loaded until a visitor presses "Chat with
us", and the button stays hidden until the setting is filled in.

1. Open an account at Crisp and add this website.
2. Copy the Website ID from the settings of that website to
   `NEXT_PUBLIC_CRISP_WEBSITE_ID`, and build the site.
3. Set the hours when someone answers, so that nobody waits for a reply at night.

## Live numbers

The home page shows how many members our Discord has. The Worker asks Discord at
`/numbers`, at most about once an hour. The number stays hidden when Discord gives no
answer, for example because the invitation in `lib/site.ts` has expired, and also
with `npm run dev`, which runs without the Worker.

## Printed QR codes

`npm run print` draws the card, the flyer and the sticker. How to use them and count
the visits is in `docs/marketing/print.md`.

## Tell search engines about changes

`npm run indexnow` sends the addresses of new, changed and removed pages to
IndexNow, which passes them on to Bing and other search engines.

1. Think of a key of 8 to 128 letters and digits.
2. Give it to the Worker once: `npx wrangler secret put INDEXNOW_KEY`.
3. After each time the site goes online, run `npm run indexnow` with the same key
   in the environment setting `INDEXNOW_KEY`.

Without the setting nothing is sent. What was sent last is kept in
`.indexnow.json` on the computer that sent it.

## Home page experiment

Visitors see the first screen with only the "Explore" button, or with a button to
our Discord next to it. The test runs once `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` is set.

1. In Plausible, add the goals `Home Buttons Shown` and `Join Discord`, and the
   custom property `home_buttons`.
2. Let it run for at least two full weeks, until each version was shown a few
   hundred times. Do not stop early because one version is ahead.
3. For each version, divide `Join Discord` by `Home Buttons Shown`.
4. Put the name of the better version in `winner` in `lib/experiment.ts`.
   Everyone sees it from then on. Without a clear difference, keep `explore`.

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
