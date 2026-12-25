import { menu, restaurant, signatureDishes } from "@/data/dining";
import { images } from "@/data/images";
import { ButtonLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { formatPrice } from "@/lib/utils";

const allDishes = menu.flatMap((category) => category.items);

export function DiningPreview() {
  const dishes = signatureDishes.map((dish) => ({
    ...dish,
    price: allDishes.find((item) => item.name === dish.name)?.price,
  }));

  return (
    <section aria-labelledby="dining-title" className="shell section-y">
      <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="relative md:col-span-6 md:pb-24">
          <Reveal effect="wipe">
            <Parallax className="aspect-[4/5]">
              <Photo photo={restaurant.images.room} sizes="(min-width: 768px) 48vw, 100vw" />
            </Parallax>
          </Reveal>
          <Reveal
            effect="wipe"
            delay={0.2}
            className="absolute -bottom-10 left-1/2 hidden w-3/5 border-10 border-ivory bg-ivory md:bottom-0 md:block lg:left-[58%]"
          >
            <div className="relative aspect-square">
              <Photo photo={images.scallop} sizes="28vw" />
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-5 md:col-start-8 lg:pt-10">
          <Reveal>
            <h2 id="dining-title" className="display-section">
              Dinner in a rice barn, cooked over coconut husk
            </h2>
            <p className="lede mt-6">{restaurant.summary}</p>
          </Reveal>
          <Reveal className="mt-10">
            <h3 className="display-small">On the menu at {restaurant.name}</h3>
            <ul className="mt-3 border-t border-line">
              {dishes.map((dish) => (
                <li key={dish.name} className="border-b border-line py-4">
                  <div className="flex items-baseline justify-between gap-6 font-medium">
                    <span>{dish.name}</span>
                    {dish.price !== undefined && <span className="tabular-nums">{formatPrice(dish.price)}</span>}
                  </div>
                  <p className="mt-1 max-w-[46ch] text-[0.9375rem] text-taupe-text">{dish.description}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href="/dining#menu" className="mt-8">
              View the menu
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
