import Link from "next/link";
import { nav, site } from "@/content/site";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-maroon/10 bg-cream-deep">
      <Container>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-2xl text-maroon">{site.name}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              Elegant and traditional sari draping service for weddings,
              ceremonies, and special occasions with authentic Indian style.
            </p>
            {/*
              The old footer also showed Facebook and YouTube icons, but both
              pointed at "#" — dead links that went nowhere. Only real profiles
              are linked here. Add the others back once they exist.
            */}
            {site.contact.instagram && (
              <a
                href={`https://www.instagram.com/${site.contact.instagram}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm text-maroon transition-colors hover:text-maroon-deep"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                @{site.contact.instagram}
              </a>
            )}
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-maroon"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {site.contact.email && (
                <li>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="transition-colors hover:text-maroon"
                  >
                    {site.contact.email}
                  </a>
                </li>
              )}
              {site.contact.phone && (
                <li>
                  <a
                    href={`tel:${site.contact.phone.replace(/[^\d+]/g, "")}`}
                    className="transition-colors hover:text-maroon"
                  >
                    {site.contact.phone}
                  </a>
                </li>
              )}
              <li className="pt-1">
                Based in {site.contact.baseCity} — serving the{" "}
                {site.contact.serviceArea}
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-maroon"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-maroon/10 py-6">
          <p className="text-xs text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
