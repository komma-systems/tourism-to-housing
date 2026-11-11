# Tourism-to-Housing Impact Pool: demo + video script

The judgeable artifact. Serves double duty: the 4-min live demo (+ 3-min Q&A) at
finalist judging, and the 2-to-4-min narrated video (720p+, no music) required for
submission. Build the frontend to serve this script.

Decisions locked (5 Nov 2026): Arc anchor + ENS (World dropped); Cloudflare Pages;
return shown as a single 2.5% concessionary coupon; papercraft look
(see `2026-11-05-visual-direction.md`); **story voice**, told through one
protagonist, **Ajay**, travelling from **Mumbai to Barcelona**.

Scored on: technicality, originality, practicality, usability, WOW.

## The posture (hold this throughout)

This is a demonstrator of a long-term pilot. Its credibility is rooted in Clara's
own experience across the three worlds this project joins (claragromaches.com): the
tourism industry, housing and land commons, and blockchain. Years on housing and
land commons in Catalonia (viability research, community incubation and policy work
with co-ops, municipalities and tenants' organisations), five years at a
blockchain-native startup (dOrg, 2021 to 2026) building community housing DAO
prototypes, and the Tourism × Housing pilot this demo brings to life.

Momentum behind it: next week the project is presented at Degentrify Barcelona (10
to 13 Nov), a conference in Barcelona, in front of potential partners to push the
pilot forward; conversations with several universities are ongoing; and the pilot
targets highly touristified cities where tourism has displaced residents, Barcelona,
Lisbon, Venice, Mykonos and the like. Present it with that weight.

## The spine (one sentence each)

- **Problem:** tourism pulls value out of a place and leaves the housing costs behind.
- **Mechanism:** a transparent on-chain treasury turns a share of that value into housing held in common, locked out of the market for good.
- **Proof:** the stars Ajay chose are backed by real on-chain money and verified humans, so "anyone can verify" is literally true.
- **Ask:** the first operators and the first pilot city, to take this from demonstrator to live pool.

## The protagonist

Ajay is an ordinary traveller booking a trip from Mumbai to Barcelona. He does
nothing unusual: he books a place to stay, sees the city, eats well. The whole point
is that an ordinary tourist, booking just as easily as always and giving up nothing,
can leave a home behind in the place he visits, and get a warmer trip for it.

---

## Video script v2 (3:35, about 380 spoken words, leaving room for pauses and the transaction wait)

Rewritten 5 Nov 2026 (evening) from the review at the end of this file: data hook
first, Clara on camera early, the real product on screen by 1:00, one mechanism in
the explainer, and Beat 5 as the centrepiece. Figures are sourced in
`../../DATA-SOURCES.md`. The same beats serve the 4-minute live demo at finalist
judging; there, the papercraft shrinks to the hook and the house rising, and the
spare time goes to the live app.

### Beat 0: The hook (0:00 to 0:15)
Revised 6 Nov so viewers who don't know Barcelona (Indian audience, international
judges) feel the scale straight away. Every figure is the most striking true one we
have; see DATA-SOURCES.md, section "Gravity figures".

**On screen:** image 1 (Barcelona street in colour: Sagrada Família spires, yellow and
black taxi, flower-tile pavement; made 6 Nov), slow zoom. In post, large, one at a
time: "Rent +40%" and "Wages +4%" (small line: "after inflation, Barcelona, decade to
2023"); then "Average new rent = almost 90% of a minimum wage" (small line: "average
new contract, end 2025; full-time minimum wage after tax, 2026"). The spires fill the
upper left, so the figures sit in the sky above them or on the right; if that is too
crowded, show them on a plain paper card just before the image.
**Say:** "Over the decade to 2023, after inflation, rents in Barcelona rose about 40%.
Wages rose about 4%. Today the average new rent takes almost 90% of a full-time
minimum wage. Tourism is one of the reasons."

Optional, only in Clara's own voice (no official figure found yet): "I know people in
their forties who still share a flat because one salary can't pay for one home."

### Beat 1: Clara on camera (0:15 to 0:35)
**On screen:** Clara, face to camera, eye level, window light.
**Say:** "I'm Clara Gromaches. I've worked for years on housing and land commons in
Catalonia, with co-ops, tenants' organisations and municipalities, and for five
years at dOrg I built housing DAO prototypes. This project is where those two pieces
of work meet."

### Beat 2: The usual way (0:35 to 1:05)
**On screen:** image 3 (Ajay in Mumbai, two paths), if made; then back on the street:
image 1 crossfades into image 2, the colour drains, flats become suitcases,
"Tourists go home" banners. Captions in post as each figure is said: "120,000+ Indian
visitors to Catalonia, 2024"; "~10,000 tourist-flat licences end Nov 2028"; "~4
evictions a day".
**Say:** "Ajay is booking a trip from Mumbai to Barcelona, like the more than 120,000
Indians who visited Catalonia in 2024. The usual way, he rents a short-stay flat that
used to be someone's home. It got so bad that Catalonia passed a law to phase tourist
flats out, and Barcelona says about 10,000 licences end in 2028. Meanwhile the courts
still carry out almost four evictions a day."

### Beat 3: The other way, and what we built (1:05 to 1:40)
**On screen:** straight into the live Guide: the star filter, a three-star stay, its
funded homes.
**Say:** "Or he books through Tourism-to-Housing. It's a travel guide where every stay
is rated by the homes its host has funded, and every rating is backed by money anyone
can check on-chain. Hosts put capital into a fund that lends to cooperative housing,
homes taken out of the market for good. Ajay pays nothing extra, and his host
connects him with the people who live there."

### Beat 4: Behind the stars (1:40 to 2:00)
**On screen:** click from a star to the transparency view. Lower-third captions:
"EURC on Arc", then "ENS name" as it resolves.
**Say:** "Behind each star is a fund held in EURC on Arc, Circle's chain for
stablecoin finance. Everything on this page is read live from the chain. The
certificate behind the stars can't be bought or transferred, and each pool and home
has its own ENS name."
(Keep the ENS sentence only if ENS names resolve in the app by recording time.)

### Beat 5: The live proof (2:00 to 2:55) **[the beat to protect]**
**On screen:** image 4 (empty grey plot) crossfades into image 5 (the house has
risen, colour back); hard cut to the Studio: a governor-lend
on a fresh commons, wallet confirmation, the transaction on Arcscan with the hash
readable; the steward attests; the Guide shows the new stay.
**Say:** "Now a real transaction. I'm lending from the pool to a new housing commons,
on Arc testnet." (Pause while it confirms.) "There it is on Arcscan. The steward
confirms the homes are delivered, and the Guide now shows a stay that didn't exist a
minute ago. Hosts get their capital back with a small return, up to 2.5%."

### Beat 6: The ask (2:55 to 3:35)
**On screen:** Clara on camera or image 5 held; end card with the live URL and the
repo (Meld end-card style).
**Say:** "We built the machine this weekend. Next week I present it at Degentrify in
Barcelona, to the co-ops and tenant unions working on exactly this, and we're
starting in cities where tourism has already pushed people out. We're looking for the
first hosts and the first pilot city. The hosts' money comes back. What crosses once
and never comes back is the housing."

### Shots needed (simple version: 5 images)

Midjourney only (edits in its editor); prompts in `2026-11-06-video-prompts-v2.md`. Images 1 and 2
(colour drains) and 4 and 5 (house rises) carry the story; image 3 (Ajay in Mumbai) is
optional. Motion is zooms and crossfades in the editor. The full version (Flow, map,
courtyard) is in `2026-11-06-video-prompts-full-degentrify.md` for the Degentrify cut.

Minimum viable video if time runs out: Beat 1 on camera plus screen recordings of
Beats 3 to 5, with the hook figures as a text card.

---

## Earlier version (4:00, superseded by v2 above)

### 4-minute live demo (and video)

Timing is a target; the live on-chain moment (Beat 4) is the one that must not be cut.

### Beat 0: The choice (0:00 to 0:20)
**On screen:** Ajay in his room in paper Mumbai, about to book a Barcelona trip; two
paper paths open in front of him.
**Say:** "Ajay is booking a trip to Barcelona. There are two ways to do it."

### Beat 1: The usual way, and what it does (0:20 to 1:05)
**On screen:** he taps the usual app (Airbnb-style); the path spirals out into paper
Barcelona, flats flipping from homes into tourist lets, balconies with "Tourists go
home" banners, locals demonstrating, rent figures climbing. Ajay is still sitting in
his room as the shadow plays out.
**Say:** "The usual way: a short-stay flat, a few nights in someone's apartment. But
that flat was once a home. Across Barcelona homes keep turning into tourist lets,
over a decade rents rose 68% while wages rose 3.4%, and residents are pushed out,
onto the streets: tourists go home. One booking feeds it, and no one means any harm.
If only he knew."

### Beat 2: The other way (1:05 to 1:55)
**On screen:** Ajay books through our platform, seamless, the same ease; the path
leads to Barcelona, a stay marked with hand-cut stars; the value of his stay knots
into a paper home rising in Poblenou (La 111, 18 of 29 homes funded); then the scene
opens further, locals welcome
him to a shared table, a community gathering, the dragon at Park Güell, La Pedrera,
paella among people who live there.
**Say:** "The other way is just as easy. He books through the guide we are building,
where every stay is rated by the homes its host has funded. His host has put real
capital into a fund that builds cooperative homes, locked out of the market for good,
and because travellers like Ajay choose hosts who do this, it is worth their while.
He pays no extra. And it opens a trip the other path never could: he is welcomed by
the people who live there, he eats where they eat, gets their recommendations, joins
what the neighbourhood is doing. He gives something back to the city, and the city
lets him in."

### Beat 3: Pull back the curtain (1:55 to 2:25)
**On screen:** the paper set lifts to reveal the machine underneath: a paper treasury
box, threads running pool to commons; cut to the real app's transparency view reading
live from Arc.
**Say:** "None of this runs on trust. The treasury is EURC on Arc, Circle's chain for
stablecoin finance. Operators contribute, the pool's first-loss capital unlocks credit
at several times its size, and it is lent to the housing commons. Every star you saw
is this, read live from chain. The certificate is soulbound and the delivery is
steward-attested, so the stars cannot be faked. Each pool and home carries its own
ENS name."

### Beat 4: The live proof (2:20 to 3:20) **[must execute live]**
**On screen:** run a governor-lend on a fresh commons; the Arc transaction confirms;
a new paper home rises and a new stay appears in the Guide from chain state.
**Say:** "This is not a mockup. I am registering a new home and disbursing its credit
right now." (Transaction confirms.) "The steward attests the homes delivered, the
certificate tier moves, and the Guide now shows a stay that did not exist a minute
ago. The coupon to operators is modest, nought to 2.5%, and their principal stays
redeemable. What crosses once and never comes back is the housing."

### Beat 5: The ask and the horizon (3:20 to 4:00)
**On screen:** a paper map, Barcelona, Lisbon, Venice, Mykonos, and the Balearics
(Mallorca, Ibiza).
**Say:** "We proved the machine this weekend. This is a pilot with a long horizon. I
have spent years building housing and land commons in Catalonia and blockchain tooling
at dOrg, and this joins that work. Next week I present it in Barcelona at Degentrify,
in front of potential partners to push it forward, the cooperatives and tenant unions
working on exactly this. We are
starting where tourism has already pushed residents out, Barcelona, Lisbon, Venice,
Mykonos, and we are in conversation with several universities on the research behind
it. It is live, it is open source, anyone can verify it. We are looking for the first
operators and the first pilot city. This is how we bring tourism value home."

---

## 3-minute Q&A prep (likely judge questions)

Clara leads the story and the ask; whoever built the contracts owns the mechanism answers.

- **"What stops an operator pulling their money out?"** The lock sits on the funded
  homes. Operator capital stays bond-like: principal redeemable, a modest coupon. The
  registry token plus its legal wrapper is what crosses once and stays crossed.
- **"What's on-chain vs off?"** On-chain: pool balances and rules, soulbound
  certificate tiers, the commons registry, steward attestations. Off: the legal wrapper
  itself (pointed to on-chain) and the real-world construction.
- **"Why Arc / why EURC?"** A euro-denominated European housing story; Arc is built for
  stablecoin finance with EURC native, so settlement is first-class.
- **"How is the star rating not gameable?"** The certificate is soulbound and revocable,
  the tier derives from cumulative on-chain contribution, and delivery is steward-attested
  on-chain, so marketing cannot buy a star.
- **"Is this a security / what's the return?"** This is a demonstrator. The coupon is
  illustrative; what we are proving is the transparency and the one-way lock.
- **"What did you build this weekend?"** All contracts and the frontend fresh this
  weekend (classic from-scratch track); only public libraries reused (OZ, wagmi).
- **"Is this real or just a hackathon pitch?"** Next week it goes to Degentrify Barcelona,
  to the actual co-ops and tenant unions. The seeded projects are real and in progress,
  looking for funds now: La Corrala (Sostre Cívic, Poble-sec, 8 homes), La 111 (La Dinamo,
  Poblenou, 29 homes), Vida Inclusiva (Perviure + TEB, Trinitat Nova, 35 homes). Magnitudes
  illustrative; the projects are real.

---

## What the frontend must expose for this script to work

Mock state today, live Arc reads tomorrow.

1. The Guide: browse + ★/★★/★★★ filter, seeded with the three real WIP projects
   (La Corrala, La 111, Vida Inclusiva); each card shows "X of Y homes funded".
2. Operator detail: funded homes, m², soulbound star tier, ENS name.
3. Commons detail: geohash, steward, legal-wrapper pointer, status.
4. "Behind the guide" transparency panel: pool balance, credit extended, tiers,
   attested impact (one click from any star).
5. A visible, demoable governor-lend action that adds a new stay to the Guide live.

---

## Production notes (record tomorrow once live)

- 2 to 4 min, 720p+, single spoken-narration track, no music.
- Two cuts: narration-only for the ETHGlobal submission; a music version from the same
  footage for Degentrify, social and the Komma site (see visual-direction doc).
- Papercraft scenes per `2026-11-05-visual-direction.md`; capture order follows the beats.
- Record Beat 4 against the real deployed app.
- End on the live URL and the ask.

---

## Review (5 Nov, evening): what makes the video winnable, and proposed changes

Status: **adopted 5 Nov** into "Video script v2" above, with an after-inflation
wages hook (rent about +40%, wages about +4%, wages still below 2010) replacing the
68% / 3.4% hook. Workings in `../../DATA-SOURCES.md`.
The name stays Tourism-to-Housing for the hackathon; branding is decided at Degentrify.

### What a winnable hackathon video does

Judges watch dozens of videos back to back, often at 1.5x speed. The video has to
make a tired judge understand the problem, believe it works, and remember it, and
most of that is decided in the first minute.

1. **A hook in the first 10 seconds.** The problem in concrete terms: a street, a
   rent figure, a person pushed out. Name and team come after.
2. **One sentence for what we built**, that a judge could repeat to another judge.
3. **Proof that it works.** The live product with real on-chain transactions,
   shown early. Animation or slides before any product read as vapourware.
4. **Sponsor tech visible by name.** Prize judges look for their own tool: name
   Arc and ENS on screen and show the moment each one does something essential.
5. **A person behind it.** A short on-camera piece from Clara adds trust and makes
   it memorable, and it costs little.
6. **One memorable moment** that a judge recalls later.
7. **Clean basics.** Clear audio, readable screen text (zoom in), captions, 2 to
   4 minutes, no music, no sped-up footage.

Common ways to lose: minutes of setup before any demo, architecture before the
problem, bad audio, and claiming features the demo never shows.

### How the current script scores

| Criterion | Now | Gap |
|---|---|---|
| Hook in 10s | Beat 0 opens on "Ajay is booking a trip" | The strongest fact (rents +68%, wages +3.4%) arrives around 0:40 |
| One-line pitch | Spread across Beat 2 | No single sentence; product name never said |
| Proof early | First real app at ~1:55 | Nearly two minutes of papercraft before any product |
| Sponsor tech | Arc named in Beat 3; ENS in one spoken clause | ENS never shown on screen; no captions naming sponsors |
| Person behind it | Clara's background at 3:20 | Too late; many judges have stopped watching by then |
| Memorable moment | Beat 4: paper house rises, new stay appears in the Guide | Strong. Keep and make it the centrepiece |
| Length | 454 spoken words, beats run to 4:00 (Beat 3 and 4 overlap) | At ~140 words a minute plus the transaction wait, this runs over 4:00, which removes us from finalist judging |

### Proposed changes

1. **Open on the fact, then Ajay.** First 10 seconds: paper Barcelona with the
   rent figure in post, one spoken line with the 68% / 3.4% numbers. Ajay's
   choice follows. (Check the source and years for those figures before
   recording; a judge may ask.)
2. **Add Clara on camera, 15 to 20 seconds, right after the hook.** Who she is
   and why she is the one building this: years on housing and land commons in
   Catalonia, five years at dOrg on housing DAO prototypes. Move this up from
   Beat 5, which then only carries the ask and Degentrify.
3. **Say the one-line pitch once, plainly, with the name.** Draft:
   "Retorn is a travel guide where every stay is rated by the homes its host has
   funded, and every rating is backed by money anyone can check on-chain."
   Decide the name first: the video currently mixes "Tourism-to-Housing Impact
   Pool" (submission, repo) and Retorn (product spec). Use one in the video and
   the submission form.
4. **Show the real Guide inside Beat 2.** When Ajay "books through the guide",
   cut to a screen recording of the live Guide: star filter, a stay, its funded
   homes. That brings the real product forward from 1:55 to about 1:05.
5. **Trim Beat 1 to about 25 seconds and Beat 2 to about 35.** Keep the image of
   flats turning into tourist lets; cut the second half of the Beat 2 belonging
   list (Park Güell, La Pedrera, paella) to one image.
6. **Thin Beat 3 to one mechanism.** Soulbound, first-loss, credit multiple and
   steward attestation in 30 seconds is too much to follow by ear. Keep: EURC on
   Arc, read live, and "the stars cannot be bought". The rest goes to the Q&A,
   where it is already prepared.
7. **Make sponsors visible.** Lower-third captions when each appears ("EURC on
   Arc", "ENS name"). Show an ENS name resolving on screen and the transaction on
   Arcscan with the hash readable.
8. **Build Beat 4 as the signature moment.** Paper house rises, hard cut to the
   real transaction confirming, then the new stay appearing in the Guide. Give it
   time: this is the beat to protect when cutting elsewhere.
9. **End on the line that already works.** "What crosses once and never comes
   back is the housing" is the clearest statement of the idea. Consider closing on
   it plus the live URL, and shortening the universities and cities list to one clause.
10. **Target 3:30 and about 380 spoken words.** That leaves margin under 4:00 for
    the transaction wait and pauses.

### Proposed running order (3:30)

| Time | Beat | On screen |
|---|---|---|
| 0:00 to 0:10 | Hook: the rent figure | Paper Barcelona, figure in post |
| 0:10 to 0:30 | Clara on camera: who, why | Face to camera |
| 0:30 to 0:55 | The usual way (Ajay) | Papercraft, flats into tourist lets |
| 0:55 to 1:30 | The other way + one-line pitch | Papercraft, then the live Guide |
| 1:30 to 1:55 | Behind the stars: EURC on Arc, read live, ENS | Live transparency view, captions |
| 1:55 to 2:50 | Live proof: lend, attest, new stay appears | Paper house rises, then Arcscan and the Guide |
| 2:50 to 3:30 | The ask, Degentrify, close line, URL | Paper map, then Clara or end card |

### Production risk (deadline 7 Nov, 09:00 IST)

Seven Midjourney scenes plus animation is a lot alongside the deploy day. Fallback
in order of priority: (1) Clara on camera plus the screen recording of the live
app is enough for a complete submission; (2) add the hook scene and the Beat 4
house-rising scene; (3) the remaining papercraft scenes. The full papercraft cut
can still be finished for Degentrify (10 to 13 Nov).

For the live finalist demo at the table, the papercraft works as a 30-second
opener at most; the four minutes there go to the live app.

### Housekeeping

`../../DEMO-SCRIPT.md` (parent folder) is an older script with a different story
(Siwa, Marrakech, Gold/Silver/Copper grades), and STATUS.md still points to it.
Proposal: treat this file as the one script and mark the old one superseded. One
idea worth borrowing from it: it opens on the real Guide, which is the
product-first instinct the proposals above bring back.
