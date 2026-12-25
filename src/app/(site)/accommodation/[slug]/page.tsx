import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AmenityList } from "@/components/accommodation/amenity-list";
import { BookingCard } from "@/components/accommodation/booking-card";
import { MobileBookingBar } from "@/components/accommodation/mobile-booking-bar";
import { RoomCard } from "@/components/accommodation/room-card";
import { PhotoMosaic } from "@/components/gallery/photo-mosaic";
import { PageHero } from "@/components/layout/page-hero";
import { Accordion } from "@/components/ui/accordion";
import { TextLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { getRoom, getSimilarRooms, rooms, stayNotes } from "@/data/accommodations";
import { pageMetadata } from "@/lib/seo";
import { formatPrice, plural } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const room = getRoom((await params).slug);
  if (!room) return { title: "Room not found", robots: { index: false } };
  return pageMetadata({
    title: room.name,
    description: `${room.summary} ${room.size} m², up to ${room.maxGuests} guests, from ${formatPrice(room.price)} per night.`,
    path: `/accommodation/${room.slug}`,
    image: room.images[0],
  });
}

export default async function RoomPage({ params }: Props) {
  const room = getRoom((await params).slug);
  if (!room) notFound();

  const [lead, ...paragraphs] = room.description;
  const [cover, ...photos] = room.images;
  const facts = [
    {
      label: "Sleeps",
      value:
        room.maxAdults < room.maxGuests
          ? `Up to ${room.maxGuests} guests, at most ${room.maxAdults} adults`
          : `Up to ${plural(room.maxGuests, "guest")}`,
    },
    { label: "Beds", value: room.beds },
    { label: "Bathrooms", value: room.bathrooms },
    { label: "Size", value: `${room.size} m²` },
    { label: "View", value: room.view },
  ];

  return (
    <>
      <PageHero title={room.name} text={room.summary} photo={cover!} />

      <div className="shell grid gap-x-8 gap-y-14 pt-14 pb-20 md:pt-20 lg:grid-cols-12 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="font-display text-[1.625rem] leading-[1.35] font-medium md:text-[1.875rem]">{lead}</p>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="measure mt-6">
              {paragraph}
            </p>
          ))}

          <dl className="mt-12 border-t border-line">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[7rem_1fr] gap-x-4 border-b border-line py-3.5 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-taupe-text">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <h2 className="display-card mt-16">What makes it different</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-3">
            {room.highlights.map((highlight) => (
              <li
                key={highlight}
                className="border-t border-forest pt-4 font-display text-[1.375rem] leading-snug font-semibold"
              >
                {highlight}
              </li>
            ))}
          </ul>

          <h2 className="display-card mt-16 mb-4">In the room</h2>
          <AmenityList amenities={room.amenities} />
        </div>

        <div className="lg:col-span-5 lg:pl-6 xl:col-span-4 xl:col-start-9 xl:pl-0">
          <div className="lg:sticky lg:top-26">
            <BookingCard room={room} />
          </div>
        </div>
      </div>

      <section aria-label={`Photographs of the ${room.name}`} className="px-2.5">
        <PhotoMosaic photos={photos} />
      </section>

      <section aria-labelledby="notes-title" className="shell section-y grid gap-x-8 gap-y-8 md:grid-cols-12">
        <h2 id="notes-title" className="display-section md:col-span-5">
          Before you book
        </h2>
        <div className="md:col-span-7">
          <Accordion
            defaultOpen={stayNotes[0]?.id}
            items={stayNotes.map((note) => ({
              id: note.id,
              title: note.title,
              content: <p className="measure">{note.text}</p>,
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="similar-title" className="shell pb-[clamp(4.5rem,9.5vw,9.5rem)]">
        <Reveal contentClassName="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-line pt-10">
          <h2 id="similar-title" className="display-section">
            Close to this one
          </h2>
          <TextLink href="/accommodation">All rooms and villas</TextLink>
        </Reveal>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {getSimilarRooms(room.slug).map((similar, index) => (
            <Reveal key={similar.slug} delay={index * 0.07}>
              <RoomCard room={similar} sizes="(min-width: 768px) 32vw, 100vw" ratio="aspect-[4/3] md:aspect-[4/5]" />
            </Reveal>
          ))}
        </div>
      </section>

      <MobileBookingBar price={room.price} />
    </>
  );
}
