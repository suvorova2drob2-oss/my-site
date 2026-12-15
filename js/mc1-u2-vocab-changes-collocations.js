/**
 * Mastering C1 · Unit 2 · Vocabulary · Changes collocations (word box ×1 each).
 */
(function (D) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function mount() {
    var root = D.getElementById("mc1-u2-changes-coll");
    if (!root) return;
    var gaps = [].slice.call(root.querySelectorAll("input.gap"));
    var fb = root.querySelector(".gap-feedback");

    function hintFor(inp) {
      var h = inp.nextElementSibling;
      if (!h || !h.classList.contains("mc1-key")) {
        h = D.createElement("span");
        h.className = "mc1-key";
        inp.parentNode.insertBefore(h, inp.nextSibling);
      }
      return h;
    }

    function clearMarks() {
      gaps.forEach(function (g) {
        g.classList.remove("is-ok", "is-bad");
        var h = g.nextElementSibling;
        if (h && h.classList.contains("mc1-key")) {
          h.textContent = "";
          h.classList.remove("is-show");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var counts = {};
      var vals = gaps.map(function (g) {
        return norm(g.value);
      });
      vals.forEach(function (v) {
        if (v) counts[v] = (counts[v] || 0) + 1;
      });
      var dup = Object.keys(counts).some(function (k) {
        return counts[k] > 1;
      });
      gaps.forEach(function (g, i) {
        var answers = String(g.getAttribute("data-ans") || "").split("|").map(norm);
        var val = vals[i];
        var good = answers.indexOf(val) !== -1 && val && (!counts[val] || counts[val] === 1);
        g.classList.toggle("is-ok", good);
        g.classList.toggle("is-bad", !good);
        var h = hintFor(g);
        h.textContent = good ? "" : "\u2192 " + (g.getAttribute("data-ans") || "").split("|")[0];
        h.classList.toggle("is-show", !good);
        if (good) ok += 1;
      });
      if (fb) {
        var line = ok + " / " + gaps.length + " correct" + (ok === gaps.length ? " \u2713" : "");
        if (dup) line += " \u2014 use each word from the box once only.";
        fb.textContent = line;
        fb.classList.add("show");
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      gaps.forEach(function (g) {
        g.value = "";
      });
      clearMarks();
    });

    gaps.forEach(function (g) {
      g.addEventListener("input", function () {
        g.classList.remove("is-ok", "is-bad");
        var h = g.nextElementSibling;
        if (h && h.classList.contains("mc1-key")) {
          h.textContent = "";
          h.classList.remove("is-show");
        }
      });
    });
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);