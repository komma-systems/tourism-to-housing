# ETHGlobal Mumbai: prize-fit analysis (shared context)

Pulled from ethglobal.com/events/mumbai/prizes on 5 Nov 2026. The test for each
prize: does it genuinely fit our project (a euro-stablecoin **fund** that lends to
real-world housing commons, with a soulbound star rating and steward-attested proof
of impact)? If it fits, we integrate. If not, ciao.

Rule: a team may select **up to 3 partner programmes**; multiple tracks from one
partner count as one programme.

## The verdict (short)

- **Arc (Circle) = GO. The anchor.** Direct fit, already built and live.
- **ENS = GO. The third programme.** Genuine additive fit + a founder-level contact.
- **Whitechain = stretch, only if we have time.** Best-fitting extra (housing as RWA), but a second chain.
- **World (IDKit) = dropped.** Fits a real trust-moment but shallow and smallest prize.
- **Everything else (incl. Ethereum Foundation) = ciao** (off-theme for a housing fund).

## Arc (Circle): anchor, strong fit

Three relevant tracks, one programme:
- **Best DeFi / Onchain Finance App in Arc Studio ($3,000).** They want "lending and
  borrowing, credit and collateral systems" and "trading with tokenised RWAs," settled
  in USDC or EURC. Our fund lending to housing commons is exactly this. Direct hit.
- **Best Smart Contracts with Advanced Stablecoin Logic ($3,000).** They want
  "conditional flows, onchain automation, multi-step settlement, treasury management"
  in USDC/EURC. Our pool (deposit, lend, use-fee repayment, tier-setting) is this.
- **Best Use of Bridge Kit for Non-USDC Assets ($3,000).** Cross-chain via CCTP. We
  don't bridge, so skip unless we add it.

**RISK TO VERIFY (important):** both tracks say "Built **End to End in Arc Studio**"
(their AI IDE that writes/tests the contracts). Our contracts were built in Hardhat +
wasm solc and deployed to Arc testnet, not authored in Arc Studio. This could be a
qualification problem for the anchor prize. **Confirm with the Arc/Circle mentor on
day one** whether Hardhat-built-and-Arc-deployed qualifies, or whether we need to
reproduce the build through Arc Studio. This is the single most important open check.

## ENS: go, genuine additive fit ($7,000 + $3,000)

- **Best Use of ENSv2 ($7,000).** They want the new hierarchical registry: "resolve
  subnames off a parent's resolver with wildcard resolution, or deploy your own subname
  registry to tokenise and manage subnames under your own rules," plus role-based
  Enhanced Access Control.
- **Best Integration of ENSv2 into an Existing Project ($3,000).**

Fit: our structure is naturally hierarchical, `retorn.eth` → `barcelona.retorn.eth`
(pool) → `labalma.barcelona.retorn.eth` (commons) → steward. That maps onto exactly
what they're rewarding (a subname registry under our own rules, wildcard resolution).
It is additive (the fund works without it), but it's a real use, not hard-coded, and
we have a founder-level ENS contact. Worth building as the third programme.

## World (IDKit): fits a real trust-moment, but shallow ($2,500)

- **Best Use of IDKit ($2,500).** They want "a real trust moment: a product needs to
  know something meaningful about a person before it grants access or completes an
  action," using the proportionate credential (Proof of Human, etc.). They explicitly
  are "not rewarding the most credentials used."

Fit: a steward attesting homes delivered moves money, so verifying the steward is a
unique accountable human before they can attest is a legitimate trust-moment. So it
does fit. But the fit is shallow (the steward is already a trusted role), it's the
smallest of the candidate prizes, and it adds fresh frontend scope. **Optional: only
if the single frontend lands with time to spare.** Dropped for now at Clara's call.

## Whitechain: best-fitting extra, but a second chain ($4,000 + $5,000)

- **Tokenise · Real World Finance ($4,000).** Housing commons as a tokenised RWA. Our
  per-commons ERC-721 registry is already a tokenised real-world asset, so this fits
  thematically better than World does.
- **Operate · Stablecoin Payments for Business ($5,000).**

Cost: it means a second deployment on Whitechain Sepolia, splitting the stack during a
crunch. Consider it as the ambitious third **instead of** ENS only if the core is
finished early and we want the bigger RWA prize. Default: stay with ENS.

## Chainlink: thin

- **CCIP 2.0 ($3,500)** is cross-chain; we're single-chain. **CRE workflow ($1,500)**
  could feed off-chain "homes delivered" data as a proof-of-impact oracle, but steward
  attestation already covers that. Skip unless we pivot proof-of-impact to an oracle.

## Ciao (off-theme for a housing fund)

0G (AI / physical agents), Uniswap (AMM/swap), Hedera (non-EVM), Arkiv + Swarm
(data/storage), Definitive (social trading / flash orders), 1inch Aqua (swap app).

**Ethereum Foundation (Anon-RPC $5k / Frame alt mempool $5k / CROPS $3.5k):** all
privacy and censorship-resistance infrastructure (anonymity-producing RPC, un-censorable
transactions, private apps). Our thesis is the opposite, radical transparency where
anyone can verify the fund on-chain. Off-theme. Ciao.

## Decision

**Locked (5 Nov 2026):**
- **Programme 1: Arc (anchor)** — built and live.
- **Programme 2: ENS** — build the ENSv2 subname registry.
- **Programme 3: Whitechain, only if we have time** — housing commons as a tokenised
  RWA (Tokenise track, $4k). Costs a second deployment on Whitechain Sepolia, so it's
  the stretch: attempt only once Arc + ENS + the single frontend + the video are done.
- **World: dropped.** **Ethereum Foundation: off-theme.**

First action at the venue: verify the Arc Studio build requirement with the Circle
mentor, because the anchor prize depends on it.
