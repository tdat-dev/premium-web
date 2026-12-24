#!/usr/bin/env python3
# Copyright (c) 2026 ByteWaker. Licensed under Apache-2.0.
# Part of build-premium-website: https://github.com/tdat-dev/premium-web
# Redistribution must retain this notice, LICENSE, and NOTICE.
"""Optional Unicode cmap preflight for one declared typography role/variant.

This is a font resource check, NOT a browser, shaping, or typography test.
Run with Python 3 and optional fontTools (WOFF2 also needs Brotli support).
"""
import argparse
from pathlib import Path
import re
import sys
import tempfile
import unicodedata


def parse_ranges(value):
    """Parse an explicitly supplied CSS unicode-range descriptor's value."""
    ranges = []
    for token in value.split(","):
        token = token.strip().upper()
        wildcard = re.fullmatch(r"U\+([0-9A-F]*)(\?+)", token)
        if wildcard and len(wildcard[1] + wildcard[2]) <= 6:
            lo = int(wildcard[1] + "0" * len(wildcard[2]), 16)
            hi = int(wildcard[1] + "F" * len(wildcard[2]), 16)
        else:
            explicit = re.fullmatch(r"U\+([0-9A-F]{1,6})(?:-([0-9A-F]{1,6}))?", token)
            if not explicit:
                raise ValueError(f"invalid unicode-range token: {token!r}")
            lo, hi = int(explicit[1], 16), int(explicit[2] or explicit[1], 16)
        if not 0 <= lo <= hi <= 0x10FFFF:
            raise ValueError(f"invalid unicode-range bounds: {token!r}")
        ranges.append((lo, hi))
    return ranges


def sample_points(text, normalization):
    forms = {"original": text}
    if normalization == "all":
        forms.update({form: unicodedata.normalize(form, text) for form in ("NFC", "NFD")})
    required, contextual = {}, set()
    for form, sample in forms.items():
        for char in sample:
            cp = ord(char)
            # A joiner, variation selector, bidi control or line control may
            # affect shaping/layout without needing a standalone cmap glyph.
            if (unicodedata.category(char) in {"Cc", "Cf", "Zl", "Zp"}
                    or 0xFE00 <= cp <= 0xFE0F or 0xE0100 <= cp <= 0xE01EF
                    or 0x180B <= cp <= 0x180D or cp == 0x180F):
                contextual.add(cp)
                continue
            required.setdefault(cp, set()).add(form)
    if not required:
        raise ValueError("sample has no standalone glyphs to check")
    return required, contextual


def face_points(font_path, ranges, TTFont):
    with TTFont(font_path) as font:
        cmap = font.getBestCmap()
        if not cmap:
            raise ValueError(f"{font_path}: no usable Unicode cmap")
        # glyph 0 (.notdef) is not a usable mapping. Do not confuse a cmap
        # entry with visible outlines, mark positioning or shaping support.
        valid_glyphs = set(font.getGlyphOrder()[1:])
        return {cp for cp, glyph in cmap.items() if glyph in valid_glyphs
                and (ranges is None or any(lo <= cp <= hi for lo, hi in ranges))}


def coverage(text, normalization, faces, TTFont):
    required, contextual = sample_points(text, normalization)
    union = set()
    for font_path, ranges in faces:
        union.update(face_points(font_path, ranges, TTFont))
    return required, contextual, sorted(set(required) - union)


def describe(cp):
    return f"U+{cp:04X} {unicodedata.name(chr(cp), 'UNNAMED')}"


def self_test(TTFont):
    """Synthetic cmap fixtures: tests detector semantics, not font rendering."""
    from fontTools.fontBuilder import FontBuilder
    from fontTools.pens.ttGlyphPen import TTGlyphPen

    def make(path, points):
        mapping = {cp: f"uni{cp:04X}" for cp in sorted(points)}
        order = [".notdef", *mapping.values()]
        fb = FontBuilder(1000, isTTF=True)
        fb.setupGlyphOrder(order)
        fb.setupCharacterMap(mapping)
        fb.setupGlyf({name: TTGlyphPen(None).glyph() for name in order})
        fb.setupHorizontalMetrics({name: (600, 0) for name in order})
        fb.setupHorizontalHeader(ascent=800, descent=-200)
        fb.setupNameTable({"familyName": "Coverage fixture", "styleName": "Regular",
                           "uniqueFontIdentifier": "Coverage fixture", "fullName": "Coverage fixture",
                           "psName": "CoverageFixture"})
        fb.setupOS2()
        fb.setupPost()
        fb.save(path)

    vi = "Đặng đ Ơ ơ ặ ẫ ỡ ự"
    ar = "اللغة العربية"
    vi_points = set(sample_points(vi, "all")[0])
    ar_points = set(sample_points(ar, "all")[0])
    with tempfile.TemporaryDirectory() as folder:
        p = Path(folder)
        make(p / "full.ttf", vi_points)
        make(p / "incomplete.ttf", vi_points - {0x0111, 0x01A0, 0x0323})
        make(p / "arabic.ttf", ar_points)
        make(p / "partial-arabic.ttf", ar_points - {0x0639})
        assert coverage(vi, "all", [(p / "full.ttf", None)], TTFont)[2] == []
        assert coverage(vi, "all", [(p / "incomplete.ttf", None)], TTFont)[2] == [0x0111, 0x01A0, 0x0323]
        assert 0x0323 not in coverage(vi, "original", [(p / "incomplete.ttf", None)], TTFont)[2]
        assert coverage(ar, "all", [(p / "arabic.ttf", None)], TTFont)[2] == []
        assert coverage(ar, "all", [(p / "partial-arabic.ttf", None)], TTFont)[2] == [0x0639]
        assert coverage(vi + ar, "all", [(p / "full.ttf", None), (p / "arabic.ttf", None)], TTFont)[2] == []
        # A real mapping outside the declared CSS range cannot claim coverage.
        assert 0x0111 in coverage(vi, "all", [(p / "full.ttf", parse_ranges("U+0-FF"))], TTFont)[2]
        assert parse_ranges("u+4??, U+00E0-00E1, U+20") == [(0x400, 0x4FF), (0xE0, 0xE1), (0x20, 0x20)]
        for invalid in ("U+100-FF", "U+110000", "U+??G", "U+Z", "U+20,"):
            try:
                parse_ranges(invalid)
            except ValueError:
                continue
            raise AssertionError(f"invalid range accepted: {invalid}")
        assert sample_points("a\u200d\ufe0f", "all")[1] == {0x200D, 0xFE0F}
    print("FONT-CMAP SELF-TEST: PASS (Vietnamese NFC/NFD, missing đ/Ơ/combining mark, Arabic, subset union, unicode-range, contextual controls); synthetic cmap only")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font", action="append", default=[], metavar="FILE",
                        help="one local font resource, no explicit unicode-range; repeat for declared subsets")
    parser.add_argument("--face", action="append", nargs=2, default=[], metavar=("FILE", "UNICODE_RANGE"),
                        help="local font plus exact declared CSS unicode-range value; repeat for subsets")
    parser.add_argument("--text", action="append", default=[], help="representative localized text (repeatable)")
    parser.add_argument("--text-file", action="append", default=[], metavar="FILE",
                        help="UTF-8 sample/content file (repeatable)")
    parser.add_argument("--normalization", choices=("all", "original"), default="all",
                        help="all checks original, NFC and NFD; original only when justified")
    parser.add_argument("--self-test", action="store_true", help="run generated synthetic cmap regression fixtures")
    args = parser.parse_args()
    try:
        from fontTools.ttLib import TTFont
    except ImportError:
        print("FONT-CMAP: UNAVAILABLE (optional fontTools not installed; use rendered font verification)", file=sys.stderr)
        return 2
    try:
        if args.self_test:
            self_test(TTFont)
            return 0
        faces = [(name, None) for name in args.font]
        faces.extend((filename, parse_ranges(ranges)) for filename, ranges in args.face)
        if not faces:
            raise ValueError("provide --font or --face for one role/weight/style at a time")
        text = "\n".join([*args.text, *(Path(f).read_text(encoding="utf-8-sig") for f in args.text_file)])
        required, contextual, missing = coverage(text, args.normalization, faces, TTFont)
        print(f"FONT-CMAP: {'GAP' if missing else 'PASS'} checked={len(required)} missing={len(missing)} "
              f"contextual={len(contextual)} resources={len(faces)} normalization={args.normalization}")
        for cp in missing:
            print(f"  missing {describe(cp)} ({', '.join(sorted(required[cp]))})")
        if contextual:
            print("  contextual controls/selectors require rendering, not standalone glyph checks: "
                  + ", ".join(describe(cp) for cp in sorted(contextual)))
        print("  cmap/declared-range union only; verify actual browser font selection, shaping, fallback and clipping.")
        return 1 if missing else 0
    except Exception as exc:
        print(f"FONT-CMAP: UNAVAILABLE ({type(exc).__name__}: {exc})", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
