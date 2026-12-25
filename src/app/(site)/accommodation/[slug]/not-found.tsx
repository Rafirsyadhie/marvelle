import { NotFoundView } from "@/components/layout/not-found-view";
import { images } from "@/data/images";

export default function RoomNotFound() {
  return (
    <NotFoundView
      title="We have no room by that name"
      text="It may have been renamed, or the link has a typing error. Every room we have is on one page."
      photo={images.poolVillaAbove}
      links={[
        { label: "See all rooms", href: "/accommodation" },
        { label: "Back to the homepage", href: "/" },
      ]}
    />
  );
}
