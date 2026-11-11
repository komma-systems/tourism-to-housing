# ETHGlobal Mumbai — Prize strategy & resulting build

Project: **Tourism-to-Housing Impact Pool** (KOMMA)
Deadline: **Saturday 7 November 2026, 09:00 IST** (~2 days)
Rules that shape this: Classic "from scratch" track (fresh code only, public
libraries OK); **you may select up to 3 partner prizes**; finalist judging is a
4-min demo + 3-min Q&A on technicality, originality, practicality, usability,
WOW; live deployment + 2-4 min video (720p, spoken narration, no music) required.

Total event pool ~$152k across ~13 sponsors.

## How the project maps to the prize board

The project's essence: a euro-denominated, stablecoin-settled, transparent
on-chain treasury that lends to real-world housing commons, with a
non-transferable tiered reputation credential and steward-attested proof of
impact. That maps cleanest onto **stablecoin / real-world-finance / onchain-finance**
sponsors, and onto **identity/naming** as a bolt-on. Keeping everything on one
EVM codebase lets us stack several prizes from a single build.

### Strong fit
- **Arc (Circle) — $15k.** Arc is Circle's EVM-compatible L1 built specifically
  for stablecoin finance: USDC as native gas, **EURC** for multi-currency, Arc
  Studio to deploy Solidity fast. A euro-denominated European housing fund is
  almost exactly what Arc is for. Two tracks reachable from one build: **Best
  DeFi/Onchain Finance ($3k)** and **Best Smart Contracts (Advanced Stablecoin)
  ($3k)**. Requires: built in Arc Studio, functional MVP + diagram, video, repo,
  USDC/EURC settlement on Arc. **This is the anchor.**
- **ENS — $10k ($7k main).** Give every pool, funded housing project and steward
  a human-readable ENSv2 name (e.g. `laborde.barcelona.tourism-pool.eth`).
  Orthogonal to the money layer, deploys on mainnet/Sepolia, strong usability and
  WOW for little time. Requires: real ENSv2 use (not hard-coded), live demo link,
  open-source repo.

### Decent bolt-on (pick one for the 3rd slot)
- **World — $12.5k.** World ID (IDKit) makes operators and stewards verified
  unique humans, so a certificate and a proof-of-impact attestation can't be
  Sybil-gamed. Frontend SDK bolt-on, no separate chain. Fits "verified
  certificate" and "stewards verify" directly.
- **Whitechain — $15k (Tokenize RWA $4k / Operate stablecoin $5k).** Housing as
  real-world finance fits, but it means a second deployment on Whitechain Sepolia
  with a settled USDT payment. More time for a parallel chain.
- **Chainlink — $5k.** Could feed off-chain "homes delivered" data on-chain as
  the proof-of-impact oracle. Thematically apt but heavier; keep as stretch.

### Skip (weak/off-theme for this project)
- Hedera (non-EVM, HTS — diverges the stack), 1inch Aqua (swap app), 0G (AI
  inference / physical agents), Uniswap (no AMM/swap in our mechanism unless
  forced), Definitive (social trading), EF Anon-RPC/CROPS (privacy-RPC focus).

## Target the sponsor mentors (how partner prizes are actually won)

Partner prizes are decided by the sponsor's own mentors on the ground, the same
people who roam the venue helping teams. They know the projects before judging and
sit on their prize decision. The play, per sponsor, from day one:

1. **Arc / Circle** — find the Circle mentor first (this is the anchor). Get help
   deploying in Arc Studio and settling in EURC; show the live pool working.
2. **ENS** — show the mentor real ENSv2 subnames resolving in the UI, not hard-coded.

**ENS warm contact:** Clara has a founder-level ENS contact. Hold it for a
specific ENSv2 technical blocker, or to ask for an intro to the on-site ENS mentor
(the person who scores the prize). Use once, ask narrow; show the live build rather
than ask for a vote.

Goal: each sponsor mentor has seen our build working and understands it before the
score. A mentor who helped you integrate their SDK is the one who awards it.

## Partner-prize selections (updated 5 Nov 2026)

1. **Arc** (anchor: DeFi/Onchain Finance + Advanced Stablecoin) — built and live.
2. **ENS** (naming layer for pools and commons) — the one stretch we integrate.

**World dropped at Clara's call.** Two genuinely-integrated prizes beat three thin
ones. ENS is the stronger third: $10k vs World's smaller awards, a clean fit (naming
every pool and commons), and we have a founder-level ENS contact. Both sit on one EVM
codebase and one frontend; Arc carries the live deployment and the core narrative, ENS
is additive and droppable without breaking the submission.

## Resulting MVP and tech stack

**Chain:** Arc testnet (EVM, EURC-native). **Stablecoin:** EURC (euro = the
European housing story; conservative single-building demo: €2m bond → ~8 homes).

**Contracts (Solidity + Foundry):**
1. `TourismImpactPool` — operators deposit EURC; tracks the first-loss tranche
   and lending exposure; disburses EURC loans to registered housing commons;
   receives use-fee repayments; everything readable on-chain (the transparency
   claim made literal).
2. `ImpactCertificate` — soulbound (non-transferable) ERC-721; tier (★ / ★★ /
   ★★★) derived from cumulative EURC contributed; revocable.
3. `ProofOfImpact` — stewards attest homes and m² delivered per funded project;
   gates certificate tiers and the recycled use-fee return.

**Identity / naming:** ENSv2 subnames under one parent name for pools, funded
projects and stewards.

**Verification:** World ID (IDKit) gating operator onboarding and steward
attestation — one verified human per role.

**Frontend:** Next.js + wagmi/viem + RainbowKit. Two views: (1) Contribute flow
for operators; (2) Treasury transparency dashboard reading pool balances,
certificate tiers and attested impact live from Arc. Host at
`tourism-to-housing.komma.systems` (that becomes the required live demo link).

**Build priority (the cut line for 2 days):**
- Must-have: Arc pool + soulbound certificate + transparency frontend deployed
  live. This alone satisfies the Arc prizes and the finalist live-deployment bar.
- Add if time: ENS naming layer.
- Add if time: World ID gating.

## Open decisions for Clara
1. Confirm the 3 partner prizes above (or swap World for Whitechain/Chainlink).
2. Confirm EURC (euro) over USDC for the demo — recommended, matches the story.
3. Confirm hosting (Cloudflare Pages vs Vercel) for the live link.
