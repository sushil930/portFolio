#!/usr/bin/env python3
"""Generate high-detail stippled chiaroscuro ASCII art data from profile1.jpeg."""

from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC_IMAGE = ROOT / "profile1.jpeg"
OUT_TS = ROOT / "src" / "ascii" / "profileArt.ts"

# Source image is 736x981 (3:4 portrait).
# With monospace cell aspect ratio 1.72, 152x117 matches 0.755 vs 0.750 (99.3% exact)
# giving 2.5x the cell resolution of 96x74 for crisp portrait & grain fidelity.
COLS = 152
ROWS = 117
RAMP = " .'`^,:;-~=+*xX#%@"
LUM_CHARS = "0123456789abcdefghijklmnopqrstuvwxyz"


def sobel_gradient(px, w: int, h: int) -> list[list[float]]:
    grad = [[0.0] * w for _ in range(h)]
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            gx = (
                px[x + 1, y - 1] + 2 * px[x + 1, y] + px[x + 1, y + 1]
            ) - (
                px[x - 1, y - 1] + 2 * px[x - 1, y] + px[x - 1, y + 1]
            )
            gy = (
                px[x - 1, y + 1] + 2 * px[x, y + 1] + px[x + 1, y + 1]
            ) - (
                px[x - 1, y - 1] + 2 * px[x, y - 1] + px[x + 1, y - 1]
            )
            grad[y][x] = (gx * gx + gy * gy) ** 0.5
    return grad


def generate() -> None:
    img = Image.open(SRC_IMAGE).convert("L")
    sharp = img.filter(ImageFilter.UnsharpMask(radius=1.0, percent=135, threshold=2))
    soft = sharp.filter(ImageFilter.GaussianBlur(radius=0.75))

    w, h = sharp.size
    opx = sharp.load()
    spx = soft.load()
    grad = sobel_gradient(spx, w, h)

    cell_vals: list[list[float]] = []
    flat_vals: list[float] = []

    for r in range(ROWS):
        y0 = int(r * h / ROWS)
        y1 = max(y0 + 1, int((r + 1) * h / ROWS))
        row_vals: list[float] = []

        for c in range(COLS):
            x0 = int(c * w / COLS)
            x1 = max(x0 + 1, int((c + 1) * w / COLS))

            soft_sum = 0.0
            raw_sum = 0.0
            edge_sum = 0.0
            cnt = 0
            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    soft_sum += spx[xx, yy] / 255.0
                    raw_sum += opx[xx, yy] / 255.0
                    edge_sum += min(1.0, grad[yy][xx] / 320.0)
                    cnt += 1

            avg_soft = soft_sum / cnt
            avg_raw = raw_sum / cnt
            avg_edge = edge_sum / cnt

            # Preserve crisp stipple texture (58% raw) with subtle tonal continuity
            # and light edge contrast around the jaw, lips, collar, and shoulder line.
            val = avg_soft * 0.42 + avg_raw * 0.58 + avg_edge * 0.06
            row_vals.append(val)
            flat_vals.append(val)

        cell_vals.append(row_vals)

    sorted_vals = sorted(flat_vals)
    lo = sorted_vals[int(len(sorted_vals) * 0.14)]
    hi = sorted_vals[int(len(sorted_vals) * 0.988)]
    span = max(0.25, hi - lo)

    char_lines: list[str] = []
    lum_lines: list[str] = []

    for r in range(ROWS):
        row_chars: list[str] = []
        row_lums: list[str] = []
        for c in range(COLS):
            norm = (cell_vals[r][c] - lo) / span
            if norm <= 0.028:
                row_chars.append(" ")
                row_lums.append("0")
                continue

            v = min(1.0, max(0.0, norm) ** 0.9)
            idx = min(len(RAMP) - 1, max(1, round(v * (len(RAMP) - 1))))
            lum_bucket = min(35, max(1, round(v * 35)))
            row_chars.append(RAMP[idx])
            row_lums.append(LUM_CHARS[lum_bucket])

        char_lines.append("".join(row_chars))
        lum_lines.append("".join(row_lums))

    non_space = sum(1 for line in char_lines for ch in line if ch != " ")
    total = COLS * ROWS

    ts_lines = [
        "// Auto-generated from profile1.jpeg by scripts/generate_profile_ascii.py",
        f"export const PROFILE_ASCII_COLS = {COLS};",
        f"export const PROFILE_ASCII_ROWS = {ROWS};",
        "",
        "export const PROFILE_ASCII_LINES: readonly string[] = [",
        *[f"  {line!r}," for line in char_lines],
        "];",
        "",
        "export const PROFILE_ASCII_LUMS: readonly string[] = [",
        *[f"  {line!r}," for line in lum_lines],
        "];",
        "",
    ]
    OUT_TS.write_text("\n".join(ts_lines), encoding="utf-8")
    print(
        f"Generated {OUT_TS} ({COLS}x{ROWS}, {non_space}/{total} glyphs, "
        f"{non_space / total * 100:.1f}% coverage, lo={lo:.3f}, hi={hi:.3f})"
    )


if __name__ == "__main__":
    generate()
