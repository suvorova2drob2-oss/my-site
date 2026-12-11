/**
 * Mastering B1 Exams — home: player name + unit grid from MB1_UNITS.
 */
(function () {
  var NAME_KEY = "masteringB1PlayerName";

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function folderMarkHtml() {
    return (
      '<svg class="mb1-folder-svg" viewBox="0 0 64 48" aria-hidden="true">' +
      '<path class="back" d="M4 8a4 4 0 0 1 4-4h14l6 6h28a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="front" d="M4 18a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="shine" d="M8 14h48a4 4 0 0 1 4 4v2H4v-2a4 4 0 0 1 4-4z"/></svg>'
    );
  }

  function renderUnits() {
    var root = document.getElementById("mb1UnitsGrid");
    if (!root || !window.MB1_UNITS) return;
    root.innerHTML = window.MB1_UNITS.map(function (u) {
      return (
        '<a class="mb1-unit-tile" href="mastering-b1-exams/unit' +
        u.n +
        '/index.html" data-mb1-unit="' +
        u.n +
        '" data-num="' +
        pad2(u.n) +
        '" style="--h:' +
        (155 + u.n * 6) +
        '">' +
        folderMarkHtml() +
        '<div class="mb1-unit-num">Unit ' +
        pad2(u.n) +
        "</div>" +
        '<div class="mb1-unit-title">' +
        u.title +
        "</div>" +
        '<div class="mb1-unit-desc">' +
        u.blurb +
        "</div>" +
        "</a>"
      );
    }).join("");
  }

  function bindName() {
    var el = document.getElementById("mb1PlayerName");
    var edit = document.getElementById("mb1NameBtn");
    if (!el) return;
    var saved = "";
    try {
      saved = localStorage.getItem(NAME_KEY) || "";
    } catch (e) {}
    if (!saved) {
      try {
        saved = localStorage.getItem("masteringB2PlayerName") || "";
      } catch (e2) {}
    }
    el.textContent = saved || "Guest";
    if (edit) {
      edit.addEventListener("click", function () {
        var next = prompt("Your name (for this course):", el.textContent === "Guest" ? "" : el.textContent);
        if (next == null) return;
        next = String(next).trim().slice(0, 60);
        el.textContent = next || "Guest";
        try {
          if (next) localStorage.setItem(NAME_KEY, next);
          else localStorage.removeItem(NAME_KEY);
        } catch (e3) {}
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderUnits();
    bindName();
  });
})();