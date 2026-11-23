/**
 * CPE Speaking long turn — sticky signposting checklist (tick after saying aloud).
 * CPE_SPEAKING_LONG_TURN_RAIL.mount({ checklistId, mission, onDone? })
 */
(function (W, D) {
  "use strict";

  function mount(opts) {
    opts = opts || {};
    var list = D.getElementById(opts.checklistId || "signpost-checklist");
    var prog = D.getElementById(opts.progId || "rail-prog");
    var btn = D.getElementById(opts.doneId || "btnRailDone");
    var note = D.getElementById(opts.noteId || "rail-save-note");
    if (!list) return;

    var mission = opts.mission || { minPhrases: 3, minCategories: 2 };
    var items = Array.prototype.slice.call(list.querySelectorAll(".cpe-sp-sign-item"));

    function counts() {
      var n = 0;
      var cats = {};
      items.forEach(function (lab) {
        var on = lab.querySelector("input") && lab.querySelector("input").checked;
        lab.classList.toggle("is-on", !!on);
        if (!on) return;
        n += 1;
        var cat = lab.getAttribute("data-cat") || "";
        if (cat) cats[cat] = true;
      });
      return { n: n, cats: Object.keys(cats).length };
    }

    function ready(c) {
      return c.n >= mission.minPhrases && c.cats >= mission.minCategories;
    }

    function sync() {
      var c = counts();
      var ok = ready(c);
      if (prog) {
        prog.innerHTML =
          "Used: <strong>" +
          c.n +
          "/" +
          mission.minPhrases +
          "</strong> phrases · <strong>" +
          c.cats +
          "/" +
          mission.minCategories +
          "</strong> categories";
      }
      if (btn) {
        btn.disabled = !ok;
        btn.textContent = ok ? "Done \u2713" : "Say more signposts first";
        btn.classList.toggle("is-ready", ok);
      }
      var fab = D.getElementById(opts.fabCountId || "fabCount");
      if (fab) fab.textContent = String(c.n);
    }

    items.forEach(function (lab) {
      var inp = lab.querySelector("input");
      if (!inp) return;
      inp.addEventListener("change", sync);
      lab.addEventListener("click", function (e) {
        if (e.target === inp) return;
        inp.checked = !inp.checked;
        sync();
      });
    });

    if (btn) {
      btn.addEventListener("click", function () {
        if (!ready(counts())) return;
        if (note) {
          note.textContent = "Nice work \u2014 you used the signposts in your long turn.";
        }
        if (typeof opts.onDone === "function") opts.onDone();
      });
    }

    var fab = D.getElementById(opts.fabId || "fabPhrases");
    var backdrop = D.getElementById(opts.backdropId || "rail-backdrop");
    var wrap = D.getElementById(opts.wrapId || "rail-wrap");
    function setOpen(on) {
      if (wrap) wrap.classList.toggle("cpe-sp-rail-open", on);
      if (fab) fab.setAttribute("aria-expanded", on ? "true" : "false");
      if (backdrop) backdrop.hidden = !on;
      D.body.classList.toggle("cpe-sp-rail-drawer-open", on);
    }
    if (fab) {
      fab.addEventListener("click", function () {
        setOpen(!wrap || !wrap.classList.contains("cpe-sp-rail-open"));
      });
    }
    if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });

    sync();
  }

  W.CPE_SPEAKING_LONG_TURN_RAIL = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis, typeof document !== "undefined" ? document : null);