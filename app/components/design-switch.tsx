"use client";

// Temporary, for choosing between the two front-end designs. Delete this file
// and its two usages once one is picked.

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAIRS: [string, string][] = [
  ["/", "/v2"],
  ["/subscribe", "/v2/subscribe"],
  ["/ledger", "/v2/ledger"],
  ["/certificate", "/v2/certificate"],
  ["/governance", "/v2/governance"],
];

export function DesignSwitch() {
  const path = usePathname() ?? "/";
  const isB = path === "/v2" || path.startsWith("/v2/");
  const pair = PAIRS.find(([a, b]) => (isB ? b === path : a === path));
  const other = pair ? (isB ? pair[0] : pair[1]) : isB ? "/" : "/v2";

  const base =
    "px-3 py-1.5 rounded-full text-[0.72rem] font-medium tracking-[0.02em] transition-colors";

  return (
    <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <div
        className="flex items-center gap-1 p-1 rounded-full shadow-lg"
        style={{ background: "#0b0b0f", color: "#fff", fontFamily: "Inter, system-ui, sans-serif" }}
      >
        <span className="pl-3 pr-1 text-[0.68rem] uppercase tracking-[0.12em] opacity-50">
          Design
        </span>
        <Link
          href={isB ? other : path}
          className={base}
          style={!isB ? { background: "#fff", color: "#0b0b0f" } : { opacity: 0.6 }}
        >
          A · Prospectus
        </Link>
        <Link
          href={isB ? path : other}
          className={base}
          style={isB ? { background: "#fff", color: "#0b0b0f" } : { opacity: 0.6 }}
        >
          B · Fintech
        </Link>
      </div>
    </div>
  );
}
