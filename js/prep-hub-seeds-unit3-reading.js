/**

 * Prep hub — Level 3 · Reading (CPE Levels hub only).

 */

(function (W) {

    "use strict";



    var inventorsNotRich = {

        id: "u3_reading_inventors_not_rich_seed",

        title: "Four inventors who didn\u2019t get rich from their creations",

        subtitle: "Unit 3 \u00b7 Reading Part 7 \u00b7 10\u00d7 multiple matching (A\u2013D)",

        kind: "prep-link",

        href:

            "unit3-reading/cpe/inventors-not-rich/index.html?course=cpe&backLabel=" +

            encodeURIComponent("Reading \u2014 Level 3"),

    };

    var innovationLimits = {

        id: "u3_reading_innovation_limits_seed",

        title: "Are we reaching the limits of innovation?",

        subtitle: "Unit 3 \u00b7 Reading Part 7 \u00b7 10\u00d7 multiple matching (A\u2013F)",

        kind: "prep-link",

        href:

            "unit3-reading/cpe/innovation-limits/index.html?course=cpe&backLabel=" +

            encodeURIComponent("Reading \u2014 Level 3"),

    };



    W.PREP_HUB_U3_READING_SEEDS = {

        folderReading: {

            title: "Reading",

            subtitle: "Unit 3 \u00b7 Part 7 multiple matching (CPE)",

        },

        seededTasks: [inventorsNotRich, innovationLimits],

        taskIdsOrdered: [inventorsNotRich.id, innovationLimits.id],

        inventorsNotRichTask: inventorsNotRich,

        innovationLimitsTask: innovationLimits,

    };

})(typeof window !== "undefined" ? window : globalThis);

