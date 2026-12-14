/**
 * Mastering C1 · Unit 2 · Language focus — aux + verb pairs (each aux from box once).
 */
(function (D) {
  "use strict";

  var ROWS = [
    { aux: ["had"], verb: ["been", "gone", "travelled", "worked", "lived"] },
    { aux: ["having"], verb: ["achieved", "fulfilled", "realised", "realized"] },
    { aux: ["has"], verb: ["worn"] },
    { aux: ["have"], verb: ["played"] },
    { aux: ["was"], verb: ["taken"] },
    { aux: ["would"], verb: ["read", "tell"] },
    { aux: ["have been"], verb: ["given", "granted"] },
    { aux: ["did"], verb: ["let"] }
  ];

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2019/g, "'")
      .replace(/\s+/g, " ");
  }

  function matchList(val, list) {
    var v = norm(val);
    return list.some(function (x) {
      return norm(x) === v;
    });
  }

  function mount() {
    var root = D.getElementById("mc1-u2-past-aux");
    if (!root) return;
    var fb = root.querySelector(".gap-feedback");
    var auxInputs = [].slice.call(root.querySelectorAll("input[data-slot='aux']"));
    var verbInputs = [].slice.call(root.querySelectorAll("input[data-slot='verb']"));

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      ROWS.forEach(function (row, i) {
        var aIn = auxInputs[i];
        var vIn = verbInputs[i];
        if (!aIn || !vIn) return;
        var aGood = matchList(aIn.value, row.aux);
        var vGood = matchList(vIn.value, row.verb);
        var good = aGood && vGood;
        aIn.classList.toggle("is-ok", good);
        aIn.classList.toggle("is-bad", !good && aIn.value.trim());
        vIn.classList.toggle("is-ok", good);
        vIn.classList.toggle("is-bad", !good && vIn.value.trim());
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === ROWS.length
            ? "All " + ROWS.length + " correct \u2713"
            : ok + " / " + ROWS.length + " correct";
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      auxInputs.concat(verbInputs).forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  D.addEventListener("DOMContentLoaded", mount);
})(document);