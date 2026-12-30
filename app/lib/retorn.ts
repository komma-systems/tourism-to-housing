// Data contract for the subscription desk. Same split as lib/adapter.ts: one
// interface, a mock implementation for Phase A, and a live implementation
// reading the Arc testnet in Phase B. Shapes are fixed here; the pages never
// touch chain types directly.

import { COUPON_BPS, LOAN_BPS, TERM_YEARS, TICKET_EURC } from "./terms";

export type MovementKind = "subscription" | "drawdown" | "attestation" | "repayment";

export interface Subscription {
  /** Certificate number, and the id in the register. */
  id: string;
  operator: string;
  operatorAddress: string;
  ensName?: string;
  tickets: number;
  /** ISO date. */
  subscribed: string;
  /** ISO date, subscribed + term. */
  matures: string;
  couponBps: number;
  /** Registry ids of the buildings this subscription has funded. */
  fundedCommons: string[];
  txHash?: string;
}

export interface Commons {
  id: string;
  /** Neighbourhood, so no project is named as a partner without agreeing to it. */
  name: string;
  city: string;
  ensName?: string;
  /** How the building is held, in plain words. */
  tenure: string;
  homes: number;
  sqm: number;
  status: "Registered" | "Funded" | "Delivered";
  attestedHomes: number;
  attestedSqm: number;
  steward: string;
  stewardName: string;
  drawnEURC: number;
  /** ISO date of the acquisition, where there is one. */
  acquired?: string;
}

export interface Movement {
  id: string;
  date: string;
  kind: MovementKind;
  /** Operator name, cooperative, or steward. */
  counterparty: string;
  amountEURC?: number;
  commonsId?: string;
  detail?: string;
  txHash?: string;
}

export interface PoolState {
  subscribedEURC: number;
  creditExtendedEURC: number;
  outstandingEURC: number;
  commonsCount: number;
  attestedHomes: number;
  attestedSqm: number;
  subscriberCount: number;
  couponBps: number;
  loanBps: number;
  termYears: number;
  /** True when the figures come from chain rather than from the mock. */
  live: boolean;
  contracts: { label: string; address: string; arcscanUrl: string }[];
}

export interface RetornAdapter {
  getPool(): Promise<PoolState>;
  listMovements(): Promise<Movement[]>;
  listSubscriptions(): Promise<Subscription[]>;
  getSubscription(id: string): Promise<Subscription | null>;
  listCommons(): Promise<Commons[]>;
  getCommons(id: string): Promise<Commons | null>;
}

// --- Mock state -------------------------------------------------------------
// A single coherent sequence: three operators subscribe, a cooperative draws on
// the pool to buy inside the pre-emption window, the steward attests delivery.
// Operators are composites, named as types of business rather than as real
// hotels, and buildings are at neighbourhood level. Amounts are plausible
// testnet amounts and the page says so.

const STEWARD = "0x87EcF29aE7655244D728C9D48832E331fFE596B3";

const addr = (n: number) =>
  `0x${n.toString(16).padStart(4, "0")}${"aB3f9C21d4E7".repeat(3)}`.slice(0, 42);

const mockCommons: Commons[] = [
  {
    id: "1",
    name: "Poblenou",
    city: "Barcelona",
    ensName: "poblenou.retorn.eth",
    tenure: "Right-of-use cooperative, 75 years, on municipal land",
    homes: 20,
    sqm: 1300,
    status: "Delivered",
    attestedHomes: 20,
    attestedSqm: 1300,
    steward: STEWARD,
    stewardName: "Resident stewards",
    drawnEURC: 1_400_000,
    acquired: "2027-03-18",
  },
  {
    id: "2",
    name: "Sants",
    city: "Barcelona",
    ensName: "sants.retorn.eth",
    tenure: "Right-of-use cooperative, acquired under pre-emption",
    homes: 11,
    sqm: 740,
    status: "Delivered",
    attestedHomes: 11,
    attestedSqm: 740,
    steward: STEWARD,
    stewardName: "Resident stewards",
    drawnEURC: 820_000,
    acquired: "2027-06-02",
  },
  {
    id: "3",
    name: "Roquetes",
    city: "Barcelona",
    ensName: "roquetes.retorn.eth",
    tenure: "Right-of-use cooperative, notification received, window open",
    homes: 0,
    sqm: 0,
    status: "Registered",
    attestedHomes: 0,
    attestedSqm: 0,
    steward: STEWARD,
    stewardName: "Resident stewards",
    drawnEURC: 0,
  },
];

const mockSubscriptions: Subscription[] = [
  {
    id: "0001",
    operator: "A 34-room hotel in the Eixample",
    operatorAddress: addr(1),
    ensName: "eixample-hotel.retorn.eth",
    tickets: 100,
    subscribed: "2027-01-22",
    matures: "2032-01-22",
    couponBps: COUPON_BPS,
    fundedCommons: ["1"],
    txHash: "0x",
  },
  {
    id: "0002",
    operator: "A guesthouse in Gràcia",
    operatorAddress: addr(2),
    ensName: "gracia-guesthouse.retorn.eth",
    tickets: 25,
    subscribed: "2027-02-04",
    matures: "2032-02-04",
    couponBps: COUPON_BPS,
    fundedCommons: ["1"],
  },
  {
    id: "0003",
    operator: "A visitor attraction on Passeig de Gràcia",
    operatorAddress: addr(3),
    tickets: 500,
    subscribed: "2027-02-27",
    matures: "2032-02-27",
    couponBps: COUPON_BPS,
    fundedCommons: ["1", "2"],
  },
  {
    id: "0004",
    operator: "A hotel group with four properties in the city",
    operatorAddress: addr(4),
    ensName: "four-properties.retorn.eth",
    tickets: 1_500,
    subscribed: "2027-03-02",
    matures: "2032-03-02",
    couponBps: COUPON_BPS,
    fundedCommons: ["1", "2"],
  },
  {
    id: "0005",
    operator: "A campsite on the Costa Brava",
    operatorAddress: addr(5),
    tickets: 60,
    subscribed: "2027-04-14",
    matures: "2032-04-14",
    couponBps: COUPON_BPS,
    fundedCommons: ["2"],
  },
  {
    id: "0006",
    operator: "A tour operator selling city stays",
    operatorAddress: addr(6),
    tickets: 800,
    subscribed: "2027-05-30",
    matures: "2032-05-30",
    couponBps: COUPON_BPS,
    fundedCommons: ["2"],
  },
];

const contracts = [
  {
    label: "TourismImpactPool",
    address: "0x714272F6cB38A74a6A78464406a5b0d5199024Dd",
    arcscanUrl: "https://testnet.arcscan.app/address/0x714272F6cB38A74a6A78464406a5b0d5199024Dd",
  },
  {
    label: "HousingCommonsRegistry",
    address: "0xcB18A2efc62A3Ff4821E319Fec16291908861C28",
    arcscanUrl: "https://testnet.arcscan.app/address/0xcB18A2efc62A3Ff4821E319Fec16291908861C28",
  },
  {
    label: "ProofOfImpact",
    address: "0xD1AA2dfA028a44BC6b145ADF43251B56306972F7",
    arcscanUrl: "https://testnet.arcscan.app/address/0xD1AA2dfA028a44BC6b145ADF43251B56306972F7",
  },
];

const mockMovements: Movement[] = [
  {
    id: "m1",
    date: "2027-01-22",
    kind: "subscription",
    counterparty: "A 34-room hotel in the Eixample",
    amountEURC: 100 * TICKET_EURC,
    detail: "100 tickets",
  },
  {
    id: "m2",
    date: "2027-02-04",
    kind: "subscription",
    counterparty: "A guesthouse in Gràcia",
    amountEURC: 25 * TICKET_EURC,
    detail: "25 tickets",
  },
  {
    id: "m3",
    date: "2027-02-27",
    kind: "subscription",
    counterparty: "A visitor attraction on Passeig de Gràcia",
    amountEURC: 500 * TICKET_EURC,
    detail: "500 tickets",
  },
  {
    id: "m3b",
    date: "2027-03-02",
    kind: "subscription",
    counterparty: "A hotel group with four properties in the city",
    amountEURC: 1_500 * TICKET_EURC,
    detail: "1,500 tickets",
  },
  {
    id: "m3c",
    date: "2027-04-14",
    kind: "subscription",
    counterparty: "A campsite on the Costa Brava",
    amountEURC: 60 * TICKET_EURC,
    detail: "60 tickets",
  },
  {
    id: "m3d",
    date: "2027-05-30",
    kind: "subscription",
    counterparty: "A tour operator selling city stays",
    amountEURC: 800 * TICKET_EURC,
    detail: "800 tickets",
  },
  {
    id: "m4",
    date: "2027-03-18",
    kind: "drawdown",
    counterparty: "Poblenou cooperative",
    amountEURC: 1_400_000,
    commonsId: "1",
    detail: "Acquisition inside the two-month window",
  },
  {
    id: "m5",
    date: "2027-05-09",
    kind: "attestation",
    counterparty: "Resident stewards",
    commonsId: "1",
    detail: "20 homes, 1,300 m² delivered",
  },
  {
    id: "m6",
    date: "2027-06-02",
    kind: "drawdown",
    counterparty: "Sants cooperative",
    amountEURC: 820_000,
    commonsId: "2",
    detail: "Acquisition inside the two-month window",
  },
  {
    id: "m7",
    date: "2027-07-21",
    kind: "attestation",
    counterparty: "Resident stewards",
    commonsId: "2",
    detail: "11 homes, 740 m² delivered",
  },
];

export const mockRetorn: RetornAdapter = {
  async getPool() {
    const subscribedEURC = mockSubscriptions.reduce((n, s) => n + s.tickets * TICKET_EURC, 0);
    const creditExtendedEURC = mockCommons.reduce((n, c) => n + c.drawnEURC, 0);
    return {
      subscribedEURC,
      creditExtendedEURC,
      outstandingEURC: creditExtendedEURC,
      commonsCount: mockCommons.length,
      attestedHomes: mockCommons.reduce((n, c) => n + c.attestedHomes, 0),
      attestedSqm: mockCommons.reduce((n, c) => n + c.attestedSqm, 0),
      subscriberCount: mockSubscriptions.length,
      couponBps: COUPON_BPS,
      loanBps: LOAN_BPS,
      termYears: TERM_YEARS,
      live: false,
      contracts,
    };
  },
  async listMovements() {
    return [...mockMovements].sort((a, b) => (a.date < b.date ? 1 : -1));
  },
  async listSubscriptions() {
    return mockSubscriptions;
  },
  async getSubscription(id) {
    return mockSubscriptions.find((s) => s.id === id) ?? null;
  },
  async listCommons() {
    return mockCommons;
  },
  async getCommons(id) {
    return mockCommons.find((c) => c.id === id) ?? null;
  },
};

export const retorn: RetornAdapter = mockRetorn;
