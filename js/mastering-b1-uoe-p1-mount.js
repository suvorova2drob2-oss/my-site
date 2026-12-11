/**
 * Mastering B1 — mount Part 1 / Part 5 MC cloze (after data + engine scripts).
 * MB1_UOE_P1_MOUNT({ packGlobal, rootId, instrId, tipId })
 */
(function (W, D) {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function fail(root, msg) {
    if (!root) return;
    root.innerHTML =
      '<p class="mb1-uoe-mount-err" role="alert">' + esc(msg) + "</p>";
  }

  function mount(opts) {
    opts = opts || {};
    var pack =
      typeof opts.pack === "object"
        ? opts.pack
        : opts.packGlobal
          ? W[opts.packGlobal]
          : null;
    var rootId = opts.rootId || "mb1-uoe-p1-root";
    var root = D.getElementById(rootId);

    if (opts.tipId) {
      var tip = D.getElementById(opts.tipId);
      if (tip && pack && pack.examTipHtml) {
        tip.innerHTML = pack.examTipHtml;
        if (W.MB1_EXAM_TIP_COLLAPSE && W.MB1_EXAM_TIP_COLLAPSE.wrapOne) {
          W.MB1_EXAM_TIP_COLLAPSE.wrapOne(tip);
        }
      }
    }
    if (opts.instrId) {
      var instr = D.getElementById(opts.instrId);
      if (instr && pack && pack.instruction) instr.innerHTML = pack.instruction;
    }

    if (!pack) {
      fail(
        root,
        "Не загрузились данные задания. Проверьте, что файл data.js открывается (F12 → Network), затем обновите страницу (Ctrl+F5)."
      );
      return;
    }
    if (!W.MB1_UOE_P1_MC || typeof W.MB1_UOE_P1_MC.mount !== "function") {
      fail(
        root,
        "Не загрузился движок упражнения (mastering-b1-uoe-p1-mc-cloze-engine.js). Обновите Ctrl+F5 или откройте курс через локальный сервер: из папки сайта python -m http.server 8765, затем http://127.0.0.1:8765/…"
      );
      return;
    }

    W.MB1_UOE_P1_MC.mount({ rootId: rootId, pack: pack });
    if (root && !root.querySelector(".mb1-uoe-passage")) {
      fail(
        root,
        "Задание не отрисовалось. Откройте консоль браузера (F12) и пришлите ошибку."
      );
    }
  }

  W.MB1_UOE_P1_MOUNT = { mount: mount };
})(window, document);