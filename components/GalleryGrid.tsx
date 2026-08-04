import Image from "next/image";
import type { GalleryImage } from "@/content/site";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  if (images.length === 0) {
    return <EmptyGallery />;
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {images.map((image) => (
        <figure
          key={image.src}
          className="group relative overflow-hidden rounded-card bg-cream-deep"
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={1200}
            height={1500}
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="aspect-4/5 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {image.caption && (
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-maroon-deep/80 to-transparent p-4 pt-10 text-xs text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

/**
 * Shown until real photographs are added. Deliberately explicit so it is
 * obvious during setup that the portfolio still needs filling in — this is the
 * most important content on the whole site.
 */
function EmptyGallery() {
  return (
    <div className="rounded-card border border-dashed border-gold/40 bg-gold/5 px-6 py-16 text-center">
      <p className="font-display text-2xl text-maroon">Portfolio coming soon</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        Add photographs to <code className="text-maroon/70">public/gallery/</code>{" "}
        and list them in the <code className="text-maroon/70">gallery</code> array
        in <code className="text-maroon/70">content/site.ts</code>. Each entry
        needs a <code className="text-maroon/70">src</code> and a short{" "}
        <code className="text-maroon/70">alt</code> description.
      </p>
    </div>
  );
}
