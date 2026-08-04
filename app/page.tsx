import Image from "next/image";
import { BookNowButton, ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(184,135,74,0.18),transparent_60%)]"
        />
        <Container size="narrow">
          <div className="relative py-20 text-center sm:py-28">
            <h1 className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              <span className="block">{site.hero.heading}</span>
              <span className="mt-2 block text-gold">
                {site.hero.headingAccent}
              </span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted">
              {site.hero.subheading}
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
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
        </Container>
      </section>

      {/* Meet Kanaka */}
      <Section tone="deep">
        <SectionHeading
          eyebrow="About"
          title={site.about.heading}
          intro={site.about.intro}
          align="center"
        />
        <div className="mt-14 grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <PortraitFrame />
          <div>
            <h3 className="text-2xl">{site.about.subheading}</h3>
            {site.about.body.map((paragraph, i) => (
              <p key={i} className="mt-4 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* How It Works */}
      <Section>
        <SectionHeading
          eyebrow="Process"
          title={site.howItWorks.heading}
          intro={site.howItWorks.intro}
          align="center"
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-card border border-maroon/10 p-7"
            >
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon font-display text-lg text-cream"
              >
                {index + 1}
              </span>
              <h3 className="mt-5 text-lg">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/*
        Portfolio strip. The previous site had no portfolio at all — the biggest
        gap for a business people choose by eye. This disappears entirely while
        `gallery` in content/site.ts is empty, so it costs nothing until there
        are photographs to show.
      */}
      {site.gallery.length > 0 && (
        <Section tone="deep">
          <SectionHeading
            eyebrow="Portfolio"
            title="Recent work"
            align="center"
          />
          <div className="mt-14">
            <GalleryGrid images={site.gallery} />
          </div>
        </Section>
      )}

      {/* Closing CTA */}
      <Section tone="maroon">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-cream sm:text-4xl">
            {site.closing.heading}
          </h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            {site.closing.body}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <BookNowButton label={site.closing.cta} variant="gold" />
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
 * Kanaka's portrait. The live site uses /images/kanaka_photo.jpg — once that
 * file is exported from Replit into public/images/, this renders it. Until
 * then it shows a labelled placeholder rather than a broken image.
 */
function PortraitFrame() {
  const hasPhoto = false; // flip to true once public/images/kanaka_photo.jpg exists

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -top-3 -left-3 h-full w-full rounded-card bg-gradient-to-br from-maroon to-gold"
      />
      {hasPhoto ? (
        <Image
          src={site.about.photo}
          alt="Kanaka, professional sari draper"
          width={800}
          height={1000}
          className="relative aspect-4/5 w-full rounded-card object-cover"
        />
      ) : (
        <div className="relative flex aspect-4/5 w-full items-center justify-center rounded-card border border-gold/25 bg-cream">
          <div className="px-8 text-center">
            <p className="font-display text-2xl text-maroon/70">
              Kanaka&rsquo;s photo
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              Export <code className="text-maroon/70">kanaka_photo.jpg</code>{" "}
              from Replit into{" "}
              <code className="text-maroon/70">public/images/</code>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
