/**
 * Prep hub — Level 4 · Use of English (CPE).
 */
(function (W) {
    "use strict";

    var uoeBack =
        "..%2F..%2Findex.html%3Fprep_stay%3D1%26screen%3Dunit4%26prep_open_folder%3Dprep_legacy_u4_uoe";

    var part1Grudges = {
        id: "u4_uoe_part1_grudges",
        title: "Part 1 — Multiple-choice cloze (The psychology of grudges)",
        subtitle: "Example (0) done by · gaps 1–8",
        kind: "prep-link",
        href:
            "use-of-english/part1-mc-cloze/index.html?course=cpe&context=unit4-uoe-grudges&src=published-unit4-p1-grudges.json&back=" +
            uoeBack +
            "&backLabel=" +
            encodeURIComponent("Use of English — Level 4"),
    };

    W.PREP_HUB_U4_UOE_SEEDS = {
        folderUoe: {
            title: "Use of English",
            subtitle: "Unit 4 · Part 1 (CPE)",
        },
        seededTasks: [part1Grudges],
        taskIdsOrdered: [part1Grudges.id],
        part1GrudgesTask: part1Grudges,
    };
})(typeof window !== "undefined" ? window : globalThis);