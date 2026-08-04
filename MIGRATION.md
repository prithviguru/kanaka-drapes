# Moving Kanaka Drapes off Replit

The goal: nothing about this website depends on a DoorDash email address ever
again.

There are three separate things to move, and they are **not** equally
important:

| Asset | If lost | Priority |
| --- | --- | --- |
| **The domain** `kanakadrapes.com` | Catastrophic. Someone else can buy it. Every business card, Instagram link, and Google result breaks. | **Do this first** |
| **Hosting** (where the site runs) | Annoying. The site goes down until redeployed. | Second |
| **The Replit source code** | Minor. This repo already replaces it. Worth keeping as a backup. | Third |

Work top to bottom. Do **not** cancel the Replit subscription or close the
account until steps 1–4 are done and verified.

---

## Step 1 — Find out where the domain actually lives ⚠️ Most important

Everything else is replaceable. The domain is not.

1. Go to <https://lookup.icann.org> and search `kanakadrapes.com`.
2. Look at the **Registrar** field. It will say something like
   `Namecheap`, `GoDaddy`, `Google Domains / Squarespace`, or
   `OpenSRS` / `Gandi` (Replit resells through a partner registrar).
3. Look at the **Registrant Email** if it is shown.

Then match your situation:

### If the domain was bought through Replit

It is tied to the Replit account, which is tied to the DoorDash email. This is
the risk you were worried about, and it is real.

- In Replit, open the deployment's **Domains / Custom domain** settings and look
  for a transfer option, an **authorization code** (also called an EPP code or
  auth code), and an **unlock** toggle.
- Transfers are blocked for **60 days** after a domain is registered or after it
  was last transferred. If you are inside that window you cannot move it yet —
  do step 2 immediately instead, and set a calendar reminder.
- Transfer it to a registrar in your own name. **Cloudflare Registrar** is the
  recommendation: it sells domains at cost with no markup and includes WHOIS
  privacy free.
- A transfer takes up to **5 days**. The site keeps working the whole time.

### If the domain is at an external registrar (GoDaddy, Namecheap, etc.)

Much easier. You only need to confirm the login email is personal, not
`@doordash.com`. Log in and change the account email if it is the work one.

### Either way, once it is somewhere safe

- Turn on **auto-renew**. An expired domain is the most common way small
  businesses lose their web presence.
- Turn on **registrar lock** / transfer lock.
- Make sure the registrant email is one Amma or you will still read in five
  years — ideally a Gmail account that belongs to the business, not to a job.

---

## Step 2 — Immediate safety net (5 minutes, do it today)

Even before anything moves, change the Replit account's email from the
DoorDash address to a personal one:

**Replit → Account settings → Email → change → confirm from the new inbox.**

This alone removes the "I leave DoorDash and lose everything" failure mode,
and buys you time to do the rest properly. Do this even if you plan to delete
the Replit account next week — if you leave DoorDash unexpectedly, you lose
access to the confirmation email and recovery gets much harder.

Do the same for any other account tied to the business: Google Business
Profile, the Instagram recovery email, and whatever inbox enquiries go to.

---

## Step 3 — Back up the old Replit site

Even though this repo replaces it, keep a copy of the original — it has Amma's
real photos and wording in it.

In Replit, either:

- **Three-dot menu → Download as zip**, then unzip it and keep it somewhere
  safe (Google Drive, iCloud), **or**
- **Version control / Git pane → connect to GitHub** and push it to a branch
  such as `replit-original` in this repository.

The second option is better — it puts the backup somewhere that does not depend
on any single laptop.

**Before deleting anything from Replit, save:**

- [ ] All photographs at full resolution (these are the hardest to recreate)
- [ ] The exact wording of every page — especially Amma's own words about
      herself, and any real client testimonials
- [ ] Real pricing
- [ ] Any enquiries or messages the old site collected

---

## Step 4 — Deploy the new site

The site in this repository is a Next.js app. It deploys to Vercel's free tier
in about two minutes.

1. Go to <https://vercel.com/signup> and sign up **with a personal email**
   (or with the GitHub account that owns this repo).
2. **Add New → Project → Import** `prithviguru/kanaka-drapes`.
3. Vercel detects Next.js automatically. Press **Deploy** — no configuration
   needed.
4. You get a URL like `kanaka-drapes.vercel.app`. Check it on a phone.

Every push to the default branch now redeploys automatically. Pull requests get
their own preview URL, so changes can be reviewed before going live.

### Turn on enquiry emails

The contact form works without any setup — if email is not configured it opens
a pre-filled email in the visitor's own mail app, so no enquiry is lost. To have
enquiries delivered straight to Amma's inbox instead:

1. Sign up at <https://resend.com> (free tier is 3,000 emails/month, far more
   than this site needs) and verify `kanakadrapes.com` as a sending domain.
2. In **Vercel → Project → Settings → Environment Variables**, add:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the key from Resend |
   | `INQUIRY_FROM` | `Kanaka Drapes <hello@kanakadrapes.com>` (must be a verified sender) |
   | `INQUIRY_TO` | wherever Amma wants enquiries to land |

3. Redeploy. Send yourself a test enquiry and confirm it arrives.

---

## Step 5 — Point the domain at the new site

Only do this once the Vercel URL looks right on both desktop and phone.

1. In **Vercel → Project → Settings → Domains**, add both `kanakadrapes.com`
   and `www.kanakadrapes.com`.
2. Vercel shows you the DNS records to create. Typically:

   | Type | Name | Value |
   | --- | --- | --- |
   | `A` | `@` | `76.76.21.21` |
   | `CNAME` | `www` | `cname.vercel-dns.com` |

   Use whatever Vercel actually displays — these values change over time.
3. Add those records at your registrar, **replacing** the old records pointing
   at Replit.
4. DNS usually updates within an hour, occasionally up to 48. HTTPS is issued
   automatically once it resolves.

Verify: open `https://www.kanakadrapes.com` in a private window, on both a
laptop and a phone.

---

## Step 6 — Only now, decommission Replit

Once the domain resolves to the new site and enquiry emails are arriving:

1. Confirm the backup from step 3 exists and you can actually open it.
2. Delete the Replit deployment.
3. Cancel any Replit paid plan.
4. Keep the account itself for a month before deleting, just in case.

---

## Step 7 — The things people forget

- **Email address.** If `hello@kanakadrapes.com` is meant to work, it needs
  email hosting — the domain alone does not provide it. Cloudflare Email
  Routing forwards it to a Gmail account for free, which is plenty for a
  business this size.
- **Google Business Profile.** Free, and the single biggest source of local
  enquiries for a service business like this. Claim it at
  <https://business.google.com>, add the website, service area, and photos.
  Verify the account email is personal.
- **Google Search Console.** Add the site at
  <https://search.google.com/search-console> and submit
  `https://www.kanakadrapes.com/sitemap.xml` so Google indexes the new pages.
  Right now the business does not appear in search results for its own name.
- **Instagram bio link.** Update it if the URL changes.

---

## What only you can do

Everything below needs a login I do not have:

- [ ] Look up the registrar (step 1)
- [ ] Change the Replit account email to a personal one (step 2)
- [ ] Export the old site and its photographs from Replit (step 3)
- [ ] Create the Vercel account and deploy (step 4)
- [ ] Update DNS at the registrar (step 5)

Once you have the exported content and photos from step 3, hand them over and
the placeholder copy in `content/site.ts` can be replaced with Amma's real
words, prices, and portfolio.
