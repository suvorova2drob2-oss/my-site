/**
 * Mastering B1 · Reading Part 1 — one text at a time (no scan wall).
 * Call after MB1_READING_P1_MC.mount().
 */
(function (W, D) {
  "use strict";

  function wire(opts) {
    opts = opts || {};
    var root = D.getElementById(opts.rootId || "mb1-rp1-root");
    if (!root) return;

    D.body.classList.add("mb1-rp1-page--carousel");

    var items = root.querySelectorAll(".mb1-rp1-item");
    if (!items.length) return;

    var label = D.getElementById(opts.labelId || "mb1Rp1CarouselLabel");
    var dotsEl = D.getElementById(opts.dotsId || "mb1Rp1Dots");
    var prev = D.getElementById(opts.prevId || "mb1Rp1Prev");
    var next = D.getElementById(opts.nextId || "mb1Rp1Next");
    var idx = 0;

    function labelFor(i) {
      var art = items[i];
      var num = art.getAttribute("data-num") || String(i + 1);
      if (opts.labelMode === "number") {
        return "Text " + num + " of " + items.length;
      }
      return "Question " + (i + 1) + " of " + items.length;
    }

    if (dotsEl) {
      dotsEl.innerHTML = "";
      items.forEach(function (_, i) {
        var b = D.createElement("button");
        b.type = "button";
        b.className = "mb1-rp1-dot";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-label", labelFor(i));
        b.addEventListener("click", function () {
          show(i);
        });
        dotsEl.appendChild(b);
      });
    }

    function show(i) {
      idx = i;
      items.forEach(function (art, j) {
        var on = j === idx;
        art.classList.toggle("is-carousel-active", on);
        art.hidden = !on;
      });
      if (label) label.textContent = labelFor(idx);
      if (prev) prev.disabled = idx === 0;
      if (next) {
        next.textContent = idx === items.length - 1 ? "Done" : "Next \u2192";
      }
      if (dotsEl) {
        dotsEl.querySelectorAll(".mb1-rp1-dot").forEach(function (d, j) {
          d.classList.toggle("is-active", j === idx);
          d.setAttribute("aria-selected", j === idx ? "true" : "false");
        });
      }
    }

    if (prev) {
      prev.addEventListener("click", function () {
        if (idx > 0) show(idx - 1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        if (idx < items.length - 1) show(idx + 1);
      });
    }

    show(0);
  }

  W.MB1_READING_P1_CAROUSEL = { wire: wire };
})(window, document);