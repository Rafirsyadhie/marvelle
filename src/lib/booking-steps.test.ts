import { describe, expect, it } from "vitest";
import { furthestStep, resolveStep } from "@/lib/booking-steps";

const today = "2027-04-01";
const search = { checkIn: "2027-05-01", checkOut: "2027-05-04", adults: 2, children: 0, rooms: 1 };
const guest = {
  firstName: "Ayu",
  lastName: "Lestari",
  email: "ayu@example.com",
  phone: "+62 361 000 000",
  country: "Indonesia",
  requests: "",
};
const nothing = { search: null, roomSlug: null, guest: null };

describe("reservation steps", () => {
  it("moves forward as answers come in", () => {
    expect(furthestStep(nothing, today)).toBe("dates");
    expect(furthestStep({ ...nothing, search }, today)).toBe("room");
    expect(furthestStep({ ...nothing, search, roomSlug: "garden-suite" }, today)).toBe("details");
    expect(furthestStep({ search, roomSlug: "garden-suite", guest }, today)).toBe("review");
  });

  it("falls back when an earlier answer stops being valid", () => {
    expect(furthestStep({ search, roomSlug: "garden-suite", guest }, "2027-05-02")).toBe("dates");
    expect(furthestStep({ search: { ...search, adults: 5 }, roomSlug: "garden-suite", guest }, today)).toBe("room");
    expect(furthestStep({ search, roomSlug: "castle", guest }, today)).toBe("room");
    expect(furthestStep({ search, roomSlug: "garden-suite", guest: { ...guest, email: "ayu" } }, today)).toBe(
      "details",
    );
  });

  it("never opens a step whose answers are missing", () => {
    expect(resolveStep("review", nothing, today)).toBe("dates");
    expect(resolveStep("review", { ...nothing, search }, today)).toBe("room");
    expect(resolveStep("dates", { search, roomSlug: "garden-suite", guest }, today)).toBe("dates");
    expect(resolveStep("somewhere", { search, roomSlug: "garden-suite", guest }, today)).toBe("dates");
  });
});
