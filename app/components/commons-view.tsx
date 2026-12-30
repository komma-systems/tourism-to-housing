"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Commons } from "@/lib/retorn";
import { eurc } from "@/lib/terms";

function date(iso?: string): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function CommonsView({ commons }: { commons: Commons[] }) {
  const params = useSearchParams();
  const id = params.get("id") ?? commons[0]?.id;
  const c = commons.find((x) => x.id === id);

  if (!c) {
    return (
      <div className="doc">
        <p>No building with that id in the registry.</p>
        <p>
          <Link className="underline underline-offset-2" href="/ledger">
            Back to the ledger
          </Link>
        </p>
      </div>
    );
  }

  const acquired = date(c.acquired);

  return (
    <div>
      <p className="eyebrow">{c.city} · registry id {c.id}</p>
      <h1 className="font-serif text-[2.4rem] md:text-[3.4rem] leading-[1.06] tracking-tight mt-3">
        {c.name}
      </h1>
      <p className="doc mt-5 wide">{c.tenure}.</p>

      <dl className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4 max-w-[52rem]">
        <Field label="Homes attested" value={c.attestedHomes ? String(c.attestedHomes) : "None yet"} />
        <Field label="Square metres" value={c.attestedSqm ? eurc(c.attestedSqm) : "None yet"} />
        <Field label="Drawn from the pool" value={c.drawnEURC ? `${eurc(c.drawnEURC)} EURC` : "Nothing yet"} />
        <Field label="Status" value={c.status} />
      </dl>

      <div className="doc mt-12">
        {c.status === "Registered" ? (
          <p className="wide">
            A notification of sale has been received and the two-month window is open. Nothing has
            been drawn from the pool against this building yet. This is the state the whole
            instrument exists for, and the only thing that decides the outcome is whether the money
            is already there.
          </p>
        ) : (
          <p className="wide">
            Acquired{acquired ? ` on ${acquired}` : ""} with credit drawn from the pool inside the
            pre-emption window. Delivery of {c.attestedHomes} homes and {eurc(c.attestedSqm)} square
            metres was attested by {c.stewardName.toLowerCase()}, who are independent of the pool
            and of the operators who funded it.
          </p>
        )}
        <p className="wide">
          The building is named at neighbourhood level. No cooperative is identified here as a
          partner, because none has agreed to be.
        </p>
      </div>

      <div className="mt-10">
        <p className="eyebrow mb-3">Steward</p>
        <a
          className="font-mono text-[0.8rem] underline underline-offset-2 hover:text-rust break-all"
          href={`https://testnet.arcscan.app/address/${c.steward}`}
        >
          {c.steward}
        </a>
        {c.ensName && <p className="source mt-2">{c.ensName}</p>}
      </div>

      <p className="source mt-10">
        <Link className="underline underline-offset-2" href="/ledger">
          All buildings and movements
        </Link>
      </p>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t-2 border-ink pt-3">
      <dt className="eyebrow">{label}</dt>
      <dd className="stat text-[1.7rem] mt-2">{value}</dd>
    </div>
  );
}
