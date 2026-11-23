/**
 * Unit 1 lexical sticky — single pack (Track 1.1), mirrors Unit 12 registry pattern.
 */
(function (W) {
    "use strict";

    W.UNIT1_STICKY_PACKS = [
        {
            mode: "u1listenp1",
            deckProp: "u1ListeningP1StickyDeck",
            renderGlobal: "u1ListeningP1StickyRenderBoard",
            resetGlobal: "u1ListeningP1StickyResetUI",
            gapCueKind: "artrest",
            tabId: "u1-sticky-tab-listenp1",
            taskPanelId: "u1-sticky-task-listenp1",
            boardId: "u1-listening-p1-sticky-board",
            doneId: "u1-listening-p1-sticky-done",
            labels: {
                hubTab: "Listening Part 1 · Track 1.1",
                l9Tab: "Task 18: U1 Listening P1",
                liveScopeLabel: "Task 18: Unit 1 Listening Part 1 only",
                panelLeadHtml:
                    "<b>Listening Part 1 · Track 1.1</b> (Cool phrases) — same twenty chunks as the Unit&nbsp;1 Word Bank. One missing word per sticky; <b>Context</b> shows the full line from the script.",
                resetBtn: "Reset Track 1.1",
            },
        },
    ];

    var BY = {};
    W.UNIT1_STICKY_PACKS.forEach(function (p) {
        BY[p.mode] = p;
    });
    W.UNIT1_STICKY_PACK_BY_MODE = BY;

    W.unit1StickyPackModes = function () {
        return W.UNIT1_STICKY_PACKS.map(function (p) {
            return p.mode;
        });
    };

    W.unit1StickyIsPackMode = function (m) {
        return !!BY[String(m || "")];
    };

    W.unit1LexGamesPackToStickyMode = function () {
        return "u1listenp1";
    };

    W.unit1StickySyncPackTabLabels = function (hubU1) {
        W.UNIT1_STICKY_PACKS.forEach(function (p) {
            var el = document.getElementById(p.tabId);
            if (el) el.textContent = hubU1 ? p.labels.hubTab : p.labels.l9Tab;
        });
    };

    W.unit1StickyTogglePackUi = function (mode) {
        W.UNIT1_STICKY_PACKS.forEach(function (p) {
            var on = mode === p.mode;
            var taskEl = document.getElementById(p.taskPanelId);
            var tabEl = document.getElementById(p.tabId);
            if (taskEl) taskEl.classList.toggle("active", on);
            if (tabEl) tabEl.classList.toggle("active", on);
        });
    };

    W.unit1StickyRenderAllPacks = function () {
        W.UNIT1_STICKY_PACKS.forEach(function (p) {
            var fn = W[p.renderGlobal];
            if (typeof fn === "function") fn();
        });
    };

    W.unit1StickyPrimeLazyModes = function (hub) {
        var modes = W.unit1StickyPackModes();
        var i;
        for (i = 0; i < modes.length; i++) {
            hub.stickyLazyModes[modes[i]] = true;
        }
    };

    function escAttr(s) {
        return String(s || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;");
    }

    W.unit1StickyEnsureDom = function () {
        var tabsMount = document.getElementById("u1-sticky-tabs-mount");
        var tasksMount = document.getElementById("u1-sticky-tasks-mount");
        if (!tabsMount || !tasksMount || tabsMount.dataset.unit1StickyMounted === "1") return;

        W.UNIT1_STICKY_PACKS.forEach(function (p) {
            var tab = document.createElement("button");
            tab.type = "button";
            tab.id = p.tabId;
            tab.className = "u9-sticky-tab u9-sticky-pack-u1";
            tab.setAttribute("data-sticky-mode", p.mode);
            tab.textContent = p.labels.l9Tab;
            tab.addEventListener("click", function () {
                if (typeof W.u9StickyShowTask === "function") W.u9StickyShowTask(p.mode);
            });
            tabsMount.appendChild(tab);

            var panel = document.createElement("div");
            panel.id = p.taskPanelId;
            panel.className = "u9-sticky-task u9-sticky-pack-u1";
            panel.setAttribute("data-sticky-mode", p.mode);
            panel.setAttribute("data-sticky-deck", p.deckProp);

            var lead = document.createElement("p");
            lead.style.margin = "0 0 12px";
            lead.style.fontSize = "13px";
            lead.style.color = "var(--muted)";
            lead.style.lineHeight = "1.5";
            lead.innerHTML = p.labels.panelLeadHtml;

            var hud = document.createElement("div");
            hud.className = "u9-sticky-hud";
            hud.innerHTML = "<span>Done: <b id=\"" + escAttr(p.doneId) + "\">0 / 0</b></span>";

            var resetBtn = document.createElement("button");
            resetBtn.type = "button";
            resetBtn.className = "btn btn-secondary";
            resetBtn.style.padding = "6px 10px";
            resetBtn.style.fontSize = "12px";
            resetBtn.textContent = p.labels.resetBtn;
            (function (resetName) {
                resetBtn.addEventListener("click", function () {
                    var fn = W[resetName];
                    if (typeof fn === "function") fn();
                });
            })(p.resetGlobal);
            hud.appendChild(resetBtn);

            var board = document.createElement("div");
            board.id = p.boardId;
            board.className = "u9-sticky-board";

            panel.appendChild(lead);
            panel.appendChild(hud);
            panel.appendChild(board);
            tasksMount.appendChild(panel);
        });

        tabsMount.dataset.unit1StickyMounted = "1";
        tasksMount.dataset.unit1StickyMounted = "1";
    };

    W.unit1StickyAppendLiveScopeOptions = function () {
        var sel = document.getElementById("prep-live-sticky-scope");
        if (!sel || sel.dataset.unit1StickyScopeOpts === "1") return;
        W.UNIT1_STICKY_PACKS.forEach(function (p) {
            var o = document.createElement("option");
            o.value = p.mode;
            o.textContent = p.labels.liveScopeLabel;
            sel.appendChild(o);
        });
        sel.dataset.unit1StickyScopeOpts = "1";
    };

    W.unit1StickySyncGlobalHint = function (hubU1) {
        var el = document.querySelector(".u9-sticky-hint-u1");
        if (!el || !W.UNIT1_STICKY_PACKS.length) return;
        var p = W.UNIT1_STICKY_PACKS[0];
        el.innerHTML = hubU1
            ? "<strong>Track 1.1</strong> — Cool phrases from the Listening Part 1 script (same bank as Vocab Gym)."
            : p.labels.panelLeadHtml;
    };

    (function wrapPrepLiveStickyTabId() {
        var prev = W.prepLiveStickyTabIdForMode;
        W.prepLiveStickyTabIdForMode = function (mode) {
            var pk = BY[String(mode || "")];
            if (pk) return pk.tabId;
            return typeof prev === "function" ? prev(mode) : "u9-sticky-tab-" + String(mode || "");
        };
    })();

    function boot() {
        W.unit1StickyEnsureDom();
        W.unit1StickyAppendLiveScopeOptions();
        W.unit1StickySyncGlobalHint(false);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})(typeof window !== "undefined" ? window : globalThis);