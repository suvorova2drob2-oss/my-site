"""Crop U11 Household objects room art from PDF render (no full-page scan on the site)."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "mastering-b1-exams/unit11/vocabulary/household-objects/img"
SRC = IMG / "pdf-page174-full.png"

# Four rooms in one row on SB p.169 (PDF p.174).
ROW_BOX = (28, 318, 885, 655)


def main():
    im = Image.open(SRC)
    row = im.crop(ROW_BOX)
    row.convert("RGB").save(IMG / "rooms-row.jpg", quality=90, optimize=True)
    rw, rh = row.size
    col = rw // 4
    names = ["kitchen", "living-room", "bedroom", "bathroom"]
    for i, name in enumerate(names):
        x0 = i * col
        x1 = (i + 1) * col if i < 3 else rw
        tile = row.crop((x0, 0, x1, rh))
        tile.convert("RGB").save(IMG / f"room-{name}.jpg", quality=90, optimize=True)
        print("wrote", name, tile.size)


if __name__ == "__main__":
    main()