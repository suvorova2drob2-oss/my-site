/**
 * Mastering C1 · Unit 2 · Pronunciation — /tʃ/, /dʒ/, /ʃ/, /ʒ/
 */
(function (D) {
  "use strict";

  var TRACK_23 =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_SB_Track%202.3.mp3";

  var audio = D.getElementById("mc1-u2-track-audio");
  if (audio && !audio.getAttribute("src")) {
    audio.src = TRACK_23;
  }

  /** word -> columns that are correct (ch, j, sh, zh) */
  var SOUND_KEY = {
    detached: ["ch"],
    suggestions: ["ch", "j"],
    research: ["ch"],
    change: ["ch", "j"],
    range: ["j"],
    knowledge: ["j"],
    socialise: ["sh"],
    issues: ["sh"],
    shopping: ["sh"],
    usually: ["zh"],
    decisions: ["zh"],
    pleasure: ["zh"],
    challenge: ["ch"],
    cheeky: ["ch"],
    pushchair: ["ch", "sh"],
    generous: ["j"],
    major: ["j"],
    impartial: ["sh"],
    patience: ["sh"],
    population: ["sh"],
    russian: ["sh"],
    social: ["sh"],
    special: ["sh"],
    occasionally: ["zh"]
  };

  var EX2_WORDS = [
    "change",
    "decisions",
    "detached",
    "issues",
    "knowledge",
    "pleasure",
    "range",
    "research",
    "shopping",
    "socialise",
    "suggestions",
    "usually"
  ];

  var EX6_WORDS = [
    "challenge",
    "cheeky",
    "generous",
    "impartial",
    "major",
    "occasionally",
    "patience",
    "population",
    "pushchair",
    "Russian",
    "social",
    "special"
  ];

  function mountEx4() {
    var root = D.getElementById("mc1-u2-pro-ex4");
    if (!root) return;
    var body = root.querySelector("[data-sound-body]");
    var fb = root.querySelector(".gr-feedback");
    var allWords = EX2_WORDS.concat(EX6_WORDS);

    allWords.forEach(function (w) {
      var tr = D.createElement("tr");
      tr.setAttribute("data-word", w.toLowerCase());
      var tdWord = D.createElement("td");
      tdWord.textContent = w;
      tr.appendChild(tdWord);
      ["ch", "j", "sh", "zh"].forEach(function (col) {
        var td = D.createElement("td");
        var lab = D.createElement("label");
        lab.className = "mc1-sound-pick";
        var cb = D.createElement("input");
        cb.type = "checkbox";
        cb.setAttribute("data-col", col);
        cb.setAttribute("aria-label", w + " " + col);
        lab.appendChild(cb);
        td.appendChild(lab);
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var rows = [].slice.call(body.querySelectorAll("tr[data-word]"));
      rows.forEach(function (tr) {
        var key = SOUND_KEY[tr.getAttribute("data-word")];
        if (!key) return;
        var picked = [];
        tr.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
          if (cb.checked) picked.push(cb.getAttribute("data-col"));
        });
        picked.sort();
        var expect = key.slice().sort();
        var good =
          picked.length === expect.length &&
          picked.every(function (c, i) {
            return c === expect[i];
          });
        tr.classList.toggle("is-ok", good);
        tr.classList.toggle("is-bad", !good && picked.length > 0);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === rows.length
            ? "All " + rows.length + " words classified \u2713"
            : ok + " / " + rows.length + " fully correct (some words belong in two columns)";
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      body.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
        cb.checked = false;
      });
      body.querySelectorAll("tr").forEach(function (tr) {
        tr.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  D.addEventListener("DOMContentLoaded", function () {
    mountEx4();
  });
})(document);