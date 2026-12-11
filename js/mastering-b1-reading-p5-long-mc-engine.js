/**
 * Mastering B1 — Reading long text + multiple choice (A–D), one passage.
 * MB1_READING_P5_MC.mount({ rootId, pack })
 */
(function (W, D) {
  "use strict";

  /** Decode coursebook entities (&rsquo; etc.) then escape for safe HTML text nodes. */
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

  function getPick(root, num) {
    var el = root.querySelector('input[name="mb1-rp5-q' + num + '"]:checked');
    return el ? String(el.value).toUpperCase() : "";
  }

  function mount(opts) {
    opts = opts || {};
    var pack = opts.pack;
    var root = D.getElementById(opts.rootId || "mb1-rp5-root");
    if (!pack || !root || !pack.questions) return;

    var passage =
      '<div class="mb1-rp5-passage">' +
      (pack.passageTitle ? "<h2>" + pack.passageTitle + "</h2>" : "") +
      (pack.passageDeck ? '<p class="mb1-rp5-deck">' + pack.passageDeck + "</p>" : "") +
      '<div class="mb1-rp5-body">' +
      (pack.passageHtml || "") +
      "</div></div>";

    var qHtml = '<div class="mb1-rp5-questions">';
    pack.questions.forEach(function (q) {
      qHtml += '<article class="mb1-rp5-q" data-q="' + q.num + '">';
      qHtml +=
        '<p class="mb1-rp5-prompt"><span class="mb1-rp5-num">' +
        q.num +
        "</span> " +
        esc(q.prompt) +
        "</p>";
      qHtml += '<ul class="mb1-rp5-opts" role="radiogroup" aria-label="Question ' + q.num + '">';
      (q.options || []).forEach(function (opt) {
        var letter = String(opt.letter).toUpperCase();
        var id = "mb1-rp5-" + q.num + letter;
        qHtml +=
          '<li class="mb1-rp5-opt" data-letter="' +
          esc(letter) +
          '">' +
          '<input type="radio" name="mb1-rp5-q' +
          q.num +
          '" id="' +
          id +
          '" value="' +
          esc(letter) +
          '" />' +
          '<label for="' +
          id +
          '"><span class="mb1-rp5-letter">' +
          esc(letter) +
          "</span> " +
          esc(opt.text) +
          "</label></li>";
      });
      qHtml += "</ul></article>";
    });
    qHtml += "</div>";

    root.innerHTML =
      '<div class="mb1-rp5-layout">' +
      passage +
      qHtml +
      "</div>" +
      '<div class="mb1-rp5-actions">' +
      '<button type="button" class="mb1-rp5-btn-check" id="mb1Rp5Check">Check answers</button>' +
      '<button type="button" class="mb1-rp5-btn-reset" id="mb1Rp5Reset">Clear</button>' +
      "</div>" +
      '<p class="mb1-rp5-feedback" id="mb1Rp5Feedback" role="status" aria-live="polite"></p>';

    root.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var art = radio.closest(".mb1-rp5-q");
        if (art) {
          art.querySelectorAll(".mb1-rp5-opt").forEach(function (o) {
            o.classList.remove("is-ok", "is-bad");
          });
        }
        var fb = root.querySelector("#mb1Rp5Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    });

    var btnCheck = root.querySelector("#mb1Rp5Check");
    var btnReset = root.querySelector("#mb1Rp5Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        var pending = 0;
        var scored = 0;
        pack.questions.forEach(function (q) {
          var key = q.key ? String(q.key).toUpperCase() : "";
          if (!key) {
            pending += 1;
            return;
          }
          scored += 1;
          var pick = getPick(root, q.num);
          var good = pick === key;
          if (good) ok += 1;
          var art = root.querySelector('.mb1-rp5-q[data-q="' + q.num + '"]');
          if (!art) return;
          art.querySelectorAll(".mb1-rp5-opt").forEach(function (opt) {
            var letter = opt.getAttribute("data-letter");
            opt.classList.remove("is-ok", "is-bad");
            if (letter === key) opt.classList.add("is-ok");
            else if (letter === pick && pick) opt.classList.add("is-bad");
          });
        });
        var fb = root.querySelector("#mb1Rp5Feedback");
        if (!fb) return;
        var msg = "";
        if (scored) {
          msg = ok + " / " + scored + " correct";
          if (pending) msg += " \u00b7 " + pending + " without key";
        } else {
          msg = "Answer keys not loaded yet.";
        }
        if (!pack.questions.every(function (q) {
          return getPick(root, q.num);
        })) {
          msg += " Choose A, B, C or D for every question.";
        }
        fb.textContent = msg;
        fb.classList.add("show");
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        root.querySelectorAll('input[type="radio"]').forEach(function (r) {
          r.checked = false;
        });
        root.querySelectorAll(".mb1-rp5-opt").forEach(function (o) {
          o.classList.remove("is-ok", "is-bad");
        });
        var fb = root.querySelector("#mb1Rp5Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }
  }

  W.MB1_READING_P5_MC = { mount: mount };
})(window, document);