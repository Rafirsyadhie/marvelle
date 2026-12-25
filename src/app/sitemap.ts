import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { rooms } from "@/data/accommodations";
import { experiences } from "@/data/experiences";

export const dynamic = "force-static";

const pages = [
  "",
  "/accommodation",
  "/experiences",
  "/dining",
  "/wellness",
  "/offers",
  "/gallery",
  "/about",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...rooms.map((room) => `/accommodation/${room.slug}`),
    ...experiences.map((experience) => `/experiences/${experience.slug}`),
    "/booking",
  ].map((path) => ({ url: `${site.url}${path}` }));
}
