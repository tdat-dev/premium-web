# Craft rules: measurable floors and structural bans

Copyright (c) 2026 ByteWaker. Part of the `build-premium-website` skill. See LICENSE and NOTICE at the repository root.

This file is the floor and ban authority for `LANDING_BRAND` and `HYBRID`, and for applicable typography/color/layout/motion on `DASHBOARD_PRODUCT`. [Visual direction](visual-direction.md) supplies positive creative evidence; passing these floors is not evidence of distinctiveness or taste. Load it in full before designing or critiquing any surface. Objective floors and structural failures retain their enforcement severity; explicitly labeled reflex/color/type/style signals are diagnostic and judged in context, not automatic P1 defects. See [color and finish](color-and-finish.md) for qualitative palette/state review.

When the host agent has a richer interactive design skill available (for example a dedicated craft skill with palette or detector scripts), it may use those tools for execution, but this file remains the acceptance authority, and cross-AI installs without such tools must apply it directly.

## Measurable floors

### Contrast and color

- Body text contrast ≥ 4.5:1 against its real rendered background; large text (≥ 24px, or bold ≥ 18.66px: WCAG defines large as 18pt / 14pt bold, not px) ≥ 3:1. Placeholder text obeys the same 4.5:1: the muted-gray placeholder default fails.
- Evaluate text colors against effective adjacent colors and actual visual hierarchy in each affected state. Gray on a colored background is not inherently a defect; muddy, unreadable or misleading pairings are. Measure applicable non-text cues at 3:1 against adjacent color per WCAG 1.4.11; use secondary indicators for meaning when color is not enough.
- Explore in OKLCH (or another perceptual space), verify in actual UI and gamut, then codify semantic tokens. Tint/chroma depends on context; no blanket numeric chroma window or hue mandate.
- Record a color strategy: `RESTRAINED` (quiet canvas and focal color), `COMMITTED` (a stronger color field), `FULL_PALETTE` (multiple deliberate roles), or `DRENCHED` (color-led surface). These are descriptive labels, not saturation/area quotas. Select from task, content, identity, and effective contrast; a quiet workspace or full-color brand can be right. For material palette/theme changes apply [color and finish](color-and-finish.md).
- Dark vs light is never a default. Write one sentence describing the physical scene of use (who, where, ambient light, mood) and let it force the answer; if it doesn't force the answer, the sentence is not concrete enough yet.
- **Generic material stories are not provenance.** "Ink", "clay", "soil", "brick", "stone", "paper", "denim", "blueprint" can justify almost any hue for almost any brand, which is why ink-blue/indigo and terracotta accents keep reappearing across unrelated projects. Provenance must name something only this client has (their shop sign, their product, their street, their uniform, a document they issue); if the same sentence would justify the same color for a different client, pick again and check the result against the last runs in the run log.
- **The category's own color is a reflex, not a palette.** Tea → green, coffee → brown, finance → navy, eco → leaf, luxury → black-gold, cosmetics → blush/nude/rose, AI → violet, legal → navy/burgundy, architecture → concrete-grey + terracotta: if the dominant surface family OR the accent equals the color anyone would guess from the category, that choice needs a recorded justification tied to a *specific* project fact, and the combination needs evidence of role separation if it takes both. A category hue alone is never a failure; prefer provenance one step sideways when the category choice is merely arbitrary: the brand's material world (ceramic glaze, dye, packaging paper, machinery, place) rather than the product's literal color.

### Type casting (before any typography rule below)

Unexamined font casting is a common visual-template signal. The model's "tasteful" reflex picks may rotate within one small set; cycling inside it does not prove art direction. The issue is unsupported visual choice, not a familiar typeface used deliberately for repeated tasks.

**Historical 2026 candidate list for greenfield identity-led display casting** (review signals, not banned faces): Fraunces, Newsreader, Lora, Crimson (all variants), Playfair Display, Cormorant (all variants), Syne, IBM Plex (all), Space Mono, Space Grotesk, Inter, DM Sans, DM Serif (all), Outfit, Plus Jakarta Sans, Instrument Sans, Instrument Serif. An existing brand that already ships one keeps it (identity preservation). For repeat-task product UI, including the product side of HYBRID, familiar UI/data faces from this list or a system stack are legitimate with a specific scan, numeral, locale, performance or existing-system reason and rendered coverage; do not force exotic type for novelty. A familiar font is a review signal, never evidence of visual failure by itself.

**Casting procedure (record it in the decision record):**
1. For identity-led display type, write three concrete brand-voice words or physical-object words ("mộc, chậm, đằm"), never "modern/elegant". For product UI first define the actual data, reading and control roles.
2. Name the fonts you'd reach for by reflex. For identity-led type and material product typography compare the reflex candidate with another practical face in a representative rendered composition. Keep the stronger fit with evidence; do not discard a font merely for familiarity.
3. Cast for identity as a *physical object* (a tea-wrapper label, a 1970s manual, a shop receipt), browsing a real catalog when web access exists; cast for product roles using representative data and long/localized content.
4. Cross-check: if casting simply returns the initial reflex without a role-specific comparison and contextual reason, revisit it. Record the result. "Elegant" is not automatically serif; "technical" is not automatically mono.
5. **Language coverage is a casting gate**: verify the chosen faces actually cover the content language (e.g. full Vietnamese diacritics at display weights, rendered, not assumed) before locking.

### Typography

- Long-form body prose targets 65–75ch; this is not a width rule for labels, form cells, data columns or task instructions with different read models.
- Section-heading size ceiling: `clamp()` max ≤ 6rem. A page of shouting headings designs nothing. Exception, one per page: the hero display moment on `LANDING_BRAND`/`HYBRID` is sized as composition under Gate C of [ambition-gates.md](ambition-gates.md) (viewport-scale, overflow tested); the ceiling returns for everything after it. Letter-spacing floor on display type: ≥ -0.04em.
- Pair typefaces on a contrast axis (serif + sans, geometric + humanist) or use one family in multiple weights. Never pair two similar-but-not-identical faces.
- Use `text-wrap: balance` on multi-line editorial/display h1–h3 and `text-wrap: pretty` on long prose. Preserve deliberate single-line or stable-width product heading behavior when that supports scan and layout.
- Italic/display costume unrelated to content is a review signal. Compare its actual information role, expression and legibility; use roman when it reads better.
- Test real heading copy at every planned breakpoint; overflowing headlines are a `P1`, fixed by reducing the clamp max or rewriting copy. The viewport is part of the design.

### Layout and tokens

- At the primary desktop width, decision columns of a data table are visible without horizontal scrolling: drop or merge low-value columns, wrap long cells, or pin the decision columns. `render-check` reports a table that needs horizontal scrolling at 1440px as `clipped_content`.

- Every color, font, radius, shadow, and z-index value flows from a named token. No inline one-off values that bypass the token block; improvising a new color mid-build is a defect.
- Semantic z-index scale (dropdown → sticky → modal-backdrop → modal → toast → tooltip). Never 999/9999.
- Flexbox for one-dimensional layout, Grid for two-dimensional; `repeat(auto-fit, minmax(Npx, 1fr))` before writing breakpoints.
- Cards only when a card is genuinely the best affordance. Nested cards are always wrong.

### Motion

- Every animation ships with a `@media (prefers-reduced-motion: reduce)` alternative: crossfade or instant.
- Ease out on exponential-family curves; no bounce or elastic on UI transitions.
- Never gate content visibility on a class-triggered entrance transition; if the trigger fails the section ships blank. Entrances move or scale an already-visible element.
- Don't animate CSS layout properties unless the effect requires it.

## Structural bans

Match-and-refuse the unearned structural/decorative uses below. Explicitly conditional diagnostic signals (e.g. 8) require contextual evidence and do not fail an otherwise valid design by their category alone; genuine truth/accessibility defects retain their severity.

1. **Decorative vertical accent rails (default off)**: do not add colored leading/trailing stripes to selected navigation, table/list rows, cards, warning/error callouts or status blocks solely to decorate emphasis. This includes `border-left`/`border-right` (or logical inline edges), inset shadows, positioned pseudo-elements or narrow gradient/background strips, regardless of width. The same motif reused across selection and alert states is especially template-like. For the owner's new designs, omit this motif by default (including blue selected-row and red warning rails). Prefer readable selection tint/weight, text and meaningful icons, programmatic selection/current state and an independent visible focus cue; never trade away contrast, status meaning, focus, or non-color identification. Structural dividers, tree/connectors, focus indicators, real quantitative/status tracks with specific meaning, and intentionally inherited design-system patterns are not decorative rails. Preserve those when demonstrably necessary, record the role, and show rendered evidence; do not blanket-remove all left borders. On a bounded change inspect only affected components/the repeated treatment in their immediate context.
2. **Gradient text**: `background-clip: text` over a gradient. Emphasis comes from weight or size, in one solid color.
3. **Glassmorphism as default**: decorative blur/glass cards. Rare and purposeful, or absent; soft or rounded shape alone is not glass and has no blanket radius cap. If the brief asks for modern softness, see [contemporary soft direction](contemporary-soft-direction.md) and retain readable, non-decorative surfaces, state cues and opaque fallback for justified translucency.
4. **The number row**: two or more big numerals with small labels set side by side ("2014 · 38 homes · 6 people", "10k+ / 99.9% / 24/7"). It is the hero-metric template whether or not the numbers are true, styled, or gradient-free. True numbers go inside a sentence, a ledger/table where they are compared, or a chart that answers a question. Product KPI tiles are exempt only on `DASHBOARD_PRODUCT` surfaces where each tile drives a decision.
5. **Parallel-column filler**: three or four same-shaped columns of (icon +) heading + short text, with or without boxes: "why us", "how it works", "benefits", "features". Boxes are not the tell; the parallel slots are. Say the points in prose, a ledger, a sequence the reader actually follows, or cut them.
6. **An uppercase tracked eyebrow above every section**: one named kicker as a deliberate brand system is voice; an eyebrow on each section is scaffold grammar.
7. **Numbered section markers as scaffold (01 / 02 / 03)**: numbers earn their place only when the content is a real sequence whose order the reader needs.
8. **Warm-neutral default body (diagnostic only)**: a cream/sand/paper canvas repeated irrespective of content can signal generic editorial styling. The detector identifies a coarse hue/lightness/chroma range, not a defect or authorship. Inspect effective contrast, hierarchy, identity, use context and repeated appearance across prior runs; justify or revise. A specific warm, cool, gray or saturated background and its token name are not inherently prohibited.
9. **Re-drawn interface chrome**: fake browser bars, phone frames, IDE windows, or terminal mockups drawn as decoration around content.
10. **Fabricated proof**: invented metrics, customers, testimonials, awards, or logos, and **popularity badges without a data source** ("Most popular", "Best seller", "Được chọn nhiều nhất", "Bán chạy nhất" on a new product). Already a `P0` under the enforcement contract; repeated here because it is also a visual-template tell. An honest alternative states fit, not popularity: "Hợp với cửa hàng xuất trên 20 hoá đơn mỗi tháng".
11. **Card stacks as structure**: a record, detail pane, form, or page built as a column of bordered boxes, one box per section. Sections are separated by headings, spacing, and at most hairline dividers; a box is reserved for something the user can act on or compare as a unit.
12. **Generated imagery posing as the client's work**: AI images that read as the client's own buildings, products, interiors, staff, or customers. Generated media may show materials, place, process, or abstract context, captioned as such; each generated image appears once unless it is a deliberate identity element.
13. **Decorative diagrams**: maps, timelines, steppers, or charts whose geometry encodes nothing (evenly spaced dots for places or years, a progress line for a non-sequence). A diagram's positions and lengths must come from real data (geography, dates, quantities) or it is decoration posing as information.
14. **Scroll-reveal everywhere**: the same entrance animation on most blocks (RR-15). Budget: at most one entrance choreography per page, tied to a named content relationship; everything else is simply present.
15. **Zigzag rows and the closing band**: image-left/text-right then swapped, repeated down the page, ending in a full-width "ready to start?" CTA band. Alternation is not rhythm. Vary the section forms (a full-bleed image with a caption, a list, a table, a quote, a map) and let the last section be the real next step in context, not a banner restating the hero.

## Saturated-look calibration

The July 2026 registry flags four historical candidate combinations that may recur irrespective of brief: (a) warm cream background + high-contrast serif display + terracotta accent; (b) near-black background + one acid-green or vermilion accent; (c) broadsheet layout with hairline rules, zero radius, dense columns; (d) cool or warm neutral body with a single terracotta / rust / clay / burnt-orange accent justified by "soil", "brick", or "clay", the default "tasteful" accent across every category. Substitution to ink-blue/indigo (RR-19) or amber/honey (RR-20) may reproduce the same design problem. The [December 2026 evidence snapshot](visual-evidence-2026-12.md) records current counterexamples, community hypotheses and our local convergence; no universal prevalence estimate. Treat any identity-led single-accent-on-neutral scheme as a reflex until the decision record names a client-only source and the run log shows it differs from recent runs. In repeat-task product work, a neutral shared canvas may be an intentional functional choice: record the information roles and route comparison, and test whether emphasis, selection, state, density and task-specific anchor are legible. Do not impose novelty solely to avoid an aesthetic family. All four are legitimate when the brief demands them; none may be chosen as a default. If the brief pins the direction, the brief wins, including when it asks for one of these.

**Category-reflex check, two orders.** First order: if an identity-led theme and palette are guessable from the product category alone, it is the first training-data reflex: rework. In product UI, inspect the visible task and semantic color fit first; a functional conventional palette alone is not a failure. Second order: if identity-led styling is guessable from category-plus-avoidance ("fintech but not navy-gold → terminal dark"), it is the reflex one tier deeper: rework again. A product surface using the same substitution without a domain/task rationale also needs rework. Record both checks in the decision record for greenfield work. Cross-check chosen directions against [reflex-registry-2026.md](reflex-registry-2026.md) for dated pattern signals.
