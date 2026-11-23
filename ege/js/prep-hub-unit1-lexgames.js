/**

 * CPE Level 1 · lexical games bridge (Word Bank + Vocab Gym · Track 1.1 Cool phrases).

 */

(function (W) {

  "use strict";



  W.u1LexGamesActive = false;



  W.u1LexGamesApplyPoolFilter = function () {

    var sp =

      typeof LEX_U1_LISTENING_P1_LABEL === "string"

        ? LEX_U1_LISTENING_P1_LABEL

        : "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";

    W.u9FallSpeakerFilter = [sp];

  };

  /** Hub may build u9FallPool before U1 lexis scripts load — force rebuild once data is here. */
  W.u1LexGamesInvalidateFallPool = function () {
    var sp =
      typeof LEX_U1_LISTENING_P1_LABEL === "string"
        ? LEX_U1_LISTENING_P1_LABEL
        : "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";
    var need = false;
    if (
      typeof U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS !== "undefined" &&
      U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS.length &&
      typeof W.u1ListeningP1LexFallItems === "function"
    ) {
      var built = W.u1ListeningP1LexFallItems();
      if (built && built.length) {
        var pool = W.u9FallPool;
        if (pool && pool.length) {
          var hasU1 = false;
          for (var i = 0; i < pool.length; i++) {
            if (pool[i] && pool[i].speaker === sp) {
              hasU1 = true;
              break;
            }
          }
          need = !hasU1;
        } else {
          need = true;
        }
      }
    }
    if (need) {
      W.u9FallPool = null;
      W.u9FallPoolSchema = 0;
    }
  };



  W.u1ListeningP1LexFallItems = function () {

    var plain =

      typeof W.u1CpeListeningP1LexPlainText === "function"

        ? W.u1CpeListeningP1LexPlainText()

        : "";

    var sp =

      typeof LEX_U1_LISTENING_P1_LABEL === "string"

        ? LEX_U1_LISTENING_P1_LABEL

        : "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";

    if (

      !plain ||

      typeof U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS === "undefined" ||

      !U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS.length ||

      typeof lexicalGamesHintAnsRowsToFallPoolRows !== "function"

    ) {

      return [];

    }

    return lexicalGamesHintAnsRowsToFallPoolRows(

      plain,

      U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS,

      sp

    );

  };



  W.cpeWbBuildU1ListeningP1Items = function () {

    var sp =

      typeof LEX_U1_LISTENING_P1_LABEL === "string"

        ? LEX_U1_LISTENING_P1_LABEL

        : "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";

    var plain =

      typeof W.u1CpeListeningP1LexPlainText === "function"

        ? W.u1CpeListeningP1LexPlainText()

        : "";

    if (

      !plain ||

      typeof U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS === "undefined" ||

      !U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS.length

    ) {

      return [];

    }

    return lexicalGamesHintAnsRowsToWordBankItems(

      plain,

      U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS,

      sp,

      "u1listenp1"

    );

  };



  W.cpeU1WbScrollToList = function () {

    if (typeof cpeU10WbScrollToList === "function") cpeU10WbScrollToList();

  };



  W.u1LexGamesRunDeferredReset = function () {

    if (typeof prepLiveDisconnect === "function") prepLiveDisconnect();

    if (typeof prepEscapeClearSkipTimers === "function") prepEscapeClearSkipTimers();

    if (typeof prepEscapeStopTimer === "function") prepEscapeStopTimer();

    if (typeof prepEscapeIsLockout !== "undefined") prepEscapeIsLockout = false;

    if (typeof prepEscapeHideLockoutUI === "function") prepEscapeHideLockoutUI();

    if (typeof u9FallStopLoop === "function") u9FallStopLoop();

    if (typeof u9FallHideModal === "function") u9FallHideModal();

    if (typeof u9McqResetUI === "function") u9McqResetUI();

    if (typeof u9HearResetUI === "function") u9HearResetUI();

    if (typeof u9HparResetUI === "function") u9HparResetUI();

    if (typeof u9MatchResetUI === "function") u9MatchResetUI();

    if (typeof u9ExpressResetUI === "function") u9ExpressResetUI();

    if (typeof u9FlipResetUI === "function") u9FlipResetUI();

    if (typeof speechSynthesis !== "undefined") speechSynthesis.cancel();

    var scrf = document.getElementById("screen-unit9-fall");

    if (scrf) {

      scrf.classList.remove("playing");

      var intro = document.getElementById("u9-fall-intro");

      var play = document.getElementById("u9-fall-play");

      if (intro) intro.style.display = "";

      if (play) play.style.display = "";

    }

    if (typeof u9FallRunQueue !== "undefined") u9FallRunQueue = [];

    if (typeof u9FallRunTarget !== "undefined") u9FallRunTarget = 0;

    if (typeof u9FallRunDone !== "undefined") u9FallRunDone = 0;

    if (typeof u9FallRoundNumber !== "undefined") u9FallRoundNumber = 0;

    if (typeof u9FallResetSessionState === "function") u9FallResetSessionState();

    if (typeof u9FallHideAnswerRevealBig === "function") u9FallHideAnswerRevealBig();

    if (typeof u9LexProgressSet === "function") {

      u9LexProgressSet("u9-fall-prog-label", "u9-fall-prog-fill", 0, 0);

    }

  };



  W.prepOpenUnit1WordBankCore = function (theme) {

    W.u1LexGamesActive = true;

    if (typeof u10LexGamesActive !== "undefined") u10LexGamesActive = false;

    if (typeof W.u12LexGamesActive !== "undefined") W.u12LexGamesActive = false;

    cpeWbTheme = "u1_listening_p1";

    if (typeof cpeWbCache === "object" && cpeWbCache) {

      delete cpeWbCache.u1_listening_p1;

    }

    if (typeof cpeWordBankEnsureBind === "function") cpeWordBankEnsureBind();

    var wbScr = document.getElementById("screen-unit9-wordbank");

    if (wbScr) {

      wbScr.classList.add("u1-wb-only");

      wbScr.classList.remove("u10-wb-only");

      wbScr.classList.remove("u12-wb-only");

    }

    var leadDef = document.getElementById("cpe-wb-lead-default");

    var leadU1 = document.getElementById("cpe-wb-lead-u1");

    var leadU10 = document.getElementById("cpe-wb-lead-u10");

    var leadU12 = document.getElementById("cpe-wb-lead-u12");

    if (leadDef) leadDef.hidden = true;

    if (leadU1) leadU1.hidden = false;

    if (leadU10) leadU10.hidden = true;

    if (leadU12) leadU12.hidden = true;

    var u1t = document.getElementById("cpe-wb-u1-tabs");

    if (u1t) u1t.hidden = false;

    var u1m = document.getElementById("cpe-wb-u1-modes");

    if (u1m) u1m.hidden = false;

    var u10t = document.getElementById("cpe-wb-u10-tabs");

    if (u10t) u10t.hidden = true;

    var u10m = document.getElementById("cpe-wb-u10-modes");

    if (u10m) u10m.hidden = true;

    var u12t = document.getElementById("cpe-wb-u12-tabs");

    if (u12t) u12t.hidden = true;

    var u12m = document.getElementById("cpe-wb-u12-modes");

    if (u12m) u12m.hidden = true;

    var wbBack = document.getElementById("cpe-wb-hub-back");

    if (wbBack) wbBack.textContent = "\u2190 Level 1";

    var listShell = document.getElementById("cpe-wb-list");

    var statsShell = document.getElementById("cpe-wb-stats");

    if (listShell) listShell.innerHTML = "";

    if (statsShell) statsShell.textContent = "";

    if (typeof W.showScreen === "function") W.showScreen("screen-unit9-wordbank");

    if (typeof u9LexRefreshHubTicks === "function") u9LexRefreshHubTicks();

    if (typeof hubSyncLexGamesNavLabels === "function") hubSyncLexGamesNavLabels();

    window.requestAnimationFrame(function () {

      if (typeof cpeWordBankRender === "function") cpeWordBankRender();

    });

  };



  W.prepOpenUnit1LexReadingPickCore = function (mode) {
    var pick = mode || "fall";
    W.u9PendingLexGame = pick;

    if (typeof W.u9FallStopLoop === "function") W.u9FallStopLoop();
    if (typeof W.u9FallHideModal === "function") W.u9FallHideModal();

    var scr = document.getElementById("screen-unit9-fall");
    if (scr) scr.classList.remove("playing");

    W.u1LexGamesInvalidateFallPool();
    if (typeof W.ensureU9FallPool === "function") W.ensureU9FallPool();

    W.u1LexGamesActive = true;
    W.u10LexGamesActive = false;
    W.u12LexGamesActive = false;
    W.u1LexGamesApplyPoolFilter();

    if (pick === "flip" && typeof W.openUnit9LexFlipGame === "function") W.openUnit9LexFlipGame();
    else if (pick === "mcq" && typeof W.openUnit9McqGame === "function") W.openUnit9McqGame();
    else if (pick === "express" && typeof W.openUnit9ExpressGame === "function") W.openUnit9ExpressGame();
    else if (pick === "hear" && typeof W.openUnit9HearGame === "function") W.openUnit9HearGame();
    else if (pick === "hearPar" && typeof W.openUnit9HparGame === "function") W.openUnit9HparGame();
    else if (pick === "match" && typeof W.openUnit9MatchGame === "function") W.openUnit9MatchGame();
    else if (pick === "sticky") W.prepOpenUnit1StickyGameCore();
    else if (typeof W.openUnit9FallGame === "function") W.openUnit9FallGame();
  };

  W.prepOpenUnit1StickyGameCore = function () {
    W.u1LexGamesInvalidateFallPool();
    if (typeof W.ensureU9FallPool === "function") W.ensureU9FallPool();
    if (!W.prepLiveIsStudentSession) {
      try {
        window.prepLiveStickyStudentJoin = false;
      } catch (eSt) {}
    }
    W.u1LexGamesActive = true;
    W.u10LexGamesActive = false;
    W.u12LexGamesActive = false;
    W.u1LexGamesApplyPoolFilter();
    W.prepCourseHub = W.prepCourseHub || {};
    W.prepCourseHub.stickyLazyModes = W.prepCourseHub.stickyLazyModes || {};
    if (typeof W.u9StickySetHubMode === "function") W.u9StickySetHubMode("u1");
    if (typeof W.showScreen === "function") W.showScreen("screen-unit9-lex-sticky");
    window.requestAnimationFrame(function () {
      if (typeof W.unit1StickyEnsureDom === "function") W.unit1StickyEnsureDom();
      if (typeof W.unit1StickyPrimeLazyModes === "function") W.unit1StickyPrimeLazyModes(W.prepCourseHub);
      if (typeof W.unit1StickyRenderAllPacks === "function") W.unit1StickyRenderAllPacks();
      var sm =
        typeof W.unit1LexGamesPackToStickyMode === "function"
          ? W.unit1LexGamesPackToStickyMode()
          : "u1listenp1";
      if (typeof W.u9StickyShowTask === "function") W.u9StickyShowTask(sm);
    });
  };

  W.prepOpenUnit1PrepEscapeRoomCore = function () {
    W.u1LexGamesActive = true;
    W.u10LexGamesActive = false;
    W.u12LexGamesActive = false;
    W.prepEscapeReturnToUnit10LexGames = false;
    W.prepEscapeReturnToUnit12LexGames = false;
    W.prepEscapeReturnToUnit1LexGames = true;
    W.prepEscapeInitialPack = "u1_listening_p1";
    if (typeof W.openUnit9PrepEscapeRoom === "function") W.openUnit9PrepEscapeRoom();
  };



  W.hubReturnToUnit1LexicalGamesFolder = function () {

    try {

      var u = new URL(window.location.href);

      var changed = false;

      if (u.searchParams.has("u9_speak")) {

        u.searchParams.delete("u9_speak");

        changed = true;

      }

      if (u.searchParams.has("u9_lex_th")) {

        u.searchParams.delete("u9_lex_th");

        changed = true;

      }

      if (changed) {

        var qs = u.searchParams.toString();

        history.replaceState({}, "", u.pathname + (qs ? "?" + qs : "") + (u.hash || ""));

      }

    } catch (errL1g) {}

    W.u1LexGamesActive = false;

    W.u9FallSpeakerFilter = null;

    if (typeof openGenericUnitMenu === "function") {

      openGenericUnitMenu(1);

    } else if (typeof openBuiltInUnitMenu === "function") {

      openBuiltInUnitMenu(1);

    }

  };



    W.LEX_U1_LISTENING_P1_TYPE_TASKS = W.LEX_U1_LISTENING_P1_TYPE_TASKS || [];

    W.lexU1ListeningP1BuildTasks = function () {
        if (W.lexU1ListeningP1BuildTasks.__runOnce) return;
        W.LEX_U1_LISTENING_P1_TYPE_TASKS = [];
        var speaker =
            typeof W.LEX_U1_LISTENING_P1_LABEL === "string"
                ? W.LEX_U1_LISTENING_P1_LABEL
                : "Listening Part 1 \u00b7 Track 1.1 \u00b7 Unit 1 (CPE)";
        var plain =
            typeof W.u1CpeListeningP1LexPlainText === "function"
                ? W.u1CpeListeningP1LexPlainText()
                : W.U1_CPE_LISTENING_P1_LEXIS_PLAIN || "";
        var rows = W.U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS || [];
        var find = W.u9FallFindAnsSpan;
        var build = W.u9FallBuildGapLine;
        if (!plain || typeof find !== "function" || typeof build !== "function" || !rows.length) {
            W.lexU1ListeningP1BuildTasks.__runOnce = true;
            return;
        }
        var tasks = [];
        var gapMark = " ____ ";
        var j;
        for (j = 0; j < rows.length; j++) {
            var item = rows[j];
            if (!item || !item.ans) continue;
            var phrase = String(item.ans).trim();
            var headword =
                item.headword != null && String(item.headword).trim() !== ""
                    ? String(item.headword).trim()
                    : "";
            if (!phrase || find(plain, phrase) == null) continue;
            var gapLine = build(plain, phrase, speaker);
            var g = gapLine.indexOf(gapMark);
            if (g === -1) continue;
            tasks.push({
                speaker: speaker,
                before: gapLine.slice(0, g),
                after: gapLine.slice(g + gapMark.length),
                ans: phrase,
                altAns: headword && headword !== phrase ? headword : ""
            });
        }
        W.LEX_U1_LISTENING_P1_TYPE_TASKS = tasks;
        W.lexU1ListeningP1BuildTasks.__runOnce = true;
    };

    W.prepEscapeEnrichFromU1ListeningP1Row = function (row) {
        var key = typeof W.normalizeLexAns === "function" ? W.normalizeLexAns(row.ans) : "";
        if (!key) return null;
        W.lexU1ListeningP1BuildTasks();
        var tasks = W.LEX_U1_LISTENING_P1_TYPE_TASKS || [];
        var i;
        for (i = 0; i < tasks.length; i++) {
            var t = tasks[i];
            if (!t || !t.ans) continue;
            var tk = typeof W.normalizeLexAns === "function" ? W.normalizeLexAns(t.ans) : "";
            var alt = t.altAns && typeof W.normalizeLexAns === "function" ? W.normalizeLexAns(t.altAns) : "";
            if (tk !== key && alt !== key) continue;
            return {
                before: t.before,
                after: t.after,
                ans: t.ans,
                altAns: t.altAns || "",
                hint: row.hint,
                speaker: row.speaker,
                wbId: row.wbId
            };
        }
        return null;
    };

    W.prepOpenUnit1LexGamesHubCore = function () {

    W.u1LexGamesInvalidateFallPool();

    if (typeof W.ensureU9FallPool === "function") W.ensureU9FallPool();

    W.u1LexGamesActive = true;

    W.u10LexGamesActive = false;

    W.u12LexGamesActive = false;

    W.lexGamesHubIsUnit8 = false;

    W.u1LexGamesApplyPoolFilter();

    W.prepOpenUnit1WordBankCore("u1_listening_p1");

    var runReset = function () {

      W.u1LexGamesRunDeferredReset();

    };

    if (window.requestIdleCallback) {

      window.requestIdleCallback(runReset, { timeout: 800 });

    } else {

      window.requestAnimationFrame(function () {

        window.requestAnimationFrame(runReset);

      });

    }

  };

})(typeof window !== "undefined" ? window : globalThis);
