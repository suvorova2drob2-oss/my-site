/**
 * Mastering B1 — Listening Part 3 gap fill (ordered notes).
 * MB1_LISTENING_P3.mount({ rootId, pack })
 */
(function (W, D) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2019']/g, "'")
      .replace(/\s+/g, " ");
  }

  function isGapRow(g) {
    return g && g.kind !== "note" && g.num != null;
  }

  function hasKeys(gaps) {
    return (gaps || []).some(function (g) {
      return isGapRow(g) && Array.isArray(g.answers) && g.answers.length;
    });
  }

  function allGaps(pack) {
    if (pack.sections && pack.sections.length) {
      var merged = [];
      pack.sections.forEach(function (sec) {
        (sec.gaps || []).forEach(function (g) {
          if (isGapRow(g)) merged.push(g);
        });
      });
      return merged;
    }
    return (pack.gaps || []).filter(isGapRow);
  }

  function noteRowHtml(g) {
    return (
      '<li class="mb1-lp3-note">' + (g.html || g.text || "") + "</li>"
    );
  }

  function rowHtml(g) {
    if (g.kind === "note") return noteRowHtml(g);
    return gapRowHtml(g);
  }

  function gapRowHtml(g) {
    var suffix = g.suffix || "";
    var prompt = g.prompt || g.label || "";
    return (
      '<li class="mb1-lp3-row">' +
      '<span class="mb1-lp3-n">' +
      g.num +
      "</span>" +
      '<span class="mb1-lp3-line">' +
      prompt +
      ' <input class="gap mb1-lp3-gap" data-gap="' +
      g.num +
      '" autocomplete="off" spellcheck="false" aria-label="Gap ' +
      g.num +
      '" />' +
      suffix +
      "</span>" +
      "</li>"
    );
  }

  function mount(opts) {
    opts = opts || {};
    var pack = opts.pack;
    var root = D.getElementById(opts.rootId || "mb1-lp3-root");
    if (!pack || !root) return;

    var gaps = allGaps(pack);
    var rows = "";
    if (pack.sections && pack.sections.length) {
      pack.sections.forEach(function (sec) {
        rows +=
          '<li class="mb1-lp3-section-head" aria-hidden="true">' +
          sec.heading +
          "</li>";
        (sec.gaps || []).forEach(function (g) {
          rows += rowHtml(g);
        });
      });
    } else {
      rows = (pack.gaps || []).map(rowHtml).join("");
    }

    var bannerPart = "";
    if (pack.showLp3Banner !== false) {
      var bannerBg = pack.bannerImage
        ? "background-image:linear-gradient(rgba(18,48,28,0.55),rgba(18,48,28,0.75)),url('" +
          pack.bannerImage +
          "');"
        : "background-image:linear-gradient(135deg,#2d5a40 0%,#1a3020 100%);";
      var bannerLabel = pack.title || "Listening notes";
      var bannerInner =
        pack.bannerImage && pack.bannerOverlayTitle !== true
          ? '<span class="sr-only">' + bannerLabel + "</span>"
          : bannerLabel;
      bannerPart =
        '<header class="mb1-lp3-banner' +
        (pack.bannerImage ? " mb1-lp3-banner--photo" : "") +
        '" style="' +
        bannerBg +
        '">' +
        bannerInner +
        "</header>";
    }
    root.innerHTML =
      bannerPart +
      '<ol class="mb1-lp3-list">' +
      rows +
      "</ol>" +
      '<div class="gr-btn-row">' +
      '<button type="button" class="mb1-lp3-btn-check" id="mb1Lp3Check">Check answers</button>' +
      '<button type="button" class="mb1-lp3-btn-reset" id="mb1Lp3Reset">Clear</button>' +
      "</div>" +
      '<p class="gap-feedback" id="mb1Lp3Fb" role="status" aria-live="polite"></p>';

    var keyed = hasKeys(gaps);
    var keyMap = {};
    gaps.forEach(function (g) {
      if (Array.isArray(g.answers) && g.answers.length) {
        keyMap[g.num] = g.answers.map(norm);
      }
    });

    function clearMarks() {
      root.querySelectorAll(".mb1-lp3-gap").forEach(function (inp) {
        inp.classList.remove("is-ok", "is-bad");
      });
      var fb = root.querySelector("#mb1Lp3Fb");
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    root.querySelectorAll(".mb1-lp3-gap").forEach(function (inp) {
      inp.addEventListener("input", function () {
        inp.classList.remove("is-ok", "is-bad");
      });
    });

    var btnCheck = root.querySelector("#mb1Lp3Check");
    var btnReset = root.querySelector("#mb1Lp3Reset");

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var fb = root.querySelector("#mb1Lp3Fb");
        if (!keyed) {
          var filled = 0;
          root.querySelectorAll(".mb1-lp3-gap").forEach(function (inp) {
            if (norm(inp.value)) filled++;
          });
          if (fb) {
            fb.textContent =
              filled +
              " / " +
              gaps.length +
              " gaps filled · answer key will be added when audio is ready.";
            fb.classList.add("show");
          }
          return;
        }
        var ok = 0;
        gaps.forEach(function (g) {
          var inp = root.querySelector('.mb1-lp3-gap[data-gap="' + g.num + '"]');
          if (!inp) return;
          var allowed = keyMap[g.num] || [];
          var good = allowed.indexOf(norm(inp.value)) !== -1;
          inp.classList.toggle("is-ok", good && norm(inp.value));
          inp.classList.toggle("is-bad", norm(inp.value) && !good);
          if (good) ok++;
        });
        if (fb) {
          fb.textContent =
            ok +
            " / " +
            gaps.length +
            " correct" +
            (ok === gaps.length ? " \u2713" : "");
          fb.classList.add("show");
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        root.querySelectorAll(".mb1-lp3-gap").forEach(function (inp) {
          inp.value = "";
        });
        clearMarks();
      });
    }
  }

  W.MB1_LISTENING_P3 = { mount: mount };
})(window, document);