import type { Photo as PhotoData } from "@/types";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";

type NotFoundViewProps = {
  title: string;
  text: string;
  photo: PhotoData;
  links: { label: string; href: string }[];
};

/** Shown when an address does not exist. */
export function NotFoundView({ title, text, photo, links }: NotFoundViewProps) {
  return (
    <PageHero title={title} text={text} photo={photo}>
      <div className="mt-6 flex flex-wrap gap-3">
        {links.map((link, index) => (
          <ButtonLink key={link.href} href={link.href} variant={index === 0 ? "light" : "outline-light"}>
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </PageHero>
  );
}
