/**
 * Unit 1 CPE folder pages — course= query + back links (do not break relative hub hrefs).
 */
(function () {
  try {
    var path = String(location.pathname || "").replace(/\\/g, "/").toLowerCase();
    var inCpeFolder =
      path.indexOf("/unit1-vocabulary/cpe/") >= 0 ||
      path.indexOf("/unit1-listening/cpe/") >= 0 ||
      path.indexOf("/unit1-reading/cpe/") >= 0 ||
      path.indexOf("/unit1-use-of-english/cpe/") >= 0 ||
      path.indexOf("/unit1-grammar/cpe/") >= 0 ||
      path.indexOf("/unit1-speaking/cpe/") >= 0;
    var p = new URLSearchParams(window.location.search || "");
    var rawQ = String(p.get("course") || "").toLowerCase();
    var course = rawQ === "cpe" || inCpeFolder ? "cpe" : "cpe";

    function withCourseQuery(href) {
      var h = String(href || "").trim();
      if (!h || h.indexOf("course=") >= 0) return h;
      return h + (h.indexOf("?") >= 0 ? "&" : "?") + "course=" + encodeURIComponent(course);
    }

    function relPrefix(depth) {
      var prefix = "";
      for (var i = 0; i < depth; i++) prefix += "../";
      return prefix;
    }

    function mergeQuery(href, lbl) {
      var h = String(href || "").trim();
      if (!h) return h;
      var base = h.split("#")[0];
      var hash = h.indexOf("#") >= 0 ? h.slice(h.indexOf("#")) : "";
      var pathOnly = base.split("?")[0];
      var qs = base.indexOf("?") >= 0 ? base.slice(base.indexOf("?") + 1) : "";
      var params = new URLSearchParams(qs);
      if (lbl && !params.get("backLabel")) {
        params.set("backLabel", lbl);
      }
      var q = params.toString();
      return pathOnly + (q ? "?" + q : "") + hash;
    }

    document.querySelectorAll("#back-link, .cpe-level-folder-back").forEach(function (back) {
      var lbl = p.get("backLabel");

      /* Exercise → parent folder (unit1-…/cpe/index.html) — keep relative URL */
      if (back.hasAttribute("data-u1-vocab-hub-depth")) {
        var raw = back.getAttribute("href");
        if (raw) back.href = withCourseQuery(mergeQuery(raw, lbl));
        return;
      }

      /* Folder hub → Level 1 menu in Levels hub (no prep_open_folder bounce) */
      if (
        back.getAttribute("data-u1-back-target") === "level" ||
        back.classList.contains("cpe-level-folder-back")
      ) {
        var levelsDepth = parseInt(back.getAttribute("data-u1-levels-depth"), 10);
        if (isNaN(levelsDepth)) levelsDepth = 2;
        back.href =
          relPrefix(levelsDepth) + "index.html?prep_stay=1&screen=unit1";
        if (lbl) back.textContent = "\u2190 " + lbl;
        return;
      }

      if (p.get("prep_stay") === "1") {
        var levelsDepth2 = parseInt(back.getAttribute("data-u1-levels-depth"), 10);
        if (isNaN(levelsDepth2)) levelsDepth2 = 3;
        var folderId = back.getAttribute("data-u1-prep-folder") || "prep_legacy_u1_vocab";
        back.href =
          relPrefix(levelsDepth2) +
          "index.html?prep_stay=1&screen=unit1&prep_open_folder=" +
          encodeURIComponent(folderId);
        if (lbl) back.textContent = "\u2190 " + lbl;
      }
    });

    document.querySelectorAll("a.u1-cpe-sibling").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!h) return;
      a.href = withCourseQuery(h);
    });
  } catch (e) {}
})();