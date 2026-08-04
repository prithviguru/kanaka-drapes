import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A portfolio of bridal saree draping, bridal party draping, and event draping across the San Francisco Bay Area.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  // Group by category when categories are present, otherwise show one grid.
  const categories = Array.from(
    new Set(site.gallery.map((image) => image.category).filter(Boolean)),
  ) as string[];

  return (
    <>
      <Section>
        <SectionHeading
          eyebrow="Portfolio"
          title="The work"
          intro="Brides, bridal parties, and celebrations across the Bay Area."
          align="center"
        />
      </Section>

      {categories.length > 1 ? (
        categories.map((category, index) => (
          <Section
            key={category}
            tone={index % 2 === 0 ? "deep" : "default"}
            className="!pt-12"
          >
            <h2 className="mb-8 text-2xl">{category}</h2>
            <GalleryGrid
              images={site.gallery.filter((i) => i.category === category)}
            />
          </Section>
        ))
      ) : (
        <Section className="!pt-0">
          <GalleryGrid images={site.gallery} />
        </Section>
      )}

      <Section tone="maroon">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl text-cream sm:text-4xl">
            Like what you see?
          </h2>
          <p className="mt-6 leading-relaxed text-cream/75">
            Send over your date and we&rsquo;ll let you know availability.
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
