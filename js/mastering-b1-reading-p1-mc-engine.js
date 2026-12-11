/**
 * Mastering B1 Exams — Reading Part 1 (short text + A/B/C per item).
 * MB1_READING_P1_MC.mount({ rootId, pack })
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

  function resolvePack(packOrObj) {
    if (packOrObj && packOrObj.items) return packOrObj;
    return null;
  }

  function getPick(root, num) {
    var name = "mb1-rp1-q" + num;
    var el = root.querySelector('input[name="' + name + '"]:checked');
    return el ? String(el.value).toUpperCase() : "";
  }

  function clearMarks(root) {
    root.querySelectorAll(".mb1-rp1-opt").forEach(function (li) {
      li.classList.remove("is-ok", "is-bad");
    });
    root.querySelectorAll(".mb1-rp1-item").forEach(function (art) {
      art.classList.remove("is-checked-wrong");
    });
    var fb = root.querySelector("#mb1Rp1Feedback");
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("show");
    }
  }

  function mount(opts) {
    opts = opts || {};
    var pack = resolvePack(opts.pack);
    var root = D.getElementById(opts.rootId || "mb1-rp1-root");
    if (!pack || !root) return;

    var html = '<div class="mb1-rp1-items">';
    pack.items.forEach(function (item) {
      var num = item.num;
      var prompt = item.prompt ? '<p class="mb1-rp1-prompt">' + item.prompt + "</p>" : "";
      var optsHtml = (item.choices || [])
        .map(function (ch) {
          var letter = String(ch.letter).toUpperCase();
          var id = "mb1-rp1-" + num + letter;
          return (
            '<li class="mb1-rp1-opt" data-q="' +
            esc(String(num)) +
            '" data-letter="' +
            esc(letter) +
            '">' +
            '<input type="radio" name="mb1-rp1-q' +
            num +
            '" id="' +
            id +
            '" value="' +
            esc(letter) +
            '" />' +
            '<label for="' +
            id +
            '"><span class="mb1-rp1-letter">' +
            esc(letter) +
            "</span> " +
            esc(ch.text) +
            "</label></li>"
          );
        })
        .join("");

      html +=
        '<article class="mb1-rp1-item" data-num="' +
        esc(String(num)) +
        '">' +
        '<div class="mb1-rp1-split">' +
        '<div class="mb1-rp1-stimulus" aria-label="Text ' +
        num +
        '">' +
        item.stimulusHtml +
        "</div>" +
        '<div class="mb1-rp1-answer">' +
        prompt +
        '<ul class="mb1-rp1-opts">' +
        optsHtml +
        "</ul>" +
        "</div></div></article>";
    });
    html += "</div>";

    html +=
      '<div class="mb1-rp1-actions">' +
      '<button type="button" class="mb1-rp1-btn-check" id="mb1Rp1Check">Check answers</button>' +
      '<button type="button" class="mb1-rp1-btn-reset" id="mb1Rp1Reset">Clear</button>' +
      "</div>" +
      '<p class="mb1-rp1-feedback" id="mb1Rp1Feedback" role="status" aria-live="polite"></p>';

    root.innerHTML = html;

    root.querySelectorAll('input[type="radio"]').forEach(function (radio) {
      radio.addEventListener("change", function () {
        var li = radio.closest(".mb1-rp1-opt");
        var art = radio.closest(".mb1-rp1-item");
        if (li) {
          li.classList.remove("is-ok", "is-bad");
        }
        if (art) art.classList.remove("is-checked-wrong");
        var fb = root.querySelector("#mb1Rp1Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    });

    var btnCheck = root.querySelector("#mb1Rp1Check");
    var btnReset = root.querySelector("#mb1Rp1Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var correct = 0;
        var total = pack.items.length;
        var unanswered = 0;

        pack.items.forEach(function (item) {
          var pick = getPick(root, item.num);
          var key = String(item.key).toUpperCase();
          var art = root.querySelector('.mb1-rp1-item[data-num="' + item.num + '"]');
          if (!pick) {
            unanswered += 1;
            if (art) art.classList.add("is-checked-wrong");
            return;
          }
          var ok = pick === key;
          if (ok) correct += 1;
          else if (art) art.classList.add("is-checked-wrong");

          art.querySelectorAll(".mb1-rp1-opt").forEach(function (li) {
            var letter = li.getAttribute("data-letter");
            li.classList.remove("is-ok", "is-bad");
            if (letter === key) li.classList.add("is-ok");
            else if (letter === pick) li.classList.add("is-bad");
          });
        });

        var fb = root.querySelector("#mb1Rp1Feedback");
        if (fb) {
          var msg = correct + " / " + total + " correct.";
          if (unanswered) msg += " Answer all questions.";
          fb.textContent = msg;
          fb.classList.add("show");
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        root.querySelectorAll('input[type="radio"]').forEach(function (r) {
          r.checked = false;
        });
        clearMarks(root);
      });
    }

    if (pack.carousel && W.MB1_READING_P1_CAROUSEL) {
      W.MB1_READING_P1_CAROUSEL.wire({
        rootId: opts.rootId || "mb1-rp1-root",
        labelMode: pack.carouselLabelMode || "number",
      });
    }
  }

  W.MB1_READING_P1_MC = { mount: mount };
})(window, document);