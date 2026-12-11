/**
 * Prep hub — Level 3 · Writing (CPE).
 */
(function (W) {
    "use strict";

    var part2ReviewExpo = {
        id: "u3_writing_p2_review_expo",
        title: "Part 2 · Review — technology conference",
        subtitle: "Ex. 1–2 · Tomorrow Today Expo · 280–320 words",
        kind: "prep-link",
        href:
            "unit3-writing/cpe/part2-review-technology-conference/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Writing — Level 3"),
    };

    W.PREP_HUB_U3_WRITING_SEEDS = {
        folderWriting: {
        subtitle: "Ex. 1–7 · Tomorrow Today Expo · useful language · exam task",
            subtitle: "Unit 3 · Part 2 review (CPE)",
        },
        seededTasks: [part2ReviewExpo],
        taskIdsOrdered: [part2ReviewExpo.id],
        part2ReviewExpoTask: part2ReviewExpo,
    };
})(typeof window !== "undefined" ? window : globalThis);
