import type { ReactNode } from "react";
import { Container } from "./Container";

export function Section({
  children,
  className = "",
  tone = "default",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  tone?: "default" | "deep" | "maroon";
  size?: "default" | "narrow" | "wide";
}) {
  const tones = {
    default: "",
    deep: "bg-cream-deep",
    maroon: "bg-maroon text-cream",
  } as const;

  return (
    <section className={`py-16 sm:py-24 ${tones[tone]} ${className}`}>
      <Container size={size}>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  const centered = align === "center";

  return (
    <div className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-[0.18em] uppercase ${
            invert ? "text-gold-soft" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-3 text-3xl sm:text-4xl ${invert ? "text-cream" : ""} ${
          centered ? "rule-gold-center" : "rule-gold"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-base leading-relaxed ${
            invert ? "text-cream/75" : "text-muted"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
