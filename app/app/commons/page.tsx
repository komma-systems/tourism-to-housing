import type { Metadata } from "next";
import { Suspense } from "react";
import { SvHeader, SvFooter } from "@/components/sv";
import { SvCommons } from "@/components/sv-commons";
import { retorn } from "@/lib/retorn";

export const metadata: Metadata = {
  title: "Building · Retorn",
  description: "A building bought inside the pre-emption window, with delivery attested on chain.",
};

export default async function CommonsPage() {
  const commons = await retorn.listCommons();

  return (
    <div className="sv">
      <SvHeader />
      <section className="sv-hero">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-20">
          <Suspense fallback={null}>
            <SvCommons commons={commons} />
          </Suspense>
        </div>
      </section>
      <SvFooter />
    </div>
  );
}
