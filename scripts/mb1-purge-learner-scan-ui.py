"""
Remove learner-facing coursebook scan UI and maintainer copy from MB1 HTML.
Does not delete image files on disk.
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HTML_ROOT = ROOT / "mastering-b1-exams"
STRIP_SCRIPT = ROOT / "scripts" / "mb1-strip-coursebook-scan-blocks.py"


def purge_text(text: str) -> str:
    orig = text

    text = re.sub(
        r'\s*<p style="margin:6px 0 0;font-size:0\.88rem;color:#b0a08a;">Coursebook <strong>p\.&nbsp;[^<]+</strong></p>\s*',
        "\n",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        r'\s*<p style="margin:6px 0 0;font-size:0\.85rem;color:#b0a08a;">Coursebook:[^<]*</p>\s*',
        "\n",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        r'\s*<p style="margin:6px 0 0;font-size:0\.88rem;color:#b0a08a;">Coursebook Language focus[^<]*</p>\s*',
        "\n",
        text,
        flags=re.IGNORECASE,
    )

    text = re.sub(
        r'<div class="mb1-u4-course-scan"[^>]*>.*?</div>\s*',
        "",
        text,
        flags=re.DOTALL | re.IGNORECASE,
    )

    replacements = [
        ("Please send a scan of the page with descriptions A–H (and the answer key if you have it).", ""),
        ("or use the scan above.", "if the image does not load."),
        ("Use the photos in your book or the section above on this scan for Ex. 6.", "Describe each scene using phrases from the word bank."),
        ("Roleplay cards from the coursebook will be added when you send the bottom of the page scan.", ""),
        ("(full coursebook spread)", ""),
        ("from your coursebook", ""),
        ("from the coursebook", ""),
        ("(coursebook photographs)", ""),
        ("(coursebook photo)", ""),
        ("(coursebook photos)", ""),
        ("Coursebook Useful language box (reference)", "Useful language"),
        ("Coursebook: people 1–5", "People 1 to 5"),
        ("Coursebook photo — what kind of museum?", "What kind of museum?"),
        ("Coursebook banner: ", ""),
        ("Woman from the coursebook photograph", "Woman in the listening task"),
        ("Heads or tails board from the coursebook", "Heads or tails board"),
        ("Add the coursebook photo as ", ""),
        ("Add the coursebook picture as ", ""),
        (" when you have the file.", "."),
        ("Save the coursebook photos as ", ""),
        (" in this folder.", "."),
        ("Picture MC uses cropped coursebook art in each row. ", "Picture MC uses cropped photos in each row. "),
    ]
    for a, b in replacements:
        text = text.replace(a, b)

    text = re.sub(
        r"<figcaption class=\"mb1-p2-photo-fallback\"[^>]*>Add <strong>img/[^<]+</strong>[^<]*</figcaption>",
        "",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        r"<figcaption class=\"mb1-p2-photo-fallback\"[^>]*>Optional: <strong>img/[^<]+</strong>[^<]*</figcaption>",
        "",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(
        r"<figcaption class=\"mb1-p2-photo-fallback\"[^>]*>Photo \d+ &mdash; add <strong>img/[^<]+</strong></figcaption>",
        "",
        text,
        flags=re.IGNORECASE,
    )

    text = re.sub(r"\n{4,}", "\n\n\n", text)
    return text


def main() -> None:
    if STRIP_SCRIPT.is_file():
        subprocess.run([sys.executable, str(STRIP_SCRIPT)], check=False)

    changed = []
    for path in sorted(HTML_ROOT.rglob("*.html")):
        text = path.read_text(encoding="utf-8")
        new = purge_text(text)
        if new != text:
            path.write_text(new, encoding="utf-8")
            changed.append(path.relative_to(ROOT))
    print(f"Purge text pass: {len(changed)} files")
    for p in changed:
        print(" ", p)


if __name__ == "__main__":
    main()