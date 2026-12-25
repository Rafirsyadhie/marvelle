import type { GalleryCategory, GalleryItem } from "@/types";
import { images } from "@/data/images";

export const galleryCategories: GalleryCategory[] = [
  "Architecture",
  "Accommodation",
  "Dining",
  "Wellness",
  "Experiences",
  "Nature",
];

const item = (
  photo: GalleryItem["photo"],
  category: GalleryCategory,
  orientation: GalleryItem["orientation"] = "landscape",
): GalleryItem => ({ photo, category, orientation });

/**
 * Order matters: the first eight appear on the homepage, where each pair of
 * one landscape and one portrait fills a column.
 */
export const gallery: GalleryItem[] = [
  item(images.waterCourt, "Architecture"),
  item(images.poolSwimmer, "Architecture", "portrait"),
  item(images.yogaValley, "Wellness", "portrait"),
  item(images.bay, "Nature"),
  item(images.oceanSuiteDeck, "Accommodation"),
  item(images.conservatory, "Dining", "portrait"),
  item(images.gatePink, "Experiences", "portrait"),
  item(images.kayak, "Experiences"),
  item(images.pavilionPool, "Architecture"),
  item(images.poolVillaAbove, "Accommodation", "portrait"),
  item(images.scallop, "Dining", "portrait"),
  item(images.mistyTerraces, "Nature"),
  item(images.jogloPalms, "Architecture", "portrait"),
  item(images.flowerRitual, "Wellness"),
  item(images.lakeTemple, "Experiences", "portrait"),
  item(images.residenceSuite, "Accommodation"),
  item(images.deckOcean, "Architecture"),
  item(images.tableGold, "Dining"),
  item(images.palmRiver, "Experiences", "portrait"),
  item(images.poolVillaLounge, "Accommodation"),
  item(images.amberBottle, "Wellness", "portrait"),
  item(images.waveAerial, "Nature", "portrait"),
  item(images.umbrellaTerrace, "Architecture", "portrait"),
  item(images.oldFashioned, "Dining"),
  item(images.gardenSuiteBath, "Accommodation"),
  item(images.beachSunset, "Experiences", "portrait"),
  item(images.candlesBrush, "Wellness", "portrait"),
  item(images.riceMorning, "Nature"),
  item(images.poolPalms, "Architecture"),
  item(images.figs, "Dining", "portrait"),
  item(images.seaTemple, "Experiences"),
  item(images.courtyardVilla, "Accommodation", "portrait"),
  item(images.hotStone, "Wellness"),
  item(images.headland, "Nature", "portrait"),
  item(images.breakfast, "Dining"),
  item(images.loungersSea, "Architecture"),
  item(images.palmCoast, "Nature", "portrait"),
  item(images.meditationShore, "Wellness"),
];
