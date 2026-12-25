import { home } from "@/data/home";
import { TextLink } from "@/components/ui/button";
import { Parallax } from "@/components/ui/parallax";
import { Photo } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";

export function Introduction() {
  const { title, text, images } = home.introduction;

  return (
    <section id="resort" aria-labelledby="intro-title" className="shell section-y scroll-mt-0">
      <div className="grid gap-x-8 md:grid-cols-12">
        <Reveal className="md:col-span-7 lg:col-span-6">
          <h2 id="intro-title" className="display-section">
            {title}
          </h2>
        </Reveal>

        <Reveal effect="wipe" className="mt-12 md:col-span-5 md:col-start-8 md:row-span-2 md:mt-0">
          <Parallax className="aspect-[4/5] md:aspect-auto md:h-full lg:aspect-[3/4] lg:h-auto">
            <Photo photo={images.tall} sizes="(min-width: 768px) 40vw, 100vw" />
          </Parallax>
        </Reveal>

        <div className="mt-12 grid items-end gap-x-8 gap-y-10 md:col-span-7 lg:mt-20 lg:grid-cols-7 lg:self-end">
          <Reveal effect="wipe" className="order-2 lg:order-1 lg:col-span-4">
            <Parallax className="aspect-[5/4]" strength={4}>
              <Photo photo={images.wide} sizes="(min-width: 768px) 32vw, 100vw" />
            </Parallax>
          </Reveal>
          <Reveal className="order-1 lg:order-2 lg:col-span-3" delay={0.1}>
            {text.map((paragraph) => (
              <p key={paragraph} className="mt-4 first:mt-0">
                {paragraph}
              </p>
            ))}
            <TextLink href="/about" className="mt-5">
              Read our story
            </TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
