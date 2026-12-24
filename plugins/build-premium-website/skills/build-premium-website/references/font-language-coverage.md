# Font and target-language coverage

Copyright (c) 2026 ByteWaker. Part of the `build-premium-website` skill. See LICENSE and NOTICE at the repository root.

Language integrity is a production floor on every visual route, not a taste preference. Use the languages, scripts, and content actually supported by the project; do not assume that English, Vietnamese, or one font's advertised language list covers everything. No font family is prohibited merely for being familiar or lacking an unused script. A deliberate language-specific or mixed-script fallback is legitimate if it is specified and renders consistently. This is not a guarantee for every future language, user-entered character, OS, or font version.

## Before choosing type

1. Record target locales (including regional scripts/direction where relevant), multilingual passages, and expected user-generated names, labels, currency, numbers, punctuation, symbols and state text. Use a representative native-script sample and actual localized content; ASCII placeholders do not establish coverage. Dynamic high-risk content (names, addresses, imported data) needs representative edge cases, not only a hero headline. For a bounded non-font edit, check affected copy and surrounding typography rather than auditing unrelated surfaces.
2. Identify each affected typography role (display, headings, body, controls, small metadata, numeric/data), its actual CSS family stack, weight, style, width/variable axes, source URL or file/version, `@font-face` descriptor, loaded subset and declared `unicode-range`. Verify the actual shipped webfont binary or installed version, not another font with the same family name. A Latin-only download, missing italic/bold face, CDN subset, or wrong range can yield broken text even if the full desktop font supports the language.
3. Test representative strings as stored/rendered, plus canonically equivalent NFC/NFD strings where pasted, normalized or combining-mark content can occur; preserve distinctions that change meaning. Sample the target script's real combinations (e.g., Vietnamese stacked marks and both Đ/đ, Arabic joined letters and mixed bidi numbers, Indic conjuncts/vowel positioning, Thai above/below marks, Japanese kana/kanji, Simplified/Traditional Chinese region-appropriate characters, or Korean syllables and jamo) **only as applicable**, including upper/lowercase when used. Font coverage and correct shaping are different properties. Use authentic content or native-language reviewed samples when correctness is consequential; do not infer native speaker validation from a script passing.

## Validate the built surface

- In an actual browser inspect the localized content with webfonts loaded, at each representative weight/style, desktop and narrow breakpoints, affected interactive/error/long-copy states, zoom and text spacing. Verify the exact loaded resources (e.g., network font responses and rendered-font inspection where available); CSS computed family and a successful `document.fonts.check()` alone do not identify the glyphs actually rendered.
- Inspect real words for missing-glyph squares/replacement characters, wrong/missing accents, accidental mid-word or mixed-face glyphs, unexpected synthetic style, clipped upper/lower marks, overlapping lines, incorrect joining/ligature/mark placement and reading/direction order. For relevant RTL/bidi text, check HTML `lang`/`dir`, mixed numbers/names, logical alignment, input/selection and navigation in context. For CJK/other scripts verify language-specific forms and line breaks, not only Unicode membership.
- Force the actual fallback condition (e.g., block the webfont or test before it completes) and verify the same key text and actions remain legible, coherent and accessible without clipping or loss. If the intended design uses multiple script-specific families, demonstrate their real boundaries, visual rhythm and baseline/line-height behavior. Deliberately chosen fallback is not a defect; an accidentally substituted glyph that changes type style, meaning or legibility is.
- Fix the source, CSS subset/range/role assignment, language metadata, or spacing. Choose a licensed compatible face or coherent fallback rather than stripping accents, transliterating localized names, replacing words with images, or hiding characters to match an aesthetic. Re-run affected locales/states after changing fonts, subset files, weights, translation or layout.

Record `FONT LANGUAGE GATE: MET | NOT MET | UNVERIFIED` with locale/script, tested actual font resources/roles, sample, viewport/state, observed screenshots and actual fallback evidence in the coverage/critique ledger. Font errors in supported target-language text (missing/wrong glyph or mark, unintended inconsistent fallback, meaningful clipping/shaping/direction failure) are **P1-N** release blockers; if they corrupt a factual value or block the primary journey, grade **P0** under the existing enforcement contract. Missing necessary rendered evidence is UNVERIFIED and caps overall status at `NOT PRODUCTION READY`. Do not waive a supported-language failure because the site looks attractive. For a local change, scope the verdict to affected typography/content and risk; do not claim untested locales or unrelated surfaces are verified.

## Optional local preflight: file cmap + declared range

The read-only [check-font-coverage.py](../scripts/check-font-coverage.py) tool requires Python 3 and optionally `fontTools` (WOFF2 needs its Brotli support). No dependency installation is required for the skill itself. Use the actual TTF, OTF, WOFF or WOFF2 file. For a font collection, provide the actual individual face resource. No downloads, browser calls, or automatic replacements occur.

```sh
python scripts/check-font-coverage.py --font path/display-bold.woff2 --text-file localized-headlines.txt
python scripts/check-font-coverage.py --face path/display-latin.woff2 'U+0-024F' --face path/display-extra.woff2 'U+0300-036F, U+1E00-1EFF' --text-file localized-headlines.txt
python scripts/check-font-coverage.py --font path/font.ttf --text 'Đắk Lắk, Trường Sơn, Nguyễn, ặ, ẫ, ỡ, ự, Ơ, đ, 1.250.000 ₫'
python scripts/check-font-coverage.py --self-test
```

Run from the skill root. Use the exact CSS range values (examples above are illustrative), one style/weight/role at a time and only the subsets or intentional fallback actually available to that role. Multiple resources supply a union, **not** proof that missing bold glyphs are covered by the regular font. Default checks input, NFC and NFD; `--normalization original` is available for a project whose normalization behavior justifies it. Exit 0 means sampled required codepoints map to non-.notdef glyph IDs in the supplied union; 1 means a potential gap, with offending codepoints and normalization forms; 2 means input/tool unavailable or unreadable. Nonprinting controls, joiners and variation selectors are reported for contextual testing, not falsely required as standalone glyphs.

A cmap hit is only a mapping, not proof of real outlines, OpenType substitutions/positioning, CSS selection order, variable-axis correctness, shaping, variation sequences, browser normalization, font load, clipping, or native visual quality. A raw NFD cmap gap may still render through valid canonical composition; only real evidence may disposition it. `FONT-CMAP: PASS` is not `FONT LANGUAGE GATE: MET`. If Python/fontTools or local font resources are unavailable, record that limitation and use equivalent resource inspection plus real browser proof. Never claim success from family names alone. The optional synthetic self-test tests detection behavior, not visual appearance or language support of its generated fonts.

## Technical references

- W3C [CSS Fonts: unicode-range, font matching, composite fonts](https://www.w3.org/TR/css-fonts-4/) (actual cmap and declared range).
- fontTools [TTFont / Unicode cmap API](https://fonttools.readthedocs.io/en/stable/ttLib/ttFont.html) (resource inspection).
- W3C [Internationalization: language and direction](https://www.w3.org/International/questions/qa-html-dir) (base direction and multilingual context).
