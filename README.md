# bbdbar.com

Marketing site for **Blue Bird Mobile Dessert Bar**: a mobile coffee cart,
espresso bar and dessert caterer serving weddings, corporate events and private
parties across Boston and eastern Massachusetts.

## Stack

- Next.js (App Router), React, TypeScript
- Tailwind CSS v4 with `@tailwindcss/typography`
- Deployed on Vercel, with Vercel Analytics
- Booking inquiries through an embedded EventSage form (`components/EventSageForm.tsx`)

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Layout

| Path | What's there |
| --- | --- |
| `app/` | One folder per page (about, services, weddings, corporate, gallery, faq, inquire, blog). Page copy lives in these files. |
| `app/sitemap.ts`, `app/robots.ts` | Generated `sitemap.xml` and `robots.txt`. Add new top-level pages to the sitemap. |
| `content/blog/*.md` | Blog posts and recipes. Front matter: `title`, `date` (YYYY-MM-DD), `excerpt`. |
| `lib/blog.ts` | Reads and renders the Markdown posts. |
| `components/` | Nav, Footer, EventSage inquiry form. |
| `public/photos/<category>/` | Site photos. Blog images go in `public/photos/blog/<post-slug>/`. |
| `public/logos/` | Logo variants (`_HR` = high resolution, `_WHITE` = for dark backgrounds). |
| `vercel.json` | Redirects from the old site and domain. |

## Conventions

- Image filenames are lowercase with hyphens and no spaces (for example `bluebird-20-of-126-hero.jpg`).
- Before deleting an image, search for its path in `app/`, `components/` and `content/`.
