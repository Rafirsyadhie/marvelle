import { testimonials } from "@/data/testimonials";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const offsets = ["", "md:mt-20", "md:mt-40"];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="on-dark bg-forest text-ivory">
      <div className="shell section-y">
        <Reveal contentClassName="grid gap-x-8 gap-y-4 md:grid-cols-12">
          <h2 id="testimonials-title" className="display-section md:col-span-7">
            What people take home
          </h2>
          <p className="max-w-[44ch] self-end text-ivory/90 md:col-span-4 md:col-start-9">
            Sample notes, written to show this section. They are fictional and not reviews by real guests.
          </p>
        </Reveal>
        <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <li key={testimonial.quote} className={cn(offsets[index % offsets.length])}>
              <Reveal delay={index * 0.08}>
                <figure className="border-t border-line-light pt-7">
                  <blockquote className="font-display text-[1.625rem] leading-[1.28] font-medium lg:text-[1.875rem]">
                    <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-7 text-[0.9375rem]">
                    <span className="block font-medium">{testimonial.guest}</span>
                    <span className="block text-sand">{testimonial.stay}</span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
