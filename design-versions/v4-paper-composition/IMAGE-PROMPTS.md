# Retorn site: Midjourney cut-paper poster prompts

For the place images on the site (the paper-composition direction). These are flat
**cut-paper collage** scenes, the same handmade family as the papercraft video but
flat and graphic for the web, copyright-clean (generated, no real hotel photos).

Workflow (same as the video pack): generate the master first, lock the look, grab its
`--sref`, then run every scene with that code so all posters match. Square-ish for the
cards, wider for the heroes.

Keep constant on every prompt: `--style raw --v 7`. Add the shared suffix below.

Shared style suffix (append to every prompt including the master):
`cut-paper collage illustration, layered torn and cut construction paper, visible
paper edges and soft drop shadows, handmade risograph-print texture, warm cardboard
and off-white paper, terracotta and olive with one marigold-yellow accent, flat
graphic, gentle imperfection, no text --style raw --v 7`

Colour discipline: warm paper and cardboard, terracotta + olive, one marigold-yellow
accent (the human/traveller). No photographic realism.

---

## Master (generate first, sets the look)

> A simple cut-paper collage of a Mediterranean rooftop at golden hour, torn paper sun,
> layered paper buildings, a thin braided paper thread along the foreground, [suffix]
> `--ar 1:1`

Grab its `--sref <code>` from the winner and add it to every prompt below.

## Card posters (one per stay, square)

- **Gràcia stay (La 111 host):** `cut-paper collage of a narrow Gràcia street in
  Barcelona, balconies with little paper plants, warm shutters, a paper sun, [suffix]
  --ar 1:1 --sref <code>`
- **Trinitat Nova stay (Vida Inclusiva host):** `cut-paper collage of a calm Barcelona
  neighbourhood square with low blocks and a leafy tree, people-sized paper doorways,
  [suffix] --ar 1:1 --sref <code>`
- **Poble-sec stay (La Corrala host):** `cut-paper collage of Poble-sec rooftops under
  Montjuïc hill, a paper water tower, washing lines, [suffix] --ar 1:1 --sref <code>`
- **Two more invented stays:** vary the scene (a courtyard with a long table; a coastal
  terrace), same `--sref`.

## Hero posters (wider, for landing and stay detail)

- **Landing hero:** `cut-paper collage of Barcelona from a rooftop, the Sagrada Familia
  folded from paper in the distance, warm light, a braided paper thread running toward
  a small standing paper house, [suffix] --ar 16:9 --sref <code>`
- **Stay-detail hero:** reuse the matching card scene at `--ar 16:9 --sref <code>`.

## The motif (reusable graphic)

- **Thread into a house:** `a braided paper thread of terracotta, olive and marigold
  crossing warm paper and knotting into a small standing cut-paper house that glows
  from inside, [suffix] --ar 3:2 --sref <code>` (use on the landing and the progress
  section; knock out the background to PNG if needed).

## Notes

- Expect no legible text from Midjourney; all labels live in the HTML, not the image.
- Export at 2x for retina; keep each card poster under ~200kb (compress) since the site
  must stay fast and mobile-friendly.
- If time is short, the CSS/SVG cut-paper shapes in the v4 mockup are the fallback and
  already match this family.
