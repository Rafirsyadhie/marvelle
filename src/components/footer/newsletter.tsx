import { images } from "@/data/images";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";

export function Newsletter() {
  return (
    <section aria-labelledby="newsletter-title" className="grid bg-cream md:grid-cols-12">
      <Parallax className="aspect-[4/3] md:col-span-5 md:aspect-auto md:min-h-[30rem]">
        <Photo photo={images.sunsetPalms} sizes="(min-width: 768px) 42vw, 100vw" decorative />
      </Parallax>
      <div className="flex items-center px-[clamp(1.25rem,4.4vw,4.5rem)] py-16 md:col-span-7 md:py-20 lg:pl-24">
        <div>
          <h2 id="newsletter-title" className="display-section max-w-[14ch]">
            Four letters a year, from the garden
          </h2>
          <p className="measure mt-5 mb-8">
            What is flowering, what the boats are bringing in and the quiet weeks nobody else has noticed yet.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
