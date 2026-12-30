import type { Metadata } from "next";
import { Suspense } from "react";
import { Header, Footer, Rule } from "@/components/site";
import { CertificateView } from "@/components/certificate-view";
import { retorn } from "@/lib/retorn";

export const metadata: Metadata = {
  title: "Certificate · Retorn",
  description:
    "A public, non-transferable record of one subscription and the homes it funded.",
};

export default async function CertificatePage() {
  const [subscriptions, commons] = await Promise.all([
    retorn.listSubscriptions(),
    retorn.listCommons(),
  ]);

  return (
    <>
      <div className="no-print">
        <Header />
      </div>

      <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 no-print">
        <h1 className="font-serif text-[2.2rem] md:text-[3rem] leading-[1.06] tracking-tight">
          Certificate
        </h1>
        <div className="doc mt-5">
          <p className="wide">
            One subscription, what it is owed, and the housing it funded. The certificate is held
            by the operator&apos;s address and cannot be transferred. Anyone can open it, which is
            the point: an impact claim in this sector is usually marketing, and this one can be
            checked against the chain.
          </p>
        </div>
      </section>

      <div className="no-print">
        <Rule />
      </div>

      <section className="mx-auto max-w-5xl px-6 py-10">
        <Suspense fallback={<p className="source">Loading the certificate…</p>}>
          <CertificateView subscriptions={subscriptions} commons={commons} />
        </Suspense>
      </section>

      <div className="no-print">
        <Footer />
      </div>
    </>
  );
}
