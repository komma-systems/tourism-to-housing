# Forkable code & references for the Impact Pool

What to actually pull from, and what to only cite. Fork for code where the
licence and vintage allow; cite for framing and credibility where the project is
conceptual or heavy.

## Fork for code

### Octant v2 — the vault + distribution core
- What: participatory public-goods funding by the Golem Foundation, built on
  **ERC-4626 vaults** (`MultistrategyVault`, `MultistrategyLockedVault`) that
  separate principal from yield and route the yield to public goods. Demo: ERC-4626
  on Spark, 1:1 USDC redemption, all yield to public goods.
- Why it fits: it is exactly our money model, operators keep redeemable principal,
  the yield/return flows to housing. We base `TourismImpactPool` on the ERC-4626
  pattern rather than a bespoke contract.
- Repo: https://github.com/golemfoundation/octant-v2-core

### GALT Project — the housing/land commons token
- What: DAO-governed decentralised land and real-estate registry on Ethereum.
  `SPACE` is an ERC-721 for property plots carrying geographic coordinates and
  linked data; the Private Property Registry is a factory for spinning up registries.
- Why it fits: directly the on-chain representation of each commons the pool funds,
  and a near-match to Komma's Weave. Fork the property-token + registry pattern.
- Caveat: 2018-2020 Solidity (~0.5.x), defunct. Port patterns to modern Solidity
  for Arc; do not drop in. Live site via archive.org.
- Repos: https://github.com/galtproject (core, private-property-registry)

### OtoCo — the legal wrapper
- What: open-source, audited factory contracts that turn a wallet into a real legal
  entity (Swiss Association, Wyoming/Delaware LLC, DUNA); a DAO can own one to hold RWAs.
- Why it fits: the "legal wrappers lock each home out of the speculative market"
  promise. Fork the series/factory pattern to represent a legal wrapper per commons.
- Caveat: real incorporation costs money; for the demo it is the pattern (the
  `legalWrapper` field on the registry token), not literal filing.
- Docs/repos: https://docs.otoco.io , https://github.com/otoco-io

## Cite for framing (do not fork)

### terra0 — the self-owning commons
- A German woodland that owns itself via a DAO plus a **Verein** (registered
  association) legal wrapper, verifying its own state from satellite imagery every
  six months. The purest existing expression of "a commons that cannot be seized,"
  and precedent for steward/remote verification and a German-law wrapper. Use in
  the pitch. https://terra0.org

### MetaLeX — the legal-engineering frame
- BORGs: smart contracts + legal entity + legal agreement; ERC-20 "scrip" linked
  to agreement text; offshore foundation wrappers. Heavier and securities-oriented
  (Gabriel Shapiro). Cite for the "finance + legal form" design, not a fork.
  https://www.metalex.tech

## How they compose in our build

- `TourismImpactPool` = Octant ERC-4626 vault (deposit EURC, keep principal,
  route return to housing) + first-loss and lending logic.
- `HousingCommonsRegistry` = GALT property-token pattern (ERC-721 with geohash +
  `legalWrapper` pointer, per-commons steward).
- `legalWrapper` field = OtoCo/MetaLeX/terra0 legal-wrapper idea, as an on-chain
  pointer to the real entity (co-op, CLT, Verein).
- `ImpactCertificate` + `ProofOfImpact` = Komma's own contribution (soulbound
  tiered reputation + steward-attested, homes-and-m² proof).
