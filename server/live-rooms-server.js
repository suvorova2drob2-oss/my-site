/**
 * Live classroom rooms API (Quizizz-style thin backend).
 * POST /live  { "op": "...", ... }
 * Response: { "ok": true, "result": ... } | { "ok": false, "error": "..." }
 *
 * Local:  npm run live:rooms   → http://127.0.0.1:8787/live
 */
"use strict";

const path = require("path");
const fs = require("fs");
const express = require("express");
const compression = require("compression");
const { createTeacherStoreRouter } = require("./teacher-store-api");

const PORT = Number(process.env.PORT || 8787);
const ROOT = path.join(__dirname, "..");
const ROBLOX_ROOT = String(
  process.env.ROBLOX_ROOT || path.join(ROOT, "..", "roblox")
);
const CLUMSY_ROOT = String(
  process.env.CLUMSY_ROOT || path.join(ROOT, "..", "clumsy-and-his-friends")
);
// Outside the repo so `git reset --hard` on deploy never touches teacher data.
const TEACHER_STORE_DIR = String(
  process.env.TEACHER_STORE_DIR || path.join(ROOT, "..", "teacher-store-data")
);
// Local default = this machine. On VPS set PUBLIC_ORIGIN in systemd (ege-live-rooms.service).
const PUBLIC_ORIGIN = String(
  process.env.PUBLIC_ORIGIN || "http://127.0.0.1:8787"
).replace(/\/$/, "");
const allowedOrigins = String(process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map(function (x) {
    return x.trim();
  })
  .filter(Boolean);

const DECK_PATHS = {
  "ege-listening-matching": "/ege/ege-listening-matching.html",
  "ege-listening-tfns": "/ege/ege-listening-tfns.html",
  "ege-listening-mc": "/ege/ege-listening-mc.html",
  "ege-reading-matching-headlines": "/ege/ege-reading-matching-headlines.html",
  "ege-reading-gapped-text": "/ege/ege-reading-gapped-text.html",
  "ege-reading-mc": "/ege/ege-reading-multiple-choice.html",
  "ege-grammar-exam": "/ege/ege-grammar-exam.html",
  "ege-word-formation-exam": "/ege/ege-word-formation-exam.html",
  "ege-lexis-exam": "/ege/ege-lexis-exam.html",
  "oge-listening-matching": "/oge/oge-listening-matching.html",
  "oge-listening-mc": "/oge/oge-listening-mc.html",
  "oge-listening-interview": "/oge/oge-listening-interview.html",
  "oge-listening-tfns": "/oge/oge-reading-tfns.html",
  "oge-reading-tfns": "/oge/oge-reading-tfns.html",
  "oge-reading-matching-headlines": "/oge/oge-reading-matching-headlines.html",
  "oge-grammar-exam": "/oge/oge-grammar-exam.html",
  "oge-word-formation-exam": "/oge/oge-word-formation-exam.html",
  "oge-writing": "/oge/oge-writing.html",
  "oge-listening-1-4": "/oge/oge-listening-1-4.html",
  "oge-listening-5": "/oge/oge-listening-5.html",
  "oge-listening-6-11": "/oge/oge-listening-6-11.html",
  "oge-reading-12": "/oge/oge-reading-12.html",
  "oge-reading-13-19": "/oge/oge-reading-13-19.html",
  "oge-grammar-20-28": "/oge/oge-grammar-20-28.html",
  "oge-word-formation-29-34": "/oge/oge-word-formation-29-34.html",
  "oge-writing-35": "/oge/oge-writing-35.html",
  "oge-speaking-v1": "/oge/oge-speaking-v1.html",
  "oge-speaking-v2": "/oge/oge-speaking-v2.html",
  "oge-speaking-v3": "/oge/oge-speaking-v3.html",
  "oge-speaking-v4": "/oge/oge-speaking-v4.html",
  "oge-speaking-v5": "/oge/oge-speaking-v5.html",
  "oge-grammar-gym-verb-pump": "/oge/oge-grammar-gym-verb-pump.html",
  "oge-grammar-gym-understanding-verbs": "/oge/oge-grammar-gym-understanding-verbs.html",
  "oge-grammar-gym-pronoun-switch": "/oge/oge-grammar-gym-pronoun-switch.html",
  "oge-grammar-gym-rank-up": "/oge/oge-grammar-gym-rank-up.html",
  "oge-grammar-gym-flex-scale": "/oge/oge-grammar-gym-flex-scale.html",
  "oge-grammar-gym-many-mode": "/oge/oge-grammar-gym-many-mode.html",
  "oge-grammar-gym-word-tags": "/oge/oge-grammar-gym-word-tags.html",
  "oge-word-formation-gym-noun-builder": "/oge/oge-word-formation-gym-noun-builder.html",
  "oge-word-formation-gym-verb-remix": "/oge/oge-word-formation-gym-verb-remix.html",
  "oge-word-formation-gym-adjective-atlas": "/oge/oge-word-formation-gym-adjective-atlas.html",
  "oge-word-formation-gym-adverb-flow": "/oge/oge-word-formation-gym-adverb-flow.html",
  "oge-word-formation-gym-castaway-exam": "/oge/oge-word-formation-gym-castaway-exam.html",
  "fce-u1-ttt-gaps": "/unit1-class-games/tic-tac-toe-gaps.html",
  "fce-u1-ttt-pair": "/unit1-class-games/pair-questions.html",
  "fce-u1-pict": "/class-games/pictionary.html"
};

function deckPrefixOf(deckId) {
  const raw = String(deckId || "");
  const cut = raw.indexOf(":");
  return cut >= 0 ? raw.slice(0, cut) : raw;
}

function normalizePublicOrigin(raw) {
  const s = String(raw || "")
    .trim()
    .replace(/\/$/, "");
  if (!/^https?:\/\//i.test(s)) return "";
  return s;
}

function packFromDeckId(deckId) {
  const raw = String(deckId || "");
  const cut = raw.indexOf(":");
  if (cut < 0) return "";
  const pack = raw.slice(cut + 1).trim();
  return pack && pack !== "all" ? pack : "";
}

/** Balance X/O automatically — students must not pick a team. */
function countTeams(room) {
  let x = 0;
  let o = 0;
  if (!room || !room.players) return { x: 0, o: 0 };
  room.players.forEach(function (p) {
    if (!p || p.isHost) return;
    if (p.team === "X") x += 1;
    else if (p.team === "O") o += 1;
  });
  return { x: x, o: o };
}

function autoTeamForRoom(room) {
  const c = countTeams(room);
  return c.x <= c.o ? "X" : "O";
}

function ensurePlayerTeam(room, player) {
  if (!player || player.isHost) return "";
  if (player.team === "X" || player.team === "O") return player.team;
  player.team = autoTeamForRoom(room);
  return player.team;
}

/** Fix missing or skewed X/O in lobby (stable join order). */
function ensureAllPlayerTeams(room) {
  if (!room || !room.players) return;
  if (room.phase && room.phase !== "lobby") return;
  const students = [];
  room.players.forEach(function (p, id) {
    if (p && !p.isHost) students.push({ id: id, p: p });
  });
  if (!students.length) return;
  students.forEach(function (row) {
    ensurePlayerTeam(room, row.p);
  });
  const c = countTeams(room);
  const n = students.length;
  if (n >= 2 && ((c.x >= 2 && c.o === 0) || (c.o >= 2 && c.x === 0))) {
    students.forEach(function (row, i) {
      row.p.team = i % 2 === 0 ? "X" : "O";
    });
  }
}

function studentInviteUrl(roomCode, deckId, unitId, originOverride) {
  const origin = normalizePublicOrigin(originOverride) || PUBLIC_ORIGIN;
  const prefix = deckPrefixOf(deckId);
  const page = DECK_PATHS[prefix] || "/ege/ege-listening-matching.html";
  let url = origin + page + "?room=" + encodeURIComponent(roomCode) + "&as=student";
  const unit = String(unitId || "").trim();
  if (unit) url += "&unit=" + encodeURIComponent(unit);
  const pack = packFromDeckId(deckId);
  if (pack) url += "&pack=" + encodeURIComponent(pack);
  return url;
}

/** @type {Map<string, object>} */
const rooms = new Map();
/** UNO classroom rooms, keyed by SuvorovaGames assignment id. */
const unoRooms = new Map();

function normalizeAssignId(value) {
  return String(value || "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, 80);
}

function unoSnapshot(room) {
  if (!room) return null;
  return {
    assignId: room.assignId,
    started: !!room.started,
    startedAt: room.startedAt || null,
    players: room.players.slice(),
    gameId: room.gameId || "genki-uno",
    pack: room.pack || "vegetables",
    state: room.state || null,
    stateVersion: Number(room.stateVersion || 0),
    updatedAt: Number(room.updatedAt || Date.now())
  };
}

function ensureUnoRoom(assignId, seed) {
  const id = normalizeAssignId(assignId);
  if (!id) throw new Error("assignId required");
  let room = unoRooms.get(id);
  if (!room) {
    room = {
      assignId: id,
      started: false,
      startedAt: null,
      players: [],
      gameId: (seed && seed.gameId) || "genki-uno",
      pack: (seed && seed.pack) || "vegetables",
      state: null,
      stateVersion: 0,
      updatedAt: Date.now()
    };
    unoRooms.set(id, room);
  }
  return room;
}

function touchUno(room) {
  room.updatedAt = Date.now();
  return unoSnapshot(room);
}

function randToken(len) {
  const alphabet = "abcdefghijkmnopqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < (len || 12); i += 1) {
    s += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return s;
}

function normalizeRoom(code) {
  return String(code || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 12);
}

function normalizeItems(raw) {
  if (!Array.isArray(raw)) return null;
  return raw.slice(0, 64).map(function (it, idx) {
    const answer = String((it && it.answer) != null ? it.answer : "").slice(0, 64);
    const filled =
      it && typeof it.filled === "boolean" ? !!it.filled : answer.length > 0;
    return {
      id: String((it && it.id) || "q" + (idx + 1)).slice(0, 32),
      label: String((it && it.label) || it.id || "Q" + (idx + 1)).slice(0, 80),
      correct: !!(it && it.correct),
      answer: answer,
      expected: String((it && it.expected) != null ? it.expected : "").slice(0, 64),
      answerText: String((it && it.answerText) != null ? it.answerText : "").slice(0, 600),
      expectedText: String((it && it.expectedText) != null ? it.expectedText : "").slice(
        0,
        600
      ),
      prompt: String((it && it.prompt) != null ? it.prompt : "").slice(0, 700),
      filled: filled
    };
  });
}

/** Rank: most correct first, then who reached that count faster, then accuracy %, then name. */
function sortLeaderboardRows(a, b) {
  var ca = Number(a.correctCount) || 0;
  var cb = Number(b.correctCount) || 0;
  if (cb !== ca) return cb - ca;
  var ra = Number(a.rankAt) || 0;
  var rb = Number(b.rankAt) || 0;
  if (ra && rb && ra !== rb) return ra - rb;
  if (b.score !== a.score) return b.score - a.score;
  return String(a.displayName || "").localeCompare(String(b.displayName || ""));
}

function snapshot(roomCode) {
  const code = normalizeRoom(roomCode);
  const r = rooms.get(code);
  if (!r) return null;
  ensureAllPlayerTeams(r);
  const leaderboard = [];
  const players = [];
  r.players.forEach(function (p, id) {
    if (p.isHost) return;
    leaderboard.push({
      playerId: id,
      displayName: p.displayName,
      score: Number(p.score || 0),
      submitted: !!p.submitted,
      attempts: Number(p.attempts || 0),
      correctCount: Number(p.correctCount || 0),
      totalCount: Number(p.totalCount || 0),
      items: Array.isArray(p.items) ? p.items : []
    });
    players.push({ id: id, displayName: p.displayName, team: p.team || "" });
  });
  leaderboard.sort(sortLeaderboardRows);
  let allSubmitted = false;
  if (leaderboard.length > 0) {
    allSubmitted = leaderboard.every(function (row) {
      return !!row.submitted;
    });
  }
  return {
    roomCode: code,
    deckId: r.deckId,
    phase: r.phase,
    cardIndex: r.cardIndex,
    leaderboard: leaderboard,
    players: players,
    allSubmitted: allSubmitted,
    gameState: r.gameState || null,
    gameStateVersion: Number(r.gameStateVersion || 0),
    pendingTttActions: Array.isArray(r.pendingTttActions)
      ? r.pendingTttActions.slice(-20)
      : []
  };
}

function handleOp(op, body) {
  switch (op) {
    case "createRoom": {
      let roomCode = "";
      for (let i = 0; i < 16; i += 1) {
        const c = randToken(5).toUpperCase();
        if (!rooms.has(c)) {
          roomCode = c;
          break;
        }
      }
      if (!roomCode) throw new Error("Could not allocate room code");
      const hostToken = randToken(24);
      const deckId = String((body && body.deckId) || "ege").slice(0, 96);
      rooms.set(roomCode, {
        deckId: deckId,
        hostToken: hostToken,
        phase: "lobby",
        cardIndex: 0,
        players: new Map(),
        createdAt: Date.now(),
        gameState: null,
        gameStateVersion: 0,
        pendingTttActions: []
      });
      // Teacher is host only — not a player on the leaderboard.
      const unitId = String((body && body.unitId) || "").trim();
      const reqOrigin = normalizePublicOrigin(body && body.requestOrigin);
      return {
        roomCode: roomCode,
        hostToken: hostToken,
        studentUrl: studentInviteUrl(roomCode, deckId, unitId, reqOrigin)
      };
    }
    case "joinRoom": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const displayName = String((body && body.displayName) || "Student")
        .trim()
        .slice(0, 40);
      const nameKey = displayName.toLowerCase();
      const replaceId = String((body && body.replacePlayerId) || "");

      let existingId = null;
      r.players.forEach(function (p, id) {
        if (p.isHost) return;
        if (String(p.displayName || "").trim().toLowerCase() === nameKey) {
          existingId = id;
        }
      });

      // Rename existing seat (Сменить имя) — do not create a second player
      if (replaceId && r.players.has(replaceId)) {
        const old = r.players.get(replaceId);
        if (old && !old.isHost) {
          if (existingId && existingId !== replaceId) {
            r.players.delete(replaceId);
            const keep = r.players.get(existingId);
            return {
              playerId: existingId,
              displayName: keep.displayName,
              attempts: Number(keep.attempts || 0),
              rejoined: true
            };
          }
          old.displayName = displayName;
          return {
            playerId: replaceId,
            displayName: displayName,
            attempts: Number(old.attempts || 0),
            renamed: true
          };
        }
      }

      if (existingId) {
        const ex = r.players.get(existingId);
        ensureAllPlayerTeams(r);
        const team = ex.team === "O" ? "O" : "X";
        return {
          playerId: existingId,
          displayName: ex.displayName,
          attempts: Number(ex.attempts || 0),
          team: team,
          rejoined: true
        };
      }
      const playerId = "p_" + randToken(8);
      const row = {
        displayName: displayName,
        score: 0,
        isHost: false,
        submitted: false,
        attempts: 0,
        items: [],
        correctCount: 0,
        totalCount: 0,
        peakCorrect: 0,
        rankAt: 0,
        team: ""
      };
      r.players.set(playerId, row);
      ensureAllPlayerTeams(r);
      const assignedTeam = r.players.get(playerId).team || "X";
      return {
        playerId: playerId,
        displayName: displayName,
        attempts: 0,
        team: assignedTeam
      };
    }
    case "renamePlayer": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const playerId = String((body && body.playerId) || "");
      const p = r.players.get(playerId);
      if (!p || p.isHost) throw new Error("Player not found");
      const displayName = String((body && body.displayName) || "")
        .trim()
        .slice(0, 40);
      if (!displayName) throw new Error("Name required");

      // If another seat already has this name, merge into it and drop the old seat
      let otherId = null;
      const nameKey = displayName.toLowerCase();
      r.players.forEach(function (pl, id) {
        if (pl.isHost || id === playerId) return;
        if (String(pl.displayName || "").trim().toLowerCase() === nameKey) {
          otherId = id;
        }
      });
      if (otherId) {
        r.players.delete(playerId);
        const keep = r.players.get(otherId);
        return {
          playerId: otherId,
          displayName: keep.displayName,
          attempts: Number(keep.attempts || 0),
          merged: true
        };
      }

      p.displayName = displayName;
      return {
        playerId: playerId,
        displayName: displayName,
        attempts: Number(p.attempts || 0),
        renamed: true
      };
    }
    case "submitAnswer": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const playerId = String((body && body.playerId) || "");
      const p = r.players.get(playerId);
      if (!p) throw new Error("Player not found");
      if (p.isHost) throw new Error("Host is not a player");

      const isDraft = !!(body && (body.draft === true || body.submitted === false));
      const items = normalizeItems(body && body.items);
      if (items) {
        p.items = items;
        p.correctCount = items.filter(function (it) {
          return it.filled && it.correct;
        }).length;
        p.totalCount = items.length;
        if (p.correctCount > Number(p.peakCorrect || 0)) {
          p.peakCorrect = p.correctCount;
          p.rankAt = Date.now();
        }
        if (isDraft) {
          // Retry / typing — keep attempt count, unlock for another final submit
          p.submitted = false;
        } else {
          p.attempts = Number(p.attempts || 0) + 1;
          p.submitted = true;
        }
        if (p.totalCount > 0) {
          p.score = Math.round((p.correctCount / p.totalCount) * 100);
        } else {
          p.score = 0;
        }
      } else if (body && body.score != null && body.score !== "") {
        p.score = Math.max(0, Math.min(100, Math.round(Number(body.score) || 0)));
        if (isDraft) {
          p.submitted = false;
        } else {
          p.attempts = Number(p.attempts || 0) + 1;
          p.submitted = true;
        }
      } else if (body && body.correct) {
        let bonus = 0;
        const latencyMs = body.latencyMs != null ? Number(body.latencyMs) : null;
        if (latencyMs != null && latencyMs < 2500) {
          bonus = Math.max(0, Math.min(5, Math.floor((2500 - latencyMs) / 400)));
        }
        p.score = Number(p.score || 0) + 10 + bonus;
        if (isDraft) {
          p.submitted = false;
        } else {
          p.attempts = Number(p.attempts || 0) + 1;
          p.submitted = true;
        }
      }

      // Do not auto-switch to leaderboard — teacher clicks «Завершить игру».
      return null;
    }
    case "getSnapshot": {
      const code = normalizeRoom(body && body.roomCode);
      if (!code) throw new Error("roomCode required");
      return snapshot(code);
    }
    case "setPhase": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      if (!body || body.hostToken !== r.hostToken) throw new Error("Host only");
      const phase = String((body && body.phase) || "lobby");
      if (["lobby", "playing", "leaderboard"].indexOf(phase) < 0) {
        throw new Error("Invalid phase");
      }
      r.phase = phase;
      return null;
    }
    case "advanceCard": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      if (!body || body.hostToken !== r.hostToken) throw new Error("Host only");
      r.cardIndex = Math.max(0, Math.floor(Number(body.cardIndex) || 0));
      return null;
    }
    case "closeRoom": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      if (!body || body.hostToken !== r.hostToken) throw new Error("Host only");
      rooms.delete(code);
      return { closed: true, roomCode: code };
    }
    case "setGameState": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      if (!body || body.hostToken !== r.hostToken) throw new Error("Host only");
      const gs = body && body.gameState;
      if (gs != null && typeof gs !== "object") throw new Error("gameState must be object");
      if (gs && JSON.stringify(gs).length > 120000) throw new Error("gameState too large");
      const base = body && body.baseVersion;
      if (base != null && Number(base) < Number(r.gameStateVersion || 0)) {
        throw new Error("conflict: stale gameState");
      }
      r.gameState = gs || null;
      r.gameStateVersion = Number(r.gameStateVersion || 0) + 1;
      if (body && body.clearPending) r.pendingTttActions = [];
      return { gameStateVersion: r.gameStateVersion };
    }
    case "tttSubmit": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const playerId = String((body && body.playerId) || "");
      const p = r.players.get(playerId);
      if (!p || p.isHost) throw new Error("Player not found");
      if (!Array.isArray(r.pendingTttActions)) r.pendingTttActions = [];
      r.pendingTttActions.push({
        playerId: playerId,
        displayName: p.displayName,
        team: p.team || "",
        kind: String((body && body.kind) || "mcq").slice(0, 12),
        cell: Math.max(-1, Math.min(8, Math.floor(Number(body.cell)))),
        value: String((body && body.value) != null ? body.value : "").slice(0, 240),
        at: Date.now()
      });
      if (r.pendingTttActions.length > 40) {
        r.pendingTttActions = r.pendingTttActions.slice(-40);
      }
      return null;
    }
    case "pictSubmit": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const playerId = String((body && body.playerId) || "");
      const p = r.players.get(playerId);
      if (!p || p.isHost) throw new Error("Player not found");
      const phrase = String((body && body.phrase) || "")
        .trim()
        .slice(0, 120);
      const imageData = String((body && body.imageData) || "");
      if (!phrase || !imageData) throw new Error("phrase and imageData required");
      if (imageData.length > 120000) throw new Error("Image too large");
      if (!r.gameState || r.gameState.phase !== "draw") {
        throw new Error("Not in drawing phase");
      }
      if (!r.gameState.submissions || typeof r.gameState.submissions !== "object") {
        r.gameState.submissions = {};
      }
      r.gameState.submissions[playerId] = {
        displayName: p.displayName,
        phrase: phrase,
        imageData: imageData,
        ready: true,
        at: Date.now()
      };
      r.gameStateVersion = Number(r.gameStateVersion || 0) + 1;
      return { gameStateVersion: r.gameStateVersion };
    }
    case "setPlayerTeam": {
      const code = normalizeRoom(body && body.roomCode);
      const r = rooms.get(code);
      if (!r) throw new Error("Room not found");
      const playerId = String((body && body.playerId) || "");
      const p = r.players.get(playerId);
      if (!p || p.isHost) throw new Error("Player not found");
      const team = String((body && body.team) || "")
        .toUpperCase()
        .slice(0, 1);
      p.team = team === "X" || team === "O" ? team : "";
      return { playerId: playerId, team: p.team };
    }
    case "unoResetRoom": {
      const id = normalizeAssignId(body && body.assignId);
      if (!id) throw new Error("assignId required");
      const previous = unoRooms.get(id);
      const room = {
        assignId: id,
        started: false,
        startedAt: null,
        players: [],
        gameId: String((body && body.gameId) || (previous && previous.gameId) || "genki-uno")
          .slice(0, 40),
        pack: String((body && body.pack) || (previous && previous.pack) || "vegetables")
          .slice(0, 40),
        state: null,
        stateVersion: Number((previous && previous.stateVersion) || 0) + 1,
        updatedAt: Date.now()
      };
      unoRooms.set(id, room);
      return unoSnapshot(room);
    }
    case "unoJoinRoom": {
      const room = ensureUnoRoom(body && body.assignId, body);
      const name = String((body && body.name) || "").trim().slice(0, 40);
      if (!name) throw new Error("Name required");
      const key = name.toLowerCase();
      const found = room.players.findIndex(function (player) {
        return String(player.name || "").toLowerCase() === key;
      });
      const row = { name: name, joinedAt: new Date().toISOString() };
      if (found >= 0) {
        room.players[found] = row;
      } else {
        if (room.players.length >= 6) throw new Error("Room is full");
        room.players.push(row);
      }
      if (body && body.gameId) room.gameId = String(body.gameId).slice(0, 40);
      return touchUno(room);
    }
    case "unoGetRoom": {
      const id = normalizeAssignId(body && body.assignId);
      return unoSnapshot(unoRooms.get(id));
    }
    case "unoSetPack": {
      const room = ensureUnoRoom(body && body.assignId, body);
      room.pack = String((body && body.pack) || "vegetables").slice(0, 40);
      return touchUno(room);
    }
    case "unoStartRoom": {
      const room = ensureUnoRoom(body && body.assignId, body);
      if (!room.players.length) throw new Error("No players");
      room.started = true;
      room.startedAt = new Date().toISOString();
      return touchUno(room);
    }
    case "unoSaveState": {
      const room = ensureUnoRoom(body && body.assignId, body);
      const state = body && body.state;
      if (!state || typeof state !== "object" || Array.isArray(state)) {
        throw new Error("UNO state required");
      }
      if (JSON.stringify(state).length > 110000) throw new Error("UNO state too large");
      // Two players may move at once; the older move loses and resyncs.
      const base = body && body.baseVersion;
      if (base != null && Number(base) < Number(room.stateVersion || 0)) {
        throw new Error("conflict: stale UNO state");
      }
      room.state = state;
      room.stateVersion = Math.max(
        Number(room.stateVersion || 0) + 1,
        Number((body && body.version) || 0)
      );
      return touchUno(room);
    }
    case "unoClearState": {
      const room = ensureUnoRoom(body && body.assignId, body);
      room.state = null;
      room.stateVersion = Number(room.stateVersion || 0) + 1;
      return touchUno(room);
    }
    case "unoCloseRoom": {
      const id = normalizeAssignId(body && body.assignId);
      const existed = unoRooms.delete(id);
      return { closed: existed, assignId: id };
    }
    default:
      throw new Error("Unknown op: " + op);
  }
}

const app = express();
// HTTPS goes through nginx on this machine: trust its X-Forwarded-* (real client IP for login limits,
// req.secure for Secure cookies). Direct :8787 clients cannot spoof them — only loopback is trusted.
app.set("trust proxy", "loopback");
app.use(compression());
/* Never serve repo internals: .git (whole history), dotfiles, server code/configs, deploy scripts.
   express.static's default only hides dot-FILES, not files inside a dot-folder like /.git/config. */
app.use(function (req, res, next) {
  let p = "";
  try { p = decodeURIComponent(req.path); } catch (e) { p = req.path; }
  if (/(^|\/)\.(?!well-known\/)/.test(p) ||
      /^\/(server|scripts|node_modules)(\/|$)/i.test(p) ||
      /\.(bat|ps1|sh|service|conf|env|key|pem|log)$/i.test(p) ||
      /^\/package(-lock)?\.json$/i.test(p)) {
    res.status(404).end();
    return;
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});
const liveJson = express.json({ limit: "512kb" });
app.use(function (req, res, next) {
  if (req.path.indexOf("/store/") === 0) return next();
  liveJson(req, res, next);
});

function staticCacheHeaders(res, filePath) {
  if (/\.(?:js|css|mjs|map|woff2?|ttf|otf|png|jpe?g|gif|webp|svg|ico|mp3|wav|ogg)$/i.test(filePath)) {
    // OGE/EGE gym pages change often; avoid 24h stale JS after git pull.
    if (/[\\/]oge[\\/]/i.test(filePath) && /\.(?:js|css)$/i.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=300, must-revalidate");
      return;
    }
    // CPE Part 6 gapped text engine/CSS — same: learners must see latest after VPS git pull.
    if (/cpe-uoe-part6-gapped-text/i.test(filePath) && /\.(?:js|css)$/i.test(filePath)) {
      res.setHeader("Cache-Control", "no-cache");
      return;
    }
    if (/mc1-u1-listening/i.test(filePath) && /\.js$/i.test(filePath)) {
      res.setHeader("Cache-Control", "no-cache");
      return;
    }
    res.setHeader("Cache-Control", "public, max-age=86400");
    return;
  }
  if (/\.html?$/i.test(filePath)) {
    // Revalidate every request (ETag → 304) so a push shows up without waiting out a cache window.
    res.setHeader("Cache-Control", "no-cache");
  }
}

app.use(function (req, res, next) {
  const origin = req.headers.origin || "";
  if (!allowedOrigins.length || allowedOrigins.indexOf(origin) >= 0 || origin === "") {
    res.setHeader("Access-Control-Allow-Origin", origin || "*");
  } else if (allowedOrigins.length) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigins[0]);
  }
  res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS,GET");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  next();
});

app.use(
  "/store",
  createTeacherStoreRouter({ dir: TEACHER_STORE_DIR, key: process.env.TEACHER_STORE_KEY })
);

app.get("/health", function (_req, res) {
  res.json({ ok: true, rooms: rooms.size, unoRooms: unoRooms.size });
});

app.post("/live", function (req, res) {
  try {
    const body = req.body || {};
    const op = String(body.op || "");
    const result = handleOp(op, body);
    // any request about a classroom room (players poll it all lesson long) keeps it alive
    const touched = rooms.get(normalizeRoom(body.roomCode || (result && result.roomCode)));
    if (touched) touched.lastActiveAt = Date.now();
    res.json({ ok: true, result: result });
  } catch (e) {
    res.status(400).json({ ok: false, error: (e && e.message) || "error" });
  }
});

// Serve the site so student links work without Vite / file://
// Staging only: GAMES_OVERLAY_ROOT holds changed files served on top of the games repo.
const GAMES_OVERLAY_ROOT = String(process.env.GAMES_OVERLAY_ROOT || "");
if (GAMES_OVERLAY_ROOT && fs.existsSync(GAMES_OVERLAY_ROOT)) {
  app.use(
    "/games",
    express.static(GAMES_OVERLAY_ROOT, {
      index: false,
      fallthrough: true,
      setHeaders: staticCacheHeaders
    })
  );
}
if (fs.existsSync(ROBLOX_ROOT)) {
  app.use(
    "/games",
    express.static(ROBLOX_ROOT, {
      index: false,
      fallthrough: true,
      setHeaders: staticCacheHeaders
    })
  );
}
if (fs.existsSync(CLUMSY_ROOT)) {
  app.use(
    "/clumsy",
    express.static(CLUMSY_ROOT, {
      index: "index.html",
      fallthrough: true,
      setHeaders: staticCacheHeaders
    })
  );
}
function isFceLiveHtml(urlPath) {
  var low = "";
  try {
    low = decodeURIComponent(String(urlPath || "")).toLowerCase();
  } catch (e) {
    low = String(urlPath || "").toLowerCase();
  }
  if (!/\.html?$/i.test(low)) return false;
  if (/^\/(ege|oge)(\/|$)/.test(low)) return false;
  if (low.indexOf("/cpe/") >= 0) return false;
  if (/\/fce\.html$/i.test(low)) return true;
  if (/\/unit\d+\.html$/i.test(low)) return true;
  if (/^\/(grammar|use-of-english|listening|class-games)\//i.test(low)) return true;
  if (/^\/unit\d+-/.test(low)) return true;
  if (/^\/changes at school\//i.test(low)) return true;
  if (/\/(retell-check|exam-numbered-gaps)\.html$/i.test(low)) return true;
  return false;
}

app.use(function (req, res, next) {
  if (req.method !== "GET" && req.method !== "HEAD") return next();
  if (!isFceLiveHtml(req.path)) return next();
  var rel = String(req.path || "").replace(/^\/+/, "");
  var file;
  try {
    file = path.resolve(ROOT, decodeURIComponent(rel));
  } catch (eP) {
    return next();
  }
  if (file.indexOf(ROOT) !== 0) return next();
  fs.readFile(file, "utf8", function (err, html) {
    if (err || typeof html !== "string") return next();
    if (html.indexOf("fce-live-boot.js") >= 0) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache");
      res.send(html);
      return;
    }
    var tag = '<script src="/js/fce-live-boot.js?v=5" vite-ignore></script>';
    var out = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, tag + "</body>") : html + tag;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    res.send(out);
  });
});

app.use(
  express.static(ROOT, {
    index: false,
    fallthrough: true,
    setHeaders: staticCacheHeaders
  })
);

// Classroom rooms are temporary. Remove UNO rooms idle for 12 hours and classroom rooms nobody
// has touched for 6 hours (a teacher closing the tab never sends closeRoom).
const ROOM_IDLE_MS = 6 * 60 * 60 * 1000;
setInterval(function () {
  const now = Date.now();
  const cutoff = now - 12 * 60 * 60 * 1000;
  unoRooms.forEach(function (room, id) {
    if (Number(room.updatedAt || 0) < cutoff) unoRooms.delete(id);
  });
  rooms.forEach(function (room, code) {
    if (Number(room.lastActiveAt || room.createdAt || 0) < now - ROOM_IDLE_MS) rooms.delete(code);
  });
}, 30 * 60 * 1000).unref();

app.listen(PORT, "0.0.0.0", function () {
  console.log("[live-rooms] POST http://127.0.0.1:" + PORT + "/live");
  console.log("[live-rooms] health http://127.0.0.1:" + PORT + "/health");
  console.log(
    "[live-rooms] open teacher page: http://127.0.0.1:" +
      PORT +
      "/ege/ege-listening-matching.html"
  );
  console.log("[live-rooms] PUBLIC_ORIGIN " + PUBLIC_ORIGIN);
  console.log("[live-rooms] student links include ?room=CODE automatically");
  if (fs.existsSync(ROBLOX_ROOT)) {
    console.log("[live-rooms] games http://127.0.0.1:" + PORT + "/games/");
  } else {
    console.log("[live-rooms] ROBLOX_ROOT not found:", ROBLOX_ROOT);
  }
  if (fs.existsSync(CLUMSY_ROOT)) {
    console.log("[live-rooms] clumsy http://127.0.0.1:" + PORT + "/clumsy/");
  } else {
    console.log("[live-rooms] CLUMSY_ROOT not found:", CLUMSY_ROOT);
  }
  if (allowedOrigins.length) {
    console.log("[live-rooms] ALLOWED_ORIGINS:", allowedOrigins.join(", "));
  } else {
    console.log("[live-rooms] CORS: allow all (set ALLOWED_ORIGINS in production)");
  }
});
