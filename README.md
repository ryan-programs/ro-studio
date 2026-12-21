# RO STUDIO

Website for RO STUDIO, an independent photography studio in Simi Valley, California, led by Ryan Orozco.

Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Resend, and deployed on Vercel.

## Editing the site

All words, photos and prices live in `src/content/`. Pages read from these files, so most changes never touch the layout.

| To change | Edit |
| --- | --- |
| Studio name, email, location, website address, social links | `src/content/site.ts` |
| Homepage text and photos | `src/content/home.ts` |
| Portfolio projects and their photos | `src/content/projects.ts` |
| Category names and cover photos | `src/content/categories.ts` |
| Services, prices, add-ons, booking terms | `src/content/services.ts` |
| About page biography | `src/content/about.ts` |

### Adding photos

1. Export a JPEG about 2,000–2,400 pixels on the long side (the site makes smaller versions automatically). Keep full-resolution files for prints only.
2. Put it in `public/images/<category>/`, with a lowercase, hyphenated name such as `beach-portrait.jpg`.
3. Add it to a project in `src/content/projects.ts` with its `src`, its `width` and `height` in pixels, and an `alt` description of what the photo shows.
4. To control how a photo is cropped, add `focus`, for example `focus: "40% 30%"` (left/right, then top/bottom).

A category appears on the site as soon as it has at least one project with real photos. Sample projects stay hidden while `SHOW_SAMPLES` in `projects.ts` is `false`.

## Contact form

Inquiries are validated on the server, protected against spam (hidden field, minimum fill time, per-visitor rate limit) and sent through Resend. The thank-you page only shows after a successful send.

Environment variables are listed in `.env.example`. Only `RESEND_API_KEY` is required. Inquiries are sent from `inquiries@simivalleyphotos.com` (the domain is verified in Resend) to the studio email in `src/content/site.ts`, with the client's address as reply-to.

## Developing locally

```bash
npm install
cp .env.example .env.local   # add your Resend key to send real emails
npm run dev                  # http://localhost:3000
```

Without a key, local inquiries are printed in the terminal instead of being sent.

Before pushing: `npm run lint` and `npm run build`.

## Deploying on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New > Project**, import the repository and keep the detected Next.js settings.
3. Under **Environment Variables**, add `RESEND_API_KEY` (and the optional ones from `.env.example`).
4. Click **Deploy**. Every later push to `main` deploys automatically.
5. Optional: add a custom domain under **Settings > Domains**, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Design preview

`scripts/preview-export.sh` builds a single-file static snapshot of the site in `preview/` for sharing design reviews. It is for development only and is never deployed.
