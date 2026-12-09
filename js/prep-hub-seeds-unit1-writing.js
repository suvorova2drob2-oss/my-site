/**
 * Prep hub — Level 1 · Writing (CPE).
 */
(function (W) {
    "use strict";

    var articleIdentities = {
        id: "u1_writing_article_identities",
        title: "Part 2 · Article — multiple identities",
        subtitle: "Exercises 1–6 · model · useful language · 280–320 words",
        kind: "prep-link",
        href:
            "unit1-writing/cpe/part2-article-identities/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Writing — Level 1"),
    };

    W.PREP_HUB_U1_WRITING_SEEDS = {
        folderWriting: {
            title: "Writing",
            subtitle: "Unit 1 · Part 2 article · THIS IS US workbook",
        },
        seededTasks: [articleIdentities],
        taskIdsOrdered: [articleIdentities.id],
        articleIdentitiesTask: articleIdentities,
    };
})(typeof window !== "undefined" ? window : globalThis);