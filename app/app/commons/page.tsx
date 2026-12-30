import type { Metadata } from "next";
import { Suspense } from "react";
import { Header, Footer } from "@/components/site";
import { CommonsView } from "@/components/commons-view";
import { retorn } from "@/lib/retorn";

export const metadata: Metadata = {
  title: "Building · Retorn",
  description: "A building funded from the pool, with its tenure, homes and steward attestation.",
};

export default async function CommonsPage() {
  const commons = await retorn.listCommons();
  return (
    <>
      <Header />
      <section className="mx-auto max-w-5xl px-6 pt-14 pb-16">
        <Suspense fallback={<p className="source">Loading…</p>}>
          <CommonsView commons={commons} />
        </Suspense>
      </section>
      <Footer />
    </>
  );
}
