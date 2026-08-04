import type { Metadata } from "next";
import { BookNowButton, ButtonLink } from "@/components/Button";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Sari draping services and pricing for weddings, ceremonies, and special occasions across the San Francisco Bay Area.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  // A service is only worth rendering once it has real content behind it.
  const ready = site.services.filter(
    (service) => service.price || service.includes.length > 0,
  );

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="Services & Pricing"
          intro="Every drape is customized to your outfit, your comfort, and the requirements of your event."
          align="center"
        />
      </Section>

      <Section className="!pt-0">
        {ready.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {ready.map((service) => (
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
                  {service.duration && (
                    <span className="text-xs tracking-wide text-muted">
                      {service.duration}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>

                {service.includes.length > 0 && (
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-ink/85">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-7 border-t border-maroon/10 pt-5 font-display text-xl text-maroon">
                  {service.price ?? "Contact for pricing"}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <PricingPending />
        )}
      </Section>

      {/* Fees — these are confirmed from the live site's "How It Works". */}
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
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Sari drop-off at {site.contact.baseCity} is included. Pickup from you
          is available for an additional fee.
        </p>
      </Section>

      {/* Service area */}
      <Section>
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
            Send your date and I&rsquo;ll come back with availability and a
            quote.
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

/**
 * The real service list and prices live on the old site's /pricing page, which
 * has not been copied across yet. Rather than invent prices, this states the
 * position honestly and routes people to the contact form.
 */
function PricingPending() {
  return (
    <div className="rounded-card border border-dashed border-gold/40 bg-gold/5 px-6 py-14 text-center">
      <p className="font-display text-2xl text-maroon">
        Pricing available on request
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        Send me your date, your event, and how many people need draping, and
        I&rsquo;ll come back with a quote.
      </p>
      <div className="mt-8">
        <ButtonLink href="/contact">Get a quote</ButtonLink>
      </div>
    </div>
  );
}
