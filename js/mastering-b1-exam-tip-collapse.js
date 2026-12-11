/**
 * Wrap .mb1-listen-tip / .mb1-oc-tip content in <details> (closed by default).
 */
(function (D, W) {
  "use strict";

  var SELECTOR = ".mb1-listen-tip, .mb1-oc-tip";

  function stripTags(html) {
    var ta = D.createElement("textarea");
    ta.innerHTML = html;
    return (ta.value || ta.textContent || "").replace(/\s+/g, " ").trim();
  }

  function summaryLabel(html) {
    var m = String(html || "").match(/<strong[^>]*>([\s\S]*?)<\/strong>/i);
    if (m && m[1]) {
      return stripTags(m[1]).replace(/\s*·\s*/g, " · ");
    }
  return "Exam tips";
  }

  function wrapOne(el) {
    if (!el || el.dataset.mb1TipWrapped === "1") return;
    if (el.querySelector("details.mb1-exam-tip")) {
      el.dataset.mb1TipWrapped = "1";
      return;
    }
    var html = (el.innerHTML || "").trim();
    if (!html) {
      el.hidden = true;
      return;
    }
    var label = summaryLabel(html);
    el.innerHTML =
      '<details class="mb1-exam-tip">' +
      '<summary class="mb1-exam-tip-sum">' +
      label +
      "</summary>" +
      '<div class="mb1-exam-tip-body">' +
      html +
      "</div>" +
      "</details>";
    el.hidden = false;
    el.dataset.mb1TipWrapped = "1";
  }

  function scan(root) {
    (root || D).querySelectorAll(SELECTOR).forEach(wrapOne);
  }

  function watch() {
    if (!W.MutationObserver) return;
    var obs = new MutationObserver(function (mutations) {
      mutations.forEach(function (mu) {
        if (mu.type !== "childList" && mu.type !== "characterData") return;
        var el = mu.target;
        if (el.nodeType === 3) el = el.parentElement;
        if (!el) return;
        if (el.matches && el.matches(SELECTOR)) wrapOne(el);
        else if (el.closest) {
          var tip = el.closest(SELECTOR);
          if (tip) wrapOne(tip);
        }
      });
    });
    obs.observe(D.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  function init() {
    scan(D);
    watch();
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  W.MB1_EXAM_TIP_COLLAPSE = { scan: scan, wrapOne: wrapOne };
})(document, window);