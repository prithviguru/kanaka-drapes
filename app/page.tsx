import Link from "next/link";
import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section, SectionHeading } from "@/components/Section";
import { GalleryGrid } from "@/components/GalleryGrid";
import { site } from "@/content/site";

export default function HomePage() {
  const featured = site.gallery.slice(0, 6);
  const hasTestimonials = site.testimonials.length > 0;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_-10%,rgba(184,135,74,0.16),transparent_55%)]"
        />
        <Container>
          <div className="relative grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                {site.contact.serviceArea}
              </p>
              <h1 className="mt-5 text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                {site.hero.heading}
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
                {site.hero.subheading}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={site.hero.primaryCta.href}>
                  {site.hero.primaryCta.label}
                </ButtonLink>
                <ButtonLink
                  href={site.hero.secondaryCta.href}
                  variant="secondary"
                >
                  {site.hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroImage />
            </div>
          </div>
        </Container>
      </section>

      {/* Highlights */}
      <Section tone="deep">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
          {site.highlights.map((item) => (
            <div key={item.title}>
              <h2 className="text-xl">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="Draping for every part of the day"
          intro="From the bridal drape itself to the whole party getting ready alongside you."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {site.services.map((service) => (
            <Link
              key={service.slug}
              href="/services"
              className={`group rounded-card border p-8 transition-colors ${
                service.featured
                  ? "border-gold/40 bg-gold/5 hover:border-gold/70"
                  : "border-maroon/10 hover:border-maroon/25"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl">{service.name}</h3>
                <span className="shrink-0 text-xs tracking-wide text-muted">
                  {service.duration}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <span className="mt-6 inline-block text-sm text-maroon transition-transform group-hover:translate-x-0.5">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Portfolio preview */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="Portfolio"
          title="Recent work"
          intro="A selection of recent brides, bridal parties, and events."
          align="center"
        />
        <div className="mt-14">
          <GalleryGrid images={featured} />
        </div>
        {featured.length > 0 && (
          <div className="mt-12 text-center">
            <ButtonLink href="/gallery" variant="secondary">
              View full portfolio
            </ButtonLink>
          </div>
        )}
      </Section>

      {/* Testimonials */}
      {hasTestimonials && (
        <Section>
          <SectionHeading
            eyebrow="Kind words"
            title="From brides and their families"
            align="center"
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {site.testimonials.map((t, i) => (
              <figure
                key={i}
                className="flex flex-col rounded-card border border-maroon/10 p-7"
              >
                <span aria-hidden="true" className="font-display text-4xl leading-none text-gold/50">
                  “
                </span>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-ink/85">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-maroon/10 pt-4 text-xs text-muted">
                  <span className="font-medium text-maroon">{t.author}</span>
                  {t.event && <span> · {t.event}</span>}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* Closing CTA */}
      <Section tone="maroon">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-cream sm:text-4xl">
            Tell us about your day
          </h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            Send your date, venue, and how many people need draping. You&rsquo;ll
            hear back with availability and pricing.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" variant="gold">
              Check your date
            </ButtonLink>
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-flex items-center rounded-full border border-cream/30 px-7 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
            >
              Email directly
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

/**
 * Placeholder hero visual. Replace with a real photograph as soon as one is
 * available — drop the file in `public/` and swap this for a next/image.
 */
function HeroImage() {
  const hasHero = site.gallery.length > 0;

  if (hasHero) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={site.gallery[0].src}
        alt={site.gallery[0].alt}
        className="aspect-4/5 w-full rounded-card object-cover"
      />
    );
  }

  return (
    <div className="flex aspect-4/5 w-full items-center justify-center rounded-card border border-gold/25 bg-gradient-to-br from-gold/10 via-cream-deep to-maroon/10">
      <div className="px-8 text-center">
        <p className="font-display text-2xl text-maroon/70">Photograph here</p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Add images to <code className="text-maroon/70">public/gallery/</code> and
          list them in <code className="text-maroon/70">content/site.ts</code>
        </p>
      </div>
    </div>
  );
}
