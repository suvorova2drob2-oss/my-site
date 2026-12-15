/**
 * Mastering C1 · Unit 3 · Present and future conditionals — Ex. 1 flip deck (4 of 8 mistakes).
 */
(function (D) {
  "use strict";

  var LINES = [
    {
      wrong:
        "If you wouldn't mind waiting here, I'll go and check if we have any free tables.",
      ok: true,
      note: "Correct as printed \u2014 polite request with would in the if-clause.",
    },
    {
      wrong: "If you watched the news more often, you may learn something useful.",
      correct:
        "If you watch the news more often, you may learn something useful. / If you watched the news more often, you might learn something useful.",
      note: "Match the tense pairs: watch + may, or watched + might.",
    },
    {
      wrong: "I don't mind giving you a lift if it'll save you some time.",
      ok: true,
      note: "Correct as printed.",
    },
    {
      wrong: "Was there to be a fire, how would you get out?",
      correct: "Were there to be a fire, how would you get out?",
      note: "In this formal inversion, only Were is possible (not Was).",
    },
    {
      wrong:
        "If this warning light might come on, then you'll need to add some oil.",
      correct:
        "If this warning light comes on, then you'll need to add some oil.",
      note: "Present simple in the if-clause for a real condition.",
    },
    {
      wrong:
        "If you're going to be late, please let me know in advance.",
      ok: true,
      note: "Correct as printed \u2014 going to for a future prediction.",
    },
    {
      wrong: "I'll make dinner tonight if I'll have time.",
      correct: "I'll make dinner tonight if I have time.",
      note: "No will in the time clause after if.",
    },
    {
      wrong:
        "If you will keep staying out late, it's no wonder you feel tired all the time!",
      ok: true,
      note: "Correct as printed \u2014 will to insist / show irritation.",
    },
  ];

  function toCard(line, i, total) {
    if (line.ok) {
      return {
        frontKicker: "Sentence from the book",
        wrong: line.wrong,
        backKicker: "OK — no mistake",
        correct: line.wrong,
        note: line.note || "",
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
    var root = D.getElementById("mc1-u3-cond-mistakes-deck");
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