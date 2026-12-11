"""Crop Unit 9 Listening 9.3 Part 1 scans → img/qN-x.jpg"""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "mastering-b1-exams/unit9/listening/part1-track-9-3/img"

ROWS: list[tuple[int, str, int, int, tuple[tuple[int, int], tuple[int, int], tuple[int, int]]]] = [
    (1, "part1-scan-q1-2.png", 195, 385, ((60, 207), (217, 363), (374, 520))),
    (2, "part1-scan-q1-2.png", 441, 631, ((60, 207), (217, 363), (374, 520))),
    (3, "part1-scan-q3-4.png", 61, 233, ((264, 391), (411, 557), (569, 713))),
    (4, "part1-scan-q3-4.png", 494, 684, ((92, 238), (248, 394), (405, 552))),
    (5, "part1-scan-q5-7.png", 63, 233, ((67, 213), (223, 369), (380, 527))),
    (6, "part1-scan-q5-7.png", 289, 479, ((67, 213), (223, 369), (380, 526))),
    (7, "part1-scan-q5-7.png", 536, 726, ((67, 213), (223, 369), (380, 527))),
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


def export_tile(im: Image.Image, path: Path) -> None:
    im = trim_near_white(im)
    w, h = im.size
    side = max(w, h)
    canvas = Image.new("RGB", (side, side), (255, 255, 255))
    canvas.paste(im, ((side - w) // 2, (side - h) // 2))
    if side != OUT_SIZE:
        canvas = canvas.resize((OUT_SIZE, OUT_SIZE), Image.Resampling.LANCZOS)
    canvas.save(path, quality=90, optimize=True)


def main() -> None:
    for qnum, src_name, y0, y1, cols in ROWS:
        src = Image.open(IMG / src_name)
        for letter, (x0, x1) in zip(LETTERS, cols):
            tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
            path = IMG / f"q{qnum}-{letter}.jpg"
            export_tile(tile, path)
            print("wrote", path.relative_to(ROOT))


if __name__ == "__main__":
    main()