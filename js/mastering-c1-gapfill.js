/**
 * Mastering C1 — gap-fill checker (same behaviour as B2 workbook gaps).
 * Markup: <section class="ex-block" data-gap-ex> … <input class="gap" data-ans="word|alt"> …
 *   <button data-act="check"> <button data-act="reset"> <div class="gap-feedback">
 * Check: green/red per gap, key shown next to each wrong/empty gap. No spoilers before Check.
 */
(function (D, W) {
  "use strict";
  W = W || (typeof window !== "undefined" ? window : null);

  function norm(s) {
    return String(s || "").trim().toLowerCase().replace(/[\u2019']/g, "'").replace(/\s+/g, " ");
  }

  function mount(block) {
    var gaps = Array.prototype.slice.call(block.querySelectorAll("input.gap"));
    var fb = block.querySelector(".gap-feedback");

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

    block.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      gaps.forEach(function (g) {
        var answers = String(g.getAttribute("data-ans") || "").split("|").map(norm);
        var good = answers.indexOf(norm(g.value)) !== -1;
        g.classList.toggle("is-ok", good);
        g.classList.toggle("is-bad", !good);
        var h = hintFor(g);
        h.textContent = good ? "" : "\u2192 " + answers[0];
        h.classList.toggle("is-show", !good);
        if (good) ok++;
      });
      if (fb) {
        fb.textContent = ok + " / " + gaps.length + " correct" + (ok === gaps.length ? " \u2713" : "");
        fb.classList.add("show");
      }
    });

    block.querySelector('[data-act="reset"]').addEventListener("click", function () {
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

  function buildLiveItems() {
    var inputs = Array.prototype.slice.call(D.querySelectorAll("[data-gap-ex] input.gap"));
    var items = [];
    var ok = 0;
    var filled = 0;
    inputs.forEach(function (inp, idx) {
      var ans = String(inp.value || "").trim();
      var key = String(inp.getAttribute("data-ans") || "").split("|")[0];
      var host = inp.closest("li, .pair, .group, p");
      var prompt = host ? host.textContent.replace(/\s+/g, " ").trim().slice(0, 700) : "Gap " + (idx + 1);
      var good = answersMatch(inp, key);
      if (ans) filled += 1;
      if (good) ok += 1;
      var id = inp.id || String(idx + 1);
      items.push({
        id: id,
        label: "Q " + id,
        prompt: prompt,
        answer: ans,
        expected: key,
        answerText: ans || "—",
        expectedText: key,
        correct: good,
        filled: !!ans
      });
    });
    var total = items.length;
    return {
      items: items,
      filled: filled,
      correct: ok,
      total: total,
      score: total ? Math.round((ok / total) * 100) : 0
    };
  }

  function answersMatch(inp, key) {
    if (!key) return inp.classList.contains("is-ok");
    var answers = String(key).split("|").map(norm);
    return answers.indexOf(norm(inp.value)) !== -1;
  }

  D.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(D.querySelectorAll("[data-gap-ex]"), mount);
    if (W && D.querySelector("[data-gap-ex] input.gap") && !W.__FCE_LIVE_BUILD_ITEMS__) {
      W.__FCE_LIVE_BUILD_ITEMS__ = buildLiveItems;
    }
  });
})(document, typeof window !== "undefined" ? window : null);