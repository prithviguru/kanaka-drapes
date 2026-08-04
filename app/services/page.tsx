import type { Metadata } from "next";
import Link from "next/link";
import { BookNowButton, ButtonLink } from "@/components/Button";
import { Section, SectionHeading } from "@/components/Section";
import { Container } from "@/components/Container";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Sari draping services and pricing — bridal draping, non-bridal draping, 9-yard Madisar draping, and pre-pleating. Serving the San Francisco Bay Area.",
  alternates: { canonical: "/services" },
};

/**
 * Structured data for the price list, so search results can show the services
 * and their prices directly.
 */
function ServiceSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "Sari draping services",
    itemListElement: site.services.map((service, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: service.name,
      description: service.description,
      price: service.price.replace(/[^\d.]/g, ""),
      priceCurrency: "USD",
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function ServicesPage() {
  return (
    <>
      <ServiceSchema />

      <section>
        <Container>
          <div className="py-16 text-center sm:py-20">
            <h1 className="text-4xl sm:text-5xl">
              <span className="block">{site.servicesPage.heading}</span>
              <span className="mt-1 block text-gold">
                {site.servicesPage.headingAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {site.servicesPage.intro}
            </p>
          </div>
        </Container>
      </section>

      {/* Price list */}
      <Section className="!pt-0" size="wide">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {site.services.map((service) => (
            <article
              key={service.slug}
              className={`relative flex flex-col rounded-card border p-7 ${
                service.featured
                  ? "border-gold bg-gold/5 shadow-sm"
                  : "border-maroon/10"
              }`}
            >
              {service.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-maroon px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-cream uppercase">
                  Most Popular
                </span>
              )}

              <h2 className="text-xl">{service.name}</h2>

              <p className="mt-4 font-display text-4xl text-gold">
                {service.price}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {service.description}
              </p>

              <ul className="mt-6 flex-1 space-y-3 border-t border-maroon/10 pt-6">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-ink/85">
                    <CheckIcon />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <BookNowButton
                  label={service.cta}
                  variant={service.featured ? "primary" : "secondary"}
                  className="w-full"
                />
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-base text-muted">
          {site.servicesPage.customNote}{" "}
          <Link
            href="/contact"
            className="font-medium text-maroon underline underline-offset-4"
          >
            {site.servicesPage.customNoteLink}
          </Link>{" "}
          {site.servicesPage.customNoteRest}
        </p>
      </Section>

      {/* Deposits and fees — confirmed from the live "How It Works" section. */}
      <Section tone="deep" size="narrow">
        <SectionHeading
          eyebrow="Good to know"
          title="Deposits & fees"
          intro="So there are no surprises when you book."
        />
        <dl className="mt-10 divide-y divide-maroon/10 border-y border-maroon/10">
          {site.fees.map((fee) => (
            <div
              key={fee.label}
              className="flex flex-wrap items-baseline justify-between gap-4 py-4"
            >
              <dt className="text-sm text-muted">{fee.label}</dt>
              <dd className="font-display text-lg text-maroon">{fee.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* FAQ */}
      <Section size="narrow">
        <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
        <div className="mt-10 divide-y divide-maroon/10 border-y border-maroon/10">
          {site.faq.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base text-maroon marker:content-none">
                {item.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-sm leading-relaxed text-muted">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Section>

      {/* Service area */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="Where"
          title={`Based in ${site.contact.baseCity}, serving the Bay Area`}
          intro="On your event day I travel to your home, hotel, or venue. If your city is not listed, just ask."
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
          {site.contact.cities.map((city) => (
            <li key={city} className="text-sm text-muted">
              {city}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="maroon">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-cream sm:text-4xl">Ready to book?</h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            Send me your date and I&rsquo;ll come back with availability.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <BookNowButton label="Book Now" variant="gold" />
            <ButtonLink href="/contact" variant="onDark">
              Contact me
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-gold"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
