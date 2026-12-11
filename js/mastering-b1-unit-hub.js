/**
 * Mastering B1 Exams — unit hub: theme title + skill folder cards (empty until content lands).
 */
(function () {
  function folderIconHtml() {
    return (
      '<svg class="mb1-folder-svg" viewBox="0 0 64 48" aria-hidden="true">' +
      '<path class="back" d="M4 8a4 4 0 0 1 4-4h14l6 6h28a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="front" d="M4 18a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/>' +
      '<path class="shine" d="M8 14h48a4 4 0 0 1 4 4v2H4v-2a4 4 0 0 1 4-4z"/></svg>'
    );
  }

  function renderNav(current) {
    var nav = document.getElementById("mb1UnitNav");
    if (!nav || !window.MB1_UNITS) return;
    nav.innerHTML = window.MB1_UNITS.map(function (u) {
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
    "1:reading": "reading/index.html",
    "1:speaking": "speaking/index.html",
    "1:grammar": "grammar/index.html",
    "1:listening": "listening/index.html",
    "1:uoe": "uoe/index.html",
    "1:vocabulary": "vocabulary/index.html",
    "2:speaking": "speaking/index.html",
    "2:listening": "listening/index.html",
    "2:reading": "reading/index.html",
    "2:vocabulary": "vocabulary/index.html",
    "2:grammar": "grammar/index.html",
    "2:uoe": "uoe/index.html",
    "2:writing": "writing/index.html",
    "3:speaking": "speaking/index.html",
    "3:uoe": "uoe/index.html",
    "3:grammar": "grammar/index.html",
    "3:vocabulary": "vocabulary/index.html",
    "3:listening": "listening/index.html",
    "4:speaking": "speaking/index.html",
    "4:vocabulary": "vocabulary/index.html",
    "4:listening": "listening/index.html",
    "4:grammar": "grammar/index.html",
    "4:reading": "reading/index.html",
    "4:writing": "writing/index.html",
    "4:uoe": "uoe/index.html",
    "5:speaking": "speaking/index.html",
    "5:vocabulary": "vocabulary/index.html",
    "5:uoe": "uoe/index.html",
    "5:listening": "listening/index.html",
    "5:grammar": "grammar/index.html",
    "5:reading": "reading/index.html",
    "5:writing": "writing/index.html",
    "6:speaking": "speaking/index.html",
    "6:reading": "reading/index.html",
    "6:vocabulary": "vocabulary/index.html",
    "6:grammar": "grammar/index.html",
    "6:listening": "listening/index.html",
    "6:writing": "writing/index.html",
    "6:uoe": "uoe/index.html",
    "7:speaking": "speaking/index.html",
    "7:listening": "listening/index.html",
    "7:vocabulary": "vocabulary/index.html",
    "7:grammar": "grammar/index.html",
    "7:writing": "writing/index.html",
    "7:reading": "reading/index.html",
    "7:uoe": "uoe/index.html",
    "8:speaking": "speaking/index.html",
    "8:vocabulary": "vocabulary/index.html",
    "8:reading": "reading/index.html",
    "8:grammar": "grammar/index.html",
    "8:listening": "listening/index.html",
    "8:writing": "writing/index.html",
    "8:uoe": "uoe/index.html",
    "9:speaking": "speaking/index.html",
    "9:vocabulary": "vocabulary/index.html",
    "9:reading": "reading/index.html",
    "9:grammar": "grammar/index.html",
    "9:writing": "writing/index.html",
    "9:listening": "listening/index.html",
    "9:uoe": "uoe/index.html",

    "10:speaking": "speaking/index.html",
    "10:vocabulary": "vocabulary/index.html",
    "10:reading": "reading/index.html",
    "10:grammar": "grammar/index.html",
    "10:writing": "writing/index.html",
    "10:listening": "listening/index.html",
    "10:uoe": "uoe/index.html",
    "11:speaking": "speaking/index.html",
    "11:vocabulary": "vocabulary/index.html",
    "11:reading": "reading/index.html",
    "11:grammar": "grammar/index.html",
    "11:writing": "writing/index.html",
    "11:listening": "listening/index.html",
    "11:uoe": "uoe/index.html",
    "12:speaking": "speaking/index.html",
    "12:vocabulary": "vocabulary/index.html",
    "12:reading": "reading/index.html",
    "12:grammar": "grammar/index.html",
    "12:writing": "writing/index.html",
    "12:listening": "listening/index.html",
    "12:uoe": "uoe/index.html",
  };

  function renderSkills(unitNum) {
    var root = document.getElementById("mb1SkillGrid");
    if (!root || !window.MB1_SKILLS) return;
    root.innerHTML = window.MB1_SKILLS.map(function (sk, i) {
      var href = OPEN[unitNum + ":" + sk.id];
      if (href) {
        return (
          '<a class="mb1-skill-folder is-open" href="' +
          href +
          '" data-mb1-skill="' +
          sk.id +
          '" style="--h:' +
          (155 + i * 7) +
          '">' +
          folderIconHtml() +
          "<h2>" +
          sk.label +
          "</h2><p>" +
          sk.hint +
          '</p><span class="mb1-open-hint">Open &rarr;</span></a>'
        );
      }
      return (
        '<article class="mb1-skill-folder is-soon" data-mb1-skill="' +
        sk.id +
        '" style="--h:' +
        (155 + i * 7) +
        '">' +
        folderIconHtml() +
        "<h2>" +
        sk.label +
        "</h2>" +
        "<p>" +
        sk.hint +
        "</p>" +
        '<span class="mb1-soon-badge">Folder · coming soon</span>' +
        "</article>"
      );
    }).join("");
  }

  function mountFromBody() {
    var body = document.body;
    var unitAttr = body && body.getAttribute("data-mb1-unit");
    var n = unitAttr ? parseInt(unitAttr, 10) : NaN;
    if (!n || !window.MB1_getUnit) return;
    var u = window.MB1_getUnit(n);
    if (!u) return;

    var titleEl = document.getElementById("mb1UnitTitle");
    var themeEl = document.getElementById("mb1ThemeTitle");
    var blurbEl = document.getElementById("mb1ThemeBlurb");
    if (titleEl) titleEl.textContent = "Unit " + u.n;
    if (themeEl) themeEl.textContent = u.title;
    if (blurbEl) blurbEl.textContent = u.blurb;
    document.title = "Mastering B1 Exams — Unit " + u.n + " · " + u.title;

    renderNav(u.n);
    renderSkills(u.n);
  }

  document.addEventListener("DOMContentLoaded", mountFromBody);
})();