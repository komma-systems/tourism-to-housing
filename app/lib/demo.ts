// The guided walkthrough's state machine.
//
// Everything here is local to the browser tab and deterministic: no network, no
// wallet, no chain, no storage. It exists so a reviewer can follow one
// acquisition from a tourism operator's commitment through to a verified
// housing outcome and see which transitions the design refuses to make.
//
// The rules the reducer enforces, which are the point of the exercise:
//   1. Allocated capital can never exceed committed capital that is not already
//      allocated.
//   2. Capital cannot be allocated to a case that has not been approved.
//   3. A case cannot be approved while any eligibility condition is unmet.
//   4. Verification cannot happen before the acquisition has closed.
//   5. An outcome credential cannot be issued until verification has passed.
// Every blocked transition returns a reason instead of silently doing nothing.
//
// The figures are illustrative euros for a proposed real-world instrument. They
// are not the EURC test token used on the Arc testnet path, and no part of this
// file touches a contract.

import { COUPON_BPS, TERM_YEARS, TICKET_EURC, annualCoupon } from "./terms";

export type Stage = "commit" | "prepare" | "decide" | "close" | "credential";

export const STAGES: { id: Stage; label: string; actor: string }[] = [
  { id: "commit", label: "Commit capital", actor: "Tourism operator" },
  { id: "prepare", label: "Prepare an acquisition", actor: "Housing organisation" },
  { id: "decide", label: "Approve and allocate", actor: "Community allocation group" },
  { id: "close", label: "Close and verify", actor: "Independent verifier" },
  { id: "credential", label: "Public credential", actor: "Anyone" },
];

export type CaseStatus =
  | "available"
  | "submitted"
  | "approved"
  | "declined"
  | "allocated"
  | "closed"
  | "verified"
  | "expired";

export interface EligibilityCheck {
  id: string;
  label: string;
  met: boolean;
  /** Why it is met or not, in words a non-specialist can follow. */
  detail: string;
}

export interface AcquisitionCase {
  id: string;
  name: string;
  district: string;
  homes: number;
  sqm: number;
  /** Asking price in the deed, illustrative euros. */
  priceEUR: number;
  /** What the housing organisation brings itself. */
  ownFundsEUR: number;
  /** What it asks the pool for. */
  requestEUR: number;
  /** Days left in the illustrative decision window. */
  windowDays: number;
  status: CaseStatus;
  eligibility: EligibilityCheck[];
  allocatedEUR: number;
  /** Set once the illustrative purchase completes. */
  closed: boolean;
  /** Set once the verifier has checked the evidence. */
  verified: boolean;
  verifierNote?: string;
  declineReason?: string;
}

export interface Commitment {
  id: string;
  operator: string;
  tickets: number;
  amountEUR: number;
  /** Illustrative annual interest under the proposed instrument. */
  annualEUR: number;
}

export type CredentialKind = "commitment" | "outcome";

export interface Credential {
  id: string;
  kind: CredentialKind;
  holder: string;
  amountEUR: number;
  caseId?: string;
  homes?: number;
  sqm?: number;
  issuedOn: string;
  /** What this credential does and does not attest. */
  attests: string;
  excludes: string;
}

export interface LogEntry {
  actor: string;
  text: string;
  /** True when the machine refused the transition. */
  refused?: boolean;
}

export interface DemoState {
  stage: Stage;
  /** Standing commitments already in the illustrative pool before the visitor arrives. */
  baselineEUR: number;
  commitments: Commitment[];
  cases: AcquisitionCase[];
  credentials: Credential[];
  log: LogEntry[];
  /** The case the visitor is working on. */
  activeCaseId: string | null;
}

export const DEMO_OPERATOR = "Hotel Exemple, a fictional operator";
export const DEMO_DATE = "2027-05-18";

/** Standing commitments from other operators, so the visitor's own commitment is
 *  not the only money in the pool. A round, obviously illustrative number. */
const BASELINE_EUR = 1_200_000;

function baseCases(): AcquisitionCase[] {
  return [
    {
      id: "SYN-01",
      name: "Four-storey block, synthetic case",
      district: "Sants, Barcelona",
      homes: 9,
      sqm: 612,
      priceEUR: 1_450_000,
      ownFundsEUR: 520_000,
      requestEUR: 930_000,
      windowDays: 41,
      status: "available",
      eligibility: [
        {
          id: "nonprofit",
          label: "Acquirer is a non-profit housing organisation",
          met: true,
          detail: "A right-of-use cooperative, which is the form the ordinance contemplates.",
        },
        {
          id: "tenure",
          label: "Permanent stewardship recorded on the title",
          met: true,
          detail: "Right of use for residents, with resale into the market blocked by the deed.",
        },
        {
          id: "residents",
          label: "Sitting residents consulted and party to the plan",
          met: true,
          detail: "All nine households are in the cooperative and keep their homes.",
        },
        {
          id: "window",
          label: "Decision window still open",
          met: true,
          detail: "41 days left in this illustrative window.",
        },
      ],
      allocatedEUR: 0,
      closed: false,
      verified: false,
    },
    {
      id: "SYN-02",
      name: "Two adjoining blocks, synthetic case",
      district: "Nou Barris, Barcelona",
      homes: 22,
      sqm: 1_480,
      priceEUR: 3_100_000,
      ownFundsEUR: 600_000,
      requestEUR: 2_500_000,
      windowDays: 12,
      status: "available",
      eligibility: [
        {
          id: "nonprofit",
          label: "Acquirer is a non-profit housing organisation",
          met: true,
          detail: "A tenants' association in the process of constituting a cooperative.",
        },
        {
          id: "tenure",
          label: "Permanent stewardship recorded on the title",
          met: false,
          detail: "The stewardship arrangement is still being drafted, so nothing binds a resale.",
        },
        {
          id: "residents",
          label: "Sitting residents consulted and party to the plan",
          met: true,
          detail: "Eighteen of 22 households are organised, four are undecided.",
        },
        {
          id: "window",
          label: "Decision window still open",
          met: true,
          detail: "12 days left in this illustrative window.",
        },
      ],
      allocatedEUR: 0,
      closed: false,
      verified: false,
    },
  ];
}

export function initialState(): DemoState {
  return {
    stage: "commit",
    baselineEUR: BASELINE_EUR,
    commitments: [],
    cases: baseCases(),
    credentials: [],
    activeCaseId: null,
    log: [
      {
        actor: "Illustrative scenario",
        text: `Standing commitments of ${BASELINE_EUR.toLocaleString("en-GB")} euros are already in the pool, from operators who are not you.`,
      },
    ],
  };
}

/** Everything committed, including the baseline. */
export function committedEUR(s: DemoState): number {
  return s.baselineEUR + s.commitments.reduce((n, c) => n + c.amountEUR, 0);
}

export function allocatedEUR(s: DemoState): number {
  return s.cases.reduce((n, c) => n + c.allocatedEUR, 0);
}

/** Committed and not yet allocated. This is the number an allocation is checked against. */
export function availableEUR(s: DemoState): number {
  return committedEUR(s) - allocatedEUR(s);
}

export function securedHomes(s: DemoState): number {
  return s.cases.filter((c) => c.verified).reduce((n, c) => n + c.homes, 0);
}

export function securedSqm(s: DemoState): number {
  return s.cases.filter((c) => c.verified).reduce((n, c) => n + c.sqm, 0);
}

export type Action =
  | { type: "commit"; tickets: number }
  | { type: "submit"; caseId: string }
  | { type: "approve"; caseId: string }
  | { type: "decline"; caseId: string; reason: string }
  | { type: "allocate"; caseId: string }
  | { type: "close"; caseId: string }
  | { type: "verify"; caseId: string }
  | { type: "issueOutcome"; caseId: string }
  | { type: "expire"; caseId: string }
  | { type: "reset" };

export interface Result {
  state: DemoState;
  /** Present when the transition was refused, with the reason. */
  refused?: string;
}

function money(n: number): string {
  return n.toLocaleString("en-GB");
}

function withLog(s: DemoState, entry: LogEntry): DemoState {
  return { ...s, log: [...s.log, entry] };
}

function refuse(s: DemoState, actor: string, reason: string): Result {
  return { state: withLog(s, { actor, text: reason, refused: true }), refused: reason };
}

function mapCase(s: DemoState, id: string, f: (c: AcquisitionCase) => AcquisitionCase): DemoState {
  return { ...s, cases: s.cases.map((c) => (c.id === id ? f(c) : c)) };
}

export function reduce(state: DemoState, action: Action): Result {
  const findCase = (id: string) => state.cases.find((c) => c.id === id);

  switch (action.type) {
    case "reset":
      return { state: initialState() };

    case "commit": {
      const tickets = Math.floor(action.tickets);
      if (!Number.isFinite(tickets) || tickets < 1) {
        return refuse(state, "Tourism operator", "A commitment has to be at least one ticket.");
      }
      const amountEUR = tickets * TICKET_EURC;
      const commitment: Commitment = {
        id: `C-${state.commitments.length + 1}`,
        operator: DEMO_OPERATOR,
        tickets,
        amountEUR,
        annualEUR: annualCoupon(tickets),
      };
      const credential: Credential = {
        id: `RETORN-COM-${state.credentials.length + 1}`,
        kind: "commitment",
        holder: DEMO_OPERATOR,
        amountEUR,
        issuedOn: DEMO_DATE,
        attests:
          "that this operator committed the stated amount to the pool for the stated period, under an illustrative instrument",
        excludes:
          "any claim that homes have been acquired, any ownership of property, any governance right over residents, and any share of property appreciation",
      };
      let next: DemoState = {
        ...state,
        stage: "prepare",
        commitments: [...state.commitments, commitment],
        credentials: [...state.credentials, credential],
      };
      next = withLog(next, {
        actor: "Tourism operator",
        text: `Committed ${money(amountEUR)} euros, ${tickets} tickets of ${money(TICKET_EURC)}. Illustrative interest ${money(commitment.annualEUR)} euros a year at ${(COUPON_BPS / 100).toFixed(2)} per cent over ${TERM_YEARS} years.`,
      });
      next = withLog(next, {
        actor: "Register",
        text: "A capital-committed credential was issued. It says nothing about homes.",
      });
      return { state: next };
    }

    case "submit": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Housing organisation", "No such case.");
      if (c.status !== "available") {
        return refuse(state, "Housing organisation", `Case ${c.id} has already been submitted.`);
      }
      let next = mapCase({ ...state, stage: "decide", activeCaseId: c.id }, c.id, (x) => ({
        ...x,
        status: "submitted",
      }));
      next = withLog(next, {
        actor: "Housing organisation",
        text: `Submitted ${c.id} in ${c.district}: ${c.homes} homes, asking price ${money(c.priceEUR)} euros, ${money(c.ownFundsEUR)} euros of own funds, requesting ${money(c.requestEUR)} euros from the pool.`,
      });
      return { state: next };
    }

    case "approve": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Community allocation group", "No such case.");
      if (c.status !== "submitted") {
        return refuse(
          state,
          "Community allocation group",
          `Case ${c.id} is ${c.status}, so there is nothing to approve.`,
        );
      }
      const unmet = c.eligibility.filter((e) => !e.met);
      if (unmet.length > 0) {
        return refuse(
          state,
          "Community allocation group",
          `Approval refused. ${unmet.length === 1 ? "One condition is" : `${unmet.length} conditions are`} unmet: ${unmet.map((u) => u.label.toLowerCase()).join("; ")}.`,
        );
      }
      let next = mapCase(state, c.id, (x) => ({ ...x, status: "approved" }));
      next = withLog(next, {
        actor: "Community allocation group",
        text: `Approved ${c.id}. All ${c.eligibility.length} eligibility conditions are met. Tourism contributors took no part in this decision.`,
      });
      return { state: next };
    }

    case "decline": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Community allocation group", "No such case.");
      if (c.status !== "submitted") {
        return refuse(state, "Community allocation group", `Case ${c.id} is ${c.status}.`);
      }
      let next = mapCase(state, c.id, (x) => ({
        ...x,
        status: "declined",
        declineReason: action.reason,
      }));
      next = withLog(next, {
        actor: "Community allocation group",
        text: `Declined ${c.id}. ${action.reason} No capital moves and no credential is issued.`,
      });
      return { state: next };
    }

    case "expire": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Illustrative scenario", "No such case.");
      if (c.status === "verified" || c.status === "closed") {
        return refuse(state, "Illustrative scenario", `Case ${c.id} has already completed.`);
      }
      let next = mapCase(state, c.id, (x) => ({ ...x, status: "expired", allocatedEUR: 0 }));
      next = withLog(next, {
        actor: "Illustrative scenario",
        text: `The window on ${c.id} closed before a decision. Any allocation is released back to the pool and no credential is issued.`,
      });
      return { state: next };
    }

    case "allocate": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Community allocation group", "No such case.");
      if (c.status !== "approved") {
        return refuse(
          state,
          "Community allocation group",
          `Capital cannot be allocated to ${c.id} while it is ${c.status}. Approval comes first.`,
        );
      }
      const free = availableEUR(state);
      if (c.requestEUR > free) {
        return refuse(
          state,
          "Community allocation group",
          `Allocation refused. ${c.id} needs ${money(c.requestEUR)} euros and only ${money(free)} euros is committed and unallocated, a gap of ${money(c.requestEUR - free)} euros.`,
        );
      }
      let next = mapCase({ ...state, stage: "close" }, c.id, (x) => ({
        ...x,
        status: "allocated",
        allocatedEUR: x.requestEUR,
      }));
      next = withLog(next, {
        actor: "Community allocation group",
        text: `Allocated ${money(c.requestEUR)} euros to ${c.id}. Committed and unallocated capital falls to ${money(availableEUR(next))} euros.`,
      });
      return { state: next };
    }

    case "close": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Housing organisation", "No such case.");
      if (c.status !== "allocated") {
        return refuse(
          state,
          "Housing organisation",
          `${c.id} cannot complete a purchase before capital is allocated to it.`,
        );
      }
      let next = mapCase(state, c.id, (x) => ({ ...x, status: "closed", closed: true }));
      next = withLog(next, {
        actor: "Housing organisation",
        text: `Illustrative purchase of ${c.id} completed. Nothing is verified yet, and the record so far only says that a transaction was reported.`,
      });
      return { state: next };
    }

    case "verify": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Independent verifier", "No such case.");
      if (!c.closed) {
        return refuse(
          state,
          "Independent verifier",
          `Nothing to verify on ${c.id}. A verifier checks evidence of a completed acquisition, and there is none.`,
        );
      }
      if (c.verified) {
        return refuse(state, "Independent verifier", `${c.id} is already verified.`);
      }
      let next = mapCase({ ...state, stage: "credential" }, c.id, (x) => ({
        ...x,
        status: "verified",
        verified: true,
        verifierNote:
          "Deed, stewardship clause and resident agreements seen. Homes and floor area match the submission.",
      }));
      next = withLog(next, {
        actor: "Independent verifier",
        text: `Verified ${c.id}: ${c.homes} homes, ${money(c.sqm)} square metres, stewardship recorded on the title. The verifier is not the pool and not the housing organisation.`,
      });
      return { state: next };
    }

    case "issueOutcome": {
      const c = findCase(action.caseId);
      if (!c) return refuse(state, "Register", "No such case.");
      if (!c.verified) {
        return refuse(
          state,
          "Register",
          `A homes-secured credential cannot be issued for ${c.id} until an independent verifier has passed it.`,
        );
      }
      if (state.credentials.some((x) => x.kind === "outcome" && x.caseId === c.id)) {
        return refuse(state, "Register", `An outcome credential for ${c.id} already exists.`);
      }
      const credential: Credential = {
        id: `RETORN-OUT-${state.credentials.length + 1}`,
        kind: "outcome",
        holder: DEMO_OPERATOR,
        amountEUR: c.allocatedEUR,
        caseId: c.id,
        homes: c.homes,
        sqm: c.sqm,
        issuedOn: DEMO_DATE,
        attests:
          "that an independent verifier saw evidence of a completed acquisition and of the stewardship protections recorded on the title",
        excludes:
          "any ownership or interest in the building, any right over the residents, and any statement about what happens to the building beyond the recorded stewardship arrangement",
      };
      let next: DemoState = { ...state, credentials: [...state.credentials, credential] };
      next = withLog(next, {
        actor: "Register",
        text: `Homes-secured credential issued against ${c.id}. ${c.homes} homes, ${money(c.sqm)} square metres.`,
      });
      return { state: next };
    }
  }
}

/** Convenience for the UI: what the visitor should do next, and from which role. */
export function nextStep(s: DemoState): { stage: Stage; prompt: string } {
  if (s.commitments.length === 0) {
    return { stage: "commit", prompt: "Commit capital as a tourism operator." };
  }
  const active = s.cases.find((c) => c.id === s.activeCaseId);
  if (!active) {
    return { stage: "prepare", prompt: "Submit one of the two synthetic acquisition cases." };
  }
  switch (active.status) {
    case "submitted":
      return { stage: "decide", prompt: "Review eligibility, then approve or decline." };
    case "approved":
      return { stage: "decide", prompt: "Allocate capital against the approval." };
    case "allocated":
      return { stage: "close", prompt: "Complete the illustrative purchase." };
    case "closed":
      return { stage: "close", prompt: "Have the independent verifier check the evidence." };
    case "verified":
      return { stage: "credential", prompt: "Issue the homes-secured credential." };
    default:
      return { stage: "prepare", prompt: "Submit the other case, or reset the example." };
  }
}
