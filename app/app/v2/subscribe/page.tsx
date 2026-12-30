import type { Metadata } from "next";
import { SvHeader, SvFooter, SvSection } from "@/components/sv";
import { SvSubscribe } from "@/components/sv-subscribe";
import { COUPON, TERM_YEARS, SERIES } from "@/lib/terms";

export const metadata: Metadata = {
  title: "Subscribe · Retorn",
  description:
    "Buy tickets into a standing pool that lends to housing cooperatives acquiring buildings under the right of pre-emption.",
};

export default function V2Subscribe() {
  return (
    <div className="sv">
      <SvHeader />

      <section className="sv-hero border-b" style={{ borderColor: "var(--sv-border)" }}>
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-12">
          <p className="text-[0.82rem] font-medium" style={{ color: "var(--sv-accent)" }}>
            Series {SERIES.ref} · {SERIES.jurisdiction}
          </p>
          <h1 className="text-[2.4rem] md:text-[3.2rem] mt-4 max-w-[18ch]">Subscribe</h1>
          <p className="sv-muted text-[1.075rem] leading-relaxed mt-5 max-w-[58ch]">
            For accommodation businesses operating in Catalonia. You are paid {COUPON} a year over{" "}
            {TERM_YEARS} years, you get your principal back at maturity, and you get a public
            certificate recording the homes your subscription funded.
          </p>
        </div>
      </section>

      <SvSection>
        <SvSubscribe />
      </SvSection>

      <SvFooter />
    </div>
  );
}
