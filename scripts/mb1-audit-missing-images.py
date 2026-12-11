"""Report img/src in mastering-b1-exams HTML where the file is missing on disk."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_ROOT = ROOT / "mastering-b1-exams"

SRC_RE = re.compile(
    r'<img\b[^>]*\bsrc=["\']([^"\']+)["\']',
    re.IGNORECASE,
)


def main() -> None:
    missing: list[tuple[str, str]] = []
    for html in sorted(HTML_ROOT.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace")
        base = html.parent
        for src in SRC_RE.findall(text):
            if src.startswith(("http://", "https://", "data:")):
                continue
            path = (base / src).resolve()
            try:
                path.relative_to(ROOT)
            except ValueError:
                continue
            if not path.is_file():
                missing.append((html.relative_to(ROOT).as_posix(), src))

    print(f"Missing images: {len(missing)}")
    for page, src in missing:
        print(f"  [{src}] {page}")

    scan_linked = []
    for html in sorted(HTML_ROOT.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace").lower()
        if "-scan" in text or "page-ex" in text:
            scan_linked.append(html.relative_to(ROOT).as_posix())
    if scan_linked:
        print(f"\nHTML still mentioning scan/page-ex: {len(scan_linked)}")
        for p in scan_linked:
            print(" ", p)


if __name__ == "__main__":
    main()