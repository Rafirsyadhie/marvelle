import type { Offer } from "@/types";
import { site } from "@/config/site";
import type { PriceBreakdown } from "@/lib/pricing";
import { cn, formatAmount, plural } from "@/lib/utils";

const percent = (rate: number) => `${Math.round(rate * 1000) / 10}%`;

/** The sum of a stay, line by line. */
export function PriceLines({
  price,
  offer,
  className,
}: {
  price: PriceBreakdown;
  offer?: Offer | null;
  className?: string;
}) {
  const { taxRate, serviceRate } = site.commerce;
  const hasOffer = price.discount > 0 || price.supplement > 0;
  const rooms = price.rooms > 1 ? ` x ${plural(price.rooms, "room")}` : "";

  return (
    <dl className={cn("grid grid-cols-[1fr_auto] gap-y-2 text-[0.9375rem] tabular-nums", className)}>
      <dt>
        {formatAmount(price.nightlyRate)} x {plural(price.nights, "night")}
        {rooms}
      </dt>
      <dd className="pl-6 text-right">{formatAmount(price.roomTotal)}</dd>
      {price.discount > 0 && (
        <>
          <dt>{offer?.name ?? "Offer"}</dt>
          <dd className="pl-6 text-right">-{formatAmount(price.discount)}</dd>
        </>
      )}
      {price.supplement > 0 && (
        <>
          <dt>{offer ? `${offer.name} inclusions` : "Package inclusions"}</dt>
          <dd className="pl-6 text-right">{formatAmount(price.supplement)}</dd>
        </>
      )}
      {hasOffer && (
        <>
          <dt>Subtotal</dt>
          <dd className="pl-6 text-right">{formatAmount(price.subtotal)}</dd>
        </>
      )}
      <dt>Service ({percent(serviceRate)})</dt>
      <dd className="pl-6 text-right">{formatAmount(price.service)}</dd>
      <dt>Government tax ({percent(taxRate)})</dt>
      <dd className="pl-6 text-right">{formatAmount(price.tax)}</dd>
      <dt className="mt-2 border-t border-line pt-3 font-semibold">Total</dt>
      <dd className="mt-2 border-t border-line pt-3 pl-6 text-right text-lg font-semibold">
        {formatAmount(price.total)}
      </dd>
    </dl>
  );
}
