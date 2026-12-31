# Retorn prototype, implementation checklist

Written 30 December 2026, from the external review brief. Order is P0 first.
Each line is marked DONE as it lands.

## Verification done before touching code

- Barcelona city received **16 million visitors in 2025**, up 2.9 per cent.
  Direct tourism spending in the **city** was **10,375.6 million euros**.
  The 26.1 million visitors and 14,040.7 million euros are the whole Destination
  Barcelona figure, city plus region. The site previously attached 26.1 million
  to the city, which was wrong. CORRECTED.
- The rents +66.7 per cent against incomes +28.1 per cent pair could not be
  verified. 66.7 per cent appears to belong to the Balearic Islands. The
  linked semestral report URL returns 404. REMOVED, not replaced.
- Pre-emption: the right belongs to the administration, and Barcelona's
  ordinance lets the Council transfer it to non-profit entities. The two-month
  deadline runs from the owner's notification to the Council, suspendable up to
  15 days, with three months to agree the exercise of retracte under the new
  ordinance (initially approved March 2025). The old copy said a housing
  cooperative has two months to buy, which overstated it. CORRECTED.

## P0

- [x] figures.ts corrections and new sourced figures
- [x] Navigation: Mechanism, Prototype, Governance, Open source
- [x] Hero rewritten, coupon strip off the first screen, evidence line added
- [x] Flow diagram, HTML and CSS, legible on a phone
- [x] Context section with the two verified figures
- [x] Mechanism, five stages, with the declined and expired path
- [x] Guided no-wallet demo, five steps, reset, one negative case
- [x] Testnet path kept separate and labelled
- [x] Ledger split: committed, allocated, attested, tagged by environment
- [x] CTA language: simulate a commitment, explore terms, testnet subscription

## P1

- [x] Governance roles, in code against proposed
- [x] Open source and architecture page, module table, schemas, quick start
- [x] Credential types split: capital committed against outcome verified
- [x] Builder credit and pilot milestones
- [x] README honest inventory
- [x] Tests for the demo state machine

## Done on 31 December 2026

All P0 and P1 items above are implemented, with these notes.

- The walkthrough is a new simulated feature. It is not existing on-chain
  capability and the page says so in three places.
- The ledger now states its provenance: the site serves the mock adapter, so
  every record there is fixed demo data, not a chain read. The previous copy let
  a reader assume testnet records.
- The deployed contracts were checked by reading bytecode at each address over
  the Arc testnet RPC. Five have code. SubscriptionRegister is not deployed.
- A real bug was found and fixed: the earlier /v2 route rewrite had produced
  href="//ledger", which a browser reads as a protocol-relative URL, so the
  live navigation links were broken.
- Lint reports three pre-existing warnings in files this work did not touch
  (the font link in layout.tsx, an unused import in studio/page.tsx, an unused
  variable in adapter-live.ts). They were left alone.

## Still needs Clara

- Whether to name any organisation. The site names none, which is the safe
  reading of the LOI, but the application itself names a project partner and
  several relationships. Nothing goes on the site without their permission.
- Casa Batllo and La Pedrera appear nowhere, since they are prospective at best.
- The illustrative terms (2.75 per cent, 3.00 per cent, five years, the ladder)
  are prototype parameters on every page that shows them. Confirm you are happy
  with that framing before any conversation with a finance partner.
- Three figures remain unverified in figures.ts and so cannot render: Casa
  Orsola, the Sindicat's building count, and Barcelona's density.
