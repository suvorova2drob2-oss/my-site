/**
 * Mastering C1 · Unit 2 · 2 REVIEW Ex. 2 — verb form mistakes (flip deck).
 */
(function (D) {
  "use strict";

  var LINES = [
    {
      wrong:
        "I decided not to watch the film because I'd already been seeing it three times.",
      correct:
        "I decided not to watch the film because I'd already seen it three times.",
      note: "With \u201calready\u201d + a finished experience, use present perfect simple: \u201chad already seen\u201d, not past perfect continuous.",
    },
    {
      wrong:
        "We were going to renovate our kitchen last summer, but we couldn't because we'd run out of money.",
      ok: true,
    },
    {
      wrong:
        "Not having eaten for hours, I was feeling pretty hungry when I'd arrived.",
      correct:
        "Not having eaten for hours, I was feeling pretty hungry when I arrived.",
      note: "Two past states/events in sequence: simple past \u201carrived\u201d fits the main clause; past perfect is not needed here.",
    },
    {
      wrong:
        "I'd love to have had more time to catch up with Gemma, but she had to leave early.",
      ok: true,
    },
    {
      wrong:
        "This is the third time I asked you to help me. I'm not going to ask again!",
      correct:
        "This is the third time I've asked you to help me. I'm not going to ask again!",
      note: "After \u201cThis is the nth time\u2026\u201d use present perfect: \u201cI've asked\u201d.",
    },
    {
      wrong:
        "I'd rather you didn't tell everybody about my plans last night, but now everybody knows, I suppose it's not the end of the world.",
      correct:
        "I'd rather you hadn't told everybody about my plans last night, but now everybody knows, I suppose it's not the end of the world.",
      note: "Past regret about last night: \u201cI'd rather you hadn't told\u2026\u201d (past perfect after \u201crather\u201d).",
    },
    {
      wrong:
        "We were meant to have gone on holiday last week, but in the end, I wasn't allowed to take any time off until I'd finished my project.",
      ok: true,
    },
    {
      wrong:
        "When I was a kid, we would often visit my grandparents and I would love listening to their stories about the good old days.",
      correct:
        "When I was a kid, we would often visit my grandparents and I loved listening to their stories about the good old days.",
      note: "Habit in the past: simple past \u201cloved listening\u201d (or \u201cused to love listening\u201d) — not \u201cwould love\u201d for a state.",
    },
    {
      wrong:
        "The party wasn't too bad, but I'd sooner stay at home instead.",
      correct:
        "The party wasn't too bad, but I'd have sooner stayed at home instead.",
      note: "About a past evening: \u201cI'd have sooner stayed\u201d / \u201cwould sooner have stayed\u201d.",
    },
    {
      wrong: "It's been a long time since I've had such an enjoyable evening!",
      ok: true,
    },
  ];

  function toCard(line, i, total) {
    if (line.ok) {
      return {
        frontKicker: "Sentence from the book",
        wrong: line.wrong,
        backKicker: "OK — no mistake",
        correct: line.wrong,
        note: "Verb forms are already correct in this line.",
      };
    }
    return {
      frontKicker: "Find the mistake",
      wrong: line.wrong,
      backKicker: "Corrected",
      correct: line.correct,
      note: line.note || "",
    };
  }

  function mount() {
    var root = D.getElementById("mc1-u2-past-mistakes-deck");
    var Deck = window.MasteringB2FlipDeck;
    if (!root || !Deck) return;

    var mapped = LINES.map(function (line, i) {
      return Deck.correctionCard(toCard(line, i, LINES.length), i, LINES.length);
    });

    Deck.mount(root, mapped, { progressLabel: "Sentence" });
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);