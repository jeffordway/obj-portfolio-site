# jeffordway.com

Jeff Ordway's personal portfolio site. Jeff owns it personally (not a company).

## Working with Jeff

The same rules sit at the top of every one of Jeff's repos.

- Jeff is a beginner coder. Explain what you're doing in plain words, one step at a time.
- Lead with the answer and keep replies short. No em dashes.
- Say plainly what you tested and what you didn't. Never call something working unless you ran it.
- Ask before deleting files, changing hosting or environment settings, or pushing to `main`.
- Work on a branch. Run the typecheck and tests before pushing.
- Secrets live in `.env.local`, which is never committed. `.env.example` lists the names with no values.
- Quick experiments go in `~/Developer/_scratch`, not in this repo.

## Stack

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- Content lives in the repo: Markdown files for projects, a TypeScript file for skills. No CMS.
- Resend sends the contact form email.
- Hosted on Vercel. Vercel builds a preview for each pushed branch and deploys `main` to production.
- Package manager: pnpm

## Commands

- `pnpm dev`: run the site locally
- `pnpm test`: run the Jest tests
- `pnpm build`: production build. Run this before pushing.
- `pnpm typecheck`: check the TypeScript types
- `pnpm lint`: check the code with ESLint

GitHub Actions runs typecheck, lint, tests and build on every PR (`.github/workflows/ci.yml`). Dependabot opens weekly update PRs.

## Where things are

- `src/app/(site)/`: the pages (home, about, contact, project pages, privacy-policy, terms)
- `src/app/api/contact/`: contact form endpoint
- `content/projects/*.md`: one file per project. The settings block at the top (title, headline, date, hero image, skills, links, images) is checked by `src/lib/content.ts`, and a mistake stops the build with a clear message.
- `public/images/projects/<slug>/`: that project's images
- `src/content/skills.ts`: skills and skill categories
- `src/lib/content.ts`: reads the project files
- `src/components/layouts/HeroBackground.tsx`: the full-screen hero background (coded animation, video, or image)
- `src/lib/gridAnimation.ts`: the home page background, a grid with pulses of light, drawn on a canvas. `src/lib/meshAnimation.ts` is an alternative look.
- `src/components/ui/background/`: React wrappers for the animations, and the pause button
- `src/lib/site.ts`: navigation links, social links, core values

## Rules for this site

1. **The Privacy Policy must stay true.** If you add anything that collects data or sets cookies (analytics, a newsletter, ads, accounts), update `src/app/(site)/privacy-policy/page.tsx` in the same change. Right now the site sets no tracking cookies, so it needs no cookie banner.
2. **No debug or test API routes in production.** Never add an endpoint that shows environment values, echoes signatures, or skips a signature check.
3. **Secrets live in environment variables only.** Never commit `.env` files. Never use a `NEXT_PUBLIC_` name for a secret.
4. **Keep it fast.** No large media in the repo. Resize photos to 2000px at most (longest side) and save as JPEG around quality 80 before adding them. Next.js makes smaller copies for each screen.
5. **Motion must be pausable.** Any background that keeps moving needs the pause button (`BackgroundMotionToggle`) and must respect the reduced-motion setting.
6. **Only show work Jeff owns or has written permission to show.**
7. Comment code so a beginner can follow it.

## Cloud threads

This site has its own Claude Code Project, separate from OBJ Creative's apps.
It doesn't use the OBJ Creative design system. The project's instructions cover
how to hand work back and what needs Jeff's go-ahead.

- Builds and tests work without a `.env` file. All content is in the repo.
- Cloud threads don't have the `RESEND_API_KEY` secret. Test the contact form
  on the Vercel preview instead.
- The repo is public. Never commit keys, `.env` files, or personal data.
