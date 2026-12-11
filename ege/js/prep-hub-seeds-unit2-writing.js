/**
 * Prep hub — Level 2 · Writing (CPE).
 */
(function (W) {
    "use strict";

    var part1EssayMeaningfulTravel = {
        id: "u2_writing_p1_meaningful_travel",
        title: "Part 1 · Essay — Meaningful travel",
        subtitle: "Exercises 1–2 · input texts · model · 240–280 words",
        kind: "prep-link",
        href:
            "unit2-writing/cpe/part1-essay-meaningful-travel/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Writing — Level 2"),
    };

    W.PREP_HUB_U2_WRITING_SEEDS = {
        folderWriting: {
        subtitle: "Exercises 1–7 · key points · model · paraphrase · 240–280 words",
            subtitle: "Unit 2 · Part 1 essay (CPE)",
        },
        seededTasks: [part1EssayMeaningfulTravel],
        taskIdsOrdered: [part1EssayMeaningfulTravel.id],
        part1EssayMeaningfulTravelTask: part1EssayMeaningfulTravel,
    };
})(typeof window !== "undefined" ? window : globalThis);
