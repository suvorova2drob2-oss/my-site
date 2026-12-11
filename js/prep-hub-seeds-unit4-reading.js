/**
 * Prep hub — Level 4 · Reading (CPE Levels hub only).
 */
(function (W) {
    "use strict";

    var readingBack =
        "..%2F..%2Findex.html%3Fprep_stay%3D1%26screen%3Dunit4%26prep_open_folder%3Dprep_legacy_u4_reading";

    var part6ArgueLess = {
        id: "u4_reading_part6_argue_less",
        title: "Part 6 — Gapped text (I learnt to argue less)",
        subtitle: "Paragraphs A–H · gaps 1–7 · Alison Goldsworthy",
        kind: "prep-link",
        href:
            "use-of-english/part6-gapped-text/unit4-argue-less.html?course=cpe&back=" +
            readingBack +
            "&backLabel=" +
            encodeURIComponent("Reading — Level 4"),
    };

    W.PREP_HUB_U4_READING_SEEDS = {
        folderReading: {
            title: "Reading",
            subtitle: "Unit 4 · Part 6 gapped text (CPE)",
        },
        seededTasks: [part6ArgueLess],
        taskIdsOrdered: [part6ArgueLess.id],
        part6ArgueLessTask: part6ArgueLess,
    };
})(typeof window !== "undefined" ? window : globalThis);