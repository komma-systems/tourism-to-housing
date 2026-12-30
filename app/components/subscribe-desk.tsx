"use client";

import { useState } from "react";
import { useAccount, useReadContract, useWriteContract, useSwitchChain, useConnect } from "wagmi";
import { parseUnits } from "viem";
import { arcTestnet } from "@/lib/arc";
import { addresses, poolAbi, erc20Abi, registerAbi, EURC_DECIMALS } from "@/lib/contracts";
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

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
/** The open series in the register. The first one is id 1. */
const SERIES_ID = 1;

type Choice = { kind: "pack"; tickets: number } | { kind: "custom" };

export function SubscribeDesk() {
  const [choice, setChoice] = useState<Choice>({ kind: "pack", tickets: 100 });
  const [customTickets, setCustomTickets] = useState<number>(CUSTOM_MIN_TICKETS);
  const [step, setStep] = useState<"idle" | "approving" | "subscribing" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending: connecting } = useConnect();
  const { switchChain } = useSwitchChain();
  const { writeContractAsync } = useWriteContract();

  const tickets = choice.kind === "pack" ? choice.tickets : Math.max(CUSTOM_MIN_TICKETS, customTickets || 0);
  const amount = ticketsToEURC(tickets);
  const wrongChain = isConnected && chainId !== arcTestnet.id;

  const { data: balance } = useReadContract({
    address: addresses.eurc,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  });

  const balanceEURC = balance !== undefined ? Number(balance) / 10 ** EURC_DECIMALS : null;

  async function subscribe() {
    if (!address) return;
    setError(null);
    try {
      const value = parseUnits(String(amount), EURC_DECIMALS);
      // Once the register is deployed, subscriptions go through it so a
      // certificate is minted with the series terms. Until then the desk
      // deposits straight into the pool.
      const viaRegister = addresses.register !== ZERO_ADDRESS;
      const spender = viaRegister ? addresses.register : addresses.pool;

      setStep("approving");
      await writeContractAsync({
        address: addresses.eurc,
        abi: erc20Abi,
        functionName: "approve",
        args: [spender, value],
      });
      setStep("subscribing");
      const hash = viaRegister
        ? await writeContractAsync({
            address: addresses.register,
            abi: registerAbi,
            functionName: "subscribe",
            args: [SERIES_ID, BigInt(tickets)],
          })
        : await writeContractAsync({
            address: addresses.pool,
            abi: poolAbi,
            functionName: "deposit",
            args: [value, address],
          });
      setTxHash(hash);
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "The transaction did not go through.");
      setStep("idle");
    }
  }

  const cardBase =
    "text-left border rounded-[3px] p-5 transition-colors cursor-pointer w-full";

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {PACKS.map((p) => {
          const active = choice.kind === "pack" && choice.tickets === p.tickets;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setChoice({ kind: "pack", tickets: p.tickets })}
              className={`${cardBase} ${active ? "border-ink bg-paper-deep" : "border-rule hover:border-ink"}`}
            >
              <p className="eyebrow">{p.audience}</p>
              <p className="stat text-[2rem] mt-3">{p.tickets}</p>
              <p className="text-[0.9rem] mt-1">tickets</p>
              <p className="font-serif text-[1.1rem] mt-4 tnum">{eurc(ticketsToEURC(p.tickets))} EURC</p>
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
          onClick={() => setChoice({ kind: "custom" })}
          className={`${cardBase} ${choice.kind === "custom" ? "border-ink bg-paper-deep" : "border-rule hover:border-ink"}`}
        >
          <p className="eyebrow">Custom, from {CUSTOM_MIN_TICKETS} tickets, no ceiling</p>
          <div className="flex flex-wrap items-baseline gap-3 mt-3">
            <input
              type="number"
              min={CUSTOM_MIN_TICKETS}
              value={customTickets}
              onFocus={() => setChoice({ kind: "custom" })}
              onChange={(e) => setCustomTickets(Number(e.target.value))}
              className="w-28 bg-transparent border-b border-ink font-serif text-[1.6rem] tnum focus:outline-none"
              aria-label="Number of tickets"
            />
            <span className="text-[0.9rem]">tickets</span>
            <span className="font-serif text-[1.1rem] tnum ml-auto">
              {eurc(ticketsToEURC(Math.max(CUSTOM_MIN_TICKETS, customTickets || 0)))} EURC
            </span>
          </div>
        </button>
      </div>

      <div className="mt-10 border-t rule pt-8">
        <div className="grid gap-x-12 gap-y-4 sm:grid-cols-2 max-w-[44rem]">
          <Row label="Tickets" value={`${tickets} × ${eurc(TICKET_EURC)} EURC`} />
          <Row label="Subscription" value={`${eurc(amount)} EURC`} />
          <Row label="Coupon" value={`${COUPON} a year, ${eurc(annualCoupon(tickets))} EURC`} />
          <Row label={`Over ${TERM_YEARS} years`} value={`${eurc(couponOverTerm(tickets))} EURC`} />
        </div>

        <div className="mt-8 no-print">
          {!isConnected ? (
            <button
              className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-ink text-paper hover:bg-rust"
              onClick={() => connect({ connector: connectors[0] })}
              disabled={connecting}
            >
              {connecting ? "Connecting…" : "Connect wallet to subscribe"}
            </button>
          ) : wrongChain ? (
            <button
              className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-rust text-paper"
              onClick={() => switchChain({ chainId: arcTestnet.id })}
            >
              Switch to Arc testnet
            </button>
          ) : step === "done" ? (
            <div>
              <p className="font-serif text-[1.2rem]">Subscribed on the testnet.</p>
              <p className="source mt-2">
                {txHash && (
                  <a href={`https://testnet.arcscan.app/tx/${txHash}`}>View the transaction</a>
                )}
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <button
                className="font-mono text-[0.72rem] uppercase tracking-[0.14em] px-5 py-3 rounded-[2px] bg-ink text-paper hover:bg-rust disabled:opacity-50"
                onClick={subscribe}
                disabled={step !== "idle"}
              >
                {step === "approving"
                  ? "Approving EURC…"
                  : step === "subscribing"
                    ? "Subscribing…"
                    : `Subscribe ${eurc(amount)} EURC`}
              </button>
              {balanceEURC !== null && (
                <span className="source">Test balance {eurc(Math.floor(balanceEURC))} EURC</span>
              )}
            </div>
          )}
          {error && <p className="source mt-3 text-rust">{error}</p>}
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
