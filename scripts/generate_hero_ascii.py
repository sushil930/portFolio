#!/usr/bin/env python3
"""Generate detailed chiaroscuro ASCII art data from hero-bg.jpeg."""

from collections import deque
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC_IMAGE = ROOT / "hero-bg.jpeg"
OUT_TS = ROOT / "src" / "ascii" / "heroBgArt.ts"

COLS = 176
ROWS = 50
RAMP = " .:-=+*#%@"


def sobel_gradient(px, w: int, h: int) -> list[list[float]]:
    grad = [[0.0] * w for _ in range(h)]
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            gx = (
                px[x + 1, y - 1]
                + 2 * px[x + 1, y]
                + px[x + 1, y + 1]
            ) - (
                px[x - 1, y - 1]
                + 2 * px[x - 1, y]
                + px[x - 1, y + 1]
            )
            gy = (
                px[x - 1, y + 1]
                + 2 * px[x, y + 1]
                + px[x + 1, y + 1]
            ) - (
                px[x - 1, y - 1]
                + 2 * px[x, y - 1]
                + px[x + 1, y - 1]
            )
            grad[y][x] = (gx * gx + gy * gy) ** 0.5
    return grad


def extract_foreground_mask(img: Image.Image) -> list[list[bool]]:
    w, h = img.size
    opx = img.load()
    ograd = sobel_gradient(opx, w, h)

    bg = [[False] * w for _ in range(h)]
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        for y in (0, 1, h - 2, h - 1):
            if opx[x, y] >= 224:
                bg[y][x] = True
                q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg[ny][nx]:
                if opx[nx, ny] >= 224 and ograd[ny][nx] < 26:
                    bg[ny][nx] = True
                    q.append((nx, ny))

    fg = [[not bg[y][x] for x in range(w)] for y in range(h)]
    clean_fg = [[False] * w for _ in range(h)]
    for y in range(1, h - 1):
        for x in range(1, w - 1):
            if fg[y][x]:
                neighbors = sum(
                    1
                    for dy in (-1, 0, 1)
                    for dx in (-1, 0, 1)
                    if fg[y + dy][x + dx]
                )
                if neighbors >= 4:
                    clean_fg[y][x] = True
    return clean_fg


def generate() -> None:
    img = Image.open(SRC_IMAGE).convert("L")
    sharp = img.filter(ImageFilter.UnsharpMask(radius=1.1, percent=130, threshold=2))
    w, h = sharp.size
    spx = sharp.load()
    sgrad = sobel_gradient(spx, w, h)
    clean_fg = extract_foreground_mask(img)

    ys = [y for y in range(h) for x in range(w) if clean_fg[y][x]]
    y_min = max(0, min(ys) - 8)
    y_max = min(h, max(ys) + 8)
    crop_h = y_max - y_min

    char_lines: list[str] = []
    lum_lines: list[str] = []

    for r in range(ROWS):
        y0 = y_min + int(r * crop_h / ROWS)
        y1 = max(y0 + 1, y_min + int((r + 1) * crop_h / ROWS))
        row_chars: list[str] = []
        row_lums: list[str] = []

        for c in range(COLS):
            x0 = int(c * w / COLS)
            x1 = max(x0 + 1, int((c + 1) * w / COLS))
            fg_sum = 0
            lum_sum = 0.0
            g_sum = 0.0
            cnt = 0

            for yy in range(y0, y1):
                for xx in range(x0, x1):
                    cnt += 1
                    if clean_fg[yy][xx]:
                        fg_sum += 1
                        lum_sum += spx[xx, yy] / 255.0
                        g_sum += min(1.0, sgrad[yy][xx] / 210.0)

            cov = fg_sum / cnt
            if cov < 0.16:
                row_chars.append(" ")
                row_lums.append("0")
                continue

            avg_l = lum_sum / fg_sum
            avg_g = g_sum / fg_sum
            val = min(1.0, (0.14 + avg_l * 0.56 + avg_g * 0.62) * (0.45 + 0.55 * cov))
            idx = min(len(RAMP) - 1, max(1, int(val * (len(RAMP) - 1))))
            lum_bucket = min(35, max(1, round(val * 35)))
            row_chars.append(RAMP[idx])
            row_lums.append("0123456789abcdefghijklmnopqrstuvwxyz"[lum_bucket])

        char_lines.append("".join(row_chars))
        lum_lines.append("".join(row_lums))

    # Remove isolated single-cell ASCII specks surrounded by spaces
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

    ts_lines = [
        "// Auto-generated from hero-bg.jpeg by scripts/generate_hero_ascii.py",
        f"export const HERO_ASCII_COLS = {COLS};",
        f"export const HERO_ASCII_ROWS = {ROWS};",
        "",
        "export const HERO_ASCII_LINES: readonly string[] = [",
        *[f"  {line!r}," for line in char_lines],
        "];",
        "",
        "export const HERO_ASCII_LUMS: readonly string[] = [",
        *[f"  {line!r}," for line in lum_lines],
        "];",
        "",
    ]
    OUT_TS.write_text("\n".join(ts_lines), encoding="utf-8")
    print(f"Generated {OUT_TS} ({COLS}x{ROWS})")


if __name__ == "__main__":
    generate()
