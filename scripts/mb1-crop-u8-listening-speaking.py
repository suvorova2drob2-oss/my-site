"""Crop Unit 8 listening/speaking assets from scan PNGs (source only, not shown in UI)."""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def crop_save(src: Path, box: tuple[int, int, int, int], dest: Path) -> None:
    im = Image.open(src).convert("RGB")
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.crop(box).save(dest, quality=90, optimize=True)
    print("wrote", dest.relative_to(ROOT), im.crop(box).size)


def main() -> None:
  lp4 = ROOT / "mastering-b1-exams/unit8/listening/part4-track-8-1/img/part4-track-8-1-scan.png"
  if lp4.is_file():
    w, h = Image.open(lp4).size
    # Woman portrait — upper-left photo on scan (tune for ~scan layout)
    crop_save(lp4, (int(w * 0.06), int(h * 0.12), int(w * 0.42), int(h * 0.55)),
              lp4.parent / "ex1-photo.jpg")

  sp = ROOT / "mastering-b1-exams/unit8/speaking/ready-for-speaking/img/ex2-ex3-scan.png"
  if sp.is_file():
    w, h = Image.open(sp).size
    half = w // 2
    top = int(h * 0.22)
    bottom = int(h * 0.62)
    crop_save(sp, (8, top, half - 8, bottom), sp.parent / "photo-3.jpg")
    crop_save(sp, (half + 8, top, w - 8, bottom), sp.parent / "photo-4.jpg")


if __name__ == "__main__":
    main()