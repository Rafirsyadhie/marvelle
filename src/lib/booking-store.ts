"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import type { GuestDetails, StaySearch } from "@/types";

/**
 * The reservation in progress. It is kept in sessionStorage, so it survives a
 * reload and is gone when the tab closes. Nothing is sent anywhere.
 */
const searchShape = z.object({
  checkIn: z.string(),
  checkOut: z.string(),
  adults: z.number(),
  children: z.number(),
  rooms: z.number(),
});

const guestShape = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  phone: z.string(),
  country: z.string(),
  requests: z.string(),
});

const bookingShape = z.object({
  search: searchShape.nullable(),
  roomSlug: z.string().nullable(),
  offerSlug: z.string().nullable(),
  guest: guestShape.nullable(),
  confirmation: z
    .object({
      reference: z.string(),
      search: searchShape,
      roomSlug: z.string(),
      offerSlug: z.string().nullable(),
      guest: guestShape,
    })
    .nullable(),
});

export type Confirmation = {
  reference: string;
  search: StaySearch;
  roomSlug: string;
  offerSlug: string | null;
  guest: GuestDetails;
};

export type Booking = {
  search: StaySearch | null;
  roomSlug: string | null;
  offerSlug: string | null;
  /** May still be incomplete while the form is being filled in. */
  guest: GuestDetails | null;
  confirmation: Confirmation | null;
};

const STORAGE_KEY = "resort-booking";
const empty: Booking = { search: null, roomSlug: null, offerSlug: null, guest: null, confirmation: null };

let current: Booking | null = null;
const listeners = new Set<() => void>();

function read(): Booking {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed = saved ? bookingShape.safeParse(JSON.parse(saved)) : null;
    if (parsed?.success) return parsed.data;
  } catch {
    // Storage is blocked or damaged: start fresh and keep the booking in memory.
  }
  return empty;
}

function getSnapshot(): Booking {
  current ??= read();
  return current;
}

function write(next: Booking) {
  current = next;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // The flow still works from memory.
  }
  listeners.forEach((listener) => listener());
}

export function updateBooking(change: Partial<Booking>) {
  write({ ...getSnapshot(), ...change });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The booking in progress, or null while the page is still static HTML. */
export function useBooking(): Booking | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
