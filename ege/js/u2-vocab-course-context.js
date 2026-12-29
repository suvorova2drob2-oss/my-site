/**
 * Unit 2 CPE: course= query, back links (folder hub vs Levels hub).
 */
(function () {
  try {
    var path = String(location.pathname || "").replace(/\\/g, "/").toLowerCase();
    var inCpeFolder =
      path.indexOf("/unit2-vocabulary/cpe/") >= 0 ||
      path.indexOf("/unit2-grammar/cpe/") >= 0 ||
      path.indexOf("/unit2-reading/cpe/") >= 0 ||
      path.indexOf("/unit2-listening/cpe/") >= 0 ||
      path.indexOf("/unit2-use-of-english/cpe/") >= 0;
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

      if (back.hasAttribute("data-u2-vocab-hub-depth")) {
        var raw = back.getAttribute("href");
        if (raw) {
          back.href = withCourseQuery(mergeQuery(raw, lbl));
        } else {
          var hubDepth = parseInt(back.getAttribute("data-u2-vocab-hub-depth"), 10);
          if (isNaN(hubDepth)) hubDepth = 1;
          back.href = withCourseQuery(relPrefix(hubDepth) + "index.html");
        }
        if (lbl) back.textContent = "\u2190 " + lbl;
        return;
      }

      if (p.get("prep_stay") === "1") {
        var levelsDepth = parseInt(back.getAttribute("data-u2-levels-depth"), 10);
        if (isNaN(levelsDepth)) levelsDepth = 3;
        var folderId = back.getAttribute("data-u2-prep-folder") || "prep_legacy_u2_vocab";
        back.href =
          relPrefix(levelsDepth) +
          "index.html?prep_stay=1&screen=unit2&prep_open_folder=" +
          encodeURIComponent(folderId);
        if (lbl) back.textContent = "\u2190 " + lbl;
        return;
      }

      if (lbl) back.textContent = "\u2190 " + lbl;
    });

    document.querySelectorAll("a.u2-cpe-sibling").forEach(function (a) {
      var h = a.getAttribute("href");
      if (!h) return;
      a.href = withCourseQuery(h);
    });
  } catch (e) {}
})();