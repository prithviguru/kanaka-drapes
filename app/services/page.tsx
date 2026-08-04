import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Bridal saree draping, bridal party draping, event draping, and draping lessons across the San Francisco Bay Area.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="What we offer"
          intro="Every service is on-location, anywhere in the Bay Area. Pricing depends on the number of people and the drape style — send your date for an exact quote."
          align="center"
        />
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          {site.services.map((service) => (
            <article
              key={service.slug}
              className={`flex flex-col rounded-card border p-8 ${
                service.featured
                  ? "border-gold/40 bg-gold/5"
                  : "border-maroon/10"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl">{service.name}</h2>
                <span className="text-xs tracking-wide text-muted">
                  {service.duration}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {service.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5">
                {service.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink/85">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-7 border-t border-maroon/10 pt-5 font-display text-xl text-maroon">
                {service.price === "TODO" || !service.price
                  ? "Contact for pricing"
                  : service.price}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Draping styles */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="Styles"
          title="Draping styles"
          intro="Regional, traditional, and contemporary drapes — bring a reference photo and it can almost certainly be recreated."
        />
        <ul className="mt-10 flex flex-wrap gap-2.5">
          {site.styles.map((style) => (
            <li
              key={style}
              className="rounded-full border border-maroon/15 bg-cream px-4 py-2 text-sm text-maroon"
            >
              {style}
            </li>
          ))}
        </ul>
      </Section>

      {/* Service area */}
      <Section>
        <SectionHeading
          eyebrow="Where"
          title="Serving the Bay Area"
          intro="Draping happens at your home, hotel, or venue. These are the cities most frequently travelled to — if yours is not listed, just ask."
        />
        <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
          {site.contact.cities.map((city) => (
            <li key={city} className="text-sm text-muted">
              {city}
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section tone="deep" size="narrow">
        <SectionHeading eyebrow="Questions" title="Frequently asked" />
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

      <Section tone="maroon">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-cream sm:text-4xl">Ready to book?</h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            Send your date and we&rsquo;ll come back with availability and a
            quote.
          </p>
          <div className="mt-9">
            <ButtonLink href="/contact" variant="gold">
              Check your date
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
