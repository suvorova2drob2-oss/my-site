"""Audit one MB1 unit folder: hubs, mounts, broken scripts."""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def audit_unit(unit: str) -> int:
    udir = ROOT / "mastering-b1-exams" / unit
    if not udir.is_dir():
        print("Missing", udir)
        return 1
    issues: list[str] = []
    html_files = sorted(udir.rglob("*.html"))
    exercise_html = [h for h in html_files if h.name == "index.html" and h.parent.name != unit]

    for html in html_files:
        rel = html.relative_to(ROOT).as_posix()
        text = html.read_text(encoding="utf-8", errors="replace")
        if re.search(r"<\s*(section|details|figure)\b", text) and "<script" in text:
            for sm in re.finditer(r"<script(?:[^>]*)>([\s\S]*?)</script>", text, re.I):
                if re.search(r"<\s*(section|details|figure|main)\b", sm.group(1)):
                    issues.append(f"{rel}: HTML inside <script>")
                    break
        for m in re.finditer(r'src="(\.\./[^"]+\.js)"', text):
            target = (html.parent / m.group(1)).resolve()
            if not target.is_file():
                issues.append(f"{rel}: missing JS {m.group(1)}")
        for m in re.finditer(r'src="(img/[^"]+)"', text):
            target = html.parent / m.group(1)
            if not target.is_file():
                issues.append(f"{rel}: missing image {m.group(1)}")

    # exercise pages hidden from skill hubs (heuristic)
    hub_text = ""
    for skill in ("listening", "grammar", "writing", "uoe", "vocabulary", "reading", "speaking"):
        hub = udir / skill / "index.html"
        if hub.is_file():
            hub_text += hub.read_text(encoding="utf-8", errors="replace")
    for html in exercise_html:
        slug = html.parent.name
        if slug in ("index",):
            continue
        page_text = html.read_text(encoding="utf-8", errors="replace")
        if 'http-equiv="refresh"' in page_text and "url=" in page_text:
            continue
        if slug not in hub_text and html.parent.parent.name in (
            "listening",
            "grammar",
            "writing",
            "uoe",
            "vocabulary",
            "reading",
            "speaking",
        ):
            skill = html.parent.parent.name
            issues.append(
                f"{html.relative_to(ROOT).as_posix()}: not linked from {unit}/{skill}/index.html"
            )

    print(f"=== {unit} ({len(html_files)} HTML) ===")
    if not issues:
        print("No issues found.")
        return 0
    for i in issues:
        print(" -", i)
    return len(issues)


if __name__ == "__main__":
    unit = sys.argv[1] if len(sys.argv) > 1 else "unit6"
    raise SystemExit(min(audit_unit(unit), 99))