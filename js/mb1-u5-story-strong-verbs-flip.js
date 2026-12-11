/**
 * Unit 5 Writing Part 2 · Ex. 3 strong verbs — flip cards (answers on back).
 */
(function (global) {
  "use strict";

  var CARDS = [
    {
      num: 1,
      weak: "were looking at",
      context:
        "We (1) ______ this beautiful and unexpected scene, when suddenly a rock under my foot moved…",
      answerLine:
        "We were admiring this beautiful and unexpected scene, when suddenly a rock under my foot moved…",
      answer: "were admiring",
      verb: "admire",
    },
    {
      num: 2,
      weak: "took",
      context: "Rob quickly (2) ______ my arm.",
      answerLine: "Rob quickly grabbed my arm.",
      answer: "grabbed",
      verb: "grab",
    },
    {
      num: 3,
      weak: "said",
      context: "‘No worries,’ he (3) ______.",
      answerLine: "‘No worries,’ he replied.",
      answer: "replied",
      verb: "reply",
    },
    {
      num: 4,
      weak: "gave",
      context: "Rob got my mobile phone from the water and (4) ______ it to me.",
      answerLine: "Rob got my mobile phone from the water and handed it to me.",
      answer: "handed",
      verb: "hand",
    },
  ];

  function esc(t) {
    return global.MasteringB2FlipDeck
      ? MasteringB2FlipDeck.esc(t)
      : String(t == null ? "" : t)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function frontHtml(c) {
    return (
      '<div class="mb2-flip-kicker">Verb ' +
      c.num +
      "</div>" +
      '<p class="mb2-flip-body">' +
      esc(c.context) +
      "</p>" +
      '<p class="mb1-ut-flip-hint" style="margin-top:10px;">Weak verb: <strong>' +
      esc(c.weak) +
      "</strong></p>" +
      '<p class="mb1-ut-flip-task">Use a stronger verb from the box: <em>' +
      esc(c.verb) +
      "</em></p>" +
      '<div class="mb2-flip-tap">Tap card or Flip · answer on the back</div>'
    );
  }

  function backHtml(c) {
    return (
      '<div class="mb2-flip-kicker">Answer</div>' +
      '<p class="mb2-flip-body">' +
      esc(c.answerLine || c.context) +
      "</p>" +
      '<p class="mb1-ut-flip-hint" style="margin-top:12px;"><span class="mb1-ut-flip-lab">Strong form</span> ' +
      "<strong>" +
      esc(c.answer) +
      "</strong> · <em>" +
      esc(c.verb) +
      "</em></p>"
    );
  }

  function mount(rootId) {
    var root = document.getElementById(rootId);
    if (!root || !global.MasteringB2FlipDeck) return null;

    var cards = CARDS.map(function (c) {
      return {
        frontHtml: frontHtml(c),
        backHtml: backHtml(c),
        ariaLabel: "Strong verb " + c.num,
      };
    });

    return MasteringB2FlipDeck.mount(root, cards, { progressLabel: "Card" });
  }

  global.MB1_U5_STORY_STRONG_FLIP = { mount: mount, CARDS: CARDS };
})(typeof window !== "undefined" ? window : undefined);