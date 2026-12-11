/**
 * Mastering B1 — Listening Part 1 picture multiple choice (A/B/C per question).
 * MB1_LISTENING_P1_PIC.mount({ rootId, pack })
 */
(function (W, D) {
  "use strict";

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
    var name = "mb1-lp1-q" + num;
    var el = root.querySelector('input[name="' + name + '"]:checked');
    return el ? String(el.value).toUpperCase() : "";
  }

  function mount(opts) {
    opts = opts || {};
    var pack = opts.pack;
    var root = D.getElementById(opts.rootId || "mb1-lp1-root");
    if (!pack || !root || !pack.questions) return;

    var html = "";
    pack.questions.forEach(function (q) {
      html += '<article class="mb1-lp1-q" data-q="' + q.num + '">';
      html += '<p class="mb1-lp1-prompt"><span class="mb1-lp1-num">' + q.num + "</span> " + esc(q.prompt) + "</p>";
      html += '<div class="mb1-lp1-opts" role="radiogroup" aria-label="Question ' + q.num + '">';
      (q.options || []).forEach(function (opt) {
        var id = "mb1-lp1-" + q.num + opt.letter;
        var img = opt.img
          ? '<img class="mb1-lp1-img" src="' +
            esc(opt.img) +
            '" alt="' +
            esc(opt.label) +
            '" loading="lazy" decoding="async" ' +
            'onload="this.classList.remove(\'is-missing\');if(this.nextElementSibling)this.nextElementSibling.classList.remove(\'is-show\');" ' +
            'onerror="this.classList.add(\'is-missing\');if(this.nextElementSibling)this.nextElementSibling.classList.add(\'is-show\');" />' +
            '<span class="mb1-lp1-img-fallback" aria-hidden="true">' +
            esc(opt.label) +
            "</span>"
          : '<span class="mb1-lp1-img-fallback is-show">' + esc(opt.label) + "</span>";
        html +=
          '<label class="mb1-lp1-opt" data-letter="' +
          esc(opt.letter) +
          '">' +
          '<input type="radio" name="mb1-lp1-q' +
          q.num +
          '" id="' +
          id +
          '" value="' +
          esc(opt.letter) +
          '" />' +
          '<span class="mb1-lp1-letter">' +
          esc(opt.letter) +
          "</span>" +
          '<span class="mb1-lp1-visual">' +
          img +
          "</span>" +
          '<span class="mb1-lp1-cap sr-only">' +
          esc(opt.label) +
          "</span>" +
          "</label>";
      });
      html += "</div></article>";
    });

    html +=
      '<div class="mb1-lp1-actions">' +
      '<button type="button" class="mb1-lp1-btn-check" id="mb1Lp1Check">Check answers</button>' +
      '<button type="button" class="mb1-lp1-btn-reset" id="mb1Lp1Reset">Clear</button>' +
      "</div>" +
      '<p class="mb1-lp1-feedback" id="mb1Lp1Feedback" role="status" aria-live="polite"></p>';

    root.innerHTML = html;

    root.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var art = radio.closest(".mb1-lp1-q");
        if (art) art.querySelectorAll(".mb1-lp1-opt").forEach(function (o) {
          o.classList.remove("is-ok", "is-bad");
        });
        var fb = root.querySelector("#mb1Lp1Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    });

    var btnCheck = root.querySelector("#mb1Lp1Check");
    var btnReset = root.querySelector("#mb1Lp1Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var scored = 0;
        var ok = 0;
        var pending = 0;
        pack.questions.forEach(function (q) {
          var pick = getPick(root, q.num);
          var art = root.querySelector('.mb1-lp1-q[data-q="' + q.num + '"]');
          var key = q.key ? String(q.key).toUpperCase() : "";
          if (!key) {
            pending += 1;
            return;
          }
          scored += 1;
          var good = pick === key;
          if (good) ok += 1;
          if (!art) return;
          art.querySelectorAll(".mb1-lp1-opt").forEach(function (opt) {
            var letter = opt.getAttribute("data-letter");
            opt.classList.remove("is-ok", "is-bad");
            if (letter === key) opt.classList.add("is-ok");
            else if (letter === pick && pick) opt.classList.add("is-bad");
          });
        });
        var fb = root.querySelector("#mb1Lp1Feedback");
        if (!fb) return;
        var msg = "";
        if (scored) {
          msg = ok + " / " + scored + " scored correct";
          if (scored < pack.questions.length) {
            msg += " \u00b7 " + pending + " question(s) waiting for official key";
          }
        } else {
          msg = "Official keys not loaded yet \u2014 keep practising with the audio.";
        }
        var allAnswered = pack.questions.every(function (q) {
          return getPick(root, q.num);
        });
        if (!allAnswered) msg += " \u00b7 Answer all questions.";
        fb.textContent = msg;
        fb.classList.add("show");
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        root.querySelectorAll('input[type="radio"]').forEach(function (r) {
          r.checked = false;
        });
        root.querySelectorAll(".mb1-lp1-opt").forEach(function (o) {
          o.classList.remove("is-ok", "is-bad");
        });
        var fb = root.querySelector("#mb1Lp1Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }
  }

  W.MB1_LISTENING_P1_PIC = { mount: mount };
})(window, document);