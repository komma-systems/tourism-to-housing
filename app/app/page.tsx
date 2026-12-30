import { Header, Footer, Section, Stat, ButtonLink, Rule } from "@/components/site";
import { figure } from "@/lib/figures";
import { retorn } from "@/lib/retorn";
import { COUPON, LOAN_RATE, TERM_YEARS, TICKET_EURC, eurc, PACKS } from "@/lib/terms";

export default async function Home() {
  const pool = await retorn.getPool();

  return (
    <>
      <Header />

      <section className="mx-auto max-w-5xl px-6 pt-16 pb-10">
        <p className="eyebrow">Retorn · a Komma pilot · Catalonia</p>
        <h1 className="font-serif text-[2.6rem] md:text-[4rem] leading-[1.04] tracking-tight mt-5 max-w-[22ch]">
          Tourism revenue for housing that stays out of the market.
        </h1>
        <div className="doc mt-8">
          <p className="wide text-[1.15rem]">
            When a building in Barcelona is sold, a tenants&apos; organisation, a housing
            cooperative or the city has two months to buy it at the price in the deed. Silence
            counts as waiver. That right of pre-emption, tanteig i retracte, is the moment a
            building can leave the speculative market, and almost nobody can use it, because two
            months is not long enough to raise money from scratch.
          </p>
          <p className="wide">
            Retorn is a standing pool, subscribed by tourism businesses before any particular
            building comes up, that a cooperative can draw on inside the window. Operators buy
            tickets of {eurc(TICKET_EURC)} EURC and are paid {COUPON} a year over {TERM_YEARS}{" "}
            years. The cooperative borrows at {LOAN_RATE}. What the money bought is recorded,
            attested by an independent steward, and printed on the subscriber&apos;s certificate.
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/subscribe">Subscribe</ButtonLink>
          <ButtonLink href="/ledger" variant="outline">
            Read the ledger
          </ButtonLink>
        </div>
      </section>

      <Rule />

      <Section label="The gap">
        <div className="grid gap-12 md:grid-cols-3">
          <Stat figure={figure("tourismSpend")} />
          <Stat figure={figure("housingBudget")} />
          <Stat figure={figure("preemptionFund")} />
        </div>
        <div className="doc mt-12">
          <p className="wide">
            The last of those three is the one that decides what happens on a given street. Twenty
            million euros is the whole of Barcelona&apos;s pre-emption pot for the year, and a
            single building in the city costs several million, so the city can act on a handful of
            buildings and then the money is gone. Everything else that comes up is bought by
            whoever is quickest, which is usually a fund.
          </p>
        </div>
      </Section>

      <Rule />

      <Section label="Mechanism" title="How it works">
        <ol className="doc grid gap-9 md:grid-cols-2 list-none">
          <li>
            <p className="eyebrow mb-2">One</p>
            <p className="font-serif text-[1.3rem] leading-snug mb-2">Operators subscribe.</p>
            <p>
              An accommodation business buys tickets at {eurc(TICKET_EURC)} EURC each, in packs of{" "}
              {PACKS.map((p) => p.tickets).join(", ")}, or any number from five upwards. The money
              sits in the pool and earns {COUPON} a year.
            </p>
          </li>
          <li>
            <p className="eyebrow mb-2">Two</p>
            <p className="font-serif text-[1.3rem] leading-snug mb-2">The pool stands ready.</p>
            <p>
              Capital is in place before a particular building comes up, which is the whole point.
              A pool assembled after the notification arrives is already too late.
            </p>
          </li>
          <li>
            <p className="eyebrow mb-2">Three</p>
            <p className="font-serif text-[1.3rem] leading-snug mb-2">A cooperative draws on it.</p>
            <p>
              When a sale triggers the right of pre-emption, a cooperative borrows from the pool at{" "}
              {LOAN_RATE} and buys inside the two months. The building is registered with a pointer
              to the structure holding it.
            </p>
          </li>
          <li>
            <p className="eyebrow mb-2">Four</p>
            <p className="font-serif text-[1.3rem] leading-snug mb-2">Delivery is attested.</p>
            <p>
              An independent steward records the homes and square metres actually delivered. The
              subscriber&apos;s certificate carries that count, and the pool repays principal and
              coupon at maturity.
            </p>
          </li>
        </ol>
        <p className="source mt-10 max-w-[34rem]">
          The {LOAN_RATE} the cooperative pays and the {COUPON} the subscriber receives differ by
          25 basis points. That difference is the first-loss buffer, which is why the return is
          funded by the structure and never out of what residents pay.
        </p>
      </Section>

      <Rule />

      <Section label="Precedent" title="It has been done, slowly">
        <div className="doc">
          <p className="wide">
            Buildings have come out of the market this way before. In Manresa, {figure("calBloke")?.value}{" "}
            were bought in mid-December 2025 through tanteig i retracte with financing from the
            Institut Català de Finances, and the residents now hold the building as a right-of-use
            cooperative for 75 years. It took years of resisting two successive owners to get
            there.
          </p>
          <p className="wide">
            The savings exist too. Coop57&apos;s Ca(u)sa Comuna issue raised two million euros in
            about an hour. La Borda funded 28% of its construction with 865 bonds of a thousand
            euros each at 1.75%. Catalan households will put money into cooperative housing at
            rates well below the market, and they do it quickly. What is missing is capital already
            standing on the day a notification arrives, and at the size a building costs.
          </p>
        </div>
        <div className="grid gap-10 md:grid-cols-2 mt-10">
          <Stat figure={figure("coop57Raise")} />
          <Stat figure={figure("labordaIssue")} />
        </div>
      </Section>

      <Rule />

      <Section label="Status">
        <div className="doc">
          <p className="wide">
            This is a working prototype on the Arc testnet, settling in EURC. The contracts are
            deployed and public. There are no production users, no money raised and no building
            bought. The pool currently shows {pool.subscriberCount} test subscriptions and{" "}
            {pool.attestedHomes} attested homes, all of it testnet state put there to show the
            sequence end to end.
          </p>
          <p className="wide">
            Whether the instrument sits outside Spanish collective investment rules is a question
            for counsel, and testing it is the first piece of work in the year ahead. Until that is
            settled this desk takes no real money.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/subscribe">See the packs</ButtonLink>
          <ButtonLink href="/governance" variant="outline">
            What is still open
          </ButtonLink>
        </div>
      </Section>

      <Footer />
    </>
  );
}
