"""
Remove <details> blocks whose summary mentions 'Coursebook scan' from MB1 HTML.
Keeps interactive mounts; scans are source assets only (img/*-scan*.png).
"""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_ROOT = ROOT / "mastering-b1-exams"

def _details_mentions_scan(inner: str) -> bool:
    m = re.search(r"<summary\b[^>]*>(.*?)</summary>", inner, re.DOTALL | re.IGNORECASE)
    if not m:
        return False
    text = re.sub(r"<[^>]+>", " ", m.group(1)).lower()
    return "scan" in text


def strip_details_scans(text: str) -> str:
    out: list[str] = []
    i = 0
    while True:
        start = text.find("<details", i)
        if start < 0:
            out.append(text[i:])
            break
        out.append(text[i:start])
        end = text.find("</details>", start)
        if end < 0:
            out.append(text[start:])
            break
        end += len("</details>")
        block = text[start:end]
        if _details_mentions_scan(block):
            i = end
            continue
        out.append(block)
        i = end
    return "".join(out)

# Decorative full-page scan heroes (interactive task lives elsewhere on page)
FIGURE_SCAN_RE = re.compile(
    r"<figure\b[^>]*>.*?-scan\.(?:png|jpg|webp).*?</figure>",
    re.DOTALL | re.IGNORECASE,
)


def strip_file(path: Path) -> bool:
    text = path.read_text(encoding="utf-8")
    orig = text
    text = strip_details_scans(text)
    text = FIGURE_SCAN_RE.sub("", text)
    text = re.sub(r"\n{4,}", "\n\n\n", text)
    if text != orig:
        path.write_text(text, encoding="utf-8")
        return True
    return False


def main() -> None:
    changed = []
    for path in sorted(HTML_ROOT.rglob("*.html")):
        if strip_file(path):
            changed.append(path.relative_to(ROOT))
    print(f"Updated {len(changed)} files")
    for p in changed:
        print(" ", p)


if __name__ == "__main__":
    main()