"""Crop Unit 7 Ready for Listening Part 1 (p. 111) → img/qN-x.jpg"""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "mastering-b1-exams/unit7/listening/part1-track-7-2/img"
SRC = "ready-for-listening-p111.png"

# Measured on ready-for-listening-p111.png (550×785) — main column only, not the exam tip box.
COLS_ABC = ((55, 168), (172, 282), (290, 398))
COLS_Q4 = ((64, 159), (177, 277), (300, 388))

ROWS: list[tuple[int, int, int, tuple[tuple[int, int], tuple[int, int], tuple[int, int]]]] = [
    (1, 110, 158, COLS_ABC),
    (2, 180, 252, COLS_ABC),
    (3, 274, 342, COLS_ABC),
    (4, 470, 522, COLS_Q4),
    (5, 574, 626, COLS_ABC),
    (6, 670, 722, COLS_ABC),
    (7, 746, 778, COLS_ABC),
]

LETTERS = ("a", "b", "c")
MAX_W = 280
PAD = 2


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
    p = 2
    return im.crop(
        (max(0, min_x - p), max(0, min_y - p), min(w, max_x + 1 + p), min(h, max_y + 1 + p))
    )


def export_tile(im: Image.Image, path: Path) -> None:
    im = trim_near_white(im)
    w, h = im.size
    if w > MAX_W:
        nh = max(1, int(h * (MAX_W / w)))
        im = im.resize((MAX_W, nh), Image.Resampling.LANCZOS)
    im.save(path, quality=92, optimize=True)


def main() -> None:
    src_path = IMG / SRC
    if not src_path.is_file():
        raise SystemExit(f"Missing {src_path}")
    for qnum, y0, y1, cols in ROWS:
        src = Image.open(src_path)
        for letter, (x0, x1) in zip(LETTERS, cols):
            tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
            path = IMG / f"q{qnum}-{letter}.jpg"
            export_tile(tile, path)
            print("wrote", path.relative_to(ROOT))


if __name__ == "__main__":
    main()