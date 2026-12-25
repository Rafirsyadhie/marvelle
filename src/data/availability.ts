/**
 * Demonstration availability. Nothing here is connected to a real property.
 *
 * Each entry takes a number of units out of a room category for a span of the
 * year. Dates are month-day pairs that repeat every year, so the demo never
 * goes out of date. A span may run over New Year (12-20 to 01-05).
 */
export type AvailabilityBlock = {
  roomSlug: string;
  /** First night taken, MM-dd. */
  from: string;
  /** Last night taken, MM-dd. */
  to: string;
  unitsTaken: number;
};

export const availabilityBlocks: AvailabilityBlock[] = [
  // The single Residence is let for long blocks through the year.
  { roomSlug: "presidential-residence", from: "01-08", to: "01-17", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "02-10", to: "02-18", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "04-02", to: "04-12", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "06-20", to: "07-04", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "08-05", to: "08-24", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "10-11", to: "10-19", unitsTaken: 1 },
  { roomSlug: "presidential-residence", from: "12-20", to: "01-04", unitsTaken: 1 },

  // School holidays fill the family villas first.
  { roomSlug: "courtyard-family-villa", from: "03-28", to: "04-14", unitsTaken: 3 },
  { roomSlug: "courtyard-family-villa", from: "06-24", to: "07-31", unitsTaken: 4 },
  { roomSlug: "courtyard-family-villa", from: "08-01", to: "08-27", unitsTaken: 3 },
  { roomSlug: "courtyard-family-villa", from: "12-22", to: "01-03", unitsTaken: 4 },

  // Honeymoon season for the pool villas.
  { roomSlug: "private-pool-villa", from: "02-12", to: "02-16", unitsTaken: 8 },
  { roomSlug: "private-pool-villa", from: "05-15", to: "06-15", unitsTaken: 5 },
  { roomSlug: "private-pool-villa", from: "07-10", to: "08-20", unitsTaken: 6 },
  { roomSlug: "private-pool-villa", from: "12-24", to: "01-02", unitsTaken: 7 },

  { roomSlug: "ocean-view-suite", from: "07-01", to: "08-31", unitsTaken: 7 },
  { roomSlug: "ocean-view-suite", from: "09-12", to: "09-16", unitsTaken: 10 },
  { roomSlug: "ocean-view-suite", from: "12-26", to: "01-02", unitsTaken: 10 },

  { roomSlug: "garden-suite", from: "07-15", to: "08-15", unitsTaken: 9 },
  { roomSlug: "garden-suite", from: "12-24", to: "01-02", unitsTaken: 10 },

  { roomSlug: "canopy-room", from: "03-05", to: "03-09", unitsTaken: 10 },
  { roomSlug: "canopy-room", from: "07-20", to: "08-10", unitsTaken: 8 },
];
