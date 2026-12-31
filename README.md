# Retorn, tourism to housing commons

**An experimental open prototype, independently developed by Clara Gromaches with
AI assistance, in the context of [Komma](https://www.komma.systems/)'s research.**
Started at ETHGlobal Mumbai in November 2026 and rebuilt since.

It explores how tourism revenue could give housing communities in Barcelona the
capital and the speed to acquire buildings and hold them permanently out of the
market, and how the commitments, approvals and verification around such an
acquisition could be recorded so that anyone can check them.

**No real funds are accepted, no money has been raised, no property has been
acquired, and nothing in this repository is an offer or a solicitation.**

- **Live:** https://tourism-to-housing.pages.dev
- **Chain:** Arc testnet (Circle), chain id 5042002, test EURC
- **Explorer:** https://testnet.arcscan.app
- **Licence:** MIT

## The problem

When a building in Barcelona changes hands, the community side rarely has the
money or the decision ready, and the opportunity is short-lived. Pre-emption,
tanteig i retracte, is **not** a right that a housing cooperative holds: it
belongs to the administration. Barcelona's ordinance lets the Council transfer
the right to residents and non-profit entities, or exercise it jointly with them,
for buildings it does not take itself, and the deadline for exercising tanteig is
two months from the owner's notification to the Council, suspendable by up to 15
days while the building is visited. Eligibility, scope and deadlines depend on
the property, the applicable law and the rights holder.

For scale, the city of Barcelona recorded 16 million visitors and 10,375.6
million euros of spending directly related to tourism in 2025. The 26.1 million
visitors and 14,040.7 million euros widely quoted are the whole Destination
Barcelona figure, city plus surrounding region, and the two must not be mixed.
Tourism spending is a measure of money moving through the city, not of the
property transaction market.

## What this actually is

| Capability | State | Provenance |
|---|---|---|
| Guided walkthrough at `/prototype`: commitment, case, approval, allocation, closing, verification, credential | **Runs** | Deterministic state machine in `app/lib/demo.ts`, local to the browser tab. 45 assertions. |
| Agreement and credential schemas, draft 0.1 | **Runs** | `app/public/schemas`, engine-agnostic JSON Schema. 10 assertions. |
| Interest form on `/subscribe`, no wallet | **Runs** | Composes an email in the visitor's own client. Stores nothing. |
| Opt-in testnet subscription on `/subscribe` | **Runs** | Real transaction against the deployed pool with a **test** token. |
| Five contracts on Arc testnet | **Runs** | Bytecode confirmed present at each address on 30 December 2026. |
| `SubscriptionRegister` contract | **Written, not deployed** | 22 assertions passing locally. Nothing on the site reads it. |
| Ledger, credential and case views | **Simulated** | The site serves the mock adapter, so every operator, building and amount there is fixed demo data held in `app/lib/retorn.ts`, not a chain read. |
| Approval, allocation and verification on chain | **Planned** | Exists only in the local walkthrough. Whether it belongs on chain at all is open. |
| Legal form of the instrument, and who may issue it | **Open** | No legal opinion has been obtained. This is the first piece of work, not a settled question. |

The register is deliberately **not** the security. If an ethical finance
cooperative hosts an issue under Spanish cooperative law, its títols
participatius (participatory bonds) remain the instrument and this stack keeps
the subscription record and the verification underneath them.

## Illustrative financing terms

Tickets of 1,000 euros, from five upwards, 2.75 per cent a year to the
contributor, 3.00 per cent to the housing organisation, five years. These are
**prototype parameters**, agreed with nobody. The 25 basis point difference is an
illustrative spread before operating costs, losses and liquidity needs. It is not
a funded reserve, it is not modelled as first-loss protection, and it guarantees
nothing. Repayment, the maturity mismatch, defaults, reserves, liquidity, the
issuer structure and investor eligibility all need qualified finance and legal
partners.

## Architecture

### Contracts (Solidity 0.8.24, OpenZeppelin v5) on Arc testnet

| Contract | Address | Role |
|---|---|---|
| `SubscriptionRegister` | deploy with `scripts/deploy-register-arc.js` | series terms, ticket subscriptions, non-transferable certificates, drawdown record |
| `TourismImpactPool` | `0x714272F6cB38A74a6A78464406a5b0d5199024Dd` | ERC-4626 pool: subscriptions, lending to cooperatives, interest accrual |
| `ImpactCertificate` | `0xe78C3C1C8FDd6E07107d1d2A6AE113734A0010DA` | soulbound operator credential from the original build |
| `HousingCommonsRegistry` | `0xcB18A2efc62A3Ff4821E319Fec16291908861C28` | ERC-721 per commons: geohash + legal-wrapper pointer |
| `ProofOfImpact` | `0xD1AA2dfA028a44BC6b145ADF43251B56306972F7` | steward attestations of homes + m² delivered |
| `MockEURC` | `0x89B50855Aa3bE2F677cD6303Cec089B5F319D72a` | the **test** token the prototype settles in, six decimals. Not Circle's EURC and not money. |

### Frontend

Next.js with a static export, plus Tailwind. Routes: the overview (`/`), the
mechanism and the illustrative terms (`/mechanism`), the guided walkthrough
(`/prototype`), the subscription desk (`/subscribe`, interest form plus an
opt-in testnet path), a credential (`/certificate?id=`), a case (`/commons?id=`),
the ledger (`/ledger`), governance and the pilot roadmap (`/governance`), and
the architecture (`/open-source`).

- `app/lib/terms.ts` holds the illustrative commercial terms, in one place.
- `app/lib/figures.ts` holds every external number with its source, and nothing
  renders unless it is marked verified. Three numbers were corrected and one
  removed on 30 December 2026; the rejected one is kept in the file, marked
  unverified, so it is not reintroduced.
- `app/lib/demo.ts` is the walkthrough's state machine, pure and testable.
- `app/lib/retorn.ts` is the mock adapter in use, and `app/lib/retorn-live.ts`
  reads the same shapes from Arc. Switching is one export.

The original ETHGlobal guide is still in the repo at `/stays` and `/studio`, off
the navigation.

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

# App: run, test and build
cd ../app
npm ci
npm run dev          # http://localhost:3000
npm test             # walkthrough state machine (45) + schemas (10)
npm run lint
npx tsc --noEmit
npm run build        # static export -> out/

# Deploy the static export to Cloudflare Pages (direct upload, no git integration)
npx wrangler pages deploy out --project-name tourism-to-housing --branch main
```

The app's live contract addresses live in `app/lib/contracts.ts`; the Arc chain
definition in `app/lib/arc.ts`.

## Testing and CI

- `contracts/npm test` runs the suite in an ephemeral EVM (ganache), covering the
  soulbound certificate, tiering on deposit, lend/repay with proof-of-impact, and
  access control. It needs no external services.
- `app/npm test` runs the walkthrough's state machine (45 assertions: balance
  conservation, the approval gate, the verification gate, refusals, expiry,
  reset) and the schemas (10 assertions, including that an outcome credential
  without a verification is rejected). Neither needs a network.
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
