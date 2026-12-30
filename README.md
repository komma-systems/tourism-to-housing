# Tourism-to-Housing Impact Pool

**Built by Clara Gromaches at ETHGlobal Mumbai, November 2026.** Part of the
Tourism-to-Housing Fund, a [Komma](https://www.komma.systems/en/tourism-to-housing)
pilot. Not entered into the hackathon judging.
Rebuilt in December 2026 as a **subscription desk**. Accommodation businesses in
Catalonia buy tickets into a standing pool, and a housing cooperative draws on
that pool to buy a building inside the two-month pre-emption window the law
gives it. Each subscriber holds a non-transferable certificate recording the
terms and the homes their money funded.

- **Live:** https://tourism-to-housing.pages.dev
- **Chain:** Arc testnet (Circle), chainId 5042002, settled in EURC
- **Explorer:** https://testnet.arcscan.app

## The problem

When a building in Barcelona is sold, a tenants' organisation, a housing
cooperative or the city has two months to buy it at the price in the deed, and
silence counts as waiver. Almost nobody can use that right, because two months is
not long enough to raise the money. Barcelona's 2026 housing budget is 240
million euros, of which 20 million is the pre-emption pot for the whole year,
against 10,376 million euros of direct tourist spending in the city in 2025.
Capital has to be standing before the notification arrives.

## How it works

1. **Operators subscribe.** An accommodation business buys tickets of 1,000 EURC,
   in packs of 25, 100 or 500, or any number from five upwards. The coupon is
   **2.75% a year over five years**, the same at every size.
2. **The pool stands ready.** Capital is in place before a particular building
   comes up.
3. **A cooperative draws on it.** When a sale triggers the right of pre-emption,
   a cooperative borrows at **3.00%** and buys inside the two months. The 25
   basis points between the two rates are the first-loss buffer, so the return is
   funded by the structure and never out of what residents pay.
4. **Stewards attest delivery.** Homes and square metres delivered are recorded
   on-chain, and the subscriber's certificate carries that count.

The register is deliberately **not** the security. If an ethical finance
cooperative hosts the issue under Spanish cooperative law, its títols
participatius (participatory bonds) remain the instrument and this stack keeps
the subscription record and the verification underneath them.

## Architecture

### Contracts (Solidity 0.8.24, OpenZeppelin v5), live on Arc testnet

| Contract | Address | Role |
|---|---|---|
| `SubscriptionRegister` | deploy with `scripts/deploy-register-arc.js` | series terms, ticket subscriptions, non-transferable certificates, drawdown record |
| `TourismImpactPool` | `0x714272F6cB38A74a6A78464406a5b0d5199024Dd` | ERC-4626 pool: subscriptions, lending to cooperatives, interest accrual |
| `ImpactCertificate` | `0xe78C3C1C8FDd6E07107d1d2A6AE113734A0010DA` | soulbound operator credential from the original build |
| `HousingCommonsRegistry` | `0xcB18A2efc62A3Ff4821E319Fec16291908861C28` | ERC-721 per commons: geohash + legal-wrapper pointer |
| `ProofOfImpact` | `0xD1AA2dfA028a44BC6b145ADF43251B56306972F7` | steward attestations of homes + m² delivered |
| EURC (Circle) | `0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a` | the euro stablecoin the fund settles in |

### Frontend

Next.js (static export) + Tailwind. Five routes: **the instrument** (`/`), **the
subscription desk** (`/subscribe`, wallet-connected), **the certificate**
(`/certificate?id=`), **the ledger** (`/ledger`) and **governance**
(`/governance`). Figures come from `lib/terms.ts` (the commercial terms) and
`lib/figures.ts` (external numbers, each with a source, and nothing renders
unless it is marked verified). `lib/retorn.ts` is the mock adapter and
`lib/retorn-live.ts` reads the same shapes from Arc.

The original ETHGlobal guide is still in the repo at `/stays` and `/studio`,
off the navigation.

## Repository layout

```
contracts/   Solidity, build + deploy + seed + test scripts
app/         Next.js frontend (Guide, stay detail, Ledger, Studio)
docs/        architecture design spec
```

## Local development

Prerequisites: Node 22+.

```bash
# Contracts: compile and test
cd contracts
npm ci
npm run compile      # solc (wasm) -> build/
npm test             # in-memory EVM suite for the pool (11 assertions)
npm run test:register # SubscriptionRegister suite (22 assertions)

# Deploy to Arc testnet (needs contracts/.env with DEPLOYER_PRIVATE_KEY)
node scripts/deploy-arc.js
node scripts/seed-arc.js

# App: run and build
cd ../app
npm ci
npm run dev          # http://localhost:3000
npm run build        # static export -> out/
```

The app's live contract addresses live in `app/lib/contracts.ts`; the Arc chain
definition in `app/lib/arc.ts`.

## Testing and CI

- `contracts/npm test` runs the suite in an ephemeral EVM (ganache), covering the
  soulbound certificate, tiering on deposit, lend/repay with proof-of-impact, and
  access control. It needs no external services.
- GitHub Actions (`.github/workflows/ci.yml`) compiles and tests the contracts
  and builds the app on every push and pull request.

## Open-source lineage

The ERC-4626 fund follows the Octant v2 principal/yield pattern; the housing
registry follows the GALT Project property-token pattern; the legal-wrapper field
follows the OtoCo approach. terra0 and MetaLeX informed the framing.

## Licence

MIT.

## ENS (ENSv2 on Sepolia)

`retorn.eth` is registered on ENSv2 Sepolia. A wildcard resolver
(`RetornResolver`, ENSIP-10) answers for every name under it, with records synced
from the live fund state on Arc: `retorn.eth` (the fund), `gracia.retorn.eth` (a
host, with its star and homes funded) and `poblenou.retorn.eth`,
`sants.retorn.eth`, `roquetes.retorn.eth` (the housing commons). Names resolve
through the ENSv2 Universal Resolver, so any ENS-aware client reads them. Details
and transaction hashes in `docs/ENS-PLAN.md`.
