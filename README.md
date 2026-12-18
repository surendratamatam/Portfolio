# Tamatam Surendra Babu – AI/ML Portfolio

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Edit your content
Everything (profile, skills, experience, projects, education, certifications, links) lives in **`src/data/portfolio.ts`**. No component edits needed.
- Leave `github` / `demo` / certificate `url` as `""` and the UI shows "coming soon" instead of a broken link.
- Add a real photo: put it in `public/images/` and set `person.photo` (e.g. `"/images/profile.jpg"`).
- Add project screenshots the same way via a project's `image` field.
- **Resume PDF:** put it at `public/resume/Surendra_Babu_Tamatam_Resume.pdf` (the Download button points there).
- GenAI showcase: change an item's `status` to `"completed"` and add its links once it is really built.

## Run locally
```bash
npm install
cp .env.example .env.local   # then edit
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run lint                 # type check
```

## Contact form setup (required before it works)
The form posts to `/api/contact`, which sends email through [Resend](https://resend.com).
1. Create a Resend account and API key.
2. Set in `.env.local` (and in Vercel project settings): `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
3. For production, verify your sending domain in Resend. `onboarding@resend.dev` works only for testing.

Until configured, the form validates input and shows "The contact form isn't configured yet."

## Deploy to Vercel (recommended)
1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project →** import the repo (framework auto-detected as Next.js).
3. Add the environment variables from `.env.example` (set `NEXT_PUBLIC_SITE_URL` to your final URL).
4. Deploy. Each push to `main` redeploys.

## Static hosting / GitHub Pages
The contact form needs a server route, so GitHub Pages cannot run it as-is. To use static hosting:
1. Add `output: "export"` and `images: { unoptimized: true }` (and `basePath: "/repo-name"` for project pages) to `next.config.ts`.
2. Delete `src/app/api` and replace the form's `fetch` with a hosted form service (Formspree, Web3Forms, etc.).
3. Remove `opengraph-image.tsx` (or replace it with a static image in `public/`), then `npm run build` and publish the `out/` folder.

## Structure
`src/app` (layout, page, 404, sitemap, robots, icon, OG image, API) · `src/components` · `src/data/portfolio.ts` · `src/lib`.
