# ETHGlobal Mumbai — Submission form fields

Grounded in https://www.komma.systems/en/tourism-to-housing and the Komma
tourism-to-housing project copy. Drafted in Clara's voice. Fill these into the
submission form.

---

## If you have a demonstration, link to it here

> https://tourism-to-housing.pages.dev

Live on Cloudflare Pages, reads real state from the Arc testnet contracts. (Custom
domain tourism-to-housing.komma.systems can be added as a CNAME later.)

---

## Short description (max 100 characters)

> An on-chain treasury that funds permanently affordable housing from the value tourism extracts.

(95 characters.)

---

## Description (min 280 characters)

> Tourism draws enormous value out of the places people visit and leaves the costs behind: rising rents, displaced residents, a social fabric worn thin. In Barcelona, tourist numbers rose by half over a decade while rents climbed 68% and salaries by 3.4%, and the city's hotels clear about €1.5bn in profit a year while barely 1.2% of housing is social.
>
> The Tourism-to-Housing Impact Pool turns a share of that value back into the place it comes from, as housing held in common. Tourism operators contribute into a ring-fenced pool whose balances, rules and movements anyone can verify on-chain. The pool acts as a first-loss guarantee, so each euro unlocks credit at several times its size, lent to cooperative housing and land commons where legal wrappers lock each home out of the speculative market for good. Contributing earns a verified, tiered certificate, a star in a credible guide to impact-positive stays, so funding local housing becomes the thing operators compete for.
>
> The core move is transvestment: value crosses once, out of the system that produced it and into commons that cannot be seized, and the option to pull it back into private hands is closed by design. The anchor case is Barcelona and the Costa Brava, built to travel to Venice, Mallorca and Mykonos.

---

## How it's made (min 280 characters)

> The on-chain piece is the transparent treasury the mechanism depends on: a public record of the pool's balances, the rules it runs under, and every movement in and out.
>
> There are three contracts. The Tourism Impact Pool holds member contributions under multi-year commitments and tracks the first-loss exposure against the credit it backs. The Impact Certificate is a non-transferable, revocable credential whose tier (★ worth a stay, ★★ worth a detour, ★★★ worth the journey) is set by a member's cumulative contribution, so the reputation operators compete for is verifiable and can't be traded away. A proof-of-impact step lets stewards attest the homes and square metres actually delivered, and use fees recycle back to service the members' return.
>
> On top sits a web frontend with two views: a contribute flow for operators, and a treasury transparency panel that reads pool balances, certificate tiers and attested impact straight from the chain, so the "anyone can verify" claim is literally true. It is an exploration-stage demonstrator, sized on a conservative run of the numbers for a single Barcelona building (a €2m bond over 10 years funding about 8 homes).

_(Technical note: contracts deploy to a testnet for the demonstrator; confirm
the exact chain and any sponsor-partner tooling once the prize tracks are
chosen, and update this section with the real stack before submitting.)_

---

## GitHub Repositories

- Account: **komma-systems**
- Repository: **tourism-to-housing** → https://github.com/komma-systems/tourism-to-housing
