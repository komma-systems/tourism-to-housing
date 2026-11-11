# Tech terminal: build instructions (while Clara does UX/UI)

As of 5 Nov 2026. Deadline Sat 7 Nov 09:00 IST. This is the ordered task list for
the chain/backend terminal. Canonical decisions live in:
`tourism-to-housing/docs/2026-11-05-retorn-product-spec.md`, `PRIZE-FIT.md`, and the
demo script. Prizes locked: **Arc (anchor) + ENS**; Whitechain only if time; World
dropped; EF off-theme.

## The handoff that lets both terminals run in parallel

Clara builds the Guide/Stay UI; the tech terminal owns the data. They meet at **one
documented data contract**. Tech's top job alongside the tasks below:

- Publish a short `FRONTEND-DATA-CONTRACT.md` listing, for each of the five surfaces,
  the contract address, ABI, the read function, and the exact field names + types the
  UI binds to. Include a mock adapter with the identical shape so Clara's UI can build
  now and swap to live Arc reads with no field changes.
- The five surfaces: Guide (list), Stay/Operator detail, Commons detail, Ledger
  (transparency), Studio (contribute / lend / attest).

Keep that contract stable. If a field name changes, update the doc the same commit.

## P0: must land (core submission integrity)

1. **Re-seed the commons to three real WIP projects** (all Barcelona, all in progress,
   all seeking funds now; magnitudes illustrative, projects real):
   - **La 111** (La Dinamo, Poblenou), 29 homes, partly funded (e.g. 18/29).
   - **Vida Inclusiva** (Perviure + TEB, Trinitat Nova), 35 homes, partly funded.
   - **La Corrala** (Sostre Cívic, Poble-sec), 8 homes, kept near-empty as the
     **fresh** project the live governor-lend in Beat 4 pushes forward on camera.
   Each commons needs `homesTotal` and `homesFunded` so the UI shows a progress bar.
2. **Star / tier model (decided).** The star measures **impact: verified homes/m²
   funded and steward-attested** (not the return). ★ = first homes underway; ★★ = 2+
   homes delivered and attested; ★★★ = 5+ (a commons at scale). Public label is the
   Michelin star + tagline. The concessionary ~2.5% coupon is a **secondary** host-side
   field, shown small, never driving the tier. Expose `star`, `tagline`, `homesFunded`,
   `capitalCommitted`, and `returnRate` (secondary) on the read.
3. **ENS (programme 2), build it for real (not hard-coded).** Deploy an ENSv2 subname
   registry: parent `retorn.eth` → pool `barcelona.retorn.eth` → commons
   `la111.barcelona.retorn.eth`, `lacorrala.barcelona.retorn.eth`. Resolve names
   live in the UI read layer. This is the one additive prize we're integrating.
4. **De-risk the Arc anchor.** Both Arc tracks say "Built End to End in **Arc Studio**."
   Our build is Hardhat. Either reproduce the core contract(s) through Arc Studio as
   insurance, or get an explicit ok from the Circle mentor that Hardhat-built +
   Arc-deployed qualifies. Treat this as the top risk; do it first at the venue.

## P1: strongly should

5. **Wire the Guide to read the commons registry live**, so when the Beat 4 lend runs,
   a new stay actually appears in the Guide from chain state (the money shot).
6. **Publish contract source on Arcscan** (verify/flatten). Judges read code.
7. **Run the Hardhat test suite** (written, unrun). Green tests = credibility; fix any
   reds. Cover deposit → tier, lend, attest → delivered, soulbound transfer blocked.
8. **Rehearse the live transaction** used in the demo: the governor-lend on La Corrala
   from the deployer wallet, confirmed on Arc, Guide + Ledger updating. Make it smooth
   and fast on camera.

## P2: optional / stretch (only if the above is done)

9. Custom subdomain `tourism-to-housing.komma.systems` (pages.dev already satisfies
   the live-deployment requirement, so this is cosmetic).
10. **Whitechain RWA** (third prize, only if time): deploy the commons registry on
    Whitechain Sepolia as a tokenised RWA, one settled test payment.
11. Privy embedded wallet as a usability upgrade over the raw wallet connect.
12. **On-chain passport (optional, likely skip).** The membership slice (book → stamp
    → "community dinner" unlock) is a frontend/mock build in Clara's UX, no contract
    needed. Only make the passport a soulbound on-chain credential if everything else
    is done and there's real time. Probably not needed. If we ever do it for the real
    product, dOrg's passport pattern fits (github.com/dOrgTech/passport: Passport
    ERC-721 membership + Badges ERC-1155 for stamps/unlocks + Rep ERC-20 points), but
    it is WIP/Foundry so not for this weekend.

## Money model the contracts must reflect (for consistency)

- It is a **fund**, hosts get principal back plus a low **2.5% concessionary return**
  (the only 2.5% in the system; metals/percent-of-revenue grades are gone).
- The **transvestment lock is on the funded homes**, not operator capital; the registry
  token + legal-wrapper pointer is what crosses once.
- Drop any **World ID** references in the build (prize dropped).
- Switch any **Gold/Silver/Copper** labels in the frontend to the **★/★★/★★★ star**.

## Submission checklist (tech-owned items)

- [x] Public repo, live deployment (pages.dev), frequent commits
- [ ] Re-seed to La 111 + Vida Inclusiva + La Corrala (fresh), with homesTotal/homesFunded (P0.1)
- [ ] Star tier wired to impact (homes delivered); return a secondary field (P0.2)
- [ ] ENSv2 subname registry live in the UI (P0.3)
- [ ] Arc Studio qualification resolved (P0.4)
- [ ] Guide reads live registry so the lend adds a stay (P1.5)
- [ ] Source verified on Arcscan (P1.6)
- [ ] Tests green (P1.7)
- [ ] FRONTEND-DATA-CONTRACT.md published for Clara's UI
