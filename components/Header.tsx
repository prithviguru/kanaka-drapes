"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Container } from "./Container";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu whenever navigation happens.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent background scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-maroon/10 bg-cream/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-18 items-center justify-between py-4">
          <Link
            href="/"
            className="font-display text-xl leading-none tracking-wide text-maroon sm:text-2xl"
          >
            {site.name}
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm tracking-wide transition-colors hover:text-maroon ${
                    active ? "text-maroon" : "text-muted"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="rounded-full bg-maroon px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-maroon-deep"
            >
              Check your date
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 p-2 text-maroon md:hidden"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <>
                  <path d="M5 5l14 14" />
                  <path d="M19 5L5 19" />
                </>
              ) : (
                <>
                  <path d="M3 7h18" />
                  <path d="M3 12h18" />
                  <path d="M3 17h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-maroon/10 bg-cream md:hidden"
        >
          <Container>
            <nav aria-label="Mobile" className="flex flex-col py-3">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-maroon/5 py-3.5 text-base text-maroon last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 mb-2 rounded-full bg-maroon px-5 py-3 text-center text-sm font-medium text-cream"
              >
                Check your date
              </Link>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
