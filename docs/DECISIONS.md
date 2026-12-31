# Decisions, Retorn site rebuild for the Mozilla application

Appended as each decision is settled. Newest at the bottom.

**29 Dec 2026.** The live prototype (traveller guide, stays, Gold / Silver / Copper
revenue share) contradicts the LOI submitted 18 Dec, which describes tourism
businesses buying bonds into a standing pool. The site gets rebuilt at the same URL,
`tourism-to-housing.pages.dev`, same Cloudflare Pages project.

**29 Dec 2026.** Deadline for the rebuild is mid-February 2027. Mozilla invitations go
out 16 Feb, full application 12 Mar.

**30 Dec 2026.** Two phases. Phase A is the whole front end against the mock adapter.
Phase B puts a subscription register on Arc testnet and switches the live adapter over.

**30 Dec 2026.** The chain layer is a subscription register, never the issuer of the
security. If an ethical finance cooperative hosts a standing issue later, the register
sits under their issue. This keeps the site from answering a legal question the LOI
says is still open (Q1 milestone commissions counsel on collective investment rules).

**30 Dec 2026.** Bond sold as tickets. Ticket denomination 1,000 EURC.

**30 Dec 2026.** Coupon 2.75% to the subscriber at every size. Cooperative borrows at
3.00%. The 25 basis points are the first-loss buffer, which is what makes the claim
that the return is funded by the structure coherent. Note the deployed pool currently
carries `rateBps: 300`.

**30 Dec 2026.** Term five years per series.

**30 Dec 2026.** Pack ladder raised twice. Final: 25 / 100 / 500 tickets (25,000 /
100,000 / 500,000 EURC), plus a custom subscription from 5 tickets upwards with no
ceiling. Reason: operators run from a six-room guesthouse to a monument attraction
distributing millions, and a building in Barcelona costs millions, so a pack ladder
topping out at 50,000 described a pool that could not buy anything.

**30 Dec 2026.** No invented figures anywhere on the site. Every external number
carries a source or comes out of the testnet contracts, and testnet figures are
labelled as testnet. The Sostre Cívic 500 euro ticket figure is not printed until
Clara confirms it.

**30 Dec 2026.** Scope returns to Catalonia, since Target Users and Project Impact in
the LOI both argue from Barcelona.

**30 Dec 2026, figures checked.** Three corrections came out of verifying the LOI's numbers
against sources. (1) Barcelona's 2026 budget sets aside **20 million euros specifically for
tanteig i retracte**, which is a far sharper number than the 240 million housing total and is
now the centre of the argument on the homepage. (2) Direct tourist spending in the city was
**10,376 million euros in 2025** from 26.1 million visitors, so the LOI's "10.4 billion" is
right as a rounding, and the whole-destination figure is 14,041 million. (3) Coop57's
participatory bonds are **1,000 euros at 2%** and La Borda's 2017 issue was **865 bonds of
1,000 euros at 1.75% over three years**, which independently validates the 1,000 EURC ticket
and puts Retorn's 2.75% above both comparable instruments. That comparison is now a table on
/subscribe.

**30 Dec 2026.** The Coop57 subscriber count is not printed anywhere: Coop57 says 248 and the
press says 213. Casa Orsola, the Sindicat's 73 buildings and the Barcelona density figures
stay out of the site until they are checked, held in lib/figures.ts with verified: false.

**30 Dec 2026, Phase A built.** Six routes on the mock adapter: /, /subscribe, /certificate,
/commons, /ledger, /governance. /stays and /studio stay in the repo, off the navigation,
nothing deleted. Typography moved to Source Serif 4 and the field-guide decoration (stars,
plates, dot texture) dropped for a prospectus look.

**30 Dec 2026, Phase B built.** `SubscriptionRegister.sol`, 22 passing tests. It holds the
series terms, mints a non-transferable certificate per subscription, and records drawdowns so
a certificate can show what it funded without claiming a building bought before it was made.
It never holds the money: the asset goes straight into the pool with the shares to the
subscriber. Deploy script written and not run, since that spends from the deployer key.

**30 Dec 2026, two designs to choose from.** Clara asked for a second front end in a
Silicon Valley register, modelled on a working product rather than invented. Design B
follows how Mercury and Stripe present a financial product: white ground, Inter, tight
near-black headlines, one violet accent, soft-bordered cards, tabular figures, a sticky
header with a single call to action, and a sticky order summary on the subscribe page.

Design A (prospectus, warm paper, Source Serif 4) lives at the normal routes. Design B
lives under /v2. Both read the same data, the same terms file and the same figures file,
and the subscribe flow is shared through lib/use-subscription.ts, so whichever loses can
be deleted without touching the other. A temporary switcher (components/design-switch.tsx)
sits at the bottom of every page for choosing between them, and comes out afterwards.

## 30 December 2026, design chosen

Clara picked design B (the fintech one) after comparing both on localhost. B is now
the site at the real routes (`/`, `/subscribe`, `/ledger`, `/certificate`, `/commons`,
`/governance`). Design A, the prospectus, and the temporary A/B switcher are deleted.
The `/commons` page was rebuilt in the B language, since B had no equivalent.
The old field guide stays at `/stays` and `/studio`, off the navigation.

## 30 December 2026, no wallet on the front door, and the site goes live

The subscription desk now opens on a no-wallet path: pick a pack, fill in the
business details, and the request leaves through the operator's own mail client.
The wallet flow sits behind a second labelled path described as the register on
the Arc testnet. Reason: the application describes the chain layer as a public
register of subscriptions and attested delivery, with the security issued by a
licensed entity, so a wallet gate on the first screen contradicts it and shuts
out the finance manager of a hotel, who is the actual reader.

Deployed to tourism-to-housing.pages.dev (Cloudflare Pages, direct upload,
deployment a18cf371). The branch rebuild-subscription-desk is pushed. Merging it
into main is Clara's call.

## 31 December 2026, the external review brief

Worked through a detailed outside review of the live prototype. The substantive
changes, as distinct from the cosmetic ones.

Three figure corrections and one removal. The site had attached 26.1 million
visitors to the city of Barcelona; that is the Destination Barcelona figure,
city plus region, and the city figure is 16 million with 10,375.6 million euros
of direct tourism spending. A rents-against-incomes pair proposed in the review
could not be verified and was not used: 66.7 per cent appears to describe the
Balearic Islands and the municipal report it was attributed to returns 404.

The pre-emption claim was overstated. The right belongs to the administration,
not to a housing cooperative. Barcelona's ordinance lets the Council transfer it
to residents and non-profit entities, which is the mechanism this project would
actually serve, and the two-month deadline runs from the owner's notification to
the Council.

The first-loss buffer claim was withdrawn. The 25 basis point difference is now
described as an illustrative spread before costs, losses and liquidity, because
it is not funded, documented or modelled as first-loss protection.

The front door is no longer a financial product. Coupon, term and packs moved
off the homepage to /mechanism under an explicit illustrative-terms heading.
Navigation is Mechanism, Prototype, Governance, Open source.

A guided no-wallet walkthrough is the new centrepiece at /prototype, built on a
pure state machine with 45 tests. It refuses to allocate beyond committed
capital, to allocate without approval, to approve with an unmet condition, to
verify before closing, and to issue a homes-secured credential without a
verification.

The ledger now declares that it is serving fixed demo data rather than chain
records, which it did not before.
