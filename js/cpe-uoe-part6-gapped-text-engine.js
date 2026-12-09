/**
 * CPE Use of English Part 6 — Gapped text (A–H → gaps 1–7).
 * Optional pack.key (gap 1–7 → A–H). With a key, Check scores; without, Check only verifies seven distinct letters.
 *
 * mount({ rootId, pack })
 */
(function (W) {
  "use strict";

  var COMPACT_LAYOUT_MQ = "(max-width: 1024px)";

  function isCompactLayout() {
    return typeof window !== "undefined" && window.matchMedia(COMPACT_LAYOUT_MQ).matches;
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolvePack(packOrId) {
    if (packOrId && typeof packOrId === "object" && packOrId.fragments) return packOrId;
    var boot = W.__CPE_UOE_PART6_GT__;
    var units = boot && boot.units ? boot.units : [];
    var want = String(packOrId || "");
    var i;
    for (i = 0; i < units.length; i++) {
      if (units[i] && String(units[i].id) === want) return units[i];
    }
    return units[0] || null;
  }

  function gapCount(pack) {
    var n = 0;
    (pack.blocks || []).forEach(function (b) {
      if (b.gap != null) n++;
    });
    return n;
  }

  function normalizeAnswerKey(pack) {
    if (!pack) return null;
    var raw = pack.key != null ? pack.key : pack.answerKey;
    if (!raw) return null;
    var out = {};
    if (Array.isArray(raw)) {
      raw.forEach(function (letter, idx) {
        if (letter == null || letter === "") return;
        out[String(idx + 1)] = String(letter).toUpperCase();
      });
      return Object.keys(out).length ? out : null;
    }
    if (typeof raw === "object") {
      Object.keys(raw).forEach(function (k) {
        if (raw[k] == null || raw[k] === "") return;
        out[String(k)] = String(raw[k]).toUpperCase();
      });
      return Object.keys(out).length ? out : null;
    }
    return null;
  }

  function spareLetterFromKey(keyMap, fragments) {
    if (!keyMap || !fragments || !fragments.length) return "";
    var used = {};
    Object.keys(keyMap).forEach(function (gn) {
      used[keyMap[gn]] = true;
    });
    var spare = "";
    fragments.forEach(function (fr) {
      var L = String(fr.letter || "").toUpperCase();
      if (L && !used[L]) spare = L;
    });
    return spare;
  }

  function renderPassageHtml(pack) {
    var html = "";
    if (pack.passageHead) {
      html += '<p class="cpe-p6-passage-head">' + pack.passageHead + "</p>";
    }
    (pack.blocks || []).forEach(function (b) {
      if (b.gap != null) {
        html +=
          '<button type="button" class="cpe-p6-gap" data-gap="' +
          esc(String(b.gap)) +
          '" aria-label="Gap ' +
          esc(String(b.gap)) +
          '">' +
          esc(String(b.gap)) +
          "</button>";
      } else if (b.html) {
        html += "<p>" + b.html + "</p>";
      }
    });
    if (pack.sourceLine) {
      html += '<p class="cpe-p6-source">' + pack.sourceLine + "</p>";
    }
    return html;
  }

  var BANK_LAYOUT_KEY = "cpeP6BankLayoutV1";

  function readBankLayout() {
    try {
      var raw = localStorage.getItem(BANK_LAYOUT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeBankLayout(layout) {
    try {
      localStorage.setItem(BANK_LAYOUT_KEY, JSON.stringify(layout));
    } catch (e) {}
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function mountBankPanel(opts) {
    var bankCol = opts.bankCol;
    var bankEl = opts.bankEl;
    var fragsEl = opts.fragsEl;
    if (!bankCol || !bankEl || !fragsEl) return;

    var layout = readBankLayout() || {};
    var mode = layout.mode === "dock" ? "dock" : "float";
    var floatW = clamp(Number(layout.w) || 360, 280, 520);
    var floatH = clamp(Number(layout.h) || 440, 280, 720);
    var floatX = Number(layout.x);
    var floatY = Number(layout.y);
    if (!isFinite(floatX) || !isFinite(floatY)) {
      floatX = Math.max(12, window.innerWidth - floatW - 20);
      floatY = 96;
    }

    var head = bankEl.querySelector(".cpe-p6-bank-head");
    if (!head) {
      head = document.createElement("div");
      head.className = "cpe-p6-bank-head";
      head.innerHTML =
        '<div class="cpe-p6-bank-head-main">' +
        '<span class="cpe-p6-bank-drag-handle" title="Drag to move" aria-hidden="true">⠿</span>' +
        "<h2>Paragraphs A&ndash;H</h2>" +
        "</div>" +
        '<div class="cpe-p6-bank-layout" role="group" aria-label="Panel position">' +
        '<button type="button" class="cpe-p6-bank-layout-btn" data-layout="float" title="Floating panel">Float</button>' +
        '<button type="button" class="cpe-p6-bank-layout-btn" data-layout="dock" title="Dock on the right">Dock</button>' +
        "</div>";
      var hint = bankEl.querySelector(".cpe-p6-bank-hint");
      if (hint) bankEl.insertBefore(head, hint);
      else bankEl.insertBefore(head, fragsEl);
    }

    var preview = document.getElementById("cpe-p6-selected-preview");
    if (!preview) {
      preview = document.createElement("div");
      preview.id = "cpe-p6-selected-preview";
      preview.className = "cpe-p6-selected-preview";
      preview.hidden = true;
      preview.innerHTML =
        '<div class="cpe-p6-selected-preview__label">Selected paragraph</div>' +
        '<div class="cpe-p6-selected-preview__body" id="cpe-p6-selected-preview-body"></div>' +
        '<button type="button" class="cpe-p6-selected-preview__close" id="cpe-p6-selected-preview-close" aria-label="Clear selection">Clear</button>';
      document.body.appendChild(preview);
    }
    var previewBody = document.getElementById("cpe-p6-selected-preview-body");
    var previewClose = document.getElementById("cpe-p6-selected-preview-close");

    function applyMode() {
      if (isCompactLayout()) {
        mode = "dock";
      }
      bankCol.classList.toggle("cpe-p6-bank-col--dock", mode === "dock");
      bankCol.classList.toggle("cpe-p6-bank-col--float", mode === "float");
      bankEl.classList.toggle("cpe-p6-bank--floating", mode === "float");
      head.querySelectorAll("[data-layout]").forEach(function (btn) {
        var on = btn.getAttribute("data-layout") === mode;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (mode === "float") {
        bankCol.style.width = floatW + "px";
        bankEl.style.width = "100%";
        bankEl.style.height = floatH + "px";
        bankCol.style.left = floatX + "px";
        bankCol.style.top = floatY + "px";
        document.body.classList.add("cpe-p6-body--bank-float");
      } else {
        bankCol.style.width = "";
        bankCol.style.left = "";
        bankCol.style.top = "";
        bankEl.style.width = "";
        bankEl.style.height = "";
        document.body.classList.remove("cpe-p6-body--bank-float");
      }
      saveLayout();
    }

    function saveLayout() {
      writeBankLayout({
        mode: mode,
        x: floatX,
        y: floatY,
        w: floatW,
        h: floatH,
      });
    }

    head.addEventListener("click", function (e) {
      var layBtn = e.target.closest("[data-layout]");
      if (!layBtn) return;
      mode = layBtn.getAttribute("data-layout") === "dock" ? "dock" : "float";
      applyMode();
    });

    var drag = { on: false, sx: 0, sy: 0, ox: 0, oy: 0 };
    var resize = { on: false, sx: 0, sy: 0, ow: 0, oh: 0 };

    head.addEventListener("pointerdown", function (e) {
      if (mode !== "float") return;
      if (e.target.closest("[data-layout], .cpe-p6-bank-layout-btn, button")) return;
      if (!e.target.closest(".cpe-p6-bank-head-main, .cpe-p6-bank-drag-handle")) return;
      drag.on = true;
      drag.sx = e.clientX;
      drag.sy = e.clientY;
      drag.ox = floatX;
      drag.oy = floatY;
      head.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    head.addEventListener("pointermove", function (e) {
      if (!drag.on || mode !== "float") return;
      floatX = clamp(drag.ox + (e.clientX - drag.sx), 8, window.innerWidth - floatW - 8);
      floatY = clamp(drag.oy + (e.clientY - drag.sy), 8, window.innerHeight - 48);
      bankCol.style.left = floatX + "px";
      bankCol.style.top = floatY + "px";
    });
    head.addEventListener("pointerup", function (e) {
      if (!drag.on) return;
      drag.on = false;
      try {
        head.releasePointerCapture(e.pointerId);
      } catch (err) {}
      saveLayout();
    });
    head.addEventListener("pointercancel", function () {
      drag.on = false;
      saveLayout();
    });

    var resizeHandle = bankEl.querySelector(".cpe-p6-bank-resize");
    if (!resizeHandle) {
      resizeHandle = document.createElement("div");
      resizeHandle.className = "cpe-p6-bank-resize";
      resizeHandle.setAttribute("aria-hidden", "true");
      resizeHandle.title = "Resize";
      bankEl.appendChild(resizeHandle);
    }
    resizeHandle.addEventListener("pointerdown", function (e) {
      if (mode !== "float") return;
      resize.on = true;
      resize.sx = e.clientX;
      resize.sy = e.clientY;
      resize.ow = floatW;
      resize.oh = floatH;
      resizeHandle.setPointerCapture(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });
    resizeHandle.addEventListener("pointermove", function (e) {
      if (!resize.on || mode !== "float") return;
      floatW = clamp(resize.ow + (e.clientX - resize.sx), 280, 520);
      floatH = clamp(resize.oh + (e.clientY - resize.sy), 280, 720);
      bankCol.style.width = floatW + "px";
      bankEl.style.height = floatH + "px";
      floatX = clamp(floatX, 8, window.innerWidth - floatW - 8);
      floatY = clamp(floatY, 8, window.innerHeight - 48);
      bankCol.style.left = floatX + "px";
      bankCol.style.top = floatY + "px";
    });
    resizeHandle.addEventListener("pointerup", function (e) {
      if (!resize.on) return;
      resize.on = false;
      try {
        resizeHandle.releasePointerCapture(e.pointerId);
      } catch (err) {}
      saveLayout();
    });

    window.addEventListener("resize", function () {
      if (mode !== "float") return;
      floatX = clamp(floatX, 8, window.innerWidth - floatW - 8);
      floatY = clamp(floatY, 8, window.innerHeight - 48);
      bankCol.style.left = floatX + "px";
      bankCol.style.top = floatY + "px";
    });

    applyMode();

    return {
      setSelectedPreview: function (letter, htmlText) {
        if (!preview || !previewBody) return;
        if (!letter) {
          preview.hidden = true;
          return;
        }
        preview.hidden = false;
        previewBody.innerHTML =
          '<span class="cpe-p6-frag-letter">' +
          esc(letter) +
          '</span><span class="cpe-p6-frag-text">' +
          (htmlText || "") +
          "</span>";
      },
      previewClose: previewClose,
    };
  }

  function renderFragList(pack, container, compact) {
    if (!container) return;
    container.innerHTML = "";
    (pack.fragments || []).forEach(function (fr) {
      var letter = String(fr.letter).toUpperCase();
      if (compact) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "cpe-p6-dock-chip";
        chip.textContent = letter;
        chip.setAttribute("data-letter", letter);
        container.appendChild(chip);
        return;
      }
      var el = document.createElement("button");
      el.type = "button";
      el.className = "cpe-p6-frag";
      el.setAttribute("data-letter", letter);
      el.innerHTML =
        '<span class="cpe-p6-frag-letter">' +
        esc(letter) +
        '</span><span class="cpe-p6-frag-text">' +
        fr.text +
        "</span>";
      container.appendChild(el);
    });
  }

  /**
   * @param {{ rootId: string, pack: object|string }} opts
   */
  function mount(opts) {
    opts = opts || {};
    var root = document.getElementById(opts.rootId || "cpe-p6-app");
    if (!root) return;

    var U = resolvePack(opts.pack);
    if (!U || !U.fragments || !U.fragments.length) {
      root.innerHTML =
        '<p style="color:#ff7d87">Task data did not load. Refresh the page.</p>';
      return;
    }

    var totalGaps = gapCount(U);
    var answerKey = normalizeAnswerKey(U);
    var spareLetter =
      String(U.spareLetter || U.extraLetter || "").toUpperCase() ||
      spareLetterFromKey(answerKey, U.fragments);
    var answers = {};
    var selectedLetter = null;
    var pendingGap = null;
    var locked = false;
    var reviewMode = false;
    var gradeByGap = {};
    var msgEl = null;

    root.innerHTML =
      '<div class="cpe-p6-workspace" id="cpe-p6-workspace">' +
      '<div class="cpe-p6-passage-col">' +
      '<div id="cpe-p6-review-bar" class="cpe-p6-review-bar" hidden>' +
      "<p><strong>Full text</strong> — read with your paragraphs in place. Use <strong>Change</strong> on any block to edit that gap.</p>" +
      '<button type="button" id="cpe-p6-exit-review" class="cpe-p6-btn cpe-p6-btn--reset">Back to exam mode</button>' +
      "</div>" +
      '<article class="cpe-p6-passage" id="cpe-p6-passage" aria-label="Gapped text"></article>' +
      '<div class="cpe-p6-actions">' +
      '<button type="button" id="cpe-p6-review" class="cpe-p6-btn cpe-p6-btn--review" disabled>Read full text</button>' +
      '<button type="button" id="cpe-p6-check" class="cpe-p6-btn cpe-p6-btn--check">Check</button>' +
      '<button type="button" id="cpe-p6-reset" class="cpe-p6-btn cpe-p6-btn--reset">Clear all</button>' +
      "</div>" +
      '<div id="cpe-p6-msg" class="cpe-p6-msg" hidden aria-live="polite"></div>' +
      "</div>" +
      '<aside class="cpe-p6-bank-col" aria-label="Paragraph bank">' +
      '<div class="cpe-p6-bank" id="cpe-p6-bank">' +
      '<p class="cpe-p6-bank-hint">Tap a paragraph letter, then tap a gap (1&ndash;7). One paragraph is extra.</p>' +
      '<div id="cpe-p6-frags" class="cpe-p6-frags-scroll"></div>' +
      "</div></aside></div>";

    var passageEl = document.getElementById("cpe-p6-passage");
    var fragsEl = document.getElementById("cpe-p6-frags");
    var bankCol = root.querySelector(".cpe-p6-bank-col");
    var bankEl = document.getElementById("cpe-p6-bank");
    var dockFrags = document.getElementById("cpe-p6-dock-chips");
    var dockStatus = document.getElementById("cpe-p6-dock-status");
    var fragTextByLetter = {};
    (U.fragments || []).forEach(function (fr) {
      fragTextByLetter[String(fr.letter).toUpperCase()] = fr.text;
    });

    var workspaceEl = document.getElementById("cpe-p6-workspace");
    var reviewBar = document.getElementById("cpe-p6-review-bar");
    var reviewBtn = document.getElementById("cpe-p6-review");
    var exitReviewBtn = document.getElementById("cpe-p6-exit-review");

    var bankUi = mountBankPanel({ bankCol: bankCol, bankEl: bankEl, fragsEl: fragsEl });

    if (!document.getElementById("cpe-p6-mobile-sheet")) {
      var sheet = document.createElement("div");
      sheet.id = "cpe-p6-mobile-sheet";
      sheet.className = "cpe-p6-mobile-sheet";
      sheet.hidden = true;
      sheet.innerHTML =
        '<div class="cpe-p6-mobile-sheet__panel" role="dialog" aria-modal="true" aria-label="Paragraph text">' +
        '<div class="cpe-p6-mobile-sheet__head">' +
        "<span>Paragraph</span>" +
        '<button type="button" class="cpe-p6-mobile-sheet__close" id="cpe-p6-mobile-sheet-close" aria-label="Close">×</button>' +
        "</div>" +
        '<div class="cpe-p6-mobile-sheet__body" id="cpe-p6-mobile-sheet-body"></div>' +
        '<p class="cpe-p6-mobile-sheet__hint">Then tap gap 1–7 in the text.</p>' +
        "</div>";
      document.body.appendChild(sheet);
    }

    if (passageEl) passageEl.innerHTML = renderPassageHtml(U);
    renderFragList(U, fragsEl, false);
    renderFragList(U, dockFrags, true);
    msgEl = document.getElementById("cpe-p6-msg");

    function usedLetters() {
      var used = {};
      Object.keys(answers).forEach(function (k) {
        if (answers[k]) used[answers[k]] = true;
      });
      return used;
    }

    function filledGapCount() {
      var c = 0;
      var gi;
      for (gi = 1; gi <= totalGaps; gi++) {
        if (answers[String(gi)]) c++;
      }
      return c;
    }

    function syncPendingGaps() {
      root.querySelectorAll(".cpe-p6-gap[data-gap]").forEach(function (gap) {
        var n = gap.getAttribute("data-gap");
        gap.classList.toggle("is-pending", !reviewMode && pendingGap === n);
      });
    }

    function syncReviewBtn() {
      if (!reviewBtn) return;
      reviewBtn.disabled = filledGapCount() !== totalGaps || reviewMode;
    }

    function renderAssembledPassage() {
      var html = "";
      if (U.passageHead) {
        html += '<p class="cpe-p6-passage-head">' + U.passageHead + "</p>";
      }
      (U.blocks || []).forEach(function (b) {
        if (b.gap != null) {
          var gn = String(b.gap);
          var L = answers[gn] || "?";
          var body = fragTextByLetter[L] || "";
          html +=
            '<section class="cpe-p6-review-insert" data-gap="' +
            esc(gn) +
            '">' +
            '<div class="cpe-p6-review-insert__meta">Gap ' +
            esc(gn) +
            " · " +
            esc(L) +
            "</div>" +
            '<div class="cpe-p6-review-insert__body">' +
            body +
            "</div>" +
            '<button type="button" class="cpe-p6-review-change" data-gap="' +
            esc(gn) +
            '">Change paragraph</button>' +
            "</section>";
        } else if (b.html) {
          html += "<p>" + b.html + "</p>";
        }
      });
      if (U.sourceLine) {
        html += '<p class="cpe-p6-source">' + U.sourceLine + "</p>";
      }
      return html;
    }

    function enterReviewMode() {
      if (filledGapCount() !== totalGaps) return;
      reviewMode = true;
      selectedLetter = null;
      pendingGap = null;
      if (workspaceEl) workspaceEl.classList.add("is-review");
      if (reviewBar) reviewBar.hidden = false;
      if (passageEl) {
        passageEl.classList.add("cpe-p6-passage--assembled");
        passageEl.innerHTML = renderAssembledPassage();
      }
      syncReviewBtn();
      syncFrags();
      updateSelectedPreview();
      if (msgEl) msgEl.hidden = true;
    }

    function exitReviewMode(focusGap) {
      reviewMode = false;
      if (workspaceEl) workspaceEl.classList.remove("is-review");
      if (reviewBar) reviewBar.hidden = true;
      if (passageEl) {
        passageEl.classList.remove("cpe-p6-passage--assembled");
        passageEl.innerHTML = renderPassageHtml(U);
      }
      syncGaps();
      syncPendingGaps();
      syncReviewBtn();
      if (focusGap) {
        locked = false;
        clearGrade();
        pendingGap = String(focusGap);
        syncPendingGaps();
        if (msgEl) {
          msgEl.hidden = false;
          msgEl.className = "cpe-p6-msg";
          msgEl.textContent =
            "Gap " + focusGap + " — choose a paragraph letter (or tap the gap again to cancel).";
        }
        var gapBtn = root.querySelector('.cpe-p6-gap[data-gap="' + focusGap + '"]');
        if (gapBtn && gapBtn.scrollIntoView) {
          gapBtn.scrollIntoView({ block: "center", behavior: "smooth" });
        }
      }
    }

    function syncFrags() {
      var used = usedLetters();
      [fragsEl, dockFrags].forEach(function (container) {
        if (!container) return;
        container.querySelectorAll("[data-letter]").forEach(function (el) {
          var L = el.getAttribute("data-letter");
          var isUsed = !!used[L] && selectedLetter !== L;
          el.classList.toggle("is-used", isUsed);
          el.classList.toggle("is-selected", selectedLetter === L);
          el.setAttribute("aria-disabled", locked || reviewMode || isUsed ? "true" : "false");
        });
      });
      if (dockStatus) {
        if (selectedLetter) {
          dockStatus.textContent = "Selected: " + selectedLetter + " — tap a gap";
          dockStatus.className = "cpe-p6-dock__status is-active";
        } else {
          dockStatus.textContent = "Tap a letter, then a gap (1–7).";
          dockStatus.className = "cpe-p6-dock__status";
        }
      }
    }

    function clearGrade() {
      gradeByGap = {};
    }

    function syncGaps() {
      root.querySelectorAll(".cpe-p6-gap[data-gap]").forEach(function (gap) {
        var n = gap.getAttribute("data-gap");
        var val = answers[n] || "";
        gap.textContent = val || n;
        gap.classList.toggle("is-filled", !!val);
        gap.classList.toggle("is-locked", locked);
        var grade = gradeByGap[n];
        gap.classList.toggle("is-correct", grade === "ok");
        gap.classList.toggle("is-wrong", grade === "bad");
      });
    }

    function scrollFragIntoView(L) {
      if (!fragsEl || !L) return;
      var card = fragsEl.querySelector('.cpe-p6-frag[data-letter="' + L + '"]');
      if (card && card.scrollIntoView) {
        card.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    }

    function updateSelectedPreview() {
      if (!bankUi) return;
      if (!selectedLetter) {
        bankUi.setSelectedPreview(null);
        return;
      }
      bankUi.setSelectedPreview(selectedLetter, fragTextByLetter[selectedLetter] || "");
    }

    function placeLetterInGap(gapNum, L) {
      if (locked || reviewMode || !L) return false;
      var gn = String(gapNum);
      var used = usedLetters();
      if (used[L] && answers[gn] !== L) return false;
      answers[gn] = L;
      selectedLetter = null;
      pendingGap = null;
      clearGrade();
      syncGaps();
      syncPendingGaps();
      syncFrags();
      syncReviewBtn();
      updateSelectedPreview();
      if (msgEl) msgEl.hidden = true;
      return true;
    }

    function selectLetter(L) {
      if (locked || reviewMode) return;
      var used = usedLetters();
      if (used[L] && answers[pendingGap] !== L && selectedLetter !== L) {
        if (msgEl) {
          msgEl.hidden = false;
          msgEl.className = "cpe-p6-msg is-warn";
          msgEl.textContent =
            "Paragraph " +
            L +
            " is already in a gap. Tap that filled gap to clear it first.";
        }
        return;
      }
      if (pendingGap) {
        placeLetterInGap(pendingGap, L);
        return;
      }
      selectedLetter = selectedLetter === L ? null : L;
      syncFrags();
      updateSelectedPreview();
      if (selectedLetter) scrollFragIntoView(selectedLetter);
    }

    var mobileSheet = document.getElementById("cpe-p6-mobile-sheet");
    var mobileSheetBody = document.getElementById("cpe-p6-mobile-sheet-body");
    var mobileSheetClose = document.getElementById("cpe-p6-mobile-sheet-close");

    function openMobileSheet(L) {
      if (!mobileSheet || !mobileSheetBody) return;
      mobileSheet.hidden = false;
      document.body.classList.add("cpe-p6-body--sheet-open");
      mobileSheetBody.innerHTML =
        '<span class="cpe-p6-frag-letter">' +
        esc(L) +
        '</span><span class="cpe-p6-frag-text">' +
        (fragTextByLetter[L] || "") +
        "</span>";
    }

    function closeMobileSheet() {
      if (!mobileSheet) return;
      mobileSheet.hidden = true;
      document.body.classList.remove("cpe-p6-body--sheet-open");
    }

    function handleFragClick(e) {
      var el = e.target.closest("[data-letter]");
      if (!el || el.getAttribute("aria-disabled") === "true") return;
      if (el.classList.contains("is-used")) return;
      e.preventDefault();
      e.stopPropagation();
      var L = el.getAttribute("data-letter");
      selectLetter(L);
      if (isCompactLayout() && el.classList.contains("cpe-p6-dock-chip")) {
        openMobileSheet(L);
      }
    }

    function handlePassageClick(e) {
      if (reviewMode) {
        var changeBtn = e.target.closest(".cpe-p6-review-change");
        if (changeBtn) {
          e.preventDefault();
          exitReviewMode(changeBtn.getAttribute("data-gap"));
        }
        return;
      }
      if (locked) return;
      var gap = e.target.closest(".cpe-p6-gap[data-gap]");
      if (!gap) return;
      e.preventDefault();
      e.stopPropagation();
      var n = gap.getAttribute("data-gap");
      root.querySelectorAll(".cpe-p6-gap.is-target").forEach(function (g) {
        g.classList.remove("is-target");
      });
      gap.classList.add("is-target");
      if (answers[n]) {
        delete answers[n];
        selectedLetter = null;
        pendingGap = null;
        locked = false;
        clearGrade();
        syncGaps();
        syncPendingGaps();
        syncFrags();
        syncReviewBtn();
        if (msgEl) msgEl.hidden = true;
        return;
      }
      if (selectedLetter) {
        placeLetterInGap(n, selectedLetter);
        gap.classList.remove("is-target");
        return;
      }
      pendingGap = pendingGap === n ? null : n;
      syncPendingGaps();
      if (msgEl) {
        msgEl.hidden = false;
        msgEl.className = "cpe-p6-msg";
        msgEl.textContent = pendingGap
          ? "Gap " + n + " selected — now tap a paragraph letter."
          : "Tap a gap, then a paragraph — or the other way round.";
      }
    }

    if (fragsEl) fragsEl.addEventListener("click", handleFragClick);
    if (dockFrags) dockFrags.addEventListener("click", handleFragClick);
    if (passageEl) passageEl.addEventListener("click", handlePassageClick);

    if (bankUi && bankUi.previewClose) {
      bankUi.previewClose.addEventListener("click", function () {
        selectedLetter = null;
        syncFrags();
        updateSelectedPreview();
      });
    }

    if (mobileSheetClose) mobileSheetClose.addEventListener("click", closeMobileSheet);
    if (mobileSheet) {
      mobileSheet.addEventListener("click", function (e) {
        if (e.target === mobileSheet) closeMobileSheet();
      });
    }

    var checkBtn = document.getElementById("cpe-p6-check");
    if (checkBtn) {
      checkBtn.addEventListener("click", function () {
        if (locked) return;
        var missing = [];
        var lettersUsed = {};
        var dup = false;
        var n;
        for (n = 1; n <= totalGaps; n++) {
          if (!answers[n]) missing.push(n);
          else {
            if (lettersUsed[answers[n]]) dup = true;
            lettersUsed[answers[n]] = true;
          }
        }
        if (!msgEl) return;
        msgEl.hidden = false;
        if (missing.length) {
          msgEl.className = "cpe-p6-msg is-warn";
          msgEl.textContent =
            "Fill every gap (missing: " + missing.join(", ") + ").";
          return;
        }
        if (dup) {
          msgEl.className = "cpe-p6-msg is-warn";
          msgEl.textContent =
            "Each paragraph letter can be used only once. Tap a filled gap to clear it.";
          return;
        }
        if (Object.keys(lettersUsed).length !== totalGaps) {
          msgEl.className = "cpe-p6-msg is-warn";
          msgEl.textContent = "Use " + totalGaps + " different paragraph letters.";
          return;
        }

        if (!answerKey) {
          msgEl.className = "cpe-p6-msg is-ok";
          msgEl.innerHTML =
            "<strong>All " +
            totalGaps +
            " gaps filled.</strong> Seven paragraphs used — one letter (A–H) left over.";
          locked = true;
          syncGaps();
          syncFrags();
          syncReviewBtn();
          return;
        }

        var correct = 0;
        var wrongNums = [];
        clearGrade();
        for (n = 1; n <= totalGaps; n++) {
          var got = String(answers[n] || "").toUpperCase();
          var exp = String(answerKey[String(n)] || "").toUpperCase();
          if (got && exp && got === exp) {
            gradeByGap[String(n)] = "ok";
            correct++;
          } else {
            gradeByGap[String(n)] = "bad";
            wrongNums.push(n);
          }
        }

        if (wrongNums.length) {
          msgEl.className = "cpe-p6-msg is-warn";
          var wrongHtml = wrongNums
            .map(function (gn) {
              var expL = answerKey[String(gn)] || "?";
              return "gap " + gn + " → " + expL;
            })
            .join("; ");
          msgEl.innerHTML =
            "<strong>" +
            correct +
            " / " +
            totalGaps +
            " correct.</strong> Check: " +
            wrongHtml +
            ". Tap a filled gap to change it.";
          locked = false;
          syncGaps();
          syncFrags();
          syncReviewBtn();
          return;
        }

        msgEl.className = "cpe-p6-msg is-ok";
        var spareBit = spareLetter
          ? " Paragraph <strong>" + esc(spareLetter) + "</strong> is not used."
          : "";
        msgEl.innerHTML =
          "<strong>All correct — " +
          totalGaps +
          " / " +
          totalGaps +
          ".</strong>" +
          spareBit;
        locked = true;
        syncGaps();
        syncFrags();
        syncReviewBtn();
      });
    }

    if (reviewBtn) {
      reviewBtn.addEventListener("click", function () {
        if (!reviewBtn.disabled) enterReviewMode();
      });
    }
    if (exitReviewBtn) {
      exitReviewBtn.addEventListener("click", function () {
        exitReviewMode();
      });
    }

    var resetBtn = document.getElementById("cpe-p6-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (reviewMode) exitReviewMode();
        answers = {};
        selectedLetter = null;
        pendingGap = null;
        locked = false;
        clearGrade();
        if (msgEl) msgEl.hidden = true;
        syncGaps();
        syncPendingGaps();
        syncFrags();
        syncReviewBtn();
        updateSelectedPreview();
        root.querySelectorAll(".cpe-p6-gap.is-target").forEach(function (g) {
          g.classList.remove("is-target");
        });
      });
    }

    syncGaps();
    syncPendingGaps();
    syncFrags();
    syncReviewBtn();
    updateSelectedPreview();
  }

  W.CPE_UOE_PART6_GT = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis);
