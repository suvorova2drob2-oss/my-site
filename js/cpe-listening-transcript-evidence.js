/**
 * CPE Listening audioscript — pink evidence highlights (book-style) + Q badges.
 * CPE_LISTENING_TRANSCRIPT_EVIDENCE.wrapPlain(text, items)
 * CPE_LISTENING_TRANSCRIPT_EVIDENCE.paintRoot(rootId, items)
 */
(function (W, D) {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalize(s) {
    return String(s || "")
      .replace(/\u2019|\u2018/g, "'")
      .replace(/\u201c|\u201d/g, '"')
      .replace(/\u2013|\u2014/g, "\u2013");
  }

  function collectMatches(text, items) {
    var s = normalize(text);
    var all = [];
    var i;
    var it;
    var needle;
    var re;
    var m;
    for (i = 0; i < (items || []).length; i++) {
      it = items[i];
      needle = normalize(String(it.phrase || it.ans || ""));
      if (!needle) continue;
      try {
        re = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
      } catch (e0) {
        continue;
      }
      re.lastIndex = 0;
      while ((m = re.exec(s)) !== null) {
        if (!m[0].length) {
          if (re.lastIndex === m.index) re.lastIndex++;
          else break;
          continue;
        }
        all.push({
          start: m.index,
          end: m.index + m[0].length,
          q: it.q,
        });
      }
    }
    all.sort(function (a, b) {
      if (a.start !== b.start) return a.start - b.start;
      return b.end - b.start - (a.end - a.start);
    });
    var picked = [];
    var lastEnd = -1;
    var j;
    for (j = 0; j < all.length; j++) {
      if (all[j].start >= lastEnd) {
        picked.push(all[j]);
        lastEnd = all[j].end;
      }
    }
    return picked;
  }

  function wrapPlain(text, items) {
    var s = String(text || "");
    var sNorm = normalize(s);
    var picked = items && items.length ? collectMatches(sNorm, items) : [];
    var html = "";
    var pos = 0;
    var pi;
    for (pi = 0; pi < picked.length; pi++) {
      var p = picked[pi];
      if (p.start > pos) html += esc(s.slice(pos, p.start));
      var chunk = s.slice(p.start, p.end);
      html +=
        '<mark class="cpe-l3-asr-ev" data-q="' +
        esc(String(p.q)) +
        '">' +
        esc(chunk) +
        '<span class="cpe-l3-asr-q" aria-hidden="true">Q' +
        esc(String(p.q)) +
        "</span></mark>";
      pos = p.end;
    }
    if (pos < s.length) html += esc(s.slice(pos));
    return html;
  }

  function paintRoot(rootId, items) {
    var root = D.getElementById(rootId || "transcript-root");
    if (!root || !items || !items.length) return;
    var turns = root.querySelectorAll(".cpe-l3-turn");
    var i;
    for (i = 0; i < turns.length; i++) {
      var strong = turns[i].querySelector("strong");
      var label = strong ? strong.outerHTML : "";
      var raw = turns[i].textContent || "";
      if (strong) raw = raw.replace(strong.textContent, "").trim();
      turns[i].innerHTML = label + " " + wrapPlain(raw, items);
    }
  }

  W.CPE_LISTENING_TRANSCRIPT_EVIDENCE = {
    wrapPlain: wrapPlain,
    paintRoot: paintRoot,
  };
})(typeof window !== "undefined" ? window : globalThis, typeof document !== "undefined" ? document : null);