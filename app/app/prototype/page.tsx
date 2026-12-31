import type { Metadata } from "next";
import Link from "next/link";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { DemoWalkthrough } from "@/components/demo-walkthrough";

export const metadata: Metadata = {
  title: "The working prototype · Retorn",
  description:
    "A guided walkthrough of one housing acquisition, from a tourism operator's commitment to an independently verified outcome. No wallet, no account, no real funds.",
};

export default function PrototypePage() {
  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem] max-w-[20ch]">
            Follow one acquisition from a commitment to a verified home.
          </h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[60ch]">
            Five stages, five roles, about two minutes. The walkthrough runs entirely in your
            browser, and the interesting part is where it refuses: capital that exceeds what is
            committed, an approval with a condition unmet, a credential claiming homes that nobody
            has verified.
          </p>
        </div>
      </section>

      <SvSection>
        <DemoWalkthrough />
      </SvSection>

      <SvSection surface eyebrow="Beyond the walkthrough" title="The other two paths.">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sv-card p-6">
            <p className="sv-label">Arc testnet, real transactions, test token</p>
            <h3 className="text-[1.15rem] mt-3">The subscription register</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              A separate, opt-in path that signs a real transaction against a deployed contract
              using test EURC. It needs a wallet, it is labelled wherever it appears, and nothing
              about it is a financial offer.
            </p>
            <Link className="sv-btn sv-btn--ghost mt-5" href="/subscribe">
              Open the subscription desk
            </Link>
          </div>
          <div className="sv-card p-6">
            <p className="sv-label">Read-only</p>
            <h3 className="text-[1.15rem] mt-3">The ledger</h3>
            <p className="sv-muted text-[0.95rem] leading-relaxed mt-3">
              Committed, allocated and attested shown separately, tagged by where each record comes
              from, with links to the contracts. No wallet needed to read any of it.
            </p>
            <Link className="sv-btn sv-btn--ghost mt-5" href="/ledger">
              Open the ledger
            </Link>
          </div>
        </div>
      </SvSection>

      <SvFooter />
    </div>
  );
}
