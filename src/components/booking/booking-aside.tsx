import type { Offer, Room, StaySearch } from "@/types";
import { images } from "@/data/images";
import { PriceLines } from "@/components/booking/price-lines";
import { Photo } from "@/components/ui/photo";
import { checkRoom } from "@/lib/booking";
import { formatDay, nightsBetween } from "@/lib/dates";
import { calculatePrice, checkOffer } from "@/lib/pricing";
import { cn, formatPrice, plural } from "@/lib/utils";

type BookingAsideProps = {
  search: StaySearch | null;
  room?: Room;
  offer: Offer | null;
  onRemoveOffer: () => void;
  /** On the review step the facts and the price are already in the main column. */
  compact?: boolean;
  className?: string;
};

/** What has been chosen so far, beside every step. */
export function BookingAside({ search, room, offer, onRemoveOffer, compact = false, className }: BookingAsideProps) {
  const isOpen = Boolean(search && room && checkRoom(room, search).status === "available");
  const offerCheck = offer && room && search ? checkOffer(offer, room, search) : null;

  return (
    <aside aria-label="Your stay so far" className={cn((!room || compact) && "max-lg:hidden", className)}>
      <div className="border border-line bg-white lg:sticky lg:top-26">
        <div className="relative aspect-[16/10] overflow-hidden bg-sand">
          <Photo photo={room?.images[0] ?? images.deckOcean} sizes="(min-width: 1024px) 30vw, 100vw" />
        </div>
        <div className="p-6">
          <h2 className="display-small">{room?.name ?? "Your stay"}</h2>
          <dl className="mt-4 grid grid-cols-[5.5rem_1fr] gap-y-2 text-[0.9375rem]">
            <dt className="text-taupe-text">Check-in</dt>
            <dd>{search ? formatDay(search.checkIn) : "Not chosen yet"}</dd>
            <dt className="text-taupe-text">Check-out</dt>
            <dd>{search ? formatDay(search.checkOut) : "Not chosen yet"}</dd>
            {search && !compact && (
              <>
                <dt className="text-taupe-text">Nights</dt>
                <dd>{nightsBetween(search.checkIn, search.checkOut)}</dd>
                <dt className="text-taupe-text">Guests</dt>
                <dd>
                  {plural(search.adults, "adult")}
                  {search.children > 0 && `, ${plural(search.children, "child", "children")}`}
                </dd>
              </>
            )}
            {offer && (
              <>
                <dt className="text-taupe-text">Package</dt>
                <dd>
                  {offer.name}
                  <button
                    type="button"
                    onClick={onRemoveOffer}
                    aria-label={`Remove ${offer.name}`}
                    className="link-line ml-3 text-sm font-medium"
                  >
                    Remove
                  </button>
                </dd>
              </>
            )}
          </dl>

          {offerCheck && !offerCheck.applies && <p className="mt-4 text-sm font-medium">{offerCheck.reason}</p>}

          {compact ? null : search && room && isOpen ? (
            <PriceLines
              price={calculatePrice({ room, ...search, offer })}
              offer={offer}
              className={cn("mt-5 border-t border-line pt-5")}
            />
          ) : (
            room && (
              <p className="mt-5 border-t border-line pt-5 text-[0.9375rem] text-taupe-text">
                <span className="text-base font-medium text-charcoal">{formatPrice(room.price)}</span> per night
              </p>
            )
          )}
        </div>
      </div>
    </aside>
  );
}
