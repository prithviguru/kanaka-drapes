import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Booking terms for Kanaka Drapes sari draping services — deposits, cancellation, rescheduling, travel, and client responsibilities.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section>
        <Container size="narrow">
          <div className="py-16 text-center sm:py-20">
            <h1 className="text-3xl sm:text-4xl">
              {site.termsMeta.heading}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {site.termsMeta.intro}
            </p>
          </div>
        </Container>
      </section>

      <Section className="!pt-0" size="narrow">
        <div className="overflow-hidden rounded-card border border-maroon/10">
          <div className="border-b border-maroon/10 bg-cream-deep px-6 py-5 sm:px-8">
            <h2 className="text-lg">{site.termsMeta.agreementTitle}</h2>
            <p className="mt-1 text-sm text-muted">
              {site.termsMeta.lastUpdated}
            </p>
          </div>

          <div className="px-6 py-8 sm:px-8">
            <ol className="space-y-10">
              {site.terms.map((section, index) => (
                <li key={section.heading}>
                  <h3 className="flex gap-3 text-lg text-maroon">
                    <span aria-hidden="true" className="text-gold">
                      {index + 1}.
                    </span>
                    {section.heading}
                  </h3>
                  <div className="mt-3 space-y-3 pl-7">
                    {section.body.map((paragraph, i) => (
                      <p key={i} className="text-sm leading-relaxed text-ink/85">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-10 rounded-card border border-gold/20 bg-gold/5 p-5 text-sm leading-relaxed text-muted">
              {site.termsMeta.footnote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/contact">Ask a question</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            View services
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
