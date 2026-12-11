"""Crop U9 Speaking Part 3 option art out of part3-activities.png (keeps full scan file)."""
from pathlib import Path

from PIL import Image

IMG = Path(__file__).resolve().parents[1] / "mastering-b1-exams/unit9/speaking/part3-discussion/img"


def main():
    src = IMG / "part3-activities.png"
    im = Image.open(src)
    w, h = im.size

    crops = {
        "activities-art.png": (20, 298, w - 10, h - 95),
        "opt-party.png": (30, 305, 250, 420),
        "opt-museum.png": (480, 305, w - 30, 420),
        "opt-teacher.png": (270, 400, 470, 540),
        "opt-picnic.png": (30, 425, 250, 540),
        "opt-skating.png": (480, 425, w - 30, 540),
        "opt-cinema.png": (30, 545, 250, 665),
        "opt-bowling.png": (480, 545, w - 30, 665),
    }
    for name, box in crops.items():
        out = IMG / name
        c = im.crop(box)
        c.save(out, optimize=True)
        print("Wrote", out.name, c.size)


if __name__ == "__main__":
    main()