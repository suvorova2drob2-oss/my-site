/**
 * Prep hub — Level 2 · Listening (CPE Levels hub only).
 */
(function (W) {
    "use strict";

    var part2Wilderness = {
        id: "u2_listen_p2_wilderness",
        title: "Part 2 · Into the wilderness",
        subtitle: "Sentence completion · questions 1–9 · Track 2.1 · Cool phrases",
        kind: "prep-link",
        href:
            "unit2-listening/cpe/part2-into-the-wilderness/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Listening — Level 2"),
    };

    var part2SleepHotels = {
        id: "u2_listen_p2_sleep_hotels",
        title: "Part 2 · Sleep Hotels",
        subtitle: "Sentence completion · sleep tourism podcast · questions 1–9 · audio soon",
        kind: "prep-link",
        href:
            "unit2-listening/cpe/part2-sleep-hotels/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Listening — Level 2"),
    };

    W.PREP_HUB_U2_LISTENING_SEEDS = {
        folderListening: {
            title: "Listening",
            subtitle: "Unit 2 · Part 2 sentence completion (CPE)",
        },
        seededTasks: [part2Wilderness, part2SleepHotels],
        taskIdsOrdered: [part2Wilderness.id, part2SleepHotels.id],
        part2WildernessTask: part2Wilderness,
        part2SleepHotelsTask: part2SleepHotels,
    };
})(typeof window !== "undefined" ? window : globalThis);
