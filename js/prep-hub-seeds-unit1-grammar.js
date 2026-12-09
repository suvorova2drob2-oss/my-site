/**
 * Prep hub — Level 1 · Grammar (CPE).
 */
(function (W) {
    "use strict";

    var backLabel = encodeURIComponent("Grammar — Level 1");
    var base = "unit1-grammar/cpe/the-present/";

    function link(path) {
        return base + path + "?course=cpe&backLabel=" + backLabel;
    }

    var thePresentEx1 = {
        id: "u1_grammar_the_present_ex1",
        title: "Language focus — The present · Exercise 1",
        subtitle: "Present simple vs continuous · tick the correct form(s) · 8 items",
        kind: "prep-link",
        href: link("index.html"),
    };

    var thePresentEx2 = {
        id: "u1_grammar_the_present_ex2",
        title: "Language focus — The present · Exercise 2",
        subtitle: "Present forms in brackets · texts 1–3 · 31 gaps",
        kind: "prep-link",
        href: link("exercise-2-present-forms.html"),
    };

    var thePresentEx3 = {
        id: "u1_grammar_the_present_ex3",
        title: "Language focus — The present · Exercise 3",
        subtitle: "Match beginnings to endings · state vs continuous · 8 items",
        kind: "prep-link",
        href: link("exercise-3-match-endings.html"),
    };

    var thePresentEx4 = {
        id: "u1_grammar_the_present_ex4",
        title: "Language focus — The present · Exercise 4",
        subtitle: "Performatives · word box · 11 gaps",
        kind: "prep-link",
        href: link("exercise-4-performatives.html"),
    };

    W.PREP_HUB_U1_GRAMMAR_SEEDS = {
        folderGrammar: {
            title: "Grammar",
            subtitle: "Unit 1 · The present (Exercises 1–4)",
        },
        seededTasks: [thePresentEx1, thePresentEx2, thePresentEx3, thePresentEx4],
        taskIdsOrdered: [
            thePresentEx1.id,
            thePresentEx2.id,
            thePresentEx3.id,
            thePresentEx4.id,
        ],
        thePresentTask: thePresentEx1,
        thePresentEx1Task: thePresentEx1,
        thePresentEx2Task: thePresentEx2,
        thePresentEx3Task: thePresentEx3,
        thePresentEx4Task: thePresentEx4,
    };
})(typeof window !== "undefined" ? window : globalThis);