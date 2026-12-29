/**
 * Wrap cool-phrase chunks in <mark class="u2-cool-phrase-hit"> (skip already marked).
 */
(function (W) {
  "use strict";

  var MARK = "u2-cool-phrase-hit";
  var MARK_RE = new RegExp(
    '<mark class="' + MARK + '">[\\s\\S]*?</mark>',
    "gi"
  );

  function escRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function wrapChunks(html, chunks) {
    var out = String(html || "");
    var list = (chunks || [])
      .filter(function (c) {
        return c && String(c).trim();
      })
      .slice()
      .sort(function (a, b) {
        return String(b).length - String(a).length;
      });

    list.forEach(function (chunk) {
      var needle = String(chunk);
      var parts = out.split(MARK_RE);
      var marks = out.match(MARK_RE) || [];
      if (!parts.length) return;
      var rebuilt = [];
      for (var i = 0; i < parts.length; i++) {
        var seg = parts[i];
        if (seg) {
          seg = seg.replace(
            new RegExp(escRe(needle), "gi"),
            function (m) {
              return '<mark class="' + MARK + '">' + m + "</mark>";
            }
          );
        }
        rebuilt.push(seg);
        if (i < marks.length) rebuilt.push(marks[i]);
      }
      out = rebuilt.join("");
    });
    return out;
  }

  W.U2_COOL_PHRASE_HIGHLIGHT = { wrapChunks: wrapChunks, markClass: MARK };
})(typeof window !== "undefined" ? window : globalThis);