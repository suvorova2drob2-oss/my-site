/**
 * Mastering B1 — Use of English Part 1 (passage + A–D per gap).
 * MB1_UOE_P1_MC.mount({ rootId, pack })
 */
(function (W, D) {
  "use strict";

  function optionWord(o) {
    return o.word != null ? o.word : o.text != null ? o.text : "";
  }

  function gapSelectHtml(num, options, lettersOnly) {
    var opts =
      '<option value="">—</option>' +
      (options || [])
        .map(function (o) {
          var label = lettersOnly
            ? o.letter
            : o.letter + " " + optionWord(o);
          return (
            '<option value="' +
            o.letter +
            '">' +
            label +
            "</option>"
          );
        })
        .join("");
    return (
      '<span class="mb1-uoe-gap-wrap" data-gap="' +
      num +
      '">' +
      '<select class="mb1-uoe-gap" id="mb1-uoe-g' +
      num +
      '" aria-label="Gap ' +
      num +
      '">' +
      opts +
      "</select>" +
      "</span>"
    );
  }

  function fillPassage(html, gaps, lettersOnly) {
    var out = String(html || "");
    (gaps || []).forEach(function (g) {
      var re = new RegExp("\\{\\{" + g.num + "\\}\\}", "g");
      out = out.replace(re, gapSelectHtml(g.num, g.options, lettersOnly));
    });
    return out;
  }

  function bankHtml(gaps) {
    var rows = (gaps || [])
      .map(function (g) {
        var cells = g.options
          .map(function (o) {
            return (
              '<span class="mb1-uoe-bank-cell"><span class="mb1-uoe-bank-l">' +
              o.letter +
              "</span> " +
              optionWord(o) +
              "</span>"
            );
          })
          .join("");
        return (
          '<div class="mb1-uoe-bank-row"><span class="mb1-uoe-bank-n">' +
          g.num +
          "</span>" +
          cells +
          "</div>"
        );
      })
      .join("");
    return '<div class="mb1-uoe-bank" aria-label="Word bank">' + rows + "</div>";
  }

  function getPick(root, num) {
    var sel = root.querySelector("#mb1-uoe-g" + num);
    return sel && sel.value ? String(sel.value).toUpperCase() : "";
  }

  function mount(opts) {
    opts = opts || {};
    var pack = opts.pack;
    var root = D.getElementById(opts.rootId || "mb1-uoe-p1-root");
    if (!pack || !root) return;

    var passageBody = pack.passage || pack.passageHtml || "";
    var gaps = pack.gaps || [];
    if (!passageBody || !gaps.length) {
      root.innerHTML =
        '<p class="mb1-uoe-mount-err" role="alert">This task is missing passage text or gaps in its data file.</p>';
      return;
    }

    var lettersOnly = pack.gapSelectLettersOnly === true;
    var banner =
      pack.showTitleBanner === false
        ? ""
        : '<header class="mb1-uoe-title-banner' +
          (pack.bannerClass ? " " + pack.bannerClass : "") +
          '">' +
          (pack.title || "") +
          "</header>";
    var passageBlock =
      '<div class="mb1-uoe-passage">' +
      fillPassage(passageBody, gaps, lettersOnly) +
      "</div>";
    var bankBlock = bankHtml(gaps);
    var bodyBlock = lettersOnly
      ? '<div class="mb1-uoe-p1-split is-gap-letters">' +
        passageBlock +
        bankBlock +
        "</div>"
      : passageBlock + bankBlock;
    var html =
      banner +
      bodyBlock +
      '<div class="mb1-uoe-p1-actions">' +
      '<button type="button" class="mb1-uoe-btn-check" id="mb1UoeP1Check">Check answers</button>' +
      '<button type="button" class="mb1-uoe-btn-reset" id="mb1UoeP1Reset">Clear</button>' +
      "</div>" +
      '<p class="mb1-uoe-p1-feedback" id="mb1UoeP1Feedback" role="status" aria-live="polite"></p>';

    root.innerHTML = html;

    root.querySelectorAll(".mb1-uoe-gap").forEach(function (sel) {
      sel.addEventListener("change", function () {
        var wrap = sel.closest(".mb1-uoe-gap-wrap");
        if (wrap) wrap.classList.remove("is-ok", "is-bad");
        var fb = root.querySelector("#mb1UoeP1Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    });

    var btnCheck = root.querySelector("#mb1UoeP1Check");
    var btnReset = root.querySelector("#mb1UoeP1Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        (pack.gaps || []).forEach(function (g) {
          var key = String(g.key || "").toUpperCase();
          var pick = getPick(root, g.num);
          var wrap = root.querySelector('.mb1-uoe-gap-wrap[data-gap="' + g.num + '"]');
          var good = pick === key;
          if (good) ok++;
          if (wrap) {
            wrap.classList.toggle("is-ok", good && pick);
            wrap.classList.toggle("is-bad", pick && !good);
          }
        });
        var fb = root.querySelector("#mb1UoeP1Feedback");
        if (fb) {
          var all = (pack.gaps || []).every(function (g) {
            return getPick(root, g.num);
          });
          fb.textContent =
            ok +
            " / " +
            (pack.gaps || []).length +
            " correct" +
            (ok === pack.gaps.length ? " \u2713" : "") +
            (all ? "" : " \u00b7 Fill every gap.");
          fb.classList.add("show");
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        root.querySelectorAll(".mb1-uoe-gap").forEach(function (s) {
          s.value = "";
        });
        root.querySelectorAll(".mb1-uoe-gap-wrap").forEach(function (w) {
          w.classList.remove("is-ok", "is-bad");
        });
        var fb = root.querySelector("#mb1UoeP1Feedback");
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }
  }

  W.MB1_UOE_P1_MC = { mount: mount };
})(window, document);