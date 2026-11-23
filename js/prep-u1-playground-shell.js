/**
 * CPE Prep Playground (Unit 1) — course flag for back links on group-format pages.
 */
(function (W) {
    "use strict";
    try {
        var q = new URLSearchParams(W.location.search || "");
        W.PREP_U1_PG_CPE = q.get("course") === "cpe";
    } catch (e) {
        W.PREP_U1_PG_CPE = false;
    }
})(typeof window !== "undefined" ? window : globalThis);