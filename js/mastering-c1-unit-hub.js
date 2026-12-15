/**
 * Mastering C1 unit hub: theme title + skill folder cards.
 */
(function () {
  function folderIconHtml() {
    return (
      '<svg class="mc1-folder-svg" viewBox="0 0 64 48" aria-hidden="true">' +
      '<path class="back" d="M4 8a4 4 0 0 1 4-4h14l6 6h28a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="front" d="M4 18a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="shine" d="M8 14h48a4 4 0 0 1 4 4v2H4v-2a4 4 0 0 1 4-4z"/></svg>'
    );
  }

  function renderNav(current) {
    var nav = document.getElementById("mc1UnitNav");
    if (!nav || !window.MC1_UNITS) return;
    nav.innerHTML = window.MC1_UNITS.map(function (u) {
      var cls = u.n === current ? ' class="is-current"' : "";
      return (
        '<a href="../unit' +
        u.n +
        '/index.html"' +
        cls +
        ">" +
        u.n +
        "</a>"
      );
    }).join("");
  }

  /** Skill folders that already have content: "unit:skill" -> relative href */
  var OPEN = {
    "2:listening": "listening/index.html",
    "2:reading": "reading/index.html",
    "2:grammar": "grammar/index.html",
    "2:speaking": "speaking/index.html",
    "2:vocabulary": "vocabulary/index.html",
    "2:uoe": "uoe/index.html",
    "2:writing": "writing/index.html",
    "2:pronunciation": "pronunciation/index.html",
    "1:speaking": "speaking/index.html",
    "1:vocabulary": "vocabulary/index.html",
    "1:pronunciation": "pronunciation/index.html",
    "1:reading": "reading/index.html",
    "1:grammar": "grammar/index.html",
    "1:listening": "listening/index.html",
    "1:uoe": "uoe/index.html",
    "1:writing": "writing/index.html",
    "3:reading": "reading/index.html",
    "3:grammar": "grammar/index.html",
    "3:vocabulary": "vocabulary/index.html",
    "3:uoe": "uoe/index.html",
    "3:listening": "listening/index.html",
    "3:writing": "writing/index.html",
  };

  function renderSkills(unitNum) {
    var root = document.getElementById("mc1SkillGrid");
    if (!root || !window.MC1_SKILLS) return;
    root.innerHTML = window.MC1_SKILLS.map(function (sk, i) {
      var href = OPEN[unitNum + ":" + sk.id];
      if (href) {
        return (
          '<a class="mc1-skill-folder is-open" href="' + href + '" data-mc1-skill="' + sk.id +
          '" style="--h:' + (165 + i * 7) + '">' +
          folderIconHtml() +
          "<h2>" + sk.label + "</h2><p>" + sk.hint + "</p>" +
          '<span class="mc1-open-hint">Open &rarr;</span></a>'
        );
      }
      return (
        '<article class="mc1-skill-folder is-soon" data-mc1-skill="' +
        sk.id +
        '" style="--h:' +
        (165 + i * 7) +
        '">' +
        folderIconHtml() +
        "<h2>" +
        sk.label +
        "</h2>" +
        "<p>" +
        sk.hint +
        "</p>" +
        '<span class="mc1-soon-badge">Folder \u00b7 coming soon</span>' +
        "</article>"
      );
    }).join("");
  }

  function mountFromBody() {
    var body = document.body;
    var unitAttr = body && body.getAttribute("data-mc1-unit");
    var n = unitAttr ? parseInt(unitAttr, 10) : NaN;
    if (!n || !window.MC1_getUnit) return;
    var u = window.MC1_getUnit(n);
    if (!u) return;

    var titleEl = document.getElementById("mc1UnitTitle");
    var themeEl = document.getElementById("mc1ThemeTitle");
    var blurbEl = document.getElementById("mc1ThemeBlurb");
    if (titleEl) titleEl.textContent = "Unit " + u.n;
    if (themeEl) themeEl.textContent = u.title;
    if (blurbEl) blurbEl.textContent = u.blurb;
    document.title = "Mastering C1 \u2014 Unit " + u.n + " \u00b7 " + u.title;

    renderNav(u.n);
    renderSkills(u.n);
  }

  document.addEventListener("DOMContentLoaded", mountFromBody);
})();
