"""Broken relative href/src/link in mastering-b1-exams HTML."""
from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
MB1 = ROOT / "mastering-b1-exams"

ATTR_RE = re.compile(
    r"""(?:href|src)\s*=\s*["']([^"'#?]+)""",
    re.I,
)


def resolve(base: Path, ref: str) -> Path:
    ref = unquote(ref.strip())
    if ref.startswith("/"):
        return (ROOT / ref.lstrip("/")).resolve()
    return (base / ref).resolve()


def main() -> None:
    missing: list[tuple[str, str, str]] = []
    for html in sorted(MB1.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace")
        base = html.parent
        for ref in ATTR_RE.findall(text):
            if ref.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                continue
            if ref.endswith((".mp3", ".wav", ".m4a", ".ogg")):
                continue
            target = resolve(base, ref)
            if not target.is_file():
                missing.append((html.relative_to(ROOT).as_posix(), ref, str(target.relative_to(ROOT) if ROOT in target.parents or target == ROOT else target)))

    print(f"Broken internal links: {len(missing)}")
    for page, ref, _ in missing:
        print(f"  [{ref}] {page}")

    # Obvious unit-7 slug outside unit7/listening
    wrong_u7 = []
    u7_slugs = (
        "part1-track-7-2",
        "part3-track-7-1",
        "part2-ready-for-listening",
        "part4-ready-for-listening",
    )
    for html in sorted(MB1.rglob("*.html")):
        rel = html.relative_to(MB1).as_posix()
        if rel.startswith("unit7/listening/"):
            continue
        text = html.read_text(encoding="utf-8", errors="replace")
        for slug in u7_slugs:
            if slug in text and "/listening/" in rel:
                wrong_u7.append((rel, slug))
    if wrong_u7:
        print(f"\nU7 listening slug outside unit7 ({len(wrong_u7)}):")
        for page, slug in wrong_u7:
            print(f"  {slug} in {page}")


if __name__ == "__main__":
    main()