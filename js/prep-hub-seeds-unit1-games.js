/**
 * Prep hub — Level 1 · Playground (CPE class formats hub).
 */
(function (W) {
    "use strict";

    var gamesHub = {
        id: "u1_games_cpe_hub",
        title: "Playground · Unit 1 · CPE",
        subtitle: "Class-style game shells · Track 1.1 phrase decks",
        kind: "prep-link",
        href: "games/cpe/unit1/index.html?course=cpe",
    };

    W.PREP_HUB_U1_GAMES_SEEDS = {
        folderGames: {
            title: "Playground",
            subtitle: "Unit 1 · CPE · lesson decks & group formats (off-scriptbook hub)",
        },
        hubTask: gamesHub,
        taskIdsOrdered: [gamesHub.id],
    };
})(typeof window !== "undefined" ? window : globalThis);