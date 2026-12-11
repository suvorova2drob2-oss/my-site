"""Deeper MB1 checks: JS, mount roots, unit footers, cross-unit copy-paste."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MB1 = ROOT / "mastering-b1-exams"

U7_ONLY_SLUGS = (
    "part1-track-7-2",
    "part3-track-7-1",
    "part2-ready-for-listening",
    "part4-ready-for-listening",
)

JS_SRC = re.compile(r"""src=["'](\.\./[^"']+\.js)["']""", re.I)
ROOT_ID = re.compile(r"""rootId:\s*["']([^"']+)["']""")
UNIT_FOOT = re.compile(r">Unit (\d+)</a>")


def main() -> int:
    issues: list[str] = []

    js_dir = ROOT / "js"
    for eng in sorted(js_dir.glob("mastering-b1-*-engine.js")):
        r = subprocess.run(
            ["node", "--check", str(eng)],
            capture_output=True,
            text=True,
            cwd=str(ROOT),
        )
        if r.returncode != 0:
            msg = (r.stderr or r.stdout or "syntax error").strip().split("\n")[0]
            issues.append(f"engine syntax {eng.name}: {msg}")

    for html in sorted(MB1.rglob("*.html")):
        rel = html.relative_to(ROOT).as_posix()
        text = html.read_text(encoding="utf-8", errors="replace")
        base = html.parent

        for m in JS_SRC.finditer(text):
            target = (base / m.group(1)).resolve()
            if not target.is_file():
                issues.append(f"missing JS {m.group(1)} in {rel}")

        for m in ROOT_ID.finditer(text):
            rid = m.group(1).lstrip("#")
            if f'id="{rid}"' not in text and f"id='{rid}'" not in text:
                issues.append(f"rootId {rid!r} missing in DOM · {rel}")

        um = re.search(r"mastering-b1-exams/(unit\d+)/", rel.replace("\\", "/"))
        if um:
            expect = um.group(1).replace("unit", "")
            for m in UNIT_FOOT.finditer(text):
                if m.group(1) != expect:
                    issues.append(
                        f"footer says Unit {m.group(1)} but path is {um.group(1)} · {rel}"
                    )

        rel_norm = rel.replace("\\", "/")
        if "/listening/" in rel_norm and "/unit7/listening/" not in rel_norm:
            for slug in U7_ONLY_SLUGS:
                if slug in text:
                    issues.append(f"Unit 7 listening slug {slug!r} in {rel}")

    for u in range(1, 13):
        r = subprocess.run(
            ["python", str(ROOT / "scripts" / "mb1-audit-unit.py"), f"unit{u}"],
            capture_output=True,
            text=True,
            cwd=str(ROOT),
        )
        if " - " in (r.stdout or ""):
            for line in (r.stdout or "").splitlines():
                if line.strip().startswith("-"):
                    issues.append(f"unit{u} hub: {line.strip()[2:]}")

    print(f"Deep issues: {len(issues)}")
    for line in issues:
        print(f"  {line}")
    return 1 if issues else 0


if __name__ == "__main__":
    raise SystemExit(main())