#!/usr/bin/env python3
"""Generate detailed halftone-inspired ASCII art data from ascii-image.jpeg."""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC_IMAGE = ROOT / "ascii-image.jpeg"
OUT_TS = ROOT / "src" / "ascii" / "capabilitiesArt.ts"

# Source image is 735x1103 (2:3 portrait).
# With monospace cell aspect ratio 1.72, 96x84 matches 0.664 vs 0.666 (99.7% exact).
COLS = 96
ROWS = 84
RAMP = " .:-=+*#%@"
LUM_CHARS = "0123456789abcdefghijklmnopqrstuvwxyz"


def generate() -> None:
    img = Image.open(SRC_IMAGE).convert("L")
    w, h = img.size

    # Light Gaussian smooth collapses halftone dot gaps into tonal density
    # while keeping finger silhouettes sharp.
    soft = img.filter(ImageFilter.GaussianBlur(radius=1.6))
    spx = soft.load()
    opx = img.load()

    # Mask thin border scanline specks present along the far left/right JPEG edges
    margin_x = max(6, int(w * 0.015))
    margin_y = max(4, int(h * 0.008))

    cell_vals: list[list[float]] = []
    max_val = 0.0

    for r in range(ROWS):
        y0 = int(r * h / ROWS)
        y1 = max(y0 + 1, int((r + 1) * h / ROWS))
        row_vals: list[float] = []

        for c in range(COLS):
            x0 = int(c * w / COLS)
            x1 = max(x0 + 1, int((c + 1) * w / COLS))

            if x1 <= margin_x or x0 >= w - margin_x or y1 <= margin_y:
                row_vals.append(0.0)
                continue

            soft_sum = 0.0
            peak_sum = 0.0
            cnt = 0
            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    soft_sum += spx[xx, yy] / 255.0
                    peak_sum += opx[xx, yy] / 255.0
                    cnt += 1

            avg_soft = soft_sum / cnt
            avg_raw = peak_sum / cnt
            # Blend smoothed tonal density with raw dot energy for crisp halftone sparkle
            val = avg_soft * 0.72 + avg_raw * 0.28
            if val > max_val:
                max_val = val
            row_vals.append(val)

        cell_vals.append(row_vals)

    norm = max(0.35, max_val)
    char_lines: list[str] = []
    lum_lines: list[str] = []

    for r in range(ROWS):
        row_chars: list[str] = []
        row_lums: list[str] = []
        for c in range(COLS):
            raw_v = cell_vals[r][c]
            # Suppress faint JPEG compression dust in black background
            if raw_v < 0.032:
                row_chars.append(" ")
                row_lums.append("0")
                continue

            # Normalize and gently lift midtones so dim halftone arms stay clearly legible
            v = min(1.0, (raw_v / norm) ** 0.76)
            idx = min(len(RAMP) - 1, max(1, round(v * (len(RAMP) - 1))))
            lum_bucket = min(35, max(1, round(v * 35)))
            row_chars.append(RAMP[idx])
            row_lums.append(LUM_CHARS[lum_bucket])

        char_lines.append("".join(row_chars))
        lum_lines.append("".join(row_lums))

    # Remove isolated single-cell noise specks with zero 8-connected neighbors
    grid = [list(line) for line in char_lines]
    lgrid = [list(line) for line in lum_lines]
    for r in range(ROWS):
        for c in range(COLS):
            if grid[r][c] == " ":
                continue
            has_neighbor = any(
                0 <= r + dr < ROWS
                and 0 <= c + dc < COLS
                and not (dr == 0 and dc == 0)
                and char_lines[r + dr][c + dc] != " "
                for dr in (-1, 0, 1)
                for dc in (-1, 0, 1)
            )
            if not has_neighbor:
                grid[r][c] = " "
                lgrid[r][c] = "0"

    char_lines = ["".join(row) for row in grid]
    lum_lines = ["".join(row) for row in lgrid]

    non_space = sum(1 for line in char_lines for ch in line if ch != " ")
    total = COLS * ROWS

    ts_lines = [
        "// Auto-generated from ascii-image.jpeg by scripts/generate_capabilities_ascii.py",
        f"export const CAPABILITIES_ASCII_COLS = {COLS};",
        f"export const CAPABILITIES_ASCII_ROWS = {ROWS};",
        "",
        "export const CAPABILITIES_ASCII_LINES: readonly string[] = [",
        *[f"  {line!r}," for line in char_lines],
        "];",
        "",
        "export const CAPABILITIES_ASCII_LUMS: readonly string[] = [",
        *[f"  {line!r}," for line in lum_lines],
        "];",
        "",
    ]
    OUT_TS.write_text("\n".join(ts_lines), encoding="utf-8")
    print(
        f"Generated {OUT_TS} ({COLS}x{ROWS}, {non_space}/{total} glyphs, "
        f"{non_space / total * 100:.1f}% coverage, max_val={max_val:.3f})"
    )


if __name__ == "__main__":
    generate()
