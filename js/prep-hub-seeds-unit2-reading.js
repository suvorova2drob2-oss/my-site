/**
 * Prep hub — Level 2 · Reading (CPE Levels hub only).
 */
(function (W) {
    "use strict";

    var fourYearsAtSea = {
        id: "u2_reading_four_years_at_sea_seed",
        title: "What four years at sea taught me",
        subtitle: "Unit 2 · Wanderlust · Reading Part 5 · 6× A–D",
        kind: "prep-link",
        href:
            "unit2-reading/cpe/four-years-at-sea/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Reading — Level 2"),
    };

    var filmTourism = {
        id: "u2_reading_film_tourism_seed",
        title: "Film tourism",
        subtitle: "Unit 2 · Reading Part 5 · 6× multiple choice (A–D)",
        kind: "prep-link",
        href:
            "unit2-reading/cpe/film-tourism/index.html?course=cpe&backLabel=" +
            encodeURIComponent("Reading — Level 2"),
    };

    W.PREP_HUB_U2_READING_SEEDS = {
        folderReading: {
            title: "Reading",
            subtitle: "Unit 2 · Part 5 multiple choice (CPE)",
        },
        seededTasks: [fourYearsAtSea, filmTourism],
        taskIdsOrdered: [fourYearsAtSea.id, filmTourism.id],
        fourYearsAtSeaTask: fourYearsAtSea,
        filmTourismTask: filmTourism,
    };
})(typeof window !== "undefined" ? window : globalThis);
