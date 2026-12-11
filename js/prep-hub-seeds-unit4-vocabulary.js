/**
 * Prep hub — Level 4 · Vocabulary (CPE Levels hub only).
 */
(function (W) {
    "use strict";

    var nounPhrasesNominal = {
        id: "u4_vocab_noun_phrases_nominal",
        title: "Noun phrases and nominal clauses",
        subtitle: "Ex. 1 noun types · Ex. 2 nominalisation rewrites",
        kind: "prep-link",
        href:
            "unit4-vocabulary/cpe/noun-phrases-nominal-clauses/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 4"),
    };

    var partitiveExpressions = {
        id: "u4_vocab_partitive_expressions",
        title: "Partitive expressions with uncountable nouns",
        subtitle: "12 gaps · first letter given",
        kind: "prep-link",
        href:
            "unit4-vocabulary/cpe/partitive-expressions/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 4"),
    };

    var closedCompounds = {
        id: "u4_vocab_closed_compounds",
        title: "Closed compounds",
        subtitle: "8 sentences · one word from each box",
        kind: "prep-link",
        href:
            "unit4-vocabulary/cpe/closed-compounds/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Vocabulary — Level 4"),
    };

    W.PREP_HUB_U4_VOCAB_SEEDS = {
        folderVocab: {
            title: "Vocabulary",
            subtitle: "Unit 4 · Partitives, compounds, noun phrases (CPE)",
        },
        seededTasks: [nounPhrasesNominal, partitiveExpressions, closedCompounds],
        taskIdsOrdered: [
            nounPhrasesNominal.id,
            partitiveExpressions.id,
            closedCompounds.id,
        ],
        nounPhrasesNominalTask: nounPhrasesNominal,
        partitiveExpressionsTask: partitiveExpressions,
        closedCompoundsTask: closedCompounds,
    };
})(typeof window !== "undefined" ? window : globalThis);