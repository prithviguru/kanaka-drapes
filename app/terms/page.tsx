import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Booking terms for Kanaka Drapes sari draping services — deposits, travel, and sari drop-off.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <Section size="narrow">
        <SectionHeading
          eyebrow="Terms"
          title="Booking terms"
          intro="The practical details of booking a draping session."
        />

        {/* Confirmed from the live site's "How It Works" section. */}
        <div className="mt-12">
          <h2 className="text-2xl">Deposits & fees</h2>
          <dl className="mt-6 divide-y divide-maroon/10 border-y border-maroon/10">
            {site.fees.map((fee) => (
              <div
                key={fee.label}
                className="flex flex-wrap items-baseline justify-between gap-4 py-4"
              >
                <dt className="text-sm text-muted">{fee.label}</dt>
                <dd className="font-display text-lg text-maroon">
                  {fee.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            A 50% deposit secures your date, reserving me exclusively for your
            event. Sari drop-off at my {site.contact.baseCity} location is
            included; pickup from you is available for an additional fee.
          </p>
        </div>

        {/*
          The full terms live on the old site's /terms page. Once copied into
          the `terms` array in content/site.ts, they render here.
        */}
        {site.terms.length > 0 ? (
          <div className="mt-14 space-y-10">
            {site.terms.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl">{section.heading}</h2>
                {section.body.map((paragraph, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-card border border-dashed border-gold/40 bg-gold/5 px-6 py-10 text-center">
            <p className="font-display text-xl text-maroon">
              Full terms coming across
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              The complete cancellation and rescheduling terms are being copied
              over from the previous site. In the meantime, get in touch with
              any questions.
            </p>
          </div>
        )}

        <div className="mt-12">
          <ButtonLink href="/contact" variant="secondary">
            Ask a question
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
