/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO CHANGE THE WEBSITE'S WORDS.
 *
 *  Everything a non-developer would want to change — headlines, service names,
 *  prices, contact details — lives here. You do not need to touch any other
 *  file to update the site's content.
 *
 *  Copy marked ✅ was taken verbatim from the live Replit site.
 *  Copy marked `TODO:` still needs real information.
 *
 *  Note the voice: the existing site speaks in the first person singular
 *  ("I provide…", "my Fremont location"). That is Kanaka's own voice and it
 *  is kept throughout. Do not switch it to "we".
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Kanaka Drapes",
  // ✅ The live site spells it "sari", not "saree". Kept for brand continuity;
  // both spellings are covered in the SEO keywords.
  tagline: "Traditional sari draping for weddings and special occasions",
  url: "https://www.kanakadrapes.com",

  contact: {
    // TODO: the live /contact page has these — copy them across exactly.
    email: "hello@kanakadrapes.com",
    phone: null as string | null,
    instagram: "kanakadrapes", // ✅ instagram.com/kanakadrapes
    // ✅ The live site references "my Fremont location" for sari drop-off.
    baseCity: "Fremont",
    serviceArea: "San Francisco Bay Area",
    cities: [
      "Fremont",
      "San Jose",
      "Sunnyvale",
      "Santa Clara",
      "Cupertino",
      "Milpitas",
      "Pleasanton",
      "Dublin",
      "San Ramon",
      "Mountain View",
    ],
  },

  /**
   * The live site's header and footer both have a "Book Now" button that opens
   * an external booking tool in a new tab. The destination lives inside the
   * compiled JavaScript, so it could not be recovered.
   *
   * TODO: paste the real booking URL here (Calendly, Square, etc.).
   * While this is null, "Book Now" buttons are hidden and the contact form is
   * used instead — no dead buttons.
   */
  bookingUrl: null as string | null,

  hero: {
    // ✅ verbatim
    heading: "Elegant Sari Draping",
    headingAccent: "For Your Special Occasions",
    subheading:
      "I provide professional sari draping services for weddings, ceremonies, and all your special occasions with authentic Indian style.",
    primaryCta: { label: "View Services", href: "/services" },
    secondaryCta: { label: "Contact Me", href: "/contact" },
  },

  about: {
    // ✅ verbatim from the "Meet Kanaka" section on the home page
    heading: "Meet Kanaka",
    intro: "The artist behind every beautiful drape",
    subheading: "Passionate About Preserving Tradition",
    body: [
      "I'm dedicated to the art of traditional Indian sari draping, bringing years of experience and a passion for cultural authenticity to every client.",
      "Based in the Bay Area, I specialize in making you look and feel your absolute best for weddings, cultural events, and special occasions. Each drape is customized to your outfit, comfort, and the specific requirements of your event.",
    ],
    // TODO: the live site uses /images/kanaka_photo.jpg — export the original
    // from Replit at full resolution and drop it in public/images/.
    photo: "/images/kanaka_photo.jpg",
  },

  /**
   * ✅ The four-step "How It Works" section, verbatim.
   * These steps carry the real business terms: 50% deposit, $50 pickup fee,
   * $50 Bay Area travel fee.
   */
  howItWorks: {
    heading: "How It Works",
    intro: "Your journey to a perfectly draped sari is just a few steps away",
    steps: [
      {
        title: "Contact & Consultation",
        body: "Contact me via the form or phone number to discuss the services you're interested in and your specific requirements.",
      },
      {
        title: "Book & Deposit",
        body: "Pay a 50% deposit to secure your date in my calendar, ensuring I'm reserved exclusively for your event.",
      },
      {
        title: "Measurements",
        body: "I'll take measurements and arrange for sari drop-off at my Fremont location or pickup for an additional $50 fee.",
      },
      {
        title: "Draping Day",
        body: "On your event day, I'll arrive at the agreed location to provide the draping services. A $50 travel fee applies for the Bay Area.",
      },
    ],
  },

  closing: {
    // ✅ verbatim from the "Experience the Beauty of Tradition" section
    heading: "Experience the Beauty of Tradition",
    body: "At Kanaka Drapes, I blend traditional techniques with modern styles to create the perfect drape for your special occasion. Your sari will be draped elegantly and stay secure throughout your event, with each fold and pleat placed with care.",
    cta: "Book a Consultation",
  },

  /**
   * TODO: THIS IS THE BIG REMAINING GAP.
   *
   * The live /pricing page holds the real service list and prices. It could not
   * be read — only the home page was captured. Copy that page across here:
   * every service name, what it includes, and the price.
   *
   * Set `price` to null for anything that should read "Contact for pricing".
   */
  services: [
    {
      slug: "bridal",
      name: "Bridal draping",
      price: null as string | null,
      duration: null as string | null,
      description:
        "TODO: replace with the real description from the live /pricing page.",
      includes: [] as string[],
      featured: true,
    },
    {
      slug: "bridal-party",
      name: "Bridal party & family",
      price: null as string | null,
      duration: null as string | null,
      description:
        "TODO: replace with the real description from the live /pricing page.",
      includes: [] as string[],
      featured: false,
    },
    {
      slug: "events",
      name: "Events & ceremonies",
      price: null as string | null,
      duration: null as string | null,
      description:
        "TODO: replace with the real description from the live /pricing page.",
      includes: [] as string[],
      featured: false,
    },
  ],

  /**
   * ✅ Fees confirmed from the live "How It Works" section.
   */
  fees: [
    { label: "Deposit to secure your date", value: "50% of the total" },
    { label: "Sari pickup (instead of drop-off in Fremont)", value: "$50" },
    { label: "Travel within the Bay Area", value: "$50" },
  ],

  /**
   * TODO: copy the real terms across from the live /terms page.
   * Each entry becomes a section on the Terms page.
   */
  terms: [] as Array<{ heading: string; body: string[] }>,

  /**
   * The live site has no portfolio at all — which is the single biggest gap
   * for a business people choose with their eyes. This powers an optional
   * portfolio strip on the home page.
   *
   * Leave the array empty and the strip disappears entirely, so this costs
   * nothing until there are photos to show.
   *
   * To add photos: drop files in `public/gallery/` and list them here.
   */
  gallery: [] as GalleryImage[],
};

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type Service = (typeof site.services)[number];

/** ✅ Matches the live site's tabs and their order. */
export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
];
