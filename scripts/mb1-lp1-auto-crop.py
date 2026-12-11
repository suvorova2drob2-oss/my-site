"""Auto-crop Listening Part 1 picture MC from scan PNGs → img/qN-x.jpg"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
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
    p = 2
    return im.crop(
        (max(0, min_x - p), max(0, min_y - p), min(w, max_x + 1 + p), min(h, max_y + 1 + p))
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


def col_ranges(im_gray_row_band: np.ndarray, min_w: int = 25) -> list[tuple[int, int]]:
    col_dark = (im_gray_row_band < 240).sum(axis=0)
    thr = max(2, row_band.shape[0] * 0.015)
    active = col_dark > thr
    w = len(col_dark)
    runs: list[tuple[int, int]] = []
    i = 0
    while i < w:
        while i < w and not active[i]:
            i += 1
        if i >= w:
            break
        j = i
        while j < w and active[j]:
            j += 1
        if j - i >= min_w:
            runs.append((i, j))
        i = j
    return runs


def crop_sheet(
    img_dir: Path,
    src_name: str,
    q_start: int,
    y0: int,
    y1: int,
    expect_cols: int = 3,
) -> int:
    src = Image.open(img_dir / src_name)
    band = np.array(src.convert("L"))[y0:y1, :]
    global row_band
    row_band = band
    cols = col_ranges(band)
    if len(cols) < expect_cols:
        print("WARN", src_name, "y", y0, y1, "cols", cols)
    letters = ("a", "b", "c")
    n = min(expect_cols, len(cols))
    for i in range(n):
        x0, x1 = cols[i]
        qn = q_start + (i // 3) if expect_cols == 3 else q_start
        # sheet holds one question row = 3 cols
        if expect_cols == 3 and len(cols) >= 3:
            letter = letters[i]
            qn = q_start
        else:
            letter = letters[i % 3]
            qn = q_start + i // 3
        tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
        name = f"q{qn}-{letter}.jpg"
        export_tile(tile, img_dir / name)
        print("wrote", img_dir.relative_to(ROOT) / name)


def crop_row(img_dir: Path, src_name: str, qnum: int, y0: int, y1: int) -> None:
    global row_band
    src = Image.open(img_dir / src_name)
    band = np.array(src.convert("L"))[y0:y1, :]
    row_band = band
    cols = col_ranges(band)
    if len(cols) < 3:
        print("WARN row", qnum, cols)
    letters = ("a", "b", "c")
    for i, letter in enumerate(letters):
        if i >= len(cols):
            break
        x0, x1 = cols[i]
        tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
        export_tile(tile, img_dir / f"q{qnum}-{letter}.jpg")
        print("wrote", img_dir.relative_to(ROOT) / f"q{qnum}-{letter}.jpg")


def main() -> None:
    target = sys.argv[1] if len(sys.argv) > 1 else "u7"
    if target == "u7":
        d = ROOT / "mastering-b1-exams/unit7/listening/part1-track-7-2/img"
        # scan-q1-4: rows for Q1–Q4
        for q, y0, y1 in [(1, 175, 298), (2, 378, 502), (3, 578, 702), (4, 778, 902)]:
            crop_row(d, "scan-q1-4.png", q, y0, y1)
        for q, y0, y1 in [(5, 175, 298), (6, 378, 502), (7, 578, 702)]:
            crop_row(d, "scan-q5-7.png", q, y0, y1)
    elif target == "u9":
        d = ROOT / "mastering-b1-exams/unit9/listening/part1-track-9-3/img"
        for q, y0, y1 in [(1, 175, 298), (2, 378, 502)]:
            crop_row(d, "part1-scan-q1-2.png", q, y0, y1)
        for q, y0, y1 in [(3, 175, 298), (4, 378, 502)]:
            crop_row(d, "part1-scan-q3-4.png", q, y0, y1)
        for q, y0, y1 in [(5, 175, 298), (6, 378, 502), (7, 578, 702)]:
            crop_row(d, "part1-scan-q5-7.png", q, y0, y1)
    elif target == "u11":
        d = ROOT / "mastering-b1-exams/unit11/listening/part1-track-11-2/img"
        for q, y0, y1 in [(1, 390, 535), (2, 555, 700), (3, 720, 865)]:
            crop_row(d, "pdf-p177.png", q, y0, y1)
        src178 = Image.open(d / "pdf-p178.png")
        w178 = src178.size[0]
        third = w178 // 3
        x_splits = [(25, third - 10), (third + 5, 2 * third - 10), (2 * third + 15, w178 - 25)]

        def crop_row_fixed(src_name: str, qnum: int, y0: int, y1: int) -> None:
            src = Image.open(d / src_name)
            for letter, (x0, x1) in zip(("a", "b", "c"), x_splits):
                tile = src.crop((x0 + PAD, y0 + PAD, x1 - PAD, y1 - PAD))
                export_tile(tile, d / f"q{qnum}-{letter}.jpg")
                print("wrote", d.relative_to(ROOT) / f"q{qnum}-{letter}.jpg")

        for q, y0, y1 in [(5, 95, 240), (6, 255, 400), (4, 415, 560), (7, 575, 720)]:
            crop_row_fixed("pdf-p178.png", q, y0, y1)
    else:
        print("Usage: python mb1-lp1-auto-crop.py u7|u9|u11")
        sys.exit(1)


if __name__ == "__main__":
    main()