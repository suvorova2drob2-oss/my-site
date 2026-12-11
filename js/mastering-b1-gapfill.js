/**
 * Mastering B1 Exams — gap-fill checker (input.gap + data-ans).
 */
(function (D, W) {
  "use strict";
  W = W || (typeof window !== "undefined" ? window : null);

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2019']/g, "'")
      .replace(/\s+/g, " ");
  }

  function mount(block) {
    var gaps = Array.prototype.slice.call(block.querySelectorAll("input.gap, select.gap"));
    var fb = block.querySelector(".gap-feedback");
    var btnCheck = block.querySelector('[data-act="check"]');
    var btnReset = block.querySelector('[data-act="reset"]');
    if (!btnCheck || !btnReset) return;

    function hintFor(inp) {
      var h = inp.nextElementSibling;
      if (!h || !h.classList.contains("mb1-key")) {
        h = D.createElement("span");
        h.className = "mb1-key";
        inp.parentNode.insertBefore(h, inp.nextSibling);
      }
      return h;
    }

    function clearMarks() {
      gaps.forEach(function (g) {
        g.classList.remove("is-ok", "is-bad");
        var h = g.nextElementSibling;
        if (h && h.classList.contains("mb1-key")) {
          h.textContent = "";
          h.classList.remove("is-show");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    btnCheck.addEventListener("click", function () {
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

    btnReset.addEventListener("click", function () {
      gaps.forEach(function (g) {
        g.value = "";
      });
      clearMarks();
    });

    function onGapEdit(g) {
      g.classList.remove("is-ok", "is-bad");
      var h = g.nextElementSibling;
      if (h && h.classList.contains("mb1-key")) {
        h.textContent = "";
        h.classList.remove("is-show");
      }
    }
    gaps.forEach(function (g) {
      g.addEventListener("input", function () {
        onGapEdit(g);
      });
      if (g.tagName === "SELECT") {
        g.addEventListener("change", function () {
          onGapEdit(g);
        });
      }
    });
  }

  D.addEventListener("DOMContentLoaded", function () {
    Array.prototype.forEach.call(D.querySelectorAll("body.mb1-ex [data-gap-ex]"), mount);
  });
})(document, typeof window !== "undefined" ? window : null);