/**
 * Unit 1 sticky board — Listening Part 1 · Track 1.1 Cool phrases.
 * Load after: unit10-plain-sticky-kit.js, unit1-cpe-listening-p1-lexis.js
 */
(function (W) {
    "use strict";

    if (typeof W.unit10RegisterPlainStickyPack !== "function") return;

    W.unit10RegisterPlainStickyPack({
        mode: "u1listenp1",
        straightNotes: true,
        notifyTaskKey: "u1listenp1",
        deckProp: "u1ListeningP1StickyDeck",
        renderFnName: "u1ListeningP1StickyRenderBoard",
        resetFnName: "u1ListeningP1StickyResetUI",
        domPrefix: "u1-listening-p1-sticky",
        doneElementId: "u1-listening-p1-sticky-done",
        plainGetter: function () {
            return typeof W.u1CpeListeningP1LexPlainText === "function"
                ? W.u1CpeListeningP1LexPlainText()
                : W.U1_CPE_LISTENING_P1_LEXIS_PLAIN || "";
        },
        rowsGetter: function () {
            return W.U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS || [];
        },
        speakerLabelGetter: function () {
            return typeof W.LEX_U1_LISTENING_P1_LABEL === "string"
                ? W.LEX_U1_LISTENING_P1_LABEL
                : "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";
        },
    });
})(typeof window !== "undefined" ? window : globalThis);