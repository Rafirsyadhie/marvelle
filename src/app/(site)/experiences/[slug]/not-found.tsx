import { NotFoundView } from "@/components/layout/not-found-view";
import { images } from "@/data/images";

export default function ExperienceNotFound() {
  return (
    <NotFoundView
      title="That trip is not on the board"
      text="The link may be old, or the season has changed. Everything we arrange is listed on one page."
      photo={images.palmRiver}
      links={[
        { label: "See all experiences", href: "/experiences" },
        { label: "Back to the homepage", href: "/" },
      ]}
    />
  );
}
