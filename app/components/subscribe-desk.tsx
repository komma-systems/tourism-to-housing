"use client";

import { useSubscription } from "@/lib/use-subscription";
import {
  PACKS,
  TICKET_EURC,
  CUSTOM_MIN_TICKETS,
  COUPON,
  TERM_YEARS,
  annualCoupon,
  couponOverTerm,
  ticketsToEURC,
  eurc,
} from "@/lib/terms";

export function SubscribeDesk() {
  const s = useSubscription();
  const cardBase = "text-left border rounded-[3px] p-5 transition-colors cursor-pointer w-full";

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {PACKS.map((p) => {
          const active = s.choice.kind === "pack" && s.choice.tickets === p.tickets;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => s.setChoice({ kind: "pack", tickets: p.tickets })}
              className={`${cardBase} ${active ? "border-ink bg-paper-deep" : "border-rule hover:border-ink"}`}
            >
              <p className="eyebrow">{p.audience}</p>
              <p className="stat text-[2rem] mt-3">{p.tickets}</p>
              <p className="text-[0.9rem] mt-1">tickets</p>
              <p className="font-serif text-[1.1rem] mt-4 tnum">
                {eurc(ticketsToEURC(p.tickets))} EURC
              </p>
              <p className="source mt-2">
                {COUPON} a year, {eurc(annualCoupon(p.tickets))} EURC, over {TERM_YEARS} years
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => s.setChoice({ kind: "custom" })}
          className={`${cardBase} ${s.choice.kind === "custom" ? "border-ink bg-paper-deep" : "border-rule hover:border-ink"}`}
        >
          <p className="eyebrow">Custom, from {CUSTOM_MIN_TICKETS} tickets, no ceiling</p>
          <div className="flex flex-wrap items-baseline gap-3 mt-3">
            <input
              type="number"
              min={CUSTOM_MIN_TICKETS}
              value={s.customTickets}
              onFocus={() => s.setChoice({ kind: "custom" })}
              onChange={(e) => s.setCustomTickets(Number(e.target.value))}
              className="w-28 bg-transparent border-b border-ink font-serif text-[1.6rem] tnum focus:outline-none"
              aria-label="Number of tickets"
            />
            <span className="text-[0.9rem]">tickets</span>
            <span className="font-serif text-[1.1rem] tnum ml-auto">
              {eurc(ticketsToEURC(Math.max(CUSTOM_MIN_TICKETS, s.customTickets || 0)))} EURC
            </span>
          </div>
        </button>
      </div>

      <div className="mt-10 border-t rule pt-8">
        <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2 max-w-[44rem]">
          <Row label="Tickets" value={`${s.tickets} × ${eurc(TICKET_EURC)} EURC`} />
          <Row label="Subscription" value={`${eurc(s.amount)} EURC`} />
          <Row label="Coupon" value={`${COUPON} a year, ${eurc(annualCoupon(s.tickets))} EURC`} />
          <Row label={`Over ${TERM_YEARS} years`} value={`${eurc(couponOverTerm(s.tickets))} EURC`} />
        </div>

        <div className="mt-8 no-print">
          {!s.isConnected ? (
            <button
              className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-ink text-paper hover:bg-rust"
              onClick={s.connect}
              disabled={s.connecting}
            >
              {s.connecting ? "Connecting…" : "Connect wallet to subscribe"}
            </button>
          ) : s.wrongChain ? (
            <button
              className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-rust text-paper"
              onClick={s.switchToArc}
            >
              Switch to Arc testnet
            </button>
          ) : s.step === "done" ? (
            <div>
              <p className="font-serif text-[1.2rem]">Subscribed on the testnet.</p>
              <p className="source mt-2">
                {s.txHash && (
                  <a href={`https://testnet.arcscan.app/tx/${s.txHash}`}>View the transaction</a>
                )}
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <button
                className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-ink text-paper hover:bg-rust disabled:opacity-50"
                onClick={s.subscribe}
                disabled={s.step !== "idle"}
              >
                {s.step === "approving"
                  ? "Approving EURC…"
                  : s.step === "subscribing"
                    ? "Subscribing…"
                    : `Subscribe ${eurc(s.amount)} EURC`}
              </button>
              {s.balanceEURC !== null && (
                <span className="source">Test balance {eurc(Math.floor(s.balanceEURC))} EURC</span>
              )}
            </div>
          )}
          {s.error && <p className="source mt-3 text-rust">{s.error}</p>}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline gap-6 border-b rule pb-2">
      <span className="eyebrow whitespace-nowrap">{label}</span>
      <span className="font-serif tnum text-right whitespace-nowrap">{value}</span>
    </div>
  );
}
