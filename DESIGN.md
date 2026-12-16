# Design

World: **Beadwork**. The site takes its colour logic from Kenyan beadwork, with saturated bead colours on a bright white ground and round shapes everywhere. The signature element is a 12 x 12 bead mosaic in the hero that rebuilds, bead by bead, into a picture of the project the visitor picks.

## Color

| Token | Hex | Role |
| --- | --- | --- |
| `paper` | `#FFFFFF` | Page ground |
| `mist` | `#F3F4F6` | Soft panels (work cards, FAQ, form, service tags) |
| `ink` | `#141414` | Text, hero mosaic panel, process band, footer |
| `muted` | `#555A64` | Secondary text on white |
| `night-text` | `#B9BCC4` | Secondary text on ink |
| `bead-red` | `#D7262E` | Primary buttons, price band |
| `bead-blue` | `#1F4FB8` | Audiences band, focus ring |
| `bead-orange` / `bead-green` / `bead-yellow` | `#F2842B` / `#14915A` / `#F5C400` | Bead accents; yellow is the action on dark panels, green the WhatsApp float |

Bead colours appear as whole fields (blue band, red price band) or as beads (dots, mosaics, strands). They are never used as thin accent lines.

## Type

- Headlines: Bricolage Grotesque 700 (`.headline`), with tracking -0.035em and line-height 0.98.
- Body and UI: Figtree, with tabular numerals.

## Components

- **Pills**: every button, chip and tag is fully rounded. The primary button is red with white text; the secondary is a 2px ink outline. Selected chips are filled ink.
- **Panels**: 20 to 28px radius, filled `mist` or `ink`, with no borders or shadows.
- **BeadString**: a strand of dots (two of each colour) that divides major page sections.
- **Bead markers**: a solid coloured circle that marks each service, audience and process step.
- Focus: a 3px blue outline, or yellow on dark panels (`.on-dark`).
- **Commitment ticks**: a green bead with a white check marks each promise in "What you can count on"; green means "included".
- **Mosaic** (`components/Mosaic.tsx`): the 12 x 12 bead picture, reused on service pages, work cards, case-study covers (when no screenshot exists), the 404 page and the share images.
- **CtaBand**: the closing red panel on inner pages and at the end of the home page, with a yellow WhatsApp pill and a white outline quote pill.
- **Eyebrow** (`components/Eyebrow.tsx`): a bead and a short uppercase label above each home section heading.
- **TechMarquee**: the tools list as a looping strip of pills under the hero; it pauses on hover and wraps, without motion, under reduced motion.
- **Service cards**: numbered beads (01, 02…) on mist panels, three across on desktop, each ending in its service-page links.
- **EstimateQuiz**: the five-step estimate (type, stage, features, budget, contact) in the contact section. The last step shows the picked type's starting price and timeline, then opens WhatsApp with every answer. The hero's "Get a quote" button starts it on the picked type.

## Pages

- `/`: the single-page pitch.
- `/services/[id]`: one page per project type, in this order: hero with the price panel, a blue "Sound familiar?" band, features, an ink process band, FAQ, the CTA band, then the other services.
- `/work/[slug]`: case study (problem, what we built, what changed). Entries with `example: true` are noindexed and left out of the sitemap.
- Share images come from `lib/og.tsx` (ink ground, Bricolage headline, the bead mosaic on the right, a yellow price pill).
- Shared layout constants live in `lib/ui.ts`.

## Motion

There is one authored moment: the hero mosaic changes fill and radius with a diagonal stagger of (x + y) × 22ms, so the picture rebuilds bead by bead. The FAQ plus icon rotates on open, and the tools strip scrolls in a 40s loop. Reduced motion collapses all three.
