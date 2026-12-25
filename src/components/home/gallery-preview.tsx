import { gallery, galleryCategories } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function GalleryPreview() {
  return (
    <section aria-labelledby="gallery-title" className="shell section-y">
      <Reveal className="mb-8" contentClassName="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="gallery-title" className="display-section">
          The resort in pictures
        </h2>
        <ButtonLink href="/gallery" variant="outline" className="self-start md:self-auto">
          Open the full gallery
        </ButtonLink>
      </Reveal>
      <GalleryGrid items={gallery} categories={galleryCategories} limit={8} />
    </section>
  );
}
