/**
 * Mastering C1 · Unit 3 · Information and research — line order (drag stack).
 */
(function (D) {
  "use strict";

  var KEY = {
    a: 5,
    b: 9,
    c: 2,
    d: 7,
    e: 10,
    f: 4,
    g: 8,
    h: 3,
    i: 1,
    j: 6,
  };

  var ORDER = ["i", "c", "h", "f", "a", "j", "d", "g", "b", "e"];

  function shuffleRest(codes) {
    var arr = codes.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
    return arr;
  }

  function mount() {
    var root = D.getElementById("mc1-u3-info-order");
    if (!root) return;
    var stack = D.getElementById("mc1-u3-info-order-stack");
    if (!stack) return;

    var fb = root.querySelector(".gap-feedback");
    var dragFrom = null;

    function items() {
      return [].slice.call(stack.querySelectorAll(".mc1-line-order-item"));
    }

    function codesInStack() {
      return items().map(function (li) {
        return li.getAttribute("data-line");
      });
    }

    function moveItem(from, to) {
      if (from === to || from < 1 || to < 1) return;
      var list = items();
      if (from >= list.length || to >= list.length) return;
      if (list[from].classList.contains("is-pinned")) return;
      var lo = Math.min(from, to);
      var hi = Math.max(from, to);
      if (lo < 1) return;
      var node = list[from];
      var ref = list[to];
      if (from < to) {
        stack.insertBefore(node, ref.nextSibling);
      } else {
        stack.insertBefore(node, ref);
      }
      refreshPositions();
      clearMarks();
    }

    function refreshPositions() {
      items().forEach(function (li, idx) {
        var pos = li.querySelector(".mc1-order-pos");
        if (pos) pos.textContent = String(idx + 1);
        var moves = li.querySelector(".mc1-line-moves");
        if (!moves || li.classList.contains("is-pinned")) return;
        if (!moves.querySelector("button")) {
          moves.innerHTML =
            '<button type="button" class="mc1-line-up" aria-label="Move up">&uarr;</button>' +
            '<button type="button" class="mc1-line-down" aria-label="Move down">&darr;</button>';
        }
        var up = moves.querySelector(".mc1-line-up");
        var down = moves.querySelector(".mc1-line-down");
        if (up) up.disabled = idx <= 1;
        if (down) down.disabled = idx >= items().length - 1;
      });
    }

    function clearMarks() {
      items().forEach(function (li) {
        li.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
      var reveal = root.querySelector("[data-para-reveal]");
      if (reveal) reveal.hidden = true;
    }

    function shuffleStack() {
      var rest = Object.keys(KEY).filter(function (c) {
        return c !== "i";
      });
      rest = shuffleRest(rest);
      if (rest.join("") === ORDER.slice(1).join("")) {
        rest.push(rest.shift());
      }
      var pinned = stack.querySelector('[data-line="i"]');
      rest.forEach(function (code) {
        var li = stack.querySelector('[data-line="' + code + '"]');
        if (li) stack.appendChild(li);
      });
      if (pinned) stack.insertBefore(pinned, stack.firstChild);
      refreshPositions();
      clearMarks();
    }

    function updateParaText() {
      var para = root.querySelector("[data-para-text]");
      if (!para) return;
      para.textContent = codesInStack()
        .map(function (code) {
          var row = stack.querySelector('[data-line="' + code + '"]');
          var t = row && row.querySelector(".mc1-line-text");
          return t ? t.textContent : "";
        })
        .join("");
    }

    function onCheck() {
      var ok = 0;
      var cur = codesInStack();
      items().forEach(function (li, idx) {
        var good = cur[idx] === ORDER[idx];
        if (good) ok += 1;
        li.classList.toggle("is-ok", good);
        li.classList.toggle("is-bad", !good);
      });
      if (fb) {
        fb.classList.add("show");
        var msg = ok + " / " + ORDER.length + " lines in the right place";
        if (ok === ORDER.length) msg += " \u2713";
        fb.textContent = msg;
      }
      var reveal = root.querySelector("[data-para-reveal]");
      if (reveal) {
        reveal.hidden = ok !== ORDER.length;
        if (ok === ORDER.length) updateParaText();
      }
    }

    stack.addEventListener("click", function (ev) {
      var btn = ev.target.closest("button");
      if (!btn) return;
      var li = btn.closest(".mc1-line-order-item");
      if (!li || li.classList.contains("is-pinned")) return;
      var idx = items().indexOf(li);
      if (btn.classList.contains("mc1-line-up")) moveItem(idx, idx - 1);
      if (btn.classList.contains("mc1-line-down")) moveItem(idx, idx + 1);
    });

    items().forEach(function (li) {
      if (li.classList.contains("is-pinned")) return;

      li.addEventListener("dragstart", function (ev) {
        var idx = items().indexOf(li);
        dragFrom = idx;
        li.classList.add("is-dragging");
        li.setAttribute("aria-grabbed", "true");
        try {
          ev.dataTransfer.setData("text/plain", String(idx));
          ev.dataTransfer.effectAllowed = "move";
        } catch (e) {
          /* ignore */
        }
        clearMarks();
      });

      li.addEventListener("dragend", function () {
        dragFrom = null;
        li.classList.remove("is-dragging");
        li.setAttribute("aria-grabbed", "false");
        items().forEach(function (el) {
          el.classList.remove("is-drag-over");
        });
      });

      li.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        if (items().indexOf(li) === 0) return;
        li.classList.add("is-drag-over");
      });

      li.addEventListener("dragleave", function (ev) {
        if (!li.contains(ev.relatedTarget)) li.classList.remove("is-drag-over");
      });

      li.addEventListener("drop", function (ev) {
        ev.preventDefault();
        li.classList.remove("is-drag-over");
        var to = items().indexOf(li);
        if (to === 0) return;
        var from = dragFrom;
        if (from == null) {
          from = parseInt(ev.dataTransfer.getData("text/plain"), 10);
        }
        if (isNaN(from)) return;
        moveItem(from, to);
      });
    });

    root.querySelector('[data-act="check"]').addEventListener("click", onCheck);
    root.querySelector('[data-act="reset"]').addEventListener("click", shuffleStack);

    shuffleStack();
    updateParaText();
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);