/**
 * Prep hub — Level 2 · Grammar (CPE).
 */
(function (W) {
    "use strict";

    var talkingAboutThePast = {
        id: "u2_grammar_talking_about_the_past",
        title: "Language focus — Talking about the past",
        subtitle: "Exercises 1–2 · past forms · A journey to remember",
        kind: "prep-link",
        href:
            "unit2-grammar/cpe/talking-about-the-past/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Grammar — Level 2"),
    };

    var adverbsAdverbialPhrases = {
        id: "u2_grammar_adverbs_adverbial_phrases",
        title: "Language focus — Adverbs and adverbial phrases",
        subtitle: "Exercises 1–2 · types a–c · adverb pairs from the box",
        kind: "prep-link",
        href:
            "unit2-grammar/cpe/adverbs-adverbial-phrases/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Grammar — Level 2"),
    };

    W.PREP_HUB_U2_GRAMMAR_SEEDS = {
        folderGrammar: {
            title: "Grammar",
            subtitle: "Unit 2 · Language focus (CPE)",
        },
        seededTasks: [talkingAboutThePast, adverbsAdverbialPhrases],
        taskIdsOrdered: [talkingAboutThePast.id, adverbsAdverbialPhrases.id],
        talkingAboutThePastTask: talkingAboutThePast,
        adverbsAdverbialPhrasesTask: adverbsAdverbialPhrases,
    };
})(typeof window !== "undefined" ? window : globalThis);
