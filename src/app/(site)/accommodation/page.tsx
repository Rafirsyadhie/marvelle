import { Suspense } from "react";
import { RoomBrowser, RoomList } from "@/components/accommodation/room-browser";
import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink, TextLink } from "@/components/ui/button";
import { images } from "@/data/images";
import { defaultFilters } from "@/lib/rooms";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Rooms, suites and villas",
  description:
    "Compare every room at the resort by size, beds, view and nightly rate, from treetop rooms to private pool villas on the headland.",
  path: "/accommodation",
  image: images.poolVillaGarden,
});

export default function AccommodationPage() {
  return (
    <>
      <PageIntro title="Rooms in the trees, villas in the garden">
        <p>
          Timber, stone and linen in every one, and always a door to the outside. Rates are per room and include
          breakfast.
        </p>
      </PageIntro>

      <section aria-label="Rooms" className="shell">
        <Suspense fallback={<RoomList filters={defaultFilters} />}>
          <RoomBrowser />
        </Suspense>
      </section>

      <section aria-labelledby="help-title" className="shell section-y">
        <div className="grid gap-x-8 gap-y-6 border-t border-line pt-10 md:grid-cols-12">
          <h2 id="help-title" className="display-section md:col-span-6">
            Travelling with a crowd, or not sure yet?
          </h2>
          <div className="md:col-span-5 md:col-start-8">
            <p>
              Tell us who is coming and what they like. We will suggest a room, or two that open onto the same garden.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <ButtonLink href="/contact">Ask the reservations team</ButtonLink>
              <TextLink href="/booking">Check your dates</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
