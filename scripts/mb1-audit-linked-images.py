"""Flag learner-linked images whose path looks like a coursebook scan."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MB1 = ROOT / "mastering-b1-exams"
JS = ROOT / "js"

SCAN_RE = re.compile(
    r"scan|pdf-img|page-ex|writing-article-scan|writing-story-scan",
    re.I,
)
SRC_RE = re.compile(r"""src\s*=\s*['"]([^'"]+)['"]""", re.I)
URL_RE = re.compile(r"""url\(['"]?([^'")\s]+)['"]?\)""", re.I)
IMG_STR_RE = re.compile(r"""img\s*:\s*['"]([^'"]+)['"]""")


def resolve(page_dir: Path, rel: str) -> Path | None:
    if rel.startswith(("http://", "https://", "data:")):
        return None
    rel = rel.split("?")[0]
    if rel.startswith("/"):
        p = ROOT / rel.lstrip("/")
    else:
        p = (page_dir / rel).resolve()
    return p


def audit() -> list[str]:
    issues: list[str] = []
    for html in sorted(MB1.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace")
        for pat in (SRC_RE, URL_RE):
            for m in pat.finditer(text):
                src = m.group(1)
                if SCAN_RE.search(src):
                    issues.append(f"{html.relative_to(ROOT)}: {src}")
        for m in IMG_STR_RE.finditer(text):
            src = m.group(1)
            if SCAN_RE.search(src):
                issues.append(f"{html.relative_to(ROOT)} inline: {src}")

    for js in sorted(list(JS.glob("mb1-*-data.js")) + list(JS.glob("mastering-b1-*.js"))):
        text = js.read_text(encoding="utf-8", errors="replace")
        # only string literals that look like img paths
        for m in re.finditer(r"""['"](img/[^'"]+)['"]""", text):
            src = m.group(1)
            if SCAN_RE.search(src):
                issues.append(f"{js.relative_to(ROOT)}: {src}")
    return issues


def main() -> None:
    issues = audit()
    print(f"Scan-like linked paths: {len(issues)}")
    for line in issues:
        print(f"  {line}")
    if not issues:
        print("OK — no scan paths in HTML/JS data.")


if __name__ == "__main__":
    main()