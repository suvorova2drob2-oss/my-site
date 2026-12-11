"""Crop Unit 6 Listening 6.2 scan sheets → img/qN-x.jpg (auto-aligned columns)."""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "mastering-b1-exams/unit6/listening/part1-track-6-2/img"

# (question_num, source, y0, y1, (x0,x1) for A/B/C)
ROWS: list[tuple[int, str, int, int, tuple[tuple[int, int], tuple[int, int], tuple[int, int]]]] = [
    (
        1,
        "scan-q1-3.png",
        178,
        298,
        ((67, 219), (229, 380), (390, 541)),
    ),
    (
        2,
        "scan-q1-3.png",
        378,
        504,
        ((67, 219), (229, 380), (390, 541)),
    ),
    (
        3,
        "scan-q1-3.png",
        574,
        698,
        ((67, 219), (229, 380), (390, 541)),
    ),
    (
        4,
        "scan-q4-6.png",
        48,
        172,
        ((252, 404), (414, 565), (575, 726)),
    ),
    (
        5,
        "scan-q4-6.png",
        382,
        518,
        ((90, 241), (250, 401), (412, 563)),
    ),
    (
        6,
        "scan-q4-6.png",
        602,
        718,
        ((90, 241), (251, 402), (412, 563)),
    ),
    (
        7,
        "scan-q7.png",
        88,
        232,
        ((55, 206), (216, 367), (377, 528)),
    ),
]

LETTERS = ("a", "b", "c")
OUT_SIZE = 480
PAD = 3


def trim_near_white(im: Image.Image, limit: int = 248) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    pix = im.load()
    min_x, min_y, max_x, max_y = w, h, 0, 0
    found = False
    for y in range(h):
        for x in range(w):
            r, g, b = pix[x, y]
            if r < limit or g < limit or b < limit:
                found = True
                min_x = min(min_x, x)
                min_y = min(min_y, y)
                max_x = max(max_x, x)
                max_y = max(max_y, y)
    if not found:
        return im
    pad = 2
    return im.crop(
        (max(0, min_x - pad), max(0, min_y - pad), min(w, max_x + 1 + pad), min(h, max_y + 1 + pad))
    )


def export_tile(im: Image.Image, path: Path) -> tuple[int, int]:
    im = trim_near_white(im)
    w, h = im.size
    side = max(w, h)
    canvas = Image.new("RGB", (side, side), (255, 255, 255))
    canvas.paste(im, ((side - w) // 2, (side - h) // 2))
    if side != OUT_SIZE:
        canvas = canvas.resize((OUT_SIZE, OUT_SIZE), Image.Resampling.LANCZOS)
    canvas.save(path, quality=90, optimize=True)
    return canvas.size


def main() -> None:
    warnings: list[str] = []
    for qnum, src_name, y0, y1, cols in ROWS:
        src = Image.open(IMG / src_name)
        for letter, (x0, x1) in zip(LETTERS, cols):
            tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
            name = f"q{qnum}-{letter}.jpg"
            path = IMG / name
            export_tile(tile, path)
            # quick ink check
            g = tile.convert("L")
            hist = g.histogram()
            ink = sum(hist[:245]) / (g.size[0] * g.size[1] or 1)
            if g.size[0] < 40 or ink < 0.08:
                warnings.append(f"{name}: small or empty ({g.size}, ink={ink:.2f})")
            print("wrote", path.relative_to(ROOT))
    if warnings:
        print("WARNINGS:")
        for w in warnings:
            print(" ", w)


if __name__ == "__main__":
    main()