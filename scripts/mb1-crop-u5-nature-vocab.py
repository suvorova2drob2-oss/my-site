"""Crop U5 Nature vocab scans → individual picture tiles (keep source PNGs)."""
from pathlib import Path

from PIL import Image

IMG = Path(__file__).resolve().parents[1] / "mastering-b1-exams/unit5/vocabulary/nature/img"

# nature-photos.png: 4×3 grid of labelled photos (letters a–l, row-major).
GRID_TOP = 318
GRID_BOTTOM = 788
LETTERS = list("abcdefghijkl")


def crop_nature_grid():
    src = IMG / "nature-photos.png"
    im = Image.open(src)
    w, _ = im.size
    col_w = w / 3
    row_h = (GRID_BOTTOM - GRID_TOP) / 4
    for idx, letter in enumerate(LETTERS):
        row = idx // 3
        col = idx % 3
        x0 = int(col * col_w)
        x1 = int((col + 1) * col_w)
        y0 = int(GRID_TOP + row * row_h)
        y1 = int(GRID_TOP + (row + 1) * row_h)
        tile = im.crop((x0, y0, x1, y1))
        out = IMG / f"pic-{letter}.jpg"
        tile.convert("RGB").save(out, quality=88, optimize=True)
        print("wrote", out.name, tile.size)


def crop_brazil_photos():
    src = IMG / "brazil-wonders.png"
    im = Image.open(src)
    w, h = im.size
    y0, y1 = 118, min(378, h)
    mid = w // 2
    left = im.crop((8, y0, mid - 4, y1))
    right = im.crop((mid + 4, y0, w - 8, y1))
    left.convert("RGB").save(IMG / "brazil-noronha.jpg", quality=88, optimize=True)
    right.convert("RGB").save(IMG / "brazil-iguazu.jpg", quality=88, optimize=True)
    print("wrote brazil-noronha.jpg", left.size, "brazil-iguazu.jpg", right.size)


if __name__ == "__main__":
    crop_nature_grid()
    crop_brazil_photos()