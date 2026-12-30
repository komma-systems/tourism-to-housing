"use client";

// The subscribe flow, shared by both front-end designs so neither owns it. If
// one design is dropped, this stays.

import { useState } from "react";
import { useAccount, useConnect, useReadContract, useSwitchChain, useWriteContract } from "wagmi";
import { parseUnits } from "viem";
import { arcTestnet } from "./arc";
import { addresses, poolAbi, erc20Abi, registerAbi, EURC_DECIMALS } from "./contracts";
import { CUSTOM_MIN_TICKETS, ticketsToEURC } from "./terms";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";
/** The open series in the register. The first one is id 1. */
const SERIES_ID = 1;

export type Step = "idle" | "approving" | "subscribing" | "done";
export type Choice = { kind: "pack"; tickets: number } | { kind: "custom" };

export function useSubscription(initialTickets = 100) {
  const [choice, setChoice] = useState<Choice>({ kind: "pack", tickets: initialTickets });
  const [customTickets, setCustomTickets] = useState<number>(CUSTOM_MIN_TICKETS);
  const [step, setStep] = useState<Step>("idle");
  const [error, setError] = useState<string | null>(null);
  const [txHash, setTxHash] = useState<string | null>(null);

  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending: connecting } = useConnect();
  const { switchChain } = useSwitchChain();
  const { writeContractAsync } = useWriteContract();

  const tickets =
    choice.kind === "pack" ? choice.tickets : Math.max(CUSTOM_MIN_TICKETS, customTickets || 0);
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

  return {
    choice,
    setChoice,
    customTickets,
    setCustomTickets,
    tickets,
    amount,
    step,
    error,
    txHash,
    isConnected,
    connecting,
    connect: () => connect({ connector: connectors[0] }),
    wrongChain,
    switchToArc: () => switchChain({ chainId: arcTestnet.id }),
    balanceEURC,
    subscribe,
  };
}
