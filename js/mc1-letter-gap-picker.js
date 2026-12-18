/**
 * Letter gap UI: visible chip + popover; keeps <select class="match-gap"> for MC1_GRAMMAR_MATCH.
 * MC1_LETTER_GAP_PICKER.mount({ rootId?, showKeyOnCheck? })
 */
(function (W, D) {
  "use strict";

  var popover = null;
  var backdrop = null;
  var activeWrap = null;
  var activeSelect = null;

  function el(tag, cls, html) {
    var e = D.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function labelForOption(opt) {
    var t = String(opt.textContent || "").trim();
    return t || opt.value;
  }

  function displayForValue(sel, val) {
    if (!val) return "";
    var opt = null;
    for (var i = 0; i < sel.options.length; i++) {
      if (norm(sel.options[i].value) === norm(val)) {
        opt = sel.options[i];
        break;
      }
    }
    if (!opt) return val;
    var sub = opt.getAttribute("data-sub");
    if (sub) return sub;
    var txt = String(opt.textContent || "").trim();
    return txt || val;
  }

  function syncBtn(wrap) {
    var sel = wrap.querySelector("select.mc1-letter-gap");
    var btn = wrap.querySelector(".mc1-letter-gap-btn");
    if (!sel || !btn) return;
    var v = String(sel.value || "").trim();
    if (!v) {
      btn.textContent = "—";
      btn.classList.add("is-empty");
      btn.classList.remove("is-label");
      btn.removeAttribute("title");
      btn.removeAttribute("data-letter");
    } else {
      var show = displayForValue(sel, v);
      var sub = show !== v && show.length > 1;
      btn.textContent = show;
      btn.classList.remove("is-empty");
      btn.classList.toggle("is-label", sub || show.length > 2);
      btn.setAttribute("data-letter", v.toUpperCase());
      btn.setAttribute("title", "Group " + v.toUpperCase() + (show ? " · " + show : ""));
    }
    btn.setAttribute("aria-expanded", popover && activeWrap === wrap && !popover.hidden ? "true" : "false");
  }

  function syncKeyHint(wrap, expected) {
    var hint = wrap.querySelector(".mc1-letter-gap-key");
    var sel = wrap.querySelector("select.mc1-letter-gap");
    if (!hint || !sel) return;
    if (sel.classList.contains("is-bad") && expected) {
      hint.textContent = expected;
      hint.classList.add("is-show");
    } else {
      hint.textContent = "";
      hint.classList.remove("is-show");
    }
  }

  function closePopover() {
    if (popover) popover.hidden = true;
    if (backdrop) backdrop.hidden = true;
    if (activeWrap) syncBtn(activeWrap);
    activeWrap = null;
    activeSelect = null;
  }

  function ensurePopover() {
    if (popover) return;
    backdrop = D.createElement("div");
    backdrop.className = "mc1-letter-popover-backdrop";
    backdrop.hidden = true;
    backdrop.addEventListener("click", closePopover);
    D.body.appendChild(backdrop);

    popover = el("div", "mc1-letter-popover");
    popover.setAttribute("role", "dialog");
    popover.setAttribute("aria-modal", "true");
    popover.hidden = true;
    popover.innerHTML =
      '<p class="mc1-letter-popover-title">Choose</p><div class="mc1-letter-popover-opts"></div>';
    D.body.appendChild(popover);

    D.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closePopover();
    });
  }

  function positionPopover(anchor) {
    var rect = anchor.getBoundingClientRect();
    var pw = popover.offsetWidth || 200;
    var ph = popover.offsetHeight || 120;
    var left = Math.max(12, Math.min(rect.left, W.innerWidth - pw - 12));
    var gap = 6;
    var below = rect.bottom + gap;
    var above = rect.top - ph - gap;
    var top =
      below + ph <= W.innerHeight - 10
        ? below
        : above >= 10
          ? above
          : Math.max(10, W.innerHeight - ph - 10);
    popover.style.left = left + "px";
    popover.style.top = top + "px";
  }

  function openPopover(wrap, btn) {
    ensurePopover();
    var sel = wrap.querySelector("select.mc1-letter-gap");
    if (!sel) return;
    activeWrap = wrap;
    activeSelect = sel;

    var title = popover.querySelector(".mc1-letter-popover-title");
    var optsRoot = popover.querySelector(".mc1-letter-popover-opts");
    var hasSub = false;
    Array.prototype.forEach.call(sel.options, function (opt) {
      if (opt.getAttribute("data-sub")) hasSub = true;
    });
    popover.classList.toggle("is-rich", hasSub);
    if (title) title.textContent = hasSub ? "Groups a\u2013d" : "Pick a\u2013d";

    optsRoot.innerHTML = "";
    Array.prototype.forEach.call(sel.options, function (opt) {
      var val = String(opt.value || "").trim();
      if (!val) return;
      var b = el("button", "mc1-letter-popover-opt");
      b.type = "button";
      b.setAttribute("data-val", val);
      var sub = opt.getAttribute("data-sub");
      if (sub) {
        b.innerHTML =
          '<span class="mc1-pop-letter">' +
          val +
          "</span><span class=\"sub\">" +
          sub +
          "</span>";
      } else {
        b.innerHTML = '<span class="mc1-pop-letter">' + val + "</span>";
      }
      if (norm(sel.value) === norm(val)) b.classList.add("is-picked");
      b.addEventListener("click", function () {
        sel.value = val;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        closePopover();
        syncBtn(wrap);
      });
      optsRoot.appendChild(b);
    });

    popover.hidden = false;
    backdrop.hidden = false;
    positionPopover(btn);
    syncBtn(wrap);
    var first = optsRoot.querySelector("button");
    if (first) first.focus();
  }

  function norm(s) {
    return String(s || "").trim().toLowerCase();
  }

  function wrapSelect(sel) {
    if (sel.closest(".mc1-letter-gap-wrap")) return;
    var wrap = el("span", "mc1-letter-gap-wrap");
    var btn = el("button", "mc1-letter-gap-btn is-empty");
    btn.type = "button";
    btn.textContent = "—";
    var hint = el("span", "mc1-letter-gap-key");
    hint.setAttribute("aria-hidden", "true");
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    wrap.appendChild(btn);
    wrap.appendChild(hint);

    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      if (popover && !popover.hidden && activeWrap === wrap) {
        closePopover();
        return;
      }
      closePopover();
      openPopover(wrap, btn);
    });

    sel.addEventListener("change", function () {
      sel.classList.remove("is-ok", "is-bad");
      hint.classList.remove("is-show");
      hint.textContent = "";
      syncBtn(wrap);
    });

    syncBtn(wrap);
  }

  function mount(opts) {
    opts = opts || {};
    var root = opts.rootId ? D.getElementById(opts.rootId) : D.querySelector(".mc1-ex main") || D.body;
    if (!root) return;
    var showKey = opts.showKeyOnCheck !== false;

    root.querySelectorAll("select.mc1-letter-gap").forEach(wrapSelect);

    root.querySelectorAll('[data-act="check"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        W.setTimeout(function () {
          if (!showKey) return;
          root.querySelectorAll("select.mc1-letter-gap.is-bad").forEach(function (sel) {
            var wrap = sel.closest(".mc1-letter-gap-wrap");
            var block = sel.closest("section") || root;
            var selects = block.querySelectorAll("select.match-gap");
            var idx = Array.prototype.indexOf.call(selects, sel);
            var keys = block._mc1LetterKeys;
            if (keys && keys[idx] != null) {
              syncKeyHint(wrap, displayForValue(sel, keys[idx]));
            }
          });
        }, 0);
      });
    });

    root.querySelectorAll('[data-act="reset"]').forEach(function (btn) {
      btn.addEventListener("click", function () {
        W.setTimeout(function () {
          root.querySelectorAll(".mc1-letter-gap-key").forEach(function (h) {
            h.classList.remove("is-show");
            h.textContent = "";
          });
          root.querySelectorAll(".mc1-letter-gap-wrap").forEach(syncBtn);
        }, 0);
      });
    });
  }

  function bindKeys(sectionId, keys) {
    var block = D.getElementById(sectionId);
    if (block) block._mc1LetterKeys = keys;
  }

  W.MC1_LETTER_GAP_PICKER = { mount: mount, bindKeys: bindKeys };
})(window, document);