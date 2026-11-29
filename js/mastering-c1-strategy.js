/**
 * Mastering C1 — "Strategy" button + popup (coursebook "How to go about it").
 * MC1_STRATEGY.mount({ after: "#page-lead", title, items: ["<html>", ...] })
 */
(function (W, D) {
  "use strict";

  function mount(opts) {
    opts = opts || {};
    var anchor = D.querySelector(opts.after || "#page-lead");
    if (!anchor) return;

    var btn = D.createElement("button");
    btn.type = "button";
    btn.className = "mc1-strategy-btn";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = '<span aria-hidden="true">\uD83D\uDCA1</span> Strategy';
    anchor.parentNode.insertBefore(btn, anchor.nextSibling);

    var layer = D.createElement("div");
    layer.className = "mc1-strategy-layer";
    layer.hidden = true;
    layer.innerHTML =
      '<div class="mc1-strategy-card" role="dialog" aria-modal="true" aria-label="' +
      (opts.title || "How to go about it") +
      '">' +
      '<div class="mc1-strategy-head"><span>' +
      (opts.title || "How to go about it") +
      '</span><button type="button" class="mc1-strategy-x" aria-label="Close">\u00d7</button></div>' +
      '<ul class="mc1-strategy-body">' +
      (opts.items || [])
        .map(function (h) {
          return "<li>" + h + "</li>";
        })
        .join("") +
      "</ul></div>";
    D.body.appendChild(layer);

    function open(v) {
      layer.hidden = !v;
      btn.setAttribute("aria-expanded", v ? "true" : "false");
    }
    btn.addEventListener("click", function () {
      open(layer.hidden);
    });
    layer.addEventListener("click", function (e) {
      if (e.target === layer || e.target.closest(".mc1-strategy-x")) open(false);
    });
    D.addEventListener("keydown", function (e) {
      if (e.key === "Escape") open(false);
    });
  }

  W.MC1_STRATEGY = { mount: mount };
})(window, document);