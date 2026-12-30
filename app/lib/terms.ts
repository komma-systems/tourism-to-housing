// The commercial terms of the instrument, in one place. Settled with Clara on
// 30 December 2026 and recorded in docs/DECISIONS.md. The site, the copy and the
// subscription register contract all read from here, so a change to the ladder
// is a change to this file and nothing else.

export const TICKET_EURC = 1_000;

/** Coupon paid to the subscriber, in basis points. */
export const COUPON_BPS = 275;

/** Rate the housing cooperative borrows at, in basis points. The difference
 *  between this and the coupon is the first-loss buffer, which is what makes the
 *  claim that the return is funded by the structure rather than by residents
 *  hold up. */
export const LOAN_BPS = 300;

export const TERM_YEARS = 5;

/** Smallest custom subscription, in tickets. Below the entry pack so a small
 *  guesthouse is not shut out. */
export const CUSTOM_MIN_TICKETS = 5;

export interface Pack {
  id: "small" | "mid" | "large";
  label: string;
  audience: string;
  tickets: number;
}

export const PACKS: Pack[] = [
  { id: "small", label: "Twenty-five", audience: "Small hotel or guesthouse", tickets: 25 },
  { id: "mid", label: "One hundred", audience: "Mid-size hotel", tickets: 100 },
  { id: "large", label: "Five hundred", audience: "Group, chain or attraction", tickets: 500 },
];

export const bpsToPct = (bps: number): string => `${(bps / 100).toFixed(2)}%`;

export const COUPON = bpsToPct(COUPON_BPS); // "2.75%"
export const LOAN_RATE = bpsToPct(LOAN_BPS); // "3.00%"

export const ticketsToEURC = (tickets: number): number => tickets * TICKET_EURC;

/** Simple (non-compounding) coupon over the full term, which is how these
 *  cooperative issues are usually quoted. */
export const couponOverTerm = (tickets: number): number =>
  Math.round((ticketsToEURC(tickets) * COUPON_BPS * TERM_YEARS) / 10_000);

export const annualCoupon = (tickets: number): number =>
  Math.round((ticketsToEURC(tickets) * COUPON_BPS) / 10_000);

export function eurc(n: number): string {
  return new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(n);
}

/** One series at a time in the prototype. A series fixes the coupon and the term,
 *  so a later change of rate opens a new series instead of rewriting this one. */
export const SERIES = {
  ref: "RETORN-2027-A",
  opened: "2027",
  couponBps: COUPON_BPS,
  termYears: TERM_YEARS,
  jurisdiction: "Catalonia",
} as const;
