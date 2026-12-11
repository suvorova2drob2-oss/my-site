/**
 * Unit 8 Grammar — Second conditional questions (Ex. 5) flip deck.
 */
(function (global) {
  "use strict";

  var ITEMS = [
    {
      num: 0,
      prompt: "If / become / famous / what / job / choose",
      example: true,
      model: "If you became famous, what job would you choose?",
    },
    {
      num: 1,
      prompt: "If / move / another country / where / go",
      model: "If you moved to another country, where would you go?",
    },
    {
      num: 2,
      prompt: "If / find / money / street / what / do",
      model: "If you found money in the street, what would you do?",
    },
    {
      num: 3,
      prompt: "Who / ask / if / need / help",
      model: "Who would you ask if you needed help?",
    },
    {
      num: 4,
      prompt: "What / buy / if / have / more money",
      model: "What would you buy if you had more money?",
    },
    {
      num: 5,
      prompt: "Who / choose / if / can / meet / anyone from history",
      model: "Who would you choose if you could meet anyone from history?",
    },
  ];

  var drafts = {};

  function esc(t) {
    return global.MasteringB2FlipDeck
      ? MasteringB2FlipDeck.esc(t)
      : String(t == null ? "" : t)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
  }

  function promptLine(item) {
    return item.prompt.replace(/\s*\/\s*/g, " <span class=\"mb1-sc2-slash\">/</span> ");
  }

  function frontHtml(item) {
    var kicker = item.example ? "Example 0" : "Item " + item.num;
    return (
      '<div class="mb2-flip-kicker">' +
      esc(kicker) +
      "</div>" +
      '<p class="mb2-flip-body mb1-sc2-prompt">' +
      "<span class=\"mb1-ut-flip-num\">" +
      item.num +
      "</span> " +
      promptLine(item) +
      "</p>" +
      "<p class=\"mb1-ut-flip-task\">" +
      (item.example
        ? "Read the model question on the back."
        : "Make a question in the <strong>second conditional</strong>. Flip the card to check the model and write yours.") +
      "</p>" +
      '<div class="mb2-flip-tap">Tap card or Flip</div>'
    );
  }

  function backHtml(item) {
    if (item.example) {
      return (
        '<div class="mb2-flip-kicker">Model</div>' +
        '<p class="mb1-sc2-model-q">' +
        esc(item.model) +
        "</p>" +
        '<p class="mb1-ut-flip-hint">Use this pattern for items 1\u20135.</p>'
      );
    }
    var id = "sc2-q-" + item.num;
    return (
      '<div class="mb2-flip-kicker">Model question</div>' +
      '<p class="mb1-sc2-model-q">' +
      esc(item.model) +
      "</p>" +
      '<div class="mb1-ut-flip-write">' +
      '<label for="' +
      id +
      '">Your question</label>' +
      '<textarea id="' +
      id +
      '" rows="3" spellcheck="true" data-sc2-draft="' +
      item.num +
      '"></textarea>' +
      "</div>"
    );
  }

  function wireDrafts(root) {
    root.querySelectorAll("textarea[data-sc2-draft]").forEach(function (ta) {
      var num = ta.getAttribute("data-sc2-draft");
      if (drafts[num]) ta.value = drafts[num];
      ta.addEventListener("input", function () {
        drafts[num] = ta.value;
      });
    });
  }

  function mount(rootId) {
    var root = document.getElementById(rootId);
    if (!root || !global.MasteringB2FlipDeck) return null;

    var cards = ITEMS.map(function (item) {
      return {
        frontHtml: frontHtml(item),
        backHtml: backHtml(item),
        ariaLabel: "Second conditional question " + item.num,
      };
    });

    var deck = MasteringB2FlipDeck.mount(root, cards, {
      progressLabel: "Card",
    });

    var inner = root.querySelector("#mb2FlipInner");
    if (inner && typeof MutationObserver !== "undefined") {
      var obs = new MutationObserver(function () {
        wireDrafts(root);
      });
      obs.observe(inner, { childList: true, subtree: true });
    }

    wireDrafts(root);
    return deck;
  }

  global.MB1_U8_SC2_QUESTIONS_FLIP = { mount: mount, ITEMS: ITEMS };
})(typeof window !== "undefined" ? window : undefined);