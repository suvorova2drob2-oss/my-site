# Fleabag workshop clips (local / server)

Put episode folders here:

- `s01e01/` — Season 1 Episode 1 (10 clips)
- `s01e02/` — Season 1 Episode 2 (8 clips)
- `s01e03/` — Season 1 Episode 3 (10 clips)
- `s01e04/` — Season 1 Episode 4 (9 clips)
- `s01e05/` — Season 1 Episode 5 (9 clips)
- `s01e06/` — Season 1 Episode 6 (7 clips)
- `s02e01/` — Season 2 Episode 1 (8 clips)
- `s02e02/` — Season 2 Episode 2 · Counselling (9 clips)
- `s02e03/` — Season 2 Episode 3 · Claire’s work (9 clips + optional fox coda uses `09-fox-garden.mp4`)
- `s02e04/` — Season 2 Episode 4 · Looking for solace (6 clips)
- `s02e05-06/` — Season 2 Episodes 5–6 · Claire & wedding (10 clips)

Lesson pages load them as `media/s01e0N/….mp4` or `media/s02e0N/….mp4` (same folder as `lesson.html`).

Upload clips with `UPLOAD-FLEABAG-MEDIA.bat` at the repo root.
That script uploads **mp4 folders** and also syncs **`fleabag-workshop.js`**
(+ lesson/index HTML) to the VPS — otherwise new beats stay local-only.
Default mode uploads **only new or changed** episode folders (local stamp:
`media/.upload-state.json`). Force one episode with `UPLOAD-FLEABAG-MEDIA.bat s02e01`
or `UPLOAD-FLEABAG-MEDIA.bat s01e06`, or everything with `UPLOAD-FLEABAG-MEDIA.bat all`.

Do not open `lesson.html` via `file://` — use `http://` (local server or VPS).
