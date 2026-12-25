import type { GuestDetails, StaySearch } from "@/types";
import { getRoom } from "@/data/accommodations";
import { checkRoom, isValidSearch } from "@/lib/booking";
import { guestSchema } from "@/lib/validation";

export const bookingSteps = [
  { id: "dates", label: "Dates" },
  { id: "room", label: "Room" },
  { id: "details", label: "Your details" },
  { id: "review", label: "Review" },
] as const;

export type BookingStep = (typeof bookingSteps)[number]["id"];

type Progress = { search: StaySearch | null; roomSlug: string | null; guest: GuestDetails | null };

export const stepIndex = (step: BookingStep) => bookingSteps.findIndex((entry) => entry.id === step);

/** The first step that still needs an answer. Later steps cannot be opened before it. */
export function furthestStep({ search, roomSlug, guest }: Progress, today: string): BookingStep {
  if (!isValidSearch(search, today)) return "dates";
  const room = roomSlug ? getRoom(roomSlug) : undefined;
  if (!room || checkRoom(room, search).status !== "available") return "room";
  if (!guestSchema.safeParse(guest).success) return "details";
  return "review";
}

/** Turns the step in the address into one the visitor may see. */
export function resolveStep(requested: string | null, progress: Progress, today: string): BookingStep {
  const furthest = furthestStep(progress, today);
  const index = bookingSteps.findIndex((entry) => entry.id === requested);
  if (index < 0) return "dates";
  return index > stepIndex(furthest) ? furthest : bookingSteps[index]!.id;
}
