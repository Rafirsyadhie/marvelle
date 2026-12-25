import type { Metadata } from "next";
import { NotFoundView } from "@/components/layout/not-found-view";
import { images } from "@/data/images";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <NotFoundView
      title="This path ends in the garden"
      text="The page you were looking for has moved or never existed. These two still lead somewhere."
      photo={images.jungle}
      links={[
        { label: "Back to the homepage", href: "/" },
        { label: "See the rooms", href: "/accommodation" },
      ]}
    />
  );
}
