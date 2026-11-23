/**
 * Unit 1 CPE playground — Snowball deck from Listening Track 1.1 (Cool phrases).
 * Load after unit1-cpe-listening-p1-lexis.js.
 */
(function (W) {
    "use strict";

    W.U1_SNOWBALL_THEME_DEFINITIONS = [
        {
            id: "track-1-1",
            title: "Listening · Track 1.1",
            tagline: "Part 1 · Cool phrases from all extracts",
            icon: "\uD83C\uDFA7",
        },
    ];

    function rowsForTheme() {
        if (
            typeof U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS === "undefined" ||
            !U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS.length
        ) {
            return [];
        }
        return U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS;
    }

    W.U1_SNOWBALL_getPhrases = function (themeId) {
        var tid = String(themeId || "track-1-1");
        if (tid !== "track-1-1") return [];
        var out = [];
        var rows = rowsForTheme();
        var i;
        for (i = 0; i < rows.length; i++) {
            var r = rows[i];
            if (!r) continue;
            var p = String(r.headword != null ? r.headword : r.ans != null ? r.ans : "").trim();
            if (p) out.push(p);
        }
        return out;
    };
})(typeof window !== "undefined" ? window : globalThis);