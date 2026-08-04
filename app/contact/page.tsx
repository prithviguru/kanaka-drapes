import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { InquiryForm } from "@/components/InquiryForm";
import { Section, SectionHeading } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Check your date",
  description:
    "Send your event date, venue, and party size to check availability for saree draping in the San Francisco Bay Area.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Section>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Contact"
            title="Check your date"
            intro="Send your date, venue, and how many people need draping. You'll usually hear back within a day or two with availability and a quote."
          />

          <dl className="mt-10 space-y-6">
            <div>
              <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="text-sm text-muted transition-colors hover:text-maroon"
                >
                  {site.contact.email}
                </a>
              </dd>
            </div>

            {site.contact.phone && (
              <div>
                <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                  Phone
                </dt>
                <dd className="mt-2">
                  <a
                    href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}
                    className="text-sm text-muted transition-colors hover:text-maroon"
                  >
                    {site.contact.phone}
                  </a>
                </dd>
              </div>
            )}

            {site.contact.instagram && (
              <div>
                <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                  Instagram
                </dt>
                <dd className="mt-2">
                  <a
                    href={`https://instagram.com/${site.contact.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted transition-colors hover:text-maroon"
                  >
                    @{site.contact.instagram}
                  </a>
                </dd>
              </div>
            )}

            <div>
              <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                Service area
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {site.contact.serviceArea} — draping happens at your home,
                hotel, or venue.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-card border border-maroon/10 bg-white/50 p-6 sm:p-9">
            <InquiryForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
