"use client";

import { useMemo, useReducer, useState } from "react";
import {
  type Action,
  type AcquisitionCase,
  type DemoState,
  STAGES,
  availableEUR,
  allocatedEUR,
  committedEUR,
  initialState,
  nextStep,
  reduce,
  securedHomes,
  securedSqm,
} from "@/lib/demo";
import { CUSTOM_MIN_TICKETS, PACKS, TICKET_EURC, annualCoupon, eurc } from "@/lib/terms";

interface Wrapped {
  state: DemoState;
  refused?: string;
}

function wrappedReducer(current: Wrapped, action: Action): Wrapped {
  const r = reduce(current.state, action);
  return { state: r.state, refused: r.refused };
}

export function DemoWalkthrough() {
  const [{ state, refused }, dispatch] = useReducer(wrappedReducer, { state: initialState() });
  const [tickets, setTickets] = useState(PACKS[1].tickets);

  const step = useMemo(() => nextStep(state), [state]);
  const active = state.cases.find((c) => c.id === state.activeCaseId) ?? null;
  const stageIndex = STAGES.findIndex((s) => s.id === step.stage);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="sv-pill text-[0.75rem]">
          <span className="sv-dot" />
          Illustrative scenario · no real funds or housing outcomes
        </span>
        <button
          type="button"
          className="sv-btn sv-btn--ghost text-[0.85rem]"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset the example
        </button>
      </div>

      <ol className="grid gap-2 sm:grid-cols-5 mt-7" aria-label="Walkthrough stages">
        {STAGES.map((s, i) => {
          const done = i < stageIndex;
          const now = i === stageIndex;
          return (
            <li
              key={s.id}
              className="sv-card p-4"
              style={
                now
                  ? { borderColor: "var(--sv-accent)", background: "var(--sv-accent-soft)" }
                  : done
                    ? { opacity: 0.65 }
                    : undefined
              }
              aria-current={now ? "step" : undefined}
            >
              <p className="sv-label">
                {i + 1} · {s.actor}
              </p>
              <p className="text-[0.95rem] font-medium mt-1.5">{s.label}</p>
            </li>
          );
        })}
      </ol>

      <p className="sv-muted text-[1rem] mt-6">
        <span className="font-medium">Next: </span>
        {step.prompt}
      </p>

      <div className="grid gap-8 lg:grid-cols-[1fr_21rem] items-start mt-8">
        <div className="grid gap-5">
          {step.stage === "commit" && (
            <Panel actor="Tourism operator" title="Commit capital to the standing pool">
              <p className="sv-muted text-[0.95rem] leading-relaxed">
                You are a fictional accommodation business. Choose an illustrative commitment. The
                proposed real-world instrument would be issued in euros by a licensed issuer, and
                nothing here takes money or records a business commitment.
              </p>
              <div className="grid gap-3 sm:grid-cols-3 mt-5">
                {PACKS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`sv-card p-4 text-left ${tickets === p.tickets ? "sv-card--selected" : ""}`}
                    onClick={() => setTickets(p.tickets)}
                  >
                    <p className="sv-label">{p.audience}</p>
                    <p className="sv-num text-[1.4rem] mt-2">{eurc(p.tickets * TICKET_EURC)}</p>
                    <p className="sv-faint text-[0.78rem]">euros, {p.tickets} tickets</p>
                  </button>
                ))}
              </div>
              <p className="sv-faint text-[0.82rem] mt-4">
                Tickets of {eurc(TICKET_EURC)} euros, {CUSTOM_MIN_TICKETS} minimum in the wider
                model. Illustrative interest on this choice is{" "}
                {eurc(annualCoupon(tickets))} euros a year.
              </p>
              <button
                type="button"
                className="sv-btn sv-btn--accent mt-6"
                onClick={() => dispatch({ type: "commit", tickets })}
              >
                Simulate a commitment of {eurc(tickets * TICKET_EURC)} euros
              </button>
            </Panel>
          )}

          {step.stage === "prepare" && (
            <Panel actor="Housing organisation" title="Prepare an acquisition">
              <p className="sv-muted text-[0.95rem] leading-relaxed">
                Two synthetic cases, with no real addresses, households or documents. One is ready
                and affordable. The other shows what the workflow refuses. Submit either.
              </p>
              <div className="grid gap-4 mt-5">
                {state.cases.map((c) => (
                  <CaseCard
                    key={c.id}
                    c={c}
                    onSubmit={() => dispatch({ type: "submit", caseId: c.id })}
                  />
                ))}
              </div>
            </Panel>
          )}

          {step.stage === "decide" && active && (
            <Panel actor="Community allocation group" title="Check eligibility, then decide">
              <p className="sv-muted text-[0.95rem] leading-relaxed">
                Tenant groups and housing organisations hold this decision in the proposed design.
                Tourism contributors have no vote here, and no say over residents.
              </p>
              <ul className="grid gap-2 mt-5">
                {active.eligibility.map((e) => (
                  <li
                    key={e.id}
                    className="flex gap-3 items-start rounded-[10px] px-4 py-3"
                    style={{ background: "var(--sv-surface)" }}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[0.2rem] text-[0.9rem] font-semibold"
                      style={{ color: e.met ? "#157a4a" : "#b4231f" }}
                    >
                      {e.met ? "✓" : "✕"}
                    </span>
                    <span>
                      <span className="font-medium text-[0.95rem]">{e.label}</span>
                      <span className="sv-muted text-[0.9rem] block">{e.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <Figures
                rows={[
                  ["Asking price", `${eurc(active.priceEUR)} euros`],
                  ["Own funds", `${eurc(active.ownFundsEUR)} euros`],
                  ["Requested from the pool", `${eurc(active.requestEUR)} euros`],
                  ["Committed and unallocated", `${eurc(availableEUR(state))} euros`],
                  ["Days left in the window", String(active.windowDays)],
                ]}
              />

              <div className="flex flex-wrap gap-3 mt-6">
                {active.status === "submitted" && (
                  <>
                    <button
                      type="button"
                      className="sv-btn sv-btn--accent"
                      onClick={() => dispatch({ type: "approve", caseId: active.id })}
                    >
                      Record an approval
                    </button>
                    <button
                      type="button"
                      className="sv-btn sv-btn--ghost"
                      onClick={() =>
                        dispatch({
                          type: "decline",
                          caseId: active.id,
                          reason: "The group wants the stewardship clause settled first.",
                        })
                      }
                    >
                      Decline
                    </button>
                  </>
                )}
                {active.status === "approved" && (
                  <button
                    type="button"
                    className="sv-btn sv-btn--accent"
                    onClick={() => dispatch({ type: "allocate", caseId: active.id })}
                  >
                    Allocate {eurc(active.requestEUR)} euros
                  </button>
                )}
                <button
                  type="button"
                  className="sv-btn sv-btn--ghost"
                  onClick={() => dispatch({ type: "expire", caseId: active.id })}
                >
                  Let the window expire
                </button>
              </div>
            </Panel>
          )}

          {step.stage === "close" && active && (
            <Panel actor="Housing organisation, then the verifier" title="Close, then verify">
              <p className="sv-muted text-[0.95rem] leading-relaxed">
                A record that a purchase happened is a report. Verification is a separate role
                reading separate evidence, and the distinction is the reason the credential at the
                end means anything.
              </p>
              <Figures
                rows={[
                  ["Allocated", `${eurc(active.allocatedEUR)} euros`],
                  ["Homes in the case", String(active.homes)],
                  ["Floor area", `${eurc(active.sqm)} m²`],
                  ["Status", active.status],
                ]}
              />
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  type="button"
                  className="sv-btn sv-btn--accent"
                  onClick={() => dispatch({ type: "close", caseId: active.id })}
                  disabled={active.closed}
                >
                  Complete the illustrative purchase
                </button>
                <button
                  type="button"
                  className="sv-btn sv-btn--ghost"
                  onClick={() => dispatch({ type: "verify", caseId: active.id })}
                >
                  Verify the evidence
                </button>
              </div>
              {active.closed && !active.verified && (
                <p className="sv-faint text-[0.85rem] mt-4">
                  Evidence the verifier asks for: the deed, the stewardship clause on the title, and
                  the resident agreements. Until those are seen, the record says only that a
                  transaction was reported.
                </p>
              )}
              {active.verifierNote && (
                <p className="sv-muted text-[0.9rem] mt-4">
                  <span className="font-medium">Verifier: </span>
                  {active.verifierNote}
                </p>
              )}
            </Panel>
          )}

          {step.stage === "credential" && active && (
            <Panel actor="Anyone" title="The public credential">
              <p className="sv-muted text-[0.95rem] leading-relaxed">
                Two kinds of credential exist, and they are not interchangeable. One says capital
                was committed. The other says an independent verifier saw a completed acquisition
                with stewardship recorded on the title.
              </p>
              <button
                type="button"
                className="sv-btn sv-btn--accent mt-5"
                onClick={() => dispatch({ type: "issueOutcome", caseId: active.id })}
              >
                Issue the homes-secured credential
              </button>
            </Panel>
          )}

          {refused && (
            <div
              className="sv-card p-5"
              style={{ borderColor: "#b4231f", background: "rgb(180 35 31 / 0.04)" }}
              role="status"
            >
              <p className="sv-label" style={{ color: "#b4231f" }}>
                The workflow refused this
              </p>
              <p className="text-[0.95rem] mt-2">{refused}</p>
            </div>
          )}

          <div className="sv-card p-6">
            <p className="sv-label mb-4">What happened, in order</p>
            <ol className="grid gap-3">
              {state.log.map((l, i) => (
                <li key={i} className="flex gap-3 text-[0.92rem]">
                  <span className="sv-faint min-w-[2rem] sv-num">{i + 1}</span>
                  <span>
                    <span className="font-medium">{l.actor}. </span>
                    <span className={l.refused ? "" : "sv-muted"} style={l.refused ? { color: "#b4231f" } : undefined}>
                      {l.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="grid gap-5 lg:sticky lg:top-24">
          <div className="sv-card p-6">
            <p className="sv-label">Illustrative pool</p>
            <Row label="Committed" value={`${eurc(committedEUR(state))} euros`} />
            <Row label="Allocated" value={`${eurc(allocatedEUR(state))} euros`} />
            <Row label="Committed, unallocated" value={`${eurc(availableEUR(state))} euros`} />
            <hr className="sv-divider my-4" />
            <Row label="Homes independently verified" value={String(securedHomes(state))} />
            <Row label="Floor area verified" value={`${eurc(securedSqm(state))} m²`} />
            <p className="sv-faint text-[0.78rem] mt-4 leading-relaxed">
              Committed capital is a promise. Allocated capital is a decision. Verified homes are
              the only line that says anything about housing.
            </p>
          </div>

          <div className="sv-card p-6">
            <p className="sv-label mb-3">Credentials issued</p>
            {state.credentials.length === 0 ? (
              <p className="sv-muted text-[0.9rem]">None yet.</p>
            ) : (
              <ul className="grid gap-4">
                {state.credentials.map((c) => (
                  <li key={c.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="sv-num text-[0.88rem]">{c.id}</span>
                      <span className="sv-pill text-[0.68rem]">
                        {c.kind === "commitment" ? "Capital committed" : "Homes secured"}
                      </span>
                    </div>
                    <p className="sv-muted text-[0.85rem] mt-2 leading-relaxed">
                      Attests {c.attests}.
                    </p>
                    <p className="sv-faint text-[0.8rem] mt-1.5 leading-relaxed">
                      Does not attest {c.excludes}.
                    </p>
                    {c.homes !== undefined && (
                      <p className="sv-num text-[0.95rem] mt-2">
                        {c.homes} homes, {eurc(c.sqm ?? 0)} m², case {c.caseId}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="sv-card p-6">
            <p className="sv-label mb-3">What this is</p>
            <p className="sv-muted text-[0.85rem] leading-relaxed">
              A local simulation in your browser. No wallet, no account, no network call, no
              contract. The separate testnet path runs real transactions on Arc with a test token,
              and is labelled wherever it appears.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Panel({
  actor,
  title,
  children,
}: {
  actor: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="sv-card p-6 md:p-7">
      <p className="sv-label" style={{ color: "var(--sv-accent)" }}>
        {actor}
      </p>
      <h2 className="text-[1.4rem] mt-2">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function CaseCard({ c, onSubmit }: { c: AcquisitionCase; onSubmit: () => void }) {
  const unmet = c.eligibility.filter((e) => !e.met).length;
  return (
    <div className="sv-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="text-[1.1rem]">
          {c.id} · {c.district}
        </h3>
        <span className="sv-pill text-[0.7rem]">
          {unmet === 0 ? "All conditions met" : `${unmet} condition unmet`}
        </span>
      </div>
      <p className="sv-muted text-[0.9rem] mt-2">
        {c.homes} homes, {eurc(c.sqm)} m². Asking {eurc(c.priceEUR)} euros, {eurc(c.ownFundsEUR)}{" "}
        euros of own funds, requesting {eurc(c.requestEUR)} euros. {c.windowDays} days left.
      </p>
      <button type="button" className="sv-btn sv-btn--ghost mt-4" onClick={onSubmit}>
        Submit {c.id}
      </button>
    </div>
  );
}

function Figures({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2 mt-6">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between items-baseline gap-4">
          <dt className="sv-muted text-[0.88rem]">{k}</dt>
          <dd className="sv-num text-[0.92rem]">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline gap-4 py-1.5">
      <span className="sv-muted text-[0.88rem]">{label}</span>
      <span className="sv-num text-[0.95rem]">{value}</span>
    </div>
  );
}
