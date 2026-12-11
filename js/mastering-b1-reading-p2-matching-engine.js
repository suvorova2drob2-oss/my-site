/**
 * Mastering B1 — Reading Part 2 matching (5 people → 8 texts A–H).
 * MB1_READING_P2_MATCH.mount({ rootId, pack })
 */
(function (W, D) {
  "use strict";

  var LETTERS = "ABCDEFGH".split("");

  function personId(person) {
    if (person.id != null && person.id !== "") return String(person.id);
    if (person.num != null && person.num !== "") return String(person.num);
    return "";
  }

  function esc(s) {
    var t = String(s || "");
    if (t.indexOf("&") !== -1) {
      var el = D.createElement("textarea");
      el.innerHTML = t;
      t = el.value;
    }
    return t
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function mount(opts) {
    opts = opts || {};
    var pack = opts.pack;
    var root = D.getElementById(opts.rootId || "mb1-rp2-root");
    if (!pack || !root) return;

    var letters = LETTERS.slice(0, (pack.passages || []).length);

    var textsHtml = '<div class="mb1-rp2-texts">';
    (pack.passages || []).forEach(function (p) {
      textsHtml +=
        '<article class="mb1-rp2-passage" id="mb1-rp2-pass-' +
        esc(p.letter) +
        '">' +
        '<header class="mb1-rp2-pass-head"><span class="mb1-rp2-pass-letter">' +
        esc(p.letter) +
        "</span> " +
        '<span class="mb1-rp2-pass-name">' +
        esc(p.name) +
        "</span></header>" +
        '<div class="mb1-rp2-pass-body">' +
        p.body +
        "</div></article>";
    });
    textsHtml += "</div>";

    var railHtml = '<aside class="mb1-rp2-rail" aria-label="Match people to websites">';
    (pack.people || []).forEach(function (person) {
      var pid = personId(person);
      railHtml +=
        '<div class="mb1-rp2-person" data-pid="' +
        esc(pid) +
        '">' +
        '<div class="mb1-rp2-person-num">' +
        esc(pid) +
        "</div>" +
        '<div class="mb1-rp2-person-inner">' +
        (person.name ? '<div class="mb1-rp2-person-name">' + esc(person.name) + "</div>" : "") +
        '<p class="mb1-rp2-person-text">' +
        person.text +
        "</p>" +
        '<div class="mb1-rp2-letters" role="group" aria-label="Home for person ' +
        esc(pid) +
        '">';
      letters.forEach(function (L) {
        railHtml +=
          '<button type="button" class="mb1-rp2-letter" data-letter="' +
          L +
          '" data-pid="' +
          esc(pid) +
          '">' +
          L +
          "</button>";
      });
      railHtml +=
        "</div>" +
        '<div class="mb1-rp2-why" hidden></div>' +
        "</div></div>";
    });
    railHtml += "</aside>";

    root.innerHTML =
      '<div class="mb1-rp2-layout">' +
      textsHtml +
      railHtml +
      "</div>" +
      '<div class="mb1-rp2-actions">' +
      '<button type="button" class="mb1-rp2-btn-check" id="mb1Rp2Check">Check answers</button>' +
      '<button type="button" class="mb1-rp2-btn-reset" id="mb1Rp2Reset">Clear</button>' +
      "</div>" +
      '<p class="mb1-rp2-feedback" id="mb1Rp2Feedback" role="status" aria-live="polite"></p>';

    var answers = {};

    function setPersonLetters(pid, chosen) {
      var row = root.querySelector('.mb1-rp2-person[data-pid="' + pid + '"]');
      if (!row) return;
      row.querySelectorAll(".mb1-rp2-letter").forEach(function (btn) {
        btn.classList.toggle("is-on", btn.getAttribute("data-letter") === chosen);
      });
    }

    root.querySelectorAll(".mb1-rp2-letter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pid = btn.getAttribute("data-pid");
        var L = btn.getAttribute("data-letter");
        if (answers[pid] === L) {
          delete answers[pid];
          setPersonLetters(pid, "");
        } else {
          answers[pid] = L;
          setPersonLetters(pid, L);
        }
        var row = root.querySelector('.mb1-rp2-person[data-pid="' + pid + '"]');
        if (row) {
          row.classList.remove("is-ok-row", "is-bad-row");
          var why = row.querySelector(".mb1-rp2-why");
          if (why) {
            why.hidden = true;
            why.textContent = "";
          }
        }
        var fb = root.querySelector("#mb1Rp2Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    });

    var btnCheck = root.querySelector("#mb1Rp2Check");
    var btnReset = root.querySelector("#mb1Rp2Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        var total = (pack.people || []).length;
        (pack.people || []).forEach(function (person) {
          var pid = personId(person);
          var pick = answers[pid] || "";
          var key = String(person.key || "").toUpperCase();
          var good = pick === key;
          if (good) ok++;
          var row = root.querySelector('.mb1-rp2-person[data-pid="' + pid + '"]');
          if (!row) return;
          row.classList.toggle("is-ok-row", good && pick);
          row.classList.toggle("is-bad-row", pick && !good);
          row.querySelectorAll(".mb1-rp2-letter").forEach(function (b) {
            var letter = b.getAttribute("data-letter");
            b.classList.remove("is-ok", "is-bad");
            if (letter === key) b.classList.add("is-ok");
            else if (letter === pick && pick) b.classList.add("is-bad");
          });
          var why = row.querySelector(".mb1-rp2-why");
          var ex = (pack.explanations || {})[pid] || (pack.explanations || {})[person.id];
          if (why && ex && pick) {
            why.hidden = false;
            why.textContent =
              (good ? "Correct: " : "Answer " + key + ": ") +
              (ex.quote ? ex.quote : "");
          }
        });
        var fb = root.querySelector("#mb1Rp2Feedback");
        if (fb) {
          var missing = (pack.people || []).some(function (p) {
            return !answers[personId(p)];
          });
          fb.textContent =
            ok +
            " / " +
            total +
            " correct" +
            (ok === total ? " \u2713" : "") +
            (missing ? " \u00b7 Match all five people." : "");
          fb.classList.add("show");
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        answers = {};
        root.querySelectorAll(".mb1-rp2-person").forEach(function (row) {
          row.classList.remove("is-ok-row", "is-bad-row");
          row.querySelectorAll(".mb1-rp2-letter").forEach(function (b) {
            b.classList.remove("is-on", "is-ok", "is-bad");
          });
          var why = row.querySelector(".mb1-rp2-why");
          if (why) {
            why.hidden = true;
            why.textContent = "";
          }
        });
        var fb = root.querySelector("#mb1Rp2Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }
  }

  W.MB1_READING_P2_MATCH = { mount: mount };
})(window, document);