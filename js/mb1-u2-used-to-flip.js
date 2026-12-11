/**
 * Unit 2 Speaking Ex. 4 — used to beginnings flip deck.
 */
(function (global) {
  "use strict";

  var ITEMS = [
    {
      num: 0,
      end: "\u2026 but now I prepare most of my own meals.",
      example: true,
      neg: "When I was younger, I didn\u2019t use to like cooking\u2026",
      pos: "As a university student, I used to buy lots of takeaway food\u2026",
    },
    {
      num: 1,
      end: "\u2026 but now I wake up early.",
      example: false,
    },
    {
      num: 2,
      end: "\u2026 but now I can speak and understand the language quite well.",
      example: false,
    },
    {
      num: 3,
      end: "\u2026 but now I work in a law firm and I have to wear a suit and tie.",
      example: false,
    },
    {
      num: 4,
      end: "\u2026 but now I go to the cinema almost every week.",
      example: false,
    },
    {
      num: 5,
      end: "\u2026 but now I take the train every day.",
      example: false,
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

  function frontHtml(item) {
    var kicker = item.example ? "Example 0" : "Item " + item.num;
    return (
      '<div class="mb2-flip-kicker">' +
      esc(kicker) +
      "</div>" +
      '<p class="mb2-flip-body mb1-ut-flip-end"><span class="mb1-ut-flip-num">' +
      item.num +
      "</span> " +
      esc(item.end) +
      "</p>" +
      "<p class=\"mb1-ut-flip-task\">" +
      (item.example
        ? "Read the model beginnings on the back."
        : "Think of a <strong>negative</strong> and a <strong>positive</strong> beginning. Flip the card to write them.") +
      "</p>" +
      '<div class="mb2-flip-tap">Tap card or Flip</div>'
    );
  }

  function backHtml(item) {
    if (item.example) {
      return (
        '<div class="mb2-flip-kicker">Model</div>' +
        '<ul class="mb1-ut-flip-model">' +
        "<li><span class=\"mb1-ut-flip-lab\">Negative</span> " +
        esc(item.neg) +
        "</li>" +
        "<li><span class=\"mb1-ut-flip-lab\">Positive</span> " +
        esc(item.pos) +
        "</li>" +
        "</ul>" +
        '<p class="mb1-ut-flip-hint">Use this pattern for items 1\u20135.</p>'
      );
    }
    var idN = "ut-n-" + item.num;
    var idP = "ut-p-" + item.num;
    return (
      '<div class="mb2-flip-kicker">Your beginnings</div>' +
      '<div class="mb1-ut-flip-write">' +
      '<label for="' +
      idN +
      '">Negative (didn\u2019t use to \u2026)</label>' +
      '<textarea id="' +
      idN +
      '" rows="2" spellcheck="true" data-ut-draft="neg" data-ut-num="' +
      item.num +
      '"></textarea>' +
      '<label for="' +
      idP +
      '">Positive (used to \u2026)</label>' +
      '<textarea id="' +
      idP +
      '" rows="2" spellcheck="true" data-ut-draft="pos" data-ut-num="' +
      item.num +
      '"></textarea>' +
      "</div>"
    );
  }

  function wireDrafts(root) {
    root.querySelectorAll("textarea[data-ut-draft]").forEach(function (ta) {
      var num = ta.getAttribute("data-ut-num");
      var kind = ta.getAttribute("data-ut-draft");
      var key = num + "-" + kind;
      if (drafts[key]) ta.value = drafts[key];
      ta.addEventListener("input", function () {
        drafts[key] = ta.value;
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
        ariaLabel: "Used to item " + item.num,
        _item: item,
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

  global.MB1_U2_USED_TO_FLIP = { mount: mount, ITEMS: ITEMS };
})(typeof window !== "undefined" ? window : undefined);