# jeffordway.com

Jeff Ordway's portfolio site.

**Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Resend for the contact form, hosted on Vercel. Content lives in this repo, so there's no CMS and no database.

## Run it

You need Node 22+ and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

The site runs without any setup. To send real contact form emails locally, copy `.env.example` to `.env.local` and fill in the Resend values.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Run the site locally |
| `pnpm build` | Production build |
| `pnpm test` | Jest tests (they also check every project file and image) |
| `pnpm typecheck` | TypeScript check |
| `pnpm lint` | ESLint |
| `pnpm email` | Preview the contact form email template on port 3001 |

GitHub Actions runs typecheck, lint, tests and build on every pull request. Vercel builds a preview for every branch and deploys `main` to production.

## Adding or editing a project

1. Put the images in `public/images/projects/<slug>/`. Resize to 2000px on the longest side first.
2. Copy any file in `content/projects/` to `content/projects/<slug>.md` and edit it. The top block sets the title, headline, date, hero image, skills and links. Below it, the write-up is in Markdown (`## Heading`, `**bold**`, `- bullet`).
3. Skills must exist in `src/content/skills.ts`. Add new ones there.
4. Run `pnpm test`. If something's wrong (a missing image, an unknown skill), it says which file and what to fix.

## Where things are

- `src/app/(site)/`: pages
- `src/app/api/contact/`: contact form endpoint (Resend, with a Vercel BotID spam check)
- `src/lib/content.ts`: reads project files
- `src/lib/site.ts`: site URL, nav links, social links, core values
- `src/components/`: UI pieces
- `AGENTS.md`: working rules for this repo
