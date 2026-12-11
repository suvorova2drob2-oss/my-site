/**
 * Prep hub — Level 4 · Grammar (CPE Levels hub only).
 */
(function (W) {
    "use strict";

    var modals = {
        id: "u4_grammar_modals",
        title: "Language focus — Modals",
        subtitle: "Exercises 1–2 · modals · sentences + conversation",
        kind: "prep-link",
        href:
            "unit4-grammar/cpe/modals/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Grammar — Level 4"),
    };

    W.PREP_HUB_U4_GRAMMAR_SEEDS = {
        folderGrammar: {
            title: "Grammar",
            subtitle: "Unit 4 · Language focus (CPE)",
        },
        seededTasks: [modals],
        taskIdsOrdered: [modals.id],
        modalsTask: modals,
    };
})(typeof window !== "undefined" ? window : globalThis);