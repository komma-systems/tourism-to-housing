# "The Guide" — design brief for Claude (design)

Paste this whole file into a design-focused Claude session. It contains the
prompt, the product, the feeling to evoke, the content model, the real stays to
feature, the voice rules, and the technical context so the output matches the
live build.

---

## THE PROMPT (paste first, then the context below)

Design a beautiful, editorial, photography-led web interface for a curated guide
to extraordinary places to stay that quietly fund affordable housing for the
people who live where you are visiting. Think a luxury travel magazine crossed
with a field guide: huge imagery, confident serif display type, generous white
space, nothing that looks like a generic AI template or a crypto dapp. The
emotional job of the page: a traveller lands, thinks "god, I want to be *there*",
then learns the place quietly keeps locals in their homes, and feels "take my
money". Sell the place first, the impact second. Produce the Guide home page and
a single stay detail page as production-grade React (Next.js App Router,
Tailwind). Use freely-licensed imagery. Do not copy any real site's photos or
prose.

---

## Product in one paragraph

Komma's Tourism-to-Housing Impact Pool. Tourism extracts value from a place and
leaves the costs (rising rents, displaced residents). This guide flips that: each
featured stay routes a fixed share of what guests pay into permanently affordable
housing held in common by locals (cooperatives, community land trusts), with
every euro verified on a public blockchain (EURC on Circle's Arc chain). The
consumer product is the guide; the finance mechanism is the machinery behind it.

## The feeling / the aha moment

A potential guest should feel, in order:
1. "This place is stunning, I want to be there." (aspiration, wanderlust)
2. "And they are doing something genuinely good for the locals." (warmth, meaning)
3. "Take my money." (desire plus moral licence to indulge)

Lean into aspiration. These are places you cross the world for: beautiful
architecture, extraordinary settings, the kind of stay you screenshot. The impact
is the reason you can feel good about the indulgence.

## Reference and aesthetic direction

- Reference for curation and feel: outliersguide.com (a curated guide of
  beautiful, authentic places). Match the *genre and quality*, write original
  copy, use licensed imagery, never reproduce their photos or text.
- Aesthetic: editorial luxury travel magazine. Full-bleed photography. A
  characterful high-contrast serif for display (currently Fraunces), a clean
  humanist sans for body (Source Sans 3), a mono for small labels and the
  on-chain marks (Spline Sans Mono). Warm paper background (#F4EEE2), ink
  (#211C16), subtle grain. Avoid: purple gradients, generic cards, crypto chrome,
  neon, anything that reads as a template.
- The impact is shown as a quiet, elegant **badge pinned on the hero photo**, not
  a loud banner.

## Content model

Each stay has a **grade** for how much of its revenue it gives to local housing:

| Grade  | Share to local housing | Colour (suggested) |
|--------|------------------------|--------------------|
| Gold   | 3.5%                   | deep gold #B8860B  |
| Silver | 2.5%                   | pewter #8A8F98     |
| Copper | 2%                     | copper #A6572F     |

The guide can be **filtered by grade** (All / Gold / Silver / Copper).

Each stay carries:
- name, kind (e.g. "desert eco-lodge"), place ("Siwa Oasis, Egypt")
- grade (Gold/Silver/Copper)
- a one-line hook (the wow)
- a short story (2 short paragraphs: first sells the place, then the impact)
- what it funds, in one line (e.g. "a community land trust keeping Siwi families on their land")
- impact figures: **€ contributed so far**, **homes funded**, **families kept in place**
- a hero photograph

**Units of account** on the badge and the stay page: euros contributed to local
housing, plus homes funded and families kept in place. Example badge text:
"Gold · 3.5% to local housing · €38k so far". Example stat line: "11 affordable
homes funded · 11 families kept in place".

## Pages to design

### 1. Guide home
- Masthead: a line like "Places you'd cross the world for, that quietly keep
  locals in their homes," plus a one-paragraph explainer and a live impact
  summary (homes funded · € from guests · countries).
- Grade filter chips (All / Gold / Silver / Copper).
- A grid of large photo cards. Each card: tall hero image, the impact badge
  pinned top-left on the photo, the place and name over a soft gradient at the
  bottom of the image, then below the image a one-line hook and a small line
  ("funds X · N families kept in place"). Hover: a gentle image scale.

### 2. Stay detail
- Full-bleed hero photograph with the grade badge and the name over it.
- The one-line hook in large display type.
- The story in generous, large body type (bigger than usual; the storytelling
  matters). Forecast/lead it well.
- An "What your stay has built" band: € contributed, % of each booking, homes
  funded, families kept in place.
- A line naming what it funds, with a small "verified on-chain, settled in EURC
  on Arc" mark.
- CTAs: "Book this stay" and "See it on-chain".

### 3. (Context, already built, keep consistent) Ledger and Studio
- Ledger: a transparency page that reads live from the blockchain (pool value,
  the coupon rate, the housing commons, delivered homes), proving the stars are
  real. Keep the same warm editorial look.
- Studio: the back-of-house where operators contribute, a governor lends to a
  commons, and a steward attests delivery. Plain, functional, same aesthetic.

## The real stays to feature

All stays should be real places in the Outliers genre, written in original words
with licensed imagery. Confirmed references so far:

- **Adrère Amellal** — Siwa Oasis, Egypt. A kershef (salt, clay, straw) eco-lodge
  at the foot of a white mountain, no electricity, lit by candles and oil lamps,
  a natural spring pool, bed frames carved from rock salt. Employs hundreds
  locally; part of the Siwa Sustainable Development Initiative.
- **Texere** — Santa María del Tule, near Oaxaca, Mexico. A shared textile studio
  and art residency with a couple of rooms to rent.

Pull the rest of the lineup from outliersguide.com (aspirational stays in
high-margin, often lower-income destinations: Morocco, India, Mexico, Egypt,
rural Europe). For each, write an original 2-paragraph story and attach an
illustrative housing-impact profile (grade, € contributed, homes, families). Flag
in copy that impact figures are illustrative for the demo unless a business has
actually signed on.

## Voice and copy rules (important)

Write as Clara: a practitioner, warm and precise, never marketing-speak.
- British English.
- No em-dash (—) anywhere; use commas, parentheses, colons, or "to" for ranges.
- No "X, not Y" / "X rather than Y" contrastive framing.
- No short punchy one-line dramatic openers.
- No consulting or crypto jargon. Say "homes", "families", "kept in place",
  "held in common", not "impact verticals" or "tokenised real-world assets".
- Translate any non-English term in parentheses on first use.

## On-chain / Komma context (what is real)

- Komma is a research and relational-technology studio building finance, legal
  and tech mechanisms to hold land and housing in common.
- The core move is transvestment: value crosses once, out of tourism and into
  commons that cannot be seized; the lock is on the funded homes, not the
  operators' money. Operators contribute bond-like and earn a modest 2.5%
  concessionary return funded by the structure, never by residents' rents.
- Everything settles in EURC (euro stablecoin) on Arc (Circle's EVM chain). The
  stars/grades are backed by on-chain contracts: a pool (ERC-4626), a soulbound
  tiered certificate, a housing-commons registry, and a steward proof-of-impact.
- The guide must feel human and warm, with the crypto kept almost invisible: one
  quiet "verified on-chain" mark, never wallet chrome on the consumer pages.

## Technical context (so the design matches the live build)

- Stack: Next.js 16 (App Router), Tailwind v4, static export, deployed on
  Cloudflare Pages. Client-side chain reads via viem; wallet writes via wagmi.
- Fonts currently loaded: Fraunces (display), Source Sans 3 (body), Spline Sans
  Mono (labels). Palette: paper #F4EEE2, deep #ECE3D2, ink #211C16, soft ink
  #5B5347, rust #B4471F, olive #5B6B3A, teal #3F6670, gold #C0892D.
- Live site: https://tourism-to-housing.pages.dev
- Repo: https://github.com/komma-systems/tourism-to-housing

## Don'ts

- Don't make it look like a template or a crypto dapp.
- Don't copy Outliers' (or any site's) photos or prose.
- Don't bury the photography; it carries the page.
- Don't over-explain the blockchain on the consumer pages.

## CORRECTIONS (non-negotiable, override anything above)

These fix the first Retorn draft. Apply them everywhere.

1. **It is a FUND, not a donation.** Do not frame this as charity or
   donation-based. It is the Tourism-to-Housing Impact Fund: places and channels
   contribute into a pooled fund that acquires and holds land and homes, with a
   transparent on-chain treasury. Remove any "donation-based commons" language and
   any line that says it is "not a token" or "not a fund". It IS a fund.
2. **All the channels feed the one fund.** Places (€1 per night or 1% of
   revenue), communities, networks, events (1 to 3% of tickets), travellers
   (memberships), brands and cities all contribute into local pools of the same
   fund. Frame every channel as feeding the fund, consistently.
3. **Keep the on-chain layer as "Transparency".** The fund's treasury is
   verifiable on-chain (EURC on Arc). The "Transparency" page is the public,
   auditable ledger of the fund. This is what keeps it honest and is the
   hackathon's technical core. Do not hide or drop it.
4. **No em-dashes (—) anywhere.** Use commas, parentheses, colons, or "to" for
   ranges. This is a hard rule.
5. **No "X, not Y" / "not a X, not a Y" framing.** The first draft used "Not a
   badge. Not a tax. Not a button." and "Not a token. Not a fund." Remove all of
   these. State what it is, positively.
6. **No short dramatic fragment openers.** The first draft opened sections with
   lines like "Tourism has learned to take." Fold these into fuller sentences.
7. **British English, warm practitioner voice**, as in the voice section above.
8. Keep the strong parts of the first draft: the name Retorn, the territory pools
   (Garrotxa, Priorat, Empordà, Mallorca, Alentejo), the multi-channel model, the
   70/20/10 split, the low-season-guests and provable-stamp incentive, the
   trilingual EN/CA/ES, and the overall editorial beauty.
