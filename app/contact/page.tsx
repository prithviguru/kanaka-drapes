import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { InquiryForm } from "@/components/InquiryForm";
import { Section } from "@/components/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Book Your Draping Session",
  description:
    "Schedule your sari draping appointment in the San Francisco Bay Area. Phone, WhatsApp, and text welcome — Monday to Saturday, 10AM to 7PM.",
  alternates: { canonical: "/contact" },
};

const telHref = site.contact.phone
  ? `tel:${site.contact.phone.replace(/[^\d+]/g, "")}`
  : null;

export default function ContactPage() {
  return (
    <>
      <section>
        <Container>
          <div className="py-16 text-center sm:py-20">
            <h1 className="text-3xl sm:text-4xl">
              {site.contactPage.heading}{" "}
              <span className="text-gold">
                {site.contactPage.headingAccent}
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {site.contactPage.intro}
            </p>
          </div>
        </Container>
      </section>

      <Section className="!pt-0">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Enquiry form */}
          <div className="lg:col-span-3">
            <div className="rounded-card border border-maroon/10 bg-white/50 p-6 sm:p-8">
              <h2 className="text-2xl">Send an enquiry</h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <ClockIcon />
                {site.contact.responseTime}
              </p>
              <div className="mt-7">
                <InquiryForm />
              </div>
            </div>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-2">
            <div className="rounded-card border border-maroon/10 p-6 sm:p-8">
              <h2 className="text-2xl">{site.contactPage.infoCardTitle}</h2>

              <dl className="mt-7 space-y-7">
                {site.contact.phone && (
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                      Phone
                    </dt>
                    <dd className="mt-2">
                      <a
                        href={telHref ?? "#"}
                        className="font-display text-xl text-maroon transition-colors hover:text-maroon-deep"
                      >
                        {site.contact.phone}
                      </a>
                      <p className="mt-1 text-sm text-muted">
                        {site.contact.phoneNote}
                      </p>
                    </dd>
                  </div>
                )}

                <div>
                  <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                    Service Area
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-muted">
                    {site.contact.serviceArea}, California
                    <br />
                    Home service available
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                    Hours
                  </dt>
                  <dd className="mt-2 space-y-1 text-sm text-muted">
                    {site.contact.hours.map((slot) => (
                      <p key={slot.days}>
                        {slot.days}: {slot.time}
                      </p>
                    ))}
                  </dd>
                </div>

                {site.contact.instagram && (
                  <div>
                    <dt className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
                      Follow Me
                    </dt>
                    <dd className="mt-2">
                      <a
                        href={`https://www.instagram.com/${site.contact.instagram}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted transition-colors hover:text-maroon"
                      >
                        @{site.contact.instagram}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              {/*
                Kanaka's existing Google Form. Kept as an alternative route for
                anyone who would rather use the form she already knows, and
                because bookings made through it land where she expects them.
              */}
              {site.bookingUrl && (
                <div className="mt-8 border-t border-maroon/10 pt-7">
                  <h3 className="text-lg">{site.contactPage.formCardTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {site.contactPage.formCardBody}
                  </p>
                  <a
                    href={site.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-maroon/25 px-6 py-2.5 text-sm font-medium text-maroon transition-colors hover:bg-maroon/5"
                  >
                    {site.contactPage.formCta}
                    <ExternalIcon />
                  </a>
                  <p className="mt-3 text-xs text-muted">
                    Opens Kanaka&rsquo;s Google Form in a new tab
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

function ClockIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-gold"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}
