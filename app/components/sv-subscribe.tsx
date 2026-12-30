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

export function SvSubscribe() {
  const s = useSubscription();

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem] items-start">
      <div>
        <div className="grid gap-4 sm:grid-cols-3">
          {PACKS.map((p) => {
            const active = s.choice.kind === "pack" && s.choice.tickets === p.tickets;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => s.setChoice({ kind: "pack", tickets: p.tickets })}
                className={`sv-card p-5 text-left ${active ? "sv-card--selected" : ""}`}
              >
                <p className="sv-label">{p.audience}</p>
                <p className="sv-num text-[1.75rem] mt-3">{eurc(ticketsToEURC(p.tickets))}</p>
                <p className="sv-faint text-[0.82rem]">EURC, {p.tickets} tickets</p>
                <p className="sv-muted text-[0.85rem] mt-4">
                  {eurc(annualCoupon(p.tickets))} EURC a year
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => s.setChoice({ kind: "custom" })}
          className={`sv-card p-5 text-left w-full mt-4 ${s.choice.kind === "custom" ? "sv-card--selected" : ""}`}
        >
          <p className="sv-label">Custom, from {CUSTOM_MIN_TICKETS} tickets, no ceiling</p>
          <div className="flex flex-wrap items-center gap-4 mt-3">
            <input
              type="number"
              min={CUSTOM_MIN_TICKETS}
              value={s.customTickets}
              onFocus={() => s.setChoice({ kind: "custom" })}
              onChange={(e) => s.setCustomTickets(Number(e.target.value))}
              className="w-32 rounded-[10px] px-3 py-2 sv-num text-[1.2rem] focus:outline-none"
              style={{ border: "1px solid var(--sv-border)" }}
              aria-label="Number of tickets"
            />
            <span className="sv-muted text-[0.95rem]">tickets</span>
            <span className="sv-num text-[1.2rem] ml-auto">
              {eurc(ticketsToEURC(Math.max(CUSTOM_MIN_TICKETS, s.customTickets || 0)))} EURC
            </span>
          </div>
        </button>

        <div className="sv-card p-6 mt-8">
          <p className="sv-label mb-4">What you are buying</p>
          <p className="sv-muted text-[0.95rem] leading-relaxed">
            You are lending to a pool. You do not buy property and you acquire no interest in any
            home. Residents hold a right of use they cannot sell on, which is the point of the
            structure. Your capital is at risk if a cooperative does not repay, and the 25 basis
            point buffer with the pool&apos;s first-loss position is the only protection on offer
            today.
          </p>
        </div>
      </div>

      <aside className="sv-card p-6 lg:sticky lg:top-24">
        <p className="sv-label">Your subscription</p>

        <p className="sv-num text-[2.4rem] mt-3">{eurc(s.amount)}</p>
        <p className="sv-faint text-[0.85rem]">EURC, {s.tickets} tickets</p>

        <hr className="sv-divider my-5" />

        <Row label="Ticket" value={`${eurc(TICKET_EURC)} EURC`} />
        <Row label="Coupon" value={COUPON} />
        <Row label="Each year" value={`${eurc(annualCoupon(s.tickets))} EURC`} />
        <Row label={`Over ${TERM_YEARS} years`} value={`${eurc(couponOverTerm(s.tickets))} EURC`} />
        <Row label="At maturity" value={`${eurc(s.amount)} EURC back`} />

        <div className="mt-6">
          {!s.isConnected ? (
            <button className="sv-btn sv-btn--accent w-full" onClick={s.connect} disabled={s.connecting}>
              {s.connecting ? "Connecting…" : "Connect wallet"}
            </button>
          ) : s.wrongChain ? (
            <button className="sv-btn sv-btn--accent w-full" onClick={s.switchToArc}>
              Switch to Arc testnet
            </button>
          ) : s.step === "done" ? (
            <div>
              <p className="font-medium">Subscribed on the testnet.</p>
              {s.txHash && (
                <a
                  className="sv-muted text-[0.85rem] underline underline-offset-2 mt-1 inline-block"
                  href={`https://testnet.arcscan.app/tx/${s.txHash}`}
                >
                  View the transaction
                </a>
              )}
            </div>
          ) : (
            <button
              className="sv-btn sv-btn--accent w-full"
              onClick={s.subscribe}
              disabled={s.step !== "idle"}
            >
              {s.step === "approving"
                ? "Approving EURC…"
                : s.step === "subscribing"
                  ? "Subscribing…"
                  : "Subscribe"}
            </button>
          )}
          {s.balanceEURC !== null && (
            <p className="sv-faint text-[0.8rem] mt-3">
              Test balance {eurc(Math.floor(s.balanceEURC))} EURC
            </p>
          )}
          {s.error && (
            <p className="text-[0.82rem] mt-3" style={{ color: "#b4231f" }}>
              {s.error}
            </p>
          )}
          <p className="sv-faint text-[0.78rem] mt-4 leading-relaxed">
            Testnet only. No real money moves and nothing here is an offer of a security.
          </p>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline gap-4 py-1.5">
      <span className="sv-muted text-[0.9rem]">{label}</span>
      <span className="sv-num text-[0.95rem]">{value}</span>
    </div>
  );
}
