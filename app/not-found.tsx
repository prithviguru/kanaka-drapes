import { ButtonLink } from "@/components/Button";
import { Section } from "@/components/Section";

export default function NotFound() {
  return (
    <Section size="narrow">
      <div className="py-16 text-center">
        <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
          Page not found
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl">This page has slipped away</h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-muted">
          The page you were looking for doesn&rsquo;t exist. Try the portfolio or
          get in touch about your date.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back home</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Check your date
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
