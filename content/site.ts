/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO CHANGE THE WEBSITE'S WORDS.
 *
 *  Everything a non-developer would want to change — headlines, service names,
 *  prices, contact details, testimonials — lives here. You do not need to touch
 *  any other file to update the site's content.
 *
 *  ⚠️  ITEMS MARKED `TODO:` ARE PLACEHOLDERS.
 *  They were written as reasonable defaults for a Bay Area bridal saree draping
 *  business, but they are NOT Kanaka's real details. Replace every TODO before
 *  the site goes live.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Kanaka Drapes",
  // The previous site used the spelling "sari" throughout ("Kanaka Drapes -
  // Traditional Sari Draping Services"), so that spelling is kept here for
  // brand continuity. Both spellings are covered in the SEO keywords.
  tagline: "Traditional sari draping in the San Francisco Bay Area",
  // Used for SEO, sitemap, and structured data. Update if the domain changes.
  url: "https://www.kanakadrapes.com",

  contact: {
    // TODO: replace with Kanaka's real business email
    email: "hello@kanakadrapes.com",
    // TODO: replace with real phone, or set to null to hide it everywhere
    phone: "(555) 555-5555",
    // TODO: replace with the real Instagram handle, or set to null to hide
    instagram: "kanakadrapes",
    // Shown as the service area. Kanaka travels to the client.
    serviceArea: "San Francisco Bay Area",
    cities: [
      "San Jose",
      "Fremont",
      "Sunnyvale",
      "Santa Clara",
      "Cupertino",
      "Pleasanton",
      "Dublin",
      "San Ramon",
      "Milpitas",
      "Mountain View",
    ],
  },

  hero: {
    heading: "Draped to be remembered",
    subheading:
      "Professional saree draping for brides and bridal parties across the Bay Area — pinned to hold beautifully from the first photo to the last dance.",
    primaryCta: { label: "Check your date", href: "/contact" },
    secondaryCta: { label: "See the portfolio", href: "/gallery" },
  },

  /**
   * The short value props under the hero.
   */
  highlights: [
    {
      title: "Bridal specialist",
      body: "Kanjivaram, Banarasi, and heavy silk drapes structured with internal pinning so the pleats and pallu stay exactly where they should — through the ceremony, the photos, and the reception.",
    },
    {
      title: "We come to you",
      body: "On-location draping at your home, hotel, or venue anywhere in the Bay Area. No rushing across town on the morning of your event.",
    },
    {
      title: "The whole party",
      body: "Mothers, sisters, aunts, and bridesmaids — group bookings are scheduled so everyone is ready together, without anyone waiting around half-draped.",
    },
  ],

  /**
   * TODO: confirm every service name, description, duration, and price with
   * Kanaka. Prices below are placeholders.
   *
   * Set `price` to null on any service that should read "Contact for pricing".
   */
  services: [
    {
      slug: "bridal",
      name: "Bridal draping",
      price: "TODO",
      duration: "45–60 min",
      description:
        "The full bridal drape. Heavy silk sarees pinned with structured internal support, pallu set for your specific ceremony, and a fitting consultation beforehand so there are no surprises on the day.",
      includes: [
        "Pre-event consultation and style selection",
        "Structured pinning built to last the full event",
        "Pallu and pleat setting for your ceremony type",
        "On-location, at your home or venue",
        "Touch-up guidance for the rest of the day",
      ],
      featured: true,
    },
    {
      slug: "bridal-party",
      name: "Bridal party & family",
      price: "TODO",
      duration: "15–25 min each",
      description:
        "Draping for mothers, sisters, aunts, and bridesmaids. Scheduled back-to-back so the whole party is photograph-ready at the same time.",
      includes: [
        "Per-person pricing, group rates available",
        "Coordinated timing around the bride's schedule",
        "Multiple drape styles across the party",
        "On-location",
      ],
      featured: false,
    },
    {
      slug: "events",
      name: "Receptions & events",
      price: "TODO",
      duration: "20–30 min",
      description:
        "Sangeet, reception, engagement, and festival draping. Lighter, more movement-friendly drapes for events where you'll actually be dancing.",
      includes: [
        "Style consultation",
        "Movement-friendly pinning",
        "On-location",
      ],
      featured: false,
    },
    {
      slug: "lessons",
      name: "Draping lessons",
      price: "TODO",
      duration: "60 min",
      description:
        "Learn to drape your own saree properly — pleating, pallu setting, and pinning that actually holds. One-on-one or small groups.",
      includes: [
        "Hands-on instruction with your own sarees",
        "Pleating and pinning technique",
        "One-on-one or small group",
      ],
      featured: false,
    },
  ],

  /**
   * The draping styles offered. Used on the services page.
   * TODO: confirm which styles Kanaka actually offers.
   */
  styles: [
    "Traditional South Indian (Madisar)",
    "Bengali",
    "Gujarati / Seedha Pallu",
    "Maharashtrian (Nauvari)",
    "Classic Nivi",
    "Butterfly / Cascade pallu",
    "Lehenga-style drape",
    "Mermaid / fishtail drape",
    "Dhoti-style drape",
    "Belted contemporary drape",
  ],

  about: {
    heading: "About Kanaka",
    // TODO: replace with Kanaka's real story — years of experience, where she
    // learned, what she loves about the work. This is the section brides read
    // most closely, and it should be in her own voice.
    body: [
      "Kanaka has been draping sarees for brides and their families across the Bay Area for years, working with everything from featherweight georgettes to heirloom Kanjivarams that have been in a family for generations.",
      "Her approach is simple: a drape should look effortless and hold like it was engineered. That means understanding how each fabric falls, where the weight sits, and how to pin a saree so it survives a full day of hugging relatives, sitting for a ceremony, and dancing at the reception.",
      "She works on location across the Bay Area, and treats every heirloom saree with the care it deserves.",
    ],
  },

  /**
   * TODO: replace with real testimonials from Kanaka's clients, with permission.
   * Real names and real weddings matter enormously for a bridal business.
   * Delete this array entirely if there are no real testimonials yet —
   * an empty array hides the section.
   */
  testimonials: [
    {
      quote:
        "She draped my Kanjivaram for the muhurtham and it did not move once all day. I did not have to think about my saree, which on a wedding day is worth everything.",
      author: "TODO — real client name",
      event: "TODO — e.g. Bridal, San Jose",
    },
    {
      quote:
        "Kanaka draped seven of us — my mother, my aunts, my sisters — and we were all ready on time and looked incredible. She is calm and fast and knows exactly what she is doing.",
      author: "TODO — real client name",
      event: "TODO — e.g. Bridal party, Fremont",
    },
    {
      quote:
        "I sent her a photo of the look I wanted and she recreated it exactly. The pleats were perfect in every single photograph.",
      author: "TODO — real client name",
      event: "TODO — e.g. Reception, Pleasanton",
    },
  ],

  faq: [
    {
      q: "How far in advance should I book?",
      a: "For bridal draping, three to six months ahead is ideal, especially for dates in peak wedding season. That said, it is always worth asking about shorter notice — dates do open up.",
    },
    {
      q: "Do you travel to the venue?",
      a: "Yes. All draping is done on location — your home, hotel, or venue — anywhere in the Bay Area. Travel beyond the immediate Bay Area can be arranged.",
    },
    {
      q: "What should I have ready before you arrive?",
      a: "Your saree, blouse, petticoat, and any jewellery you plan to wear with the drape. A full-length mirror and a little open floor space help. If you have a reference photo of the look you want, send it ahead of time.",
    },
    {
      q: "Can you drape a saree I have not worn before?",
      a: "Absolutely — that is most of the work. Heirloom and unworn sarees are welcome, and a pre-event consultation is recommended so there are no surprises on the day.",
    },
    {
      q: "How long does bridal draping take?",
      a: "Plan for 45 to 60 minutes for a full bridal drape, and 15 to 25 minutes per person for the bridal party.",
    },
    {
      // TODO: confirm the real cancellation / deposit policy.
      q: "Do you require a deposit?",
      a: "TODO — confirm Kanaka's deposit and cancellation policy and describe it here.",
    },
  ],

  /**
   * Gallery images.
   *
   * TODO: This is the single highest-impact thing to replace. For a visual
   * service business the portfolio *is* the pitch.
   *
   * To add photos:
   *   1. Put image files in `public/gallery/`
   *   2. Add an entry below with the filename, a short caption, and an `alt`
   *      description (used by screen readers and by Google).
   *
   * Use landscape or square images around 1600px wide. The site will handle
   * resizing and modern formats automatically.
   */
  gallery: [
    // Example of the shape each entry takes:
    // {
    //   src: "/gallery/bridal-kanjivaram-01.jpg",
    //   alt: "Bride in a red Kanjivaram saree with a gold zari border, pallu pleated over the left shoulder",
    //   caption: "Bridal Kanjivaram — San Jose",
    //   category: "Bridal",
    // },
  ] as GalleryImage[],
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
};

export type Service = (typeof site.services)[number];

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
