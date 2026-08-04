import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

const variants = {
  primary: "bg-maroon text-cream hover:bg-maroon-deep",
  secondary: "border border-maroon/25 text-maroon hover:bg-maroon/5",
  gold: "bg-gold text-white hover:bg-[#a2753d]",
  onDark: "border border-cream/30 text-cream hover:bg-cream/10",
} as const;

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
}) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

/**
 * The live site's "Book Now" button opens an external booking tool. That URL
 * lives inside the old compiled JavaScript and could not be recovered, so
 * until `bookingUrl` is filled in this falls back to the contact page rather
 * than rendering a button that goes nowhere.
 */
export function BookNowButton({
  label = "Book Now",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: Variant;
  className?: string;
}) {
  if (!site.bookingUrl) {
    return (
      <ButtonLink href="/contact" variant={variant} className={className}>
        {label}
      </ButtonLink>
    );
  }

  return (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {label}
      <ExternalLinkIcon />
    </a>
  );
}

function ExternalLinkIcon() {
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
      aria-hidden="true"
    >
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}
