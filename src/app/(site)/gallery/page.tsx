import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { PageIntro } from "@/components/layout/page-intro";
import { gallery, galleryCategories } from "@/data/gallery";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery",
  description:
    "Photographs of the pavilions, rooms, kitchen, spa and coast around the resort. Filter them by subject or open them full screen.",
  path: "/gallery",
  image: images.bay,
});

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="Have a look around">
        <p>Pavilions, plates, water and the coast nearby. Open any picture to see it full screen.</p>
      </PageIntro>
      <section aria-label="Photographs" className="shell pb-[clamp(4.5rem,9.5vw,9.5rem)]">
        <GalleryGrid items={gallery} categories={galleryCategories} size="large" />
      </section>
    </>
  );
}
