/**
 * Prep hub — Level 1 · Vocabulary (CPE Levels hub only).
 * Consumed by ensurePrepUnit1VocabularyFolder() in prep-hub-unit1-nests.js.
 */
(function (W) {
    "use strict";

    var personalityIdiomsMatching = {
        id: "u1_personality_idioms_matching_seed",
        title: "Personality — match sentences to idioms",
        subtitle: "Exercise 2 · sentences 1–9 · idioms a–i",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/personality-idioms-matching/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var feelingsEmotionsRewrite = {
        id: "u1_feelings_emotions_rewrite_seed",
        title: "Feelings and emotions — rewrite (powerful)",
        subtitle: "Exercise 1 · adverbs + adjectives · rewrite 10 sentences",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/feelings-emotions-rewrite/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var feelingsEmotionsJokeStory = {
        id: "u1_feelings_emotions_joke_story_seed",
        title: "Feelings — A joke too far (story)",
        subtitle: "Exercise 2 · one word per gap · story 1–7",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/feelings-emotions-joke-story/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var feelingsEmotionsPrepositions = {
        id: "u1_feelings_emotions_prepositions_seed",
        title: "Feelings and emotions — prepositions (word box)",
        subtitle: "Exercise 1 · bold collocations · by / in / out / over / to / with · 1–9",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/feelings-emotions-prepositions/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var feelingsEmotions = {
        id: "u1_feelings_emotions_seed",
        title: "Feelings and emotions — sentence B (word box)",
        subtitle: "Exercise 1 · eight adjectives · paraphrase idioms in sentence B",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/feelings-emotions/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var sConsonantWordBox = {
        id: "u1_s_consonant_word_box_seed",
        title: "/s/ + consonant clusters — word box",
        subtitle: "Exercise 2 · boasts, risks, scrapped, springboard, streak, stroll",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/s-consonant-word-box/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    var selfCompounds = {
        id: "u1_self_compounds_seed",
        title: "Self- compounds — match, connotation & gaps",
        subtitle: "Ex 1–2 match & +/- · word box · underline options",
        kind: "prep-link",
        href:
            "unit1-vocabulary/cpe/self-compounds/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 1"),
    };

    W.PREP_HUB_U1_VOCAB_SEEDS = {
        folderVocabulary: {
            title: "Vocabulary",
            subtitle: "Unit 1 · feelings rewrite · personality · collocations · /s/ clusters · self-",
        },
        seededTasks: [
            feelingsEmotionsRewrite,
            feelingsEmotionsJokeStory,
            personalityIdiomsMatching,
            feelingsEmotionsPrepositions,
            feelingsEmotions,
            sConsonantWordBox,
            selfCompounds,
        ],
        taskIdsOrdered: [
            feelingsEmotionsRewrite.id,
            feelingsEmotionsJokeStory.id,
            personalityIdiomsMatching.id,
            feelingsEmotionsPrepositions.id,
            feelingsEmotions.id,
            sConsonantWordBox.id,
            selfCompounds.id,
        ],
        personalityIdiomsMatchingTask: personalityIdiomsMatching,
        feelingsEmotionsRewriteTask: feelingsEmotionsRewrite,
        feelingsEmotionsJokeStoryTask: feelingsEmotionsJokeStory,
        feelingsEmotionsPrepositionsTask: feelingsEmotionsPrepositions,
        feelingsEmotionsTask: feelingsEmotions,
        sConsonantWordBoxTask: sConsonantWordBox,
        selfCompoundsTask: selfCompounds,
    };
})(typeof window !== "undefined" ? window : globalThis);
