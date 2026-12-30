// LIVE adapter for the subscription desk. Same shapes as lib/retorn.ts, read
// from the Arc testnet. Switch the site over by changing the final export in
// lib/retorn.ts to `liveRetorn` once SubscriptionRegister is deployed and
// `addresses.register` is filled in.

import { publicClient } from "./arc";
import { addresses, poolAbi, registryAbi, proofAbi, registerAbi, EURC_DECIMALS } from "./contracts";
import type { Commons, Movement, PoolState, RetornAdapter, Subscription } from "./retorn";
import { COUPON_BPS, LOAN_BPS, TERM_YEARS, TICKET_EURC } from "./terms";

const unit = 10 ** EURC_DECIMALS;
const toEURC = (v: bigint) => Number(v) / unit;
const iso = (seconds: bigint | number) => new Date(Number(seconds) * 1000).toISOString().slice(0, 10);

const contracts = [
  { label: "SubscriptionRegister", address: addresses.register },
  { label: "TourismImpactPool", address: addresses.pool },
  { label: "HousingCommonsRegistry", address: addresses.registry },
  { label: "ProofOfImpact", address: addresses.proof },
].map((c) => ({ ...c, arcscanUrl: `https://testnet.arcscan.app/address/${c.address}` }));

async function readSubscription(id: number): Promise<Subscription | null> {
  const s = (await publicClient.readContract({
    address: addresses.register,
    abi: registerAbi,
    functionName: "subscriptions",
    args: [BigInt(id)],
  })) as readonly [number, string, bigint, bigint, bigint, number, bigint];

  const [, operator, tickets, subscribedAt, maturesAt, couponBps] = s;
  if (operator === "0x0000000000000000000000000000000000000000") return null;

  const funded = (await publicClient.readContract({
    address: addresses.register,
    abi: registerAbi,
    functionName: "fundedCommonsOf",
    args: [BigInt(id)],
  })) as readonly bigint[];

  return {
    id: String(id).padStart(4, "0"),
    operator: `Operator ${operator.slice(0, 6)}…${operator.slice(-4)}`,
    operatorAddress: operator,
    tickets: Number(tickets),
    subscribed: iso(subscribedAt),
    matures: iso(maturesAt),
    couponBps: Number(couponBps),
    fundedCommons: [...new Set(funded.map((c) => String(c)))],
  };
}

async function readCommons(id: number): Promise<Commons | null> {
  const c = (await publicClient.readContract({
    address: addresses.registry,
    abi: registryAbi,
    functionName: "commons",
    args: [BigInt(id)],
  })) as readonly [string, string, string, number, number, number, string];
  if (!c[0]) return null;

  const att = (await publicClient.readContract({
    address: addresses.proof,
    abi: proofAbi,
    functionName: "attestationOf",
    args: [BigInt(id)],
  })) as readonly [number, number, bigint, string, boolean];

  const statusIndex = Number(c[5]);
  return {
    id: String(id),
    name: c[0],
    city: "Barcelona",
    tenure: c[2] || "Right-of-use cooperative",
    homes: Number(c[3]),
    sqm: Number(c[4]),
    status: statusIndex === 2 ? "Delivered" : statusIndex === 1 ? "Funded" : "Registered",
    attestedHomes: Number(att[0]),
    attestedSqm: Number(att[1]),
    steward: c[6],
    stewardName: "Resident stewards",
    drawnEURC: 0,
  };
}

async function allSubscriptions(): Promise<Subscription[]> {
  const next = (await publicClient.readContract({
    address: addresses.register,
    abi: registerAbi,
    functionName: "nextCertificateId",
  })) as bigint;
  const ids = Array.from({ length: Number(next) - 1 }, (_, i) => i + 1);
  const subs = await Promise.all(ids.map(readSubscription));
  return subs.filter((s): s is Subscription => s !== null);
}

async function allCommons(): Promise<Commons[]> {
  const next = (await publicClient.readContract({
    address: addresses.registry,
    abi: registryAbi,
    functionName: "nextId",
  })) as bigint;
  const ids = Array.from({ length: Number(next) - 1 }, (_, i) => i + 1);
  const list = await Promise.all(ids.map(readCommons));
  return list.filter((c): c is Commons => c !== null);
}

async function allDrawdowns(): Promise<{ commonsId: string; amount: number; at: string }[]> {
  const count = (await publicClient.readContract({
    address: addresses.register,
    abi: registerAbi,
    functionName: "drawdownCount",
  })) as bigint;
  const rows = await Promise.all(
    Array.from({ length: Number(count) }, (_, i) =>
      publicClient.readContract({
        address: addresses.register,
        abi: registerAbi,
        functionName: "drawdowns",
        args: [BigInt(i)],
      })
    )
  );
  return (rows as readonly (readonly [bigint, bigint, bigint])[]).map((r) => ({
    commonsId: String(r[0]),
    amount: toEURC(r[1]),
    at: iso(r[2]),
  }));
}

export const liveRetorn: RetornAdapter = {
  async getPool(): Promise<PoolState> {
    const [credit, subs, commons] = await Promise.all([
      publicClient.readContract({ address: addresses.pool, abi: poolAbi, functionName: "creditExtended" }),
      allSubscriptions(),
      allCommons(),
    ]);
    return {
      subscribedEURC: subs.reduce((n, s) => n + s.tickets * TICKET_EURC, 0),
      creditExtendedEURC: toEURC(credit as bigint),
      outstandingEURC: toEURC(credit as bigint),
      commonsCount: commons.length,
      attestedHomes: commons.reduce((n, c) => n + c.attestedHomes, 0),
      attestedSqm: commons.reduce((n, c) => n + c.attestedSqm, 0),
      subscriberCount: subs.length,
      couponBps: COUPON_BPS,
      loanBps: LOAN_BPS,
      termYears: TERM_YEARS,
      live: true,
      contracts,
    };
  },

  async listMovements(): Promise<Movement[]> {
    const [subs, draws, commons] = await Promise.all([
      allSubscriptions(),
      allDrawdowns(),
      allCommons(),
    ]);
    const byId = new Map(commons.map((c) => [c.id, c]));
    const movements: Movement[] = [
      ...subs.map((s) => ({
        id: `s${s.id}`,
        date: s.subscribed,
        kind: "subscription" as const,
        counterparty: s.operator,
        amountEURC: s.tickets * TICKET_EURC,
        detail: `${s.tickets} tickets`,
      })),
      ...draws.map((d, i) => ({
        id: `d${i}`,
        date: d.at,
        kind: "drawdown" as const,
        counterparty: `${byId.get(d.commonsId)?.name ?? `Commons ${d.commonsId}`} cooperative`,
        amountEURC: d.amount,
        commonsId: d.commonsId,
        detail: "Acquisition inside the two-month window",
      })),
      ...commons
        .filter((c) => c.attestedHomes > 0)
        .map((c) => ({
          id: `a${c.id}`,
          date: "",
          kind: "attestation" as const,
          counterparty: c.stewardName,
          commonsId: c.id,
          detail: `${c.attestedHomes} homes, ${c.attestedSqm} m² delivered`,
        })),
    ];
    return movements.sort((a, b) => (a.date < b.date ? 1 : -1));
  },

  listSubscriptions: allSubscriptions,

  async getSubscription(id) {
    const subs = await allSubscriptions();
    return subs.find((s) => s.id === id) ?? null;
  },

  listCommons: allCommons,

  async getCommons(id) {
    return readCommons(Number(id));
  },
};
