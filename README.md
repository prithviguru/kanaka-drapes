# Kanaka Drapes

Website for Kanaka Drapes — professional saree draping for brides and bridal
parties across the San Francisco Bay Area.

**Moving off Replit? Read [MIGRATION.md](./MIGRATION.md) first.** The domain is
the part that actually matters.

---

## ⚠️ The content is placeholder

The original Replit site could not be reached from the machine that built this
(the sandbox's network policy blocked the domain), so the copy here was written
as a sensible starting point — not from Amma's real site.

**Search the project for `TODO:` before going live.** Everything that needs
real information is marked. The important ones:

- Real email, phone, and Instagram handle
- Real prices for each service
- Amma's own words in the About section
- **Real photographs** — the portfolio is empty, and for a visual service
  business it is the single most important thing on the site
- Real testimonials, with permission and real names

---

## Editing the site

Almost everything a non-developer would want to change lives in one file:

```
content/site.ts
```

Headlines, services, prices, FAQ, testimonials, contact details, and the
service-area city list are all there. Change the words, save, and the site
updates — no other file needs touching.

### Adding portfolio photos

1. Put the image files in `public/gallery/`
2. Add an entry to the `gallery` array in `content/site.ts`:

```ts
{
  src: "/gallery/bridal-kanjivaram-01.jpg",
  alt: "Bride in a red Kanjivaram saree with a gold zari border, pallu pleated over the left shoulder",
  caption: "Bridal Kanjivaram — San Jose",
  category: "Bridal",
}
```

Use images around 1600px wide; Next.js handles resizing and modern formats
automatically. The `alt` text matters — it is what screen readers announce and
what Google reads.

If two or more categories are used, the portfolio page groups photos by
category automatically.

---

## Running it locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build
npm run typecheck  # TypeScript check
npm run lint       # lint
```

---

## How it is built

| | |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Language | TypeScript |
| Hosting | Vercel (see MIGRATION.md) |
| Enquiry email | Resend, via `app/api/inquiry/route.ts` |

### Structure

```
app/
  page.tsx              home
  services/page.tsx     services, styles, service area, FAQ
  gallery/page.tsx      portfolio
  about/page.tsx        about Kanaka
  contact/page.tsx      enquiry form
  api/inquiry/route.ts  receives the form, emails it on
  layout.tsx            shared shell, SEO metadata, structured data
  globals.css           design tokens — change the palette here
components/             reusable UI
content/site.ts         ← all the words
public/gallery/         ← all the photos
```

### The contact form

The form degrades safely. If email delivery is not configured, the API returns
`501` and the browser falls back to opening a pre-filled email in the visitor's
own mail app — so an enquiry is never silently dropped. Configuration
instructions are in [MIGRATION.md](./MIGRATION.md).

A hidden honeypot field filters basic spam bots.

### SEO

Per-page titles and descriptions, Open Graph tags, `sitemap.xml`, `robots.txt`,
and `LocalBusiness` structured data listing every city served are all set up.
After deploying, submit the sitemap to Google Search Console — see step 7 of
MIGRATION.md.
