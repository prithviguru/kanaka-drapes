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
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {site.tagline}. On-location draping for brides, bridal parties,
              and families.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.15em] text-maroon uppercase">
              Explore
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
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="transition-colors hover:text-maroon"
                >
                  {site.contact.email}
                </a>
              </li>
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
              {site.contact.instagram && (
                <li>
                  <a
                    href={`https://instagram.com/${site.contact.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-maroon"
                  >
                    @{site.contact.instagram}
                  </a>
                </li>
              )}
              <li className="pt-1">{site.contact.serviceArea}</li>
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
