"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Commons } from "@/lib/retorn";
import { eurc } from "@/lib/terms";

function date(iso?: string): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function SvCommons({ commons }: { commons: Commons[] }) {
  const params = useSearchParams();
  const id = params.get("id") ?? commons[0]?.id;
  const c = commons.find((x) => x.id === id);

  if (!c) {
    return (
      <p className="sv-muted">
        No building with that id in the registry.{" "}
        <Link className="underline underline-offset-2" href="/ledger">
          Back to the ledger
        </Link>
        .
      </p>
    );
  }

  const acquired = date(c.acquired);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem] items-start">
      <div>
        <span className="sv-pill text-[0.72rem]">{c.status}</span>
        <h1 className="text-[2.2rem] md:text-[3rem] mt-5">{c.name}</h1>
        <p className="sv-muted text-[1.05rem] leading-relaxed mt-4 max-w-[58ch]">
          {c.city}, registry id {c.id}. {c.tenure}.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mt-10">
          <Metric label="Homes attested" value={c.attestedHomes ? String(c.attestedHomes) : "None yet"} />
          <Metric label="Square metres" value={c.attestedSqm ? eurc(c.attestedSqm) : "None yet"} />
          <Metric label="Drawn from the pool" value={c.drawnEURC ? eurc(c.drawnEURC) : "Nothing yet"} sub="EURC" />
          <Metric label="Status" value={c.status} />
        </div>

        <div className="sv-muted text-[1rem] leading-relaxed mt-10 max-w-[62ch] grid gap-4">
          {c.status === "Registered" ? (
            <p>
              A notification of sale has been received and the two-month window is open. Nothing has
              been drawn from the pool against this building yet. This is the state the whole
              instrument exists for, and the outcome turns on whether the money is already there.
            </p>
          ) : (
            <p>
              Acquired{acquired ? ` on ${acquired}` : ""} with credit drawn from the pool inside the
              pre-emption window. Delivery of {c.attestedHomes} homes and {eurc(c.attestedSqm)}{" "}
              square metres was attested by {c.stewardName.toLowerCase()}, independent of the pool
              and of the operators who funded it.
            </p>
          )}
          <p>
            The building is named at neighbourhood level. No cooperative is identified here as a
            partner, because none has agreed to be.
          </p>
        </div>
      </div>

      <aside className="sv-card p-6">
        <p className="sv-label">Steward</p>
        <a
          className="block font-mono text-[0.78rem] underline underline-offset-2 break-all mt-3"
          href={`https://testnet.arcscan.app/address/${c.steward}`}
        >
          {c.steward}
        </a>
        {c.ensName && <p className="sv-faint text-[0.8rem] mt-2">{c.ensName}</p>}
        <Link className="sv-btn sv-btn--ghost w-full mt-5" href="/ledger">
          All buildings and movements
        </Link>
      </aside>
    </div>
  );
}

function Metric({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="sv-card p-5">
      <p className="sv-label">{label}</p>
      <p className="sv-num text-[1.5rem] mt-2">{value}</p>
      {sub && <p className="sv-faint text-[0.8rem]">{sub}</p>}
    </div>
  );
}
