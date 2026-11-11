# Retorn / Tourism-to-Housing: continue here

Snapshot for picking this up later. As of 11 November 2026. The ETHGlobal Mumbai
hackathon (deadline 7 Nov) is over; this is now the longer-term Retorn pilot, with
Degentrify Barcelona (10 to 13 Nov) happening this week.

## What this is

Retorn: a guide to boutique hotels where a share of what you pay for a night funds
permanent cooperative housing for locals, and staying earns you membership points that
unlock non-transactional hospitality (a way into neighbourhood life). Backed by a
transparent on-chain fund. Made by Komma. Anchored on Barcelona, built to travel to
other highly touristified places.

## What is built

- **Contracts, live on Arc testnet** (Circle), EURC-settled: an ERC-4626 lending vault,
  a soulbound tiered impact certificate, a housing-commons registry, proof-of-impact
  attestations. ENSv2 names integrated. See `docs/` and `planning/STATUS.md` for
  addresses and detail (note: some docs predate late decisions, cross-check dates).
- **Live site:** tourism-to-housing.pages.dev (Cloudflare Pages).
- **Repo:** github.com/komma-systems/tourism-to-housing (this repo).
- **Four design directions** in `design-versions/` (v1 editorial, v2 papercraft,
  v3 modern, v4 paper-composition). v4 is the chosen direction (cut-paper collage,
  mobile-responsive), and it has the two real Midjourney papercraft images wired into
  the landing (`design-versions/v4-paper-composition/images/`).
- **Website copy** (final wow-oriented rewrite): `planning/retorn-website-copy.md`,
  English only for now, with build instructions and open items at the bottom.
- **Demo video:** script v2 in `docs/2026-11-05-demo-script.md`, Midjourney prompts in
  `docs/2026-11-06-video-prompts-v2.md`; two images generated, the rest and the edit
  still to do.

## The locked product decisions (canonical)

`docs/2026-11-05-retorn-product-spec.md` and `planning/PRIZE-FIT.md` hold these:
- It is a **fund** with a low concessionary return to hosts, shown as a small secondary
  line. The star measures **impact (homes funded)**, never the return.
- **Prizes pursued:** Arc (anchor) + ENS. World dropped. Whitechain was a stretch.
- **Three real WIP co-op projects** seed the demo: La 111 (La Dinamo, Poblenou, 29
  homes), Vida Inclusiva (Perviure + TEB, Trinitat Nova, 35), La Corrala (Sostre Cívic,
  Poble-sec, 8, the fresh one). Magnitudes illustrative; confirm counts with the co-ops.
- **Data contract** for the UI: `FRONTEND-DATA-CONTRACT.md` (Host / Commons / Ledger /
  Passport shapes, mock adapter at `app/lib/adapter.ts`).

## What is left (open items)

1. **Finish the website:** take the v4 paper-composition direction + the final copy,
   build it into the real Next.js app (`app/`), wire it to the live Arc data (swap the
   mock adapter), and ship. Converging the design and the app is the main task.
2. **The passport/unlock slice** (book to stamp to community-dinner unlock), mock-backed
   in the UI. Shape is in `FRONTEND-DATA-CONTRACT.md`. On-chain version optional later;
   dOrg's passport pattern noted in `planning/TECH-TASKS.md` for then.
3. **Images:** stay-card posters and the "other way / home" scene. Prompts in
   `docs/2026-11-06-site-image-prompts.md`. Hotel photo plan: clearly-labelled
   placeholders, credited, swap before any public or Degentrify version.
4. **The video:** generate the remaining images, record Clara on camera, screen-record
   the live app, narrate, edit (2 to 4 min, 720p+, no music for the submission cut; a
   music cut for Degentrify and social).
5. **Confirm with the cooperatives:** the home counts, and the "no extra cost" claim
   (true only if hotels fund their share from profits without raising prices).
6. **STATUS.md is partly stale** (shows the old Gold/Silver/Copper grades and old
   commons); trust the dated product-spec and PRIZE-FIT over it.

## File map

- `app/` the Next.js app (the live site). `contracts/` the Solidity.
- `docs/` the dated working docs (spec, demo script, visual direction, video + image
  prompts, architecture).
- `planning/` the strategy and submission docs copied in from the event folder, plus
  the website copy. These are a snapshot; the loose originals live in
  `~/AI/Komma/Events/2611_ETHGlobal-Mumbai/`.
- `design-versions/` the four design mockups and the Midjourney images.
- `FRONTEND-DATA-CONTRACT.md` the UI/chain handoff.
