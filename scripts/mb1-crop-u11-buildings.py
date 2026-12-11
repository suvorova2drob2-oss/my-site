"""Crop U11 Buildings vocab photos from PDF render."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "mastering-b1-exams/unit11/vocabulary/buildings/img"
SRC = IMG / "pdf-page169-full.png"

# Photo grid only (no word box), SB p.164.
GRID_BOX = (32, 305, 878, 548)


def main():
    im = Image.open(SRC)
    grid = im.crop(GRID_BOX)
    rw, rh = grid.size
    cw, ch = rw // 4, rh // 2
    for n in range(1, 9):
        idx = n - 1
        row, col = idx // 4, idx % 4
        x1 = (col + 1) * cw if col < 3 else rw
        y1 = (row + 1) * ch if row < 1 else rh
        tile = grid.crop((col * cw, row * ch, x1, y1))
        tile.convert("RGB").save(IMG / f"building-{n}.jpg", quality=88, optimize=True)
        print("wrote", n, tile.size)


if __name__ == "__main__":
    main()