import { Suspense } from "react";
import { BookingFlow } from "@/components/booking/booking-flow";
import { BookingSkeleton } from "@/components/booking/booking-skeleton";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book your stay",
  description:
    "Try the reservation demo: choose dates and guests, compare rooms with the full price, and review your stay. No real booking or payment is made.",
  path: "/booking",
  image: images.deckOcean,
});

export default function BookingPage() {
  return (
    <div className="shell pt-32 pb-24 md:pt-40 md:pb-32">
      <header className="mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 md:mb-14">
        <h1 className="display-page">Book your stay</h1>
        <p className="max-w-[46ch] text-taupe-text">
          This is a demonstration. It takes no payment and holds no room, and nothing you enter leaves your browser.
        </p>
      </header>
      <Suspense fallback={<BookingSkeleton />}>
        <BookingFlow />
      </Suspense>
    </div>
  );
}
