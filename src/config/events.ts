// Upcoming public stops. Used when EVENTS_FEED_URL in site.ts is empty or fails.
// Dates are YYYY-MM-DD. Past stops hide themselves. Never add private events here.

export type EventStop = {
  id: string;
  name: string;
  venue?: string;
  suburb: string;
  /** First day. */
  start: string;
  /** Last day (same as start for a one-day event). */
  end: string;
  /** Shown as written, e.g. "Every day" or "Sat and Sun". */
  days?: string;
  /** Opening hours, once confirmed. Leave out until then; nothing is shown in its place. */
  hours?: string;
  url?: string;
  /** Turns on the "We're live now" pill. */
  isLive?: boolean;
  /** Anything marked private is never shown. */
  isPrivate?: boolean;
};

export const EVENTS: EventStop[] = [
  {
    id: "fringe-garden-2027",
    name: "Adelaide Fringe at The Garden of Unearthly Delights",
    venue: "Rundle Park",
    suburb: "Adelaide",
    start: "2027-02-19",
    end: "2027-03-21",
    days: "Every day",
  },
  {
    id: "eid-festival-2027",
    name: "Adelaide Eid Festival",
    venue: "Adelaide Showground",
    suburb: "Wayville",
    start: "2027-03-20",
    end: "2027-03-21",
    hours: "12 pm to 8:30 pm",
  },
];
