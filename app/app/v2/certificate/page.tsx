import type { Metadata } from "next";
import { Suspense } from "react";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { SvCertificate } from "@/components/sv-certificate";
import { retorn } from "@/lib/retorn";

export const metadata: Metadata = {
  title: "Certificate · Retorn",
  description: "A public, non-transferable record of one subscription and the homes it funded.",
};

export default async function V2Certificate() {
  const [subscriptions, commons] = await Promise.all([
    retorn.listSubscriptions(),
    retorn.listCommons(),
  ]);

  return (
    <div className="sv">
      <div className="no-print">
        <SvHeader />
      </div>

      <section className="sv-hero border-b no-print" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <h1 className="text-[2.4rem] md:text-[3.2rem]">Certificate</h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[58ch]">
            One subscription, what it is owed, and the housing it funded. An impact claim in this
            sector is usually marketing. This one can be checked against the chain.
          </p>
        </div>
      </section>

      <SvSection>
        <Suspense fallback={<p className="sv-muted">Loading the certificate…</p>}>
          <SvCertificate subscriptions={subscriptions} commons={commons} />
        </Suspense>
      </SvSection>

      <div className="no-print">
        <SvFooter />
      </div>
    </div>
  );
}
