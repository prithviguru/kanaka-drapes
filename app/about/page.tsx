import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the draper behind Kanaka Drapes — professional saree draping for brides and families across the San Francisco Bay Area.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About" title={site.about.heading} />
            <div className="mt-8 space-y-5">
              {site.about.body.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-10">
              <ButtonLink href="/contact">Check your date</ButtonLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex aspect-4/5 w-full items-center justify-center rounded-card border border-gold/25 bg-gradient-to-br from-gold/10 via-cream-deep to-maroon/10">
              <div className="px-8 text-center">
                <p className="font-display text-2xl text-maroon/70">
                  Portrait here
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  A warm photograph of Kanaka at work builds more trust than any
                  paragraph on this page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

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
    </>
  );
}
