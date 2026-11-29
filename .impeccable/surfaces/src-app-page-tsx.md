---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: []
---

Scope: home page (single-page marketing site). Mode: Persuade.

Audience: Kenyan SMEs, schools, SACCOs/NGOs/churches, startups deciding who builds their website or system. Action: send a WhatsApp enquiry naming project type and budget, or request a quote. Proof: user's real projects (slots pending, marked placeholder); no testimonials or stats exist, none invented. Constraints: contact details placeholders; KES "from" prices editable in src/content/site.ts.

Chosen direction: Project Site Board (safer register, user-chosen). Memorable moment: the hero project board the visitor fills in.

## Direction contract

THESIS: A confident Kenyan studio site whose hero is a construction-style project board the visitor fills in. Refuses the device-mockup-plus-two-CTAs hero and the grid of identical service cards.

OWN-WORLD: Chalk ground #F3F5F4, navy board #14213D panels with white stencil-like wide caps, hi-vis yellow #FFC21A reserved for actions and the selected state, site green #1F8A5B for "done/included" ticks. Archivo throughout: wide 125 heavy for headlines and board titles, normal width for body. Hairline board rules, square-ish 4px corners, board bolts at panel corners.

STORY: Visitor sees what we build, picks their project on the board, reads scope/timeline/from-price, sends the prefilled WhatsApp. Then scans services, work, process, prices, FAQ, and contact.

FIRST VIEWPORT: Left 6/12: headline "Websites and systems for Kenyan businesses", one-line sub, primary "Get a quote" (yellow) + WhatsApp. Right 6/12: navy project board with rows Project type (selectable chips), Scope, Timeline, From price, and a "Send this on WhatsApp" yellow button. On mobile the board follows the headline.

FORM: Project Site Board, position 1 of my safer list; seed key 1039fb50.

Signature interaction: choosing a project type swaps the board's rows with a short stencil wipe; the board is persisted in the hash so it can be shared.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
