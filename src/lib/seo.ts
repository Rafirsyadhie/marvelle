import type { Metadata } from "next";
import type { Photo } from "@/types";
import { site } from "@/config/site";

/** Page metadata with matching Open Graph and Twitter tags. */
export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  image?: Photo;
}): Metadata {
  const { title, description, path, image } = input;
  const pictures = image ? [{ url: image.src, alt: image.alt }] : [{ url: "/og.jpg", width: 1200, height: 630, alt: site.name }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: pictures,
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: pictures },
  };
}
