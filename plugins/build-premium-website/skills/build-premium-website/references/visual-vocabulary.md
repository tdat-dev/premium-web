# Visual craft and frontend design vocabulary (optional, use by symptom)

Copyright (c) 2026 ByteWaker. Part of the `build-premium-website` skill. See LICENSE and NOTICE at the repository root.

Do not load this as a required checklist. Choose a term because it names a visible design problem, not because it is impressive. The [visual direction contract](visual-direction.md) defines the actual review.

| Discipline | Working vocabulary | Use when diagnosing |
| --- | --- | --- |
| Art direction | Creative direction, identity, visual language, moodboard, style tile, reference board, editorial design, visual storytelling, brand expression, subject-specific composition | Interchangeable identity, mood unrelated to task, overuse of familiar palettes and imagery |
| Composition | Visual hierarchy, focal point, figure-ground, optical balance, visual weight, scale, proportion, asymmetry, symmetry, rhythm, emphasis, negative space, proximity, continuity, similarity, common region, contrast | Everything shouts; content and chrome have same weight; alignment technically matches but looks off |
| Grid | Modular grid, baseline grid, columns, gutters, margins, alignment axes, span, subgrid, deliberate grid break, density, progressive disclosure | Cards everywhere, weak edges, inconsistent baselines, empty space with no purpose, crowded repeated tasks |
| Typography | Typeface vs font, type role, scale, weight, width, optical size, x-height, cap height, leading/line-height, tracking, kerning, measure, rag, widows/orphans, numeral alignment, tabular figures, glyph coverage, fallback | Type looks default, data fails scan, long names/locale break hierarchy, spacing doesn't read as intended |
| Color | Hue, saturation/chroma, lightness/value, luminance, perceptual color space, tonal palette, accent, semantic state, contrast, simultaneous contrast, gamut, temperature | Status looks decorative; accent everywhere; tint obscures meaning; contrast fails |
| Surface and shape | Materiality, layer, elevation, texture, stroke, radius, border treatment, shadows, focus ring, optical icon weight, hit area, transparency | Unnecessary cards, floating UI, decorative gradients, generic rounded everything, inconsistent states |
| Imagery | Art asset, crop, focal crop, aspect ratio, illustration system, icon grid, pictogram, photography direction, image treatment, alt text, provenance | Unrelated photo/art, incoherent icons, clipped subject or misrepresentation |
| Information and product design | Information architecture, mental model, task flow, data density, domain modeling, list-detail, workbench, inspector, table, drill-down, inline edit, bulk action, timeline, progressive disclosure, empty/error/loading, permission and conflict states | Marketing-style dashboard, cluttered controls, data without decisions, broken workflow, invented content |
| Motion & interaction | Affordance, signifier, feedback, feedforward, direct manipulation, continuity, easing, timing, choreography, interruption, reduced motion, focus restoration, perceived performance | Unnecessary entrance animation, inconsistent control feedback or hidden states |
| Design engineering | Primitive/semantic/component tokens, role-based type, component variants, state matrix, responsive fidelity, design drift, visual regression, accessibility tree, DOM / focus order, layout shift, progressive enhancement | CSS intent disagrees with rendering or components lose visual system across pages |

These are lenses, not mandated aesthetics. Swiss/editorial, modernist, brutalist, minimalist, skeuomorphic, industrial, maximalist, glass, retro and other visual languages can all be well or poorly executed. Name the actual mechanism and evidence. A marketplace, finance ops console, portfolio and collaborative editor do not share the same task model; equal grid, consistent components and conventional fonts can be excellent when they genuinely help work.
