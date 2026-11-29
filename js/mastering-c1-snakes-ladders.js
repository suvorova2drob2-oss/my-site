(function (global) {
  "use strict";

  var COLORS = ["#f472b6", "#7dd3fc", "#a3e635", "#fbbf24", "#c4b5fd", "#fb923c", "#2dd4bf", "#f87171"];

  var DICE_PIPS = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  function mount(cfg) {
    var data = cfg.data;
    var root = document.getElementById(cfg.rootId);
    if (!data || !root) return;

    var lobby = root.querySelector("[data-snl-lobby]");
    var gameUi = root.querySelector("[data-snl-game]");
    var chipsEl = root.querySelector("[data-snl-chips]");
    var nameInp = root.querySelector("[data-snl-name]");
    var btnAdd = root.querySelector("[data-snl-add]");
    var btnStart = root.querySelector("[data-snl-start]");
    var boardEl = root.querySelector("[data-snl-board]");
    var svgEl = root.querySelector("[data-snl-svg]");
    var turnEl = root.querySelector("[data-snl-turn]");
    var diceEl = root.querySelector("[data-snl-dice]");
    var rollOut = root.querySelector("[data-snl-roll]");
    var btnRoll = root.querySelector("[data-snl-roll-btn]");
    var wordPrompt = root.querySelector("[data-snl-word]");
    var btnOk = root.querySelector("[data-snl-ok]");
    var btnMiss = root.querySelector("[data-snl-miss]");
    var logEl = root.querySelector("[data-snl-log]");
    var winEl = root.querySelector("[data-snl-win]");

    var players = [];
    var gameOn = false;
    var cur = 0;
    var awaitingVocab = false;
    var missNext = {};
    var cellRects = {};
    var lastRoll = 0;

    function log(msg) {
      if (!logEl) return;
      var line = document.createElement("div");
      line.textContent = msg;
      logEl.prepend(line);
    }

    function renderRules() {
      var ul = root.querySelector("[data-snl-rules]");
      if (!ul || !data.rules) return;
      ul.innerHTML = data.rules.map(function (r) {
        return "<li>" + r + "</li>";
      }).join("");
    }

    function buildBoard() {
      if (!boardEl) return;
      boardEl.innerHTML = "";
      data.rows.forEach(function (row) {
        var rowDiv = document.createElement("div");
        rowDiv.className = "snl-row" + (row.cells.length === 5 ? " is-narrow" : "");
        row.cells.forEach(function (cell) {
          var div = document.createElement("div");
          div.className = "snl-cell";
          var id;
          if (typeof cell === "object") {
            id = cell.id;
            div.classList.add(id === "start" ? "is-start" : "is-finish");
            div.setAttribute("data-snl-square", id);
            div.innerHTML =
              '<span>' +
              cell.label +
              '</span><div class="snl-tokens" data-snl-tokens="' +
              id +
              '"></div>';
          } else {
            id = String(cell);
            div.setAttribute("data-snl-square", id);
            if (data.snakes[cell]) div.classList.add("has-snake-head");
            if (data.ladders[cell]) div.classList.add("has-ladder-foot");
            div.innerHTML =
              '<span class="snl-cell-num">' +
              cell +
              "</span>" +
              '<span class="snl-cell-word">' +
              (data.words[cell] || "") +
              "</span>" +
              '<div class="snl-tokens" data-snl-tokens="' +
              cell +
              '"></div>';
          }
          rowDiv.appendChild(div);
        });
        boardEl.appendChild(rowDiv);
      });
      requestAnimationFrame(drawLinks);
    }

    function squareCenter(squareId) {
      var el = root.querySelector('[data-snl-square="' + squareId + '"]');
      if (!el || !boardEl) return null;
      var shell = boardEl.parentElement;
      var er = el.getBoundingClientRect();
      var sr = shell.getBoundingClientRect();
      return {
        x: er.left - sr.left + er.width / 2,
        y: er.top - sr.top + er.height / 2,
      };
    }

    function drawLinks() {
      if (!svgEl || !boardEl) return;
      var shell = boardEl.parentElement;
      var w = shell.clientWidth;
      var h = shell.clientHeight;
      svgEl.setAttribute("viewBox", "0 0 " + w + " " + h);
      var lines = [];
      Object.keys(data.snakes).forEach(function (head) {
        var a = squareCenter(head);
        var b = squareCenter(data.snakes[head]);
        if (a && b) lines.push({ cls: "snake", a: a, b: b });
      });
      Object.keys(data.ladders).forEach(function (foot) {
        var a = squareCenter(foot);
        var b = squareCenter(data.ladders[foot]);
        if (a && b) lines.push({ cls: "ladder", a: a, b: b });
      });
      svgEl.innerHTML = lines
        .map(function (ln) {
          return (
            '<line class="' +
            ln.cls +
            '" x1="' +
            ln.a.x +
            '" y1="' +
            ln.a.y +
            '" x2="' +
            ln.b.x +
            '" y2="' +
            ln.b.y +
            '"/>'
          );
        })
        .join("");
    }

    function paintDice(n) {
      if (!diceEl) return;
      var cells = diceEl.querySelectorAll(".snl-pip");
      var on = DICE_PIPS[n] || [];
      cells.forEach(function (c, i) {
        c.classList.toggle("on", on.indexOf(i) >= 0);
      });
    }

    function initDice() {
      if (!diceEl) return;
      diceEl.innerHTML = "";
      for (var i = 0; i < 9; i++) {
        var pip = document.createElement("span");
        pip.className = "snl-pip";
        diceEl.appendChild(pip);
      }
      paintDice(1);
    }

    function renderChips() {
      if (!chipsEl) return;
      chipsEl.innerHTML = players
        .map(function (p, i) {
          return (
            '<span class="snl-chip">' +
            '<span class="snl-chip-dot" style="background:' +
            p.color +
            '"></span>' +
            p.name +
            '<button type="button" data-snl-rm="' +
            i +
            '" aria-label="Remove">×</button></span>'
          );
        })
        .join("");
      chipsEl.querySelectorAll("[data-snl-rm]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (gameOn) return;
          var idx = Number(btn.getAttribute("data-snl-rm"));
          players.splice(idx, 1);
          renderChips();
          btnStart.disabled = players.length < 1;
        });
      });
      if (btnStart) btnStart.disabled = players.length < 1;
    }

    function addPlayer() {
      if (gameOn || !nameInp) return;
      var name = String(nameInp.value || "").trim();
      if (!name) return;
      players.push({
        name: name,
        color: COLORS[players.length % COLORS.length],
        pos: 0,
      });
      nameInp.value = "";
      renderChips();
    }

    function squareLabel(pos) {
      if (pos === 0) return "start";
      if (pos >= 25) return "finish";
      return String(pos);
    }

    function renderTokens() {
      root.querySelectorAll("[data-snl-tokens]").forEach(function (el) {
        el.innerHTML = "";
      });
      players.forEach(function (p, i) {
        var sid = squareLabel(p.pos);
        var host = root.querySelector('[data-snl-tokens="' + sid + '"]');
        if (!host) return;
        var tok = document.createElement("span");
        tok.className = "snl-token";
        tok.style.background = p.color;
        tok.title = p.name;
        host.appendChild(tok);
      });
    }

    function updateTurnText(extra) {
      if (!turnEl || !gameOn) return;
      var p = players[cur];
      var miss = missNext[cur];
      turnEl.innerHTML =
        "Turn: <strong>" +
        p.name +
        "</strong>" +
        (miss ? " · <em>skipped turn (vocab)</em>" : "") +
        (extra ? "<br />" + extra : "");
    }

    function startGame() {
      if (players.length < 1) return;
      gameOn = true;
      cur = 0;
      missNext = {};
      players.forEach(function (p) {
        p.pos = 0;
      });
      if (lobby) lobby.querySelectorAll("input,button").forEach(function (el) {
        if (el !== btnRoll && !el.hasAttribute("data-snl-start")) {
          if (el.hasAttribute("data-snl-add") || el.hasAttribute("data-snl-name")) el.disabled = true;
        }
      });
      if (gameUi) gameUi.classList.add("is-on");
      if (winEl) winEl.classList.remove("show");
      if (logEl) logEl.innerHTML = "";
      log("Game started · " + players.length + " player(s).");
      renderTokens();
      updateTurnText();
      awaitingVocab = false;
      if (btnRoll) btnRoll.disabled = false;
    }

    function nextPlayer() {
      awaitingVocab = false;
      if (wordPrompt) wordPrompt.classList.remove("show");
      cur = (cur + 1) % players.length;
      if (missNext[cur]) {
        log(players[cur].name + " misses a turn.");
        missNext[cur] = false;
        cur = (cur + 1) % players.length;
      }
      updateTurnText();
      if (btnRoll) btnRoll.disabled = false;
    }

    function applySnakeLadder(pos) {
      if (data.snakes[pos]) return { pos: data.snakes[pos], msg: "Snake! " + pos + " → " + data.snakes[pos] };
      if (data.ladders[pos]) return { pos: data.ladders[pos], msg: "Ladder! " + pos + " → " + data.ladders[pos] };
      return { pos: pos, msg: "" };
    }

    function showVocab(pos) {
      if (pos <= 0 || pos > 24) {
        nextPlayer();
        return;
      }
      awaitingVocab = true;
      if (wordPrompt) {
        wordPrompt.classList.add("show");
        wordPrompt.innerHTML =
          "<strong>Your word:</strong> " +
          data.words[pos] +
          " — say a sentence and pronounce it clearly.";
      }
      if (btnRoll) btnRoll.disabled = true;
    }

    function finishMove(pos, rollMsg) {
      var p = players[cur];
      var sl = applySnakeLadder(pos);
      p.pos = sl.pos >= 25 ? 25 : sl.pos;
      renderTokens();
      var extra = rollMsg + (sl.msg ? " · " + sl.msg : "");
      if (p.pos >= 25) {
        if (winEl) {
          winEl.textContent = p.name + " wins! Well done.";
          winEl.classList.add("show");
        }
        log(p.name + " reached FINISH!");
        if (btnRoll) btnRoll.disabled = true;
        return;
      }
      updateTurnText(extra);
      log(p.name + " rolled, now on " + (p.pos || "START") + (sl.msg ? " (" + sl.msg + ")" : ""));
      showVocab(p.pos);
    }

    function doRoll() {
      if (!gameOn || awaitingVocab) return;
      var p = players[cur];
      if (missNext[cur]) {
        missNext[cur] = false;
        log(p.name + " skips turn.");
        nextPlayer();
        return;
      }
      btnRoll.disabled = true;
      diceEl.classList.add("is-rolling");
      var ticks = 0;
      var interval = setInterval(function () {
        var r = 1 + Math.floor(Math.random() * 6);
        paintDice(r);
        ticks++;
        if (ticks > 8) {
          clearInterval(interval);
          diceEl.classList.remove("is-rolling");
          lastRoll = r;
          if (rollOut) rollOut.textContent = String(r);
          var newPos = Math.min(p.pos + r, 25);
          var rollMsg = "Rolled " + r;
          finishMove(newPos, rollMsg);
        }
      }, 70);
    }

    function vocabOk() {
      if (!awaitingVocab) return;
      log(players[cur].name + " — vocabulary OK.");
      nextPlayer();
    }

    function vocabMiss() {
      if (!awaitingVocab) return;
      missNext[cur] = true;
      log(players[cur].name + " — missed vocab · skip your next turn.");
      nextPlayer();
    }

    renderRules();
    buildBoard();
    initDice();
    renderChips();

    if (btnAdd) btnAdd.addEventListener("click", addPlayer);
    if (nameInp) {
      nameInp.addEventListener("keydown", function (e) {
        if (e.key === "Enter") addPlayer();
      });
    }
    if (btnStart) {
      btnStart.disabled = true;
      btnStart.addEventListener("click", startGame);
    }
    if (btnRoll) btnRoll.addEventListener("click", doRoll);
    if (btnOk) btnOk.addEventListener("click", vocabOk);
    if (btnMiss) btnMiss.addEventListener("click", vocabMiss);

    window.addEventListener("resize", function () {
      if (gameOn) drawLinks();
    });
  }

  global.MC1_SNAKES_LADDERS = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis);