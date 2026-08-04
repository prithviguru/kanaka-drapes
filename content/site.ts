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
    /**
     * ⚠️  Kanaka publishes NO email address. The live contact page lists only
     * phone, service area, and hours — enquiries come in by phone, WhatsApp,
     * text, or her Google Form.
     *
     * This is deliberately left null. The contact form still reaches her
     * inbox: the destination is set privately via the INQUIRY_TO environment
     * variable on the host, so she gets email enquiries without publishing an
     * address for scrapers to harvest.
     *
     * Only set this if she actually wants an address shown publicly.
     */
    email: null as string | null,
    phone: "(510) 862-0586", // ✅ verbatim
    phoneNote: "WhatsApp and text messages welcome", // ✅ verbatim
    instagram: "kanakadrapes", // ✅ instagram.com/kanakadrapes
    // ✅ verbatim: "Monday - Saturday: 10AM - 7PM", "Sunday: By appointment only"
    hours: [
      { days: "Monday – Saturday", time: "10AM – 7PM" },
      { days: "Sunday", time: "By appointment only" },
    ],
    responseTime: "I will respond to your inquiry within 24 hours", // ✅ verbatim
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
   * ✅ Kanaka's Google Form. Every "Book Now" / "Book Service" button on the
   * live site opens this in a new tab.
   *
   * If this is ever set to null, those buttons fall back to the contact page
   * rather than going nowhere.
   */
  bookingUrl: "https://forms.gle/cQEFgWRaWMWsDRhT7" as string | null,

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
        // ⚠️ The live version of this step ended with "A $50 travel fee applies
        // for the Bay Area." That sentence is dropped here because it directly
        // contradicts Terms §9 ("Services within Bay Area city limits are
        // included in the package price") and the Services FAQ. The travel
        // terms are stated once, on the Services and Terms pages, so the site
        // no longer contradicts itself about money.
        // TODO: once Kanaka confirms which is correct, restore a single
        // consistent statement across all three pages.
        title: "Draping Day",
        body: "On your event day, I'll arrive at the agreed location to provide the draping services.",
      },
    ],
  },

  closing: {
    // ✅ verbatim from the "Experience the Beauty of Tradition" section
    heading: "Experience the Beauty of Tradition",
    body: "At Kanaka Drapes, I blend traditional techniques with modern styles to create the perfect drape for your special occasion. Your sari will be draped elegantly and stay secure throughout your event, with each fold and pleat placed with care.",
    cta: "Book a Consultation",
  },

  contactPage: {
    // ✅ verbatim
    heading: "Book Your",
    headingAccent: "Draping Session",
    intro:
      "Reach out to schedule your appointment or learn more about my sari draping service.",
    formCardTitle: "Book a consultation",
    formCardBody:
      "Fill out my consultation form to get started with your sari draping journey.",
    formCta: "Complete Consultation Form",
    infoCardTitle: "Contact Information",
  },

  servicesPage: {
    // ✅ verbatim
    heading: "My Draping",
    headingAccent: "Services",
    intro: "Choose the service that fits your occasion and style needs.",
    customNote: "Need a custom style?",
    customNoteLink: "Contact me",
    customNoteRest: "for personalized draping service.",
  },

  /**
   * ✅ All four services, prices, and bullet points verbatim from the live
   * /pricing page. Ordered as they appear there.
   */
  services: [
    {
      slug: "pre-pleating",
      name: "Pre-Pleating Only",
      price: "$50",
      description: "Basic preparation service for your sari.",
      includes: [
        "Professional Ironing",
        "Includes video of how to drape pre-pleated sari",
      ],
      cta: "Book Service",
      featured: false,
    },
    {
      slug: "bridal",
      name: "Bridal Draping",
      price: "$175",
      description:
        "Complete bridal look for your special day. Includes styling of dupattas and lehngas.",
      includes: [
        "Pre-Pleating Included",
        "Discounted pre-pleating & draping for bridesmaids & family members ($75 per additional sari)",
      ],
      cta: "Book Bridal",
      featured: true, // labelled "Most Popular" on the live site
    },
    {
      slug: "non-bridal",
      name: "Non-Bridal Draping",
      price: "$150",
      description: "Standard draping for any special occasion.",
      includes: ["Pre-Pleating Included", "$100 as Add-on to Bridal Service"],
      cta: "Book Draping",
      featured: false,
    },
    {
      slug: "nine-yard",
      name: "9-Yard Draping",
      price: "$200",
      description: "Traditional Madisar style draping service.",
      includes: [
        "Ironing Included",
        "Choose from Iyer, Iyengar, & Madhwa styles",
      ],
      cta: "Book 9-Yard",
      featured: false,
    },
  ],

  /**
   * ✅ verbatim from the live /pricing page.
   */
  faq: [
    {
      q: "How early should I book your services?",
      a: "For bridal draping, I recommend booking at least 8 weeks in advance. For other occasions, 4-6 weeks is recommended.",
    },
    {
      q: "Do you provide services at home?",
      a: "Yes, I offer at-home services within city limits. There may be a travel fee for locations further away.",
    },
    {
      q: "How long does the draping stay secure?",
      a: "My draping techniques are designed to last 6-8 hours with normal movement. I use special pins and techniques for extra security.",
    },
    {
      q: "Do I need to provide my own sari?",
      a: "Yes, you will need to provide your own sari, blouse, and inskirt.",
    },
  ],

  /**
   * ⚠️  UNRESOLVED CONTRADICTION — NEEDS KANAKA'S DECISION.
   *
   * The live site states the Bay Area travel fee three different ways:
   *
   *   Home / "How It Works":  "A $50 travel fee applies for the Bay Area."
   *   Services / FAQ:         "at-home services within city limits. There may
   *                            be a travel fee for locations further away."
   *   Terms / §9 Travel:      "Services within Bay Area city limits are
   *                            included in the package price."
   *
   * Two of the three say Bay Area travel is included; only the home page says
   * a flat $50. The Terms page is followed here because it is the most formal
   * statement, is the most recently updated (March 2025), and is the document
   * a client would rely on in a dispute.
   *
   * TODO: confirm with Kanaka which is correct, then make all three agree.
   */
  fees: [
    { label: "Deposit to secure your date", value: "50% of the total" },
    { label: "Sari pickup (instead of drop-off in Fremont)", value: "$50" },
    { label: "Travel within Bay Area city limits", value: "Included" },
    { label: "Additional rescheduling (after the first)", value: "$25" },
  ],

  /**
   * ✅ The full terms, verbatim from the live /terms page.
   */
  termsMeta: {
    heading: "Terms and Conditions",
    intro: "Clear and transparent terms for my sari draping services.",
    agreementTitle: "Service Agreement",
    lastUpdated: "Last updated March 2025",
    // ✅ verbatim closing note
    footnote:
      "For the complete terms and conditions, please contact me at (510) 862-0586. This summary is provided for informational purposes only and does not constitute a legally binding agreement.",
  },

  terms: [
    {
      heading: "Service Description",
      body: [
        "I provide professional sari draping services as outlined in your selected package. My services include traditional and modern draping styles for various occasions as specified in your booking.",
      ],
    },
    {
      heading: "Booking and Payment",
      body: [
        "I request a 50% deposit to lock dates for your draping. The remaining balance is due on the day of service before draping begins. I accept cash, digital payments, and bank transfers. Bookings are only confirmed after receipt of the deposit.",
      ],
    },
    {
      heading: "Cancellation Policy",
      body: [
        "Cancellations made after deposit payment will incur a 10% charge. Please provide as much advance notice as possible for any cancellations.",
      ],
    },
    {
      heading: "Rescheduling",
      body: [
        "Rescheduling requests must be made at least 72 hours before the scheduled service. One rescheduling is permitted at no extra cost, subject to my availability. Additional rescheduling requests may incur a fee of $25.",
      ],
    },
    {
      heading: "Client Responsibilities",
      body: [
        "The customer must provide the sari(s) and required accessories (e.g., blouse, petticoat (preferably shapewear) in a clean and ironed condition, hip belt, oddiyanam etc.",
        "Saris for pre pleating and ironing have to be dropped off at least 2 weeks in advance (date to be agreed). Any delays in providing necessary items may affect the scheduled service.",
        "Clients should be ready with their makeup and hair done before the scheduled draping time unless hair styling services have also been booked.",
      ],
    },
    {
      heading: "Time Management",
      body: [
        "I will arrive at the scheduled time. Delays caused by the client may result in reduced service time to maintain my schedule for subsequent appointments. Each draping session is allocated a specific duration as per the booked package.",
      ],
    },
    {
      heading: "Liability & Refund Policy",
      body: [
        "I am not responsible for any damage to the fabric. No refunds will be issued once services have been rendered.",
        "Any specific and particular styling/draping requirements should be addressed at least 24 hours prior for possible adjustments.",
      ],
    },
    {
      heading: "Confidentiality & Photography",
      body: [
        "Photos/videos taken for marketing purposes will only be shared with customer consent. Photos and videos to be used for social media and marketing purposes.",
        "Customer details will remain confidential and not be shared with third parties.",
      ],
    },
    {
      heading: "Travel Policy",
      body: [
        "Services within Bay Area city limits are included in the package price. For locations outside my usual service area, additional travel charges may apply. For destination events, travel and accommodation must be arranged and covered by the client.",
      ],
    },
    {
      heading: "Customer Satisfaction",
      body: [
        "Your satisfaction is my priority. If you are not satisfied with the draping, please inform me immediately so I can make adjustments. Complaints made after the event cannot be addressed with remedial service.",
      ],
    },
  ] as Array<{ heading: string; body: string[] }>,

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
