import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection, SvStat, SvStep } from "@/components/sv";
import { FlowDiagram } from "@/components/flow-diagram";
import { figure } from "@/lib/figures";

export const metadata: Metadata = {
  title: "Retorn · tourism to housing commons",
  description:
    "An experimental open prototype exploring how tourism revenue could give housing communities in Barcelona the capital and the speed to acquire buildings and hold them permanently out of the market. No real funds, no property acquired.",
};

export default function Home() {
  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-20">
          <span className="sv-pill">
            <span className="sv-dot" />
            Working prototype · Arc testnet
          </span>

          <h1 className="text-[2.75rem] md:text-[4.25rem] mt-7 max-w-[16ch]">
            Give housing communities the capital to act in time.
          </h1>

          <p className="sv-muted text-[1.15rem] leading-relaxed mt-7 max-w-[58ch]">
            Retorn is an open prototype exploring how tourism businesses could help finance
            cooperative housing acquisitions in Barcelona. Capital committed before a building
            becomes available, agreements that run as code, and verification by someone independent
            can help a community act while a speculative buyer is still arranging finance.
          </p>

          <div className="flex flex-wrap gap-3 mt-9">
            <Link href="/prototype" className="sv-btn sv-btn--accent">
              Explore the working prototype
            </Link>
            <Link href="/mechanism" className="sv-btn sv-btn--ghost">
              See how it works
            </Link>
            <a
              className="sv-btn sv-btn--ghost"
              href="https://github.com/komma-systems/tourism-to-housing"
            >
              View source code
            </a>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-2 mt-10 sv-faint text-[0.85rem]">
            <li>Arc testnet, chain id 5042002</li>
            <li>MIT licence</li>
            <li>Five contracts deployed, one written and not yet deployed</li>
            <li>
              <Link className="underline underline-offset-2" href="/prototype">
                What runs today
              </Link>
            </li>
          </ul>

          <p className="sv-faint text-[0.85rem] mt-5 max-w-[58ch] leading-relaxed">
            Experimental and for demonstration. No real funds are accepted, no money has been
            raised, no property has been acquired, and nothing here is an offer, a solicitation or
            financial advice.
          </p>

          <div className="mt-14">
            <FlowDiagram />
          </div>
        </div>
      </section>

      <SvSection
        surface
        eyebrow="Barcelona"
        title="Communities need the capital before the opportunity arrives."
        lede="Mass tourism, short-term letting and speculative purchase all press on the same housing stock. When a building does come up, through a negotiated sale, a tenancy dispute or a pre-emption procedure, the community side usually has neither the money nor the decision ready, and the window is short."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <SvStat figure={figure("cityVisitors")} />
          <SvStat figure={figure("tourismSpend")} />
          <SvStat figure={figure("preemptionRight")} />
        </div>

        <div className="sv-muted text-[0.95rem] leading-relaxed mt-8 max-w-[64ch] grid gap-4">
          <p>
            Pre-emption is not a right that any housing cooperative holds. It belongs to the
            administration, and Barcelona&apos;s ordinance allows the Council to transfer it to
            residents and non-profit entities, or to exercise it jointly with them, for buildings it
            does not take itself. Eligibility, scope and deadlines depend on the property, the
            applicable law and the rights holder, so nothing on this site should be read as advice
            on a particular building.
          </p>
          <p>
            Tourism spending is quoted here as a measure of the money moving through the city, and
            it is not the property transaction market. The two figures above are city figures.
            Destination Barcelona, which includes the surrounding region, reports 26.1 million
            visitors and 14,041 million euros, and the two sets must not be mixed.
          </p>
        </div>
      </SvSection>

      <SvSection
        eyebrow="Mechanism"
        title="Standing capital is the easy half. The coordination is the work."
        lede="Money waiting in a pool achieves nothing without a way to decide who may draw on it, on what conditions, and how anyone outside can check what it bought. That coordination layer is what the prototype actually builds."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          <SvStep n="1" title="Commit capital">
            An accommodation business commits for a fixed period through a licensed issuer, in the
            proposed real-world model.
          </SvStep>
          <SvStep n="2" title="Keep capital ready">
            The pool stands ready with pre-agreed processes. A commitment is not yet a housing
            outcome.
          </SvStep>
          <SvStep n="3" title="Prepare an acquisition">
            A housing organisation identifies a building, checks eligibility and prepares the
            agreements.
          </SvStep>
          <SvStep n="4" title="Approve and allocate">
            A community-governed process records the approval and releases capital. Contributors
            have no vote.
          </SvStep>
          <SvStep n="5" title="Verify the outcome">
            An independent verifier checks the evidence, and only then can an outcome credential
            exist.
          </SvStep>
        </div>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/mechanism" className="sv-btn sv-btn--ghost">
            The mechanism in full, including the terms
          </Link>
          <Link href="/governance" className="sv-btn sv-btn--ghost">
            Who decides what
          </Link>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Evidence" title="What changes, and what you can try.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sv-card p-6">
            <p className="sv-label">Today</p>
            <ol className="grid gap-2 mt-4 sv-muted text-[0.95rem]">
              <li>A sale or a notification arrives.</li>
              <li>Assemble capital from scratch.</li>
              <li>Negotiate terms with a lender.</li>
              <li>Coordinate decisions across several bodies.</li>
              <li className="font-medium" style={{ color: "#b4231f" }}>
                The window closes first.
              </li>
            </ol>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Proposed with Retorn</p>
            <ol className="grid gap-2 mt-4 sv-muted text-[0.95rem]">
              <li>Standing commitments and pre-agreed workflows exist already.</li>
              <li>An opportunity appears.</li>
              <li>Eligibility is checked against published criteria.</li>
              <li>Approval is recorded and capital is allocated.</li>
              <li className="font-medium" style={{ color: "var(--sv-accent)" }}>
                Acquisition, then independent verification.
              </li>
            </ol>
          </div>
        </div>

        <div className="sv-card p-6 md:p-7 mt-5">
          <p className="sv-label">The guided walkthrough</p>
          <p className="sv-muted text-[0.95rem] leading-relaxed mt-3 max-w-[62ch]">
            Five stages, five roles, about two minutes, no wallet and no account. It runs in your
            browser from a deterministic state machine, so you can also make it fail: ask for more
            capital than has been committed, approve a case with a condition unmet, or try to issue
            a homes-secured credential for an acquisition nobody has verified.
          </p>
          <Link href="/prototype" className="sv-btn sv-btn--accent mt-5">
            Start the walkthrough
          </Link>
        </div>
      </SvSection>

      <SvSection eyebrow="Status" title="What exists, honestly.">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="sv-card p-6">
            <p className="sv-label">Built and running</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.95rem]">
              <li>Five contracts deployed on the Arc testnet, with bytecode checked at each address.</li>
              <li>A no-wallet walkthrough with 45 passing tests on its rules.</li>
              <li>A testnet subscription path that signs a real transaction with a test token.</li>
              <li>Ledger, credential and governance views, readable without a wallet.</li>
            </ul>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Simulated, and labelled as such</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.95rem]">
              <li>Every operator, building, household and amount in the ledger and the walkthrough.</li>
              <li>The acquisition, approval and verification workflow, which is not yet on chain.</li>
              <li>The financing terms, which are prototype parameters and not agreed with anyone.</li>
            </ul>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Not done</p>
            <ul className="grid gap-2 mt-4 sv-muted text-[0.95rem]">
              <li>No real money has been raised and no property has been acquired.</li>
              <li>No legal opinion yet on the form of the instrument or who may issue it.</li>
              <li>No production users. The subscription register contract is written, tested and
                not deployed.</li>
            </ul>
          </div>
        </div>
      </SvSection>

      <SvSection surface eyebrow="Open" title="Built to be used by people who are not us.">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="sv-card p-6">
            <h3 className="text-[1.1rem]">Governance</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Tenant groups and housing providers hold the decisions about homes. Contributors
              receive interest and a credential, with no ownership, no control and no share of any
              increase in the value of the building.
            </p>
            <Link className="sv-btn sv-btn--ghost mt-5" href="/governance">
              Roles and decision rights
            </Link>
          </div>
          <div className="sv-card p-6">
            <h3 className="text-[1.1rem]">Verification</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Committed, allocated and verified are three different claims, and the prototype keeps
              them apart everywhere, including in the credentials it issues.
            </p>
            <Link className="sv-btn sv-btn--ghost mt-5" href="/certificate">
              How credentials work
            </Link>
          </div>
          <div className="sv-card p-6">
            <h3 className="text-[1.1rem]">Source</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              MIT licensed, with the agreement and credential schemas kept independent of any
              particular engine, so another city can take the parts it needs.
            </p>
            <Link className="sv-btn sv-btn--ghost mt-5" href="/open-source">
              Architecture and schemas
            </Link>
          </div>
        </div>

        <p className="sv-muted text-[0.95rem] leading-relaxed mt-10 max-w-[64ch]">
          Retorn is an independently developed working prototype by Clara Gromaches, architect and
          systems designer for housing and land commons, developed with AI assistance in the context
          of Komma&apos;s research. It builds on cooperative housing feasibility work in Catalonia,
          ethical finance and civic technology, and it explores how the financial, legal and digital
          processes around a housing acquisition could work together.{" "}
          <a className="underline underline-offset-2" href="https://claragromaches.com/">
            claragromaches.com
          </a>
        </p>
      </SvSection>

      <SvFooter />
    </div>
  );
}
