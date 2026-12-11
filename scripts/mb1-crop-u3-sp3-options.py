"""Crop U3 Speaking Part 3 option art out of full-page screenshots (keep originals)."""
from pathlib import Path

from PIL import Image

IMG = Path(__file__).resolve().parents[1] / "mastering-b1-exams/unit3/speaking/part3-discussion/img"

def main():
    main_src = IMG / "ways-options-main.png"
    extra_src = IMG / "ways-options-extra.png"
    main_im = Image.open(main_src)
    w, h = main_im.size
    # Six option drawings only (no ex. 4 text / exam tips / title).
    grid = main_im.crop((0, 468, w, h))
    grid.save(IMG / "ways-options-grid.png", optimize=True)

    extra_im = Image.open(extra_src)
    ew, eh = extra_im.size
    # Two extra option photos only (no ex. 5–6 table).
    more = extra_im.crop((0, 0, ew, 218))
    more.save(IMG / "ways-options-more.png", optimize=True)
    print("Wrote", IMG / "ways-options-grid.png", grid.size)
    print("Wrote", IMG / "ways-options-more.png", more.size)

if __name__ == "__main__":
    main()