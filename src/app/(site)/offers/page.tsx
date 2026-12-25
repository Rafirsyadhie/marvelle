import { OfferList } from "@/components/offers/offer-list";
import { PageIntro } from "@/components/layout/page-intro";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { offers } from "@/data/offers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Offers and packages",
  description:
    "Packages for couples, honeymoons, long stays, quiet weeks and the turn of the year, each with what it includes, when it is valid and what it costs.",
  path: "/offers",
  image: images.beachSunset,
});

export default function OffersPage() {
  return (
    <>
      <PageIntro title="Stay a little differently">
        <p>
          Packages for staying longer, slower or closer together. Choose one and the booking page works out the price
          for your dates.
          {site.isDemo && " Prices and terms are illustrative, for this demonstration."}
        </p>
      </PageIntro>
      <OfferList offers={offers} />
    </>
  );
}
