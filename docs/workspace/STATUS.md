# ETHGlobal Mumbai — Tourism-to-Housing: full status

As of 5 November 2026. Deadline: Saturday 7 November, 09:00 IST.

## One line

The core submission is built and live: contracts deployed and working on Arc
testnet, a live frontend reading real chain state, and a public deployment. The
remaining work is the Retorn design convergence, the demo video, and filling the
submission form.

## Links

- Live site: https://tourism-to-housing.pages.dev (Cloudflare Pages)
- Repo (public): https://github.com/komma-systems/tourism-to-housing
- Chain: Arc testnet (Circle), chainId 5042002, explorer testnet.arcscan.app
- Local working copy: ~/AI/Komma/Events/2611_ETHGlobal-Mumbai/tourism-to-housing/

## The model (as decided)

A curated guide and booking front where travellers pick a stay by its verified
local-housing impact, backed by a transparent on-chain **fund** (not a donation):
contributions pool, the fund lends to local housing commons, homes are held off
the market for good. Grades Gold / Silver / Copper (3.5% / 2.5% / 2% of revenue to
local housing). Operators get principal back plus a concessionary 2.5% return
funded by the structure, never by residents. The transvestment lock is on the
funded homes, not the operators' capital. Brand direction: "Retorn".

## Smart contracts (deployed + working on Arc testnet)

Solidity 0.8.24 (cancun), OpenZeppelin v5, compiled via the npm wasm solc,
deployed with ethers.

| Contract | Address | Role |
|---|---|---|
| TourismImpactPool | 0x87cbFE380D9Ec357085d3F2896aBCd273c8f33c4 | ERC-4626 fund; deposits, lending, 2.5% coupon, sets cert tier |
| ImpactCertificate | 0xC38C5e898cc20F29C27b8fe07E0322337bC42A99 | soulbound tiered ★/★★/★★★ credential |
| HousingCommonsRegistry | 0x8571bda95fd8df81D96BBE018D26dA64Dc2b4756 | ERC-721 per commons; geohash + legal-wrapper pointer |
| ProofOfImpact | 0x409BF2333d5786DEA3652AaeE2265b24c2185F04 | steward attestations of homes + m² delivered |
| EURC (Circle, testnet) | 0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a | the euro stablecoin the fund settles in |

Ownership wired: pool owns the certificate; registry authorises the pool.
Lineage: ERC-4626 vault (Octant v2 pattern), registry (GALT Project pattern),
legal wrapper (OtoCo pattern); terra0 + MetaLeX cited for framing.

## On-chain state (seeded, real transactions)

- 3 housing commons registered: La Borda (28 homes), Can Batlló (12), Cal Ganxo (6).
- La Borda and Can Batlló: steward-attested and marked Delivered.
- Tier thresholds set to testnet size (2 / 5 / 10 EURC).
- 15 EURC contributed on-chain → operator certificate at ★★★.
- Verified live: pool value 15 EURC, coupon 2.5%, tier 3, 3 commons.

## Frontend (built, live)

Next.js 16 + Tailwind v4, static export, editorial field-guide aesthetic
(Fraunces + Source Sans 3 + Spline Sans Mono, warm paper).

- **Guide** (home): photo-led cards, Gold/Silver/Copper filter, impact badge on
  each photo, six stays in the Outliers genre. (Being reskinned as Retorn.)
- **Stay detail**: full-bleed hero, badge, big story, "what your stay has built"
  impact band.
- **Ledger** (the transparency panel): reads pool value, credit, coupon and the
  commons registry **live from Arc in-browser**; links every contract to Arcscan.
- **Studio**: wallet-connected Contribute / Lend / Attest, each a real Arc
  transaction. The governor-lend here is the live-proof moment for the demo.

## Deployment

- Built as a static export, deployed to Cloudflare Pages under the Komma account
  (comms@komma.systems). Live at tourism-to-housing.pages.dev.
- Custom domain tourism-to-housing.komma.systems: not set yet (optional; the
  pages.dev URL already satisfies the live-deployment requirement).

## Submission requirements

- [x] Public GitHub repo (under komma-systems)
- [x] Live deployment (pages.dev, reads real Arc state)
- [x] Frequent commits (small, throughout)
- [ ] Demo video, 2 to 4 min, 720p+, spoken narration, no music (script written)
- [ ] Fully completed submission form (draft ready, live URL slotted in)
- [ ] Acknowledge the verification clause

## Prizes targeted

- **Arc (anchor)** — two tracks (Best DeFi/Onchain Finance + Advanced Stablecoin);
  live, EURC-settled. Arc alone is a complete submission.
- **ENS** (stretch) — naming layer, not built.
- **Whitechain** (stretch) — RWA tokenise, not built.
- World dropped at Clara's call.

## Documents produced (in this folder)

- DESIGN-BRIEF-for-claude-design.md (+ corrections for the fund framing)
- tourism-to-housing/docs/2026-11-05-demo-script.md (the video script; older DEMO-SCRIPT.md moved to superseded/)
- PRIZE-STRATEGY.md, REFERENCES-OS-projects.md, SUBMISSION-FORM.md,
  SUBMISSION-REQUIREMENTS.md
- tth-design-context.zip (context bundle for the design session)
- tourism-to-housing/docs/2026-11-05-architecture-design.md (the spec)
- Shareable architecture doc: claude.ai/artifact/Re8X6sdF5XP4hsJ4pvckBt

## Design (Retorn) status

Clara is producing the consumer UI in a Claude design session (retorn-website on
Netlify). Direction corrected to: it is a fund (not a donation), all channels
feed the fund, keep the on-chain "Transparency" page, no em-dashes, no X-not-Y,
warm practitioner voice. Retorn skins the Guide and stay detail; its Transparency
page is our Ledger; Studio stays for the live governor-lend.

## Open / what's left

1. Finish the Retorn design and converge the frontend onto it.
2. Record the demo video (script ready; use the deployer wallet for the live tx).
3. Fill and submit the ETHGlobal form.
4. Optional backend polish: publish contract source on Arcscan; run the Hardhat
   test suite (written, unrun locally).
5. Optional: custom subdomain; ENS / Whitechain stretch prizes; wire the Guide to
   read live commons so "a new stay appears" works in the lend moment.

## Key decisions made

- It is a fund, not a donation (operators get 2.5% back; homes are the one-way lock).
- 2.5% coupon (just above the ~1.9% Spanish deposit average; funded by the
  structure, not residents).
- Arc + EURC as the anchor; standard wallet now, Privy embedded wallet as a
  usability upgrade if time allows.
- Cloudflare Pages for hosting (Komma's infra).
- Throwaway testnet deployer key, kept in a gitignored .env, funded from the
  Circle faucet.
