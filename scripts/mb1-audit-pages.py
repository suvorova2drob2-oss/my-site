"""Quick audit: mastering-b1-exams HTML + mb1-*-data.js sanity."""
from __future__ import annotations

import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MB1 = ROOT / "mastering-b1-exams"
JS = ROOT / "js"


def audit_html() -> list[tuple[str, str]]:
    issues: list[tuple[str, str]] = []
    for html in sorted(MB1.rglob("*.html")):
        rel = html.relative_to(ROOT).as_posix()
        text = html.read_text(encoding="utf-8", errors="replace")

        if "shm-pairs" in text or "FCE_SENTENCE_HALVES_MATCH" in text:
            if "FCE_SENTENCE_HALVES_MATCH" not in text:
                issues.append((rel, "shm markup but no SHM engine"))
            elif ".mount(" not in text:
                issues.append((rel, "SHM script but no mount()"))
            elif "shm-ending" not in text and "MatchEndings" not in text and "matchEndings" not in text:
                issues.append((rel, "SHM page without endings bank"))
            else:
                m = re.search(
                    r"(?:pairsRoot|rowsRoot)\s*:\s*['\"]([^'\"]+)['\"]",
                    text,
                )
                if not m:
                    issues.append((rel, "mount() without pairsRoot/rowsRoot"))
                elif m.group(1).startswith("#"):
                    eid = m.group(1)[1:]
                    if f'id="{eid}"' not in text and f"id='{eid}'" not in text:
                        issues.append((rel, f"pairsRoot #{eid} not in HTML"))

        for sm in re.finditer(r"<script(?:[^>]*)>([\s\S]*?)</script>", text, re.I):
            if re.search(r"<\s*(section|details|figure|main)\b", sm.group(1)):
                issues.append((rel, "HTML inside <script>"))
                break

        if "Coursebook scan" in text:
            issues.append((rel, "Coursebook scan block still present"))

        low = text.lower()
        for bad in (
            "please send a scan",
            "use the scan",
            "this scan",
            "page scan",
            "coursebook scan",
            "-scan.png",
            "page-ex",
            "add the coursebook",
            "save the coursebook",
        ):
            if bad in low:
                issues.append((rel, f"learner UI still mentions: {bad!r}"))
                break

    return issues


def audit_data_js() -> list[tuple[str, str]]:
    issues: list[tuple[str, str]] = []
    for path in sorted(JS.glob("mb1-*-data.js")):
        rel = path.relative_to(ROOT).as_posix()
        body = path.read_text(encoding="utf-8", errors="replace")
        if body.count("(function") != body.count("})(typeof window"):
            issues.append((rel, "IIFE wrapper count suspicious"))
        if ",\n      }," in body and body.count("},\n      {") > body.count("num:") + 5:
            pass
        # node syntax check
        r = subprocess.run(
            ["node", "--check", str(path)],
            capture_output=True,
            text=True,
            cwd=str(ROOT),
        )
        if r.returncode != 0:
            msg = (r.stderr or r.stdout or "syntax error").strip().split("\n")[0]
            issues.append((rel, f"JS syntax: {msg}"))
    return issues


def audit_linked_scan_paths() -> list[str]:
  import importlib.util

  spec = importlib.util.spec_from_file_location(
      "mb1_audit_linked",
      ROOT / "scripts" / "mb1-audit-linked-images.py",
  )
  if not spec or not spec.loader:
    return []
  mod = importlib.util.module_from_spec(spec)
  spec.loader.exec_module(mod)
  return mod.audit()


def audit_internal_links() -> list[str]:
    import importlib.util

    spec = importlib.util.spec_from_file_location(
        "mb1_audit_links",
        ROOT / "scripts" / "mb1-audit-internal-links.py",
    )
    if not spec or not spec.loader:
        return []
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    missing: list[str] = []
    MB1 = ROOT / "mastering-b1-exams"

    for html in sorted(MB1.rglob("*.html")):
        text = html.read_text(encoding="utf-8", errors="replace")
        base = html.parent
        for ref in mod.ATTR_RE.findall(text):
            if ref.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
                continue
            if ref.endswith((".mp3", ".wav", ".m4a", ".ogg")):
                continue
            target = mod.resolve(base, ref)
            if not target.is_file():
                missing.append(f"{html.relative_to(ROOT).as_posix()}: {ref}")
    return missing


def main() -> None:
    hi = audit_html()
    di = audit_data_js()
    li = audit_linked_scan_paths()
    bi = audit_internal_links()
    print(f"HTML issues: {len(hi)}")
    for rel, msg in hi:
        print(f"  [{msg}] {rel}")
    print(f"Data JS issues: {len(di)}")
    for rel, msg in di:
        print(f"  [{msg}] {rel}")
    print(f"Scan-like image paths: {len(li)}")
    for line in li:
        print(f"  {line}")
    print(f"Broken internal links: {len(bi)}")
    for line in bi:
        print(f"  {line}")
    if not hi and not di and not li and not bi:
        print("OK — no issues from automated checks.")


if __name__ == "__main__":
    main()