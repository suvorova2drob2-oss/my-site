/**
 * Unit 2 Changes · 2 REVIEW Ex. 1 — Same or different? flip deck data
 */
(function (W) {
  "use strict";

  var CARDS = [
    {
      num: 0,
      pair: "transfer money / convert money",
      verdict: "Different",
      explain:
        "When you transfer money, you move it from one account to another. When you convert money, you change it from one currency to another.",
    },
    {
      num: 1,
      pair: "adjust to university life / adapt to university life",
      verdict: "Same",
      explain:
        "These words have more or less the same meaning. They both mean to get used to a new situation, by changing your behaviour and/or the way you think about that situation.",
    },
    {
      num: 2,
      pair: "adjust a piece of clothing / alter a piece of clothing",
      verdict: "Different",
      explain:
        "If you <strong>adjust</strong> something, you move it slightly in order to position it more comfortably &mdash; as in, for example, adjusting your tie or adjusting a bag on your back. If you <strong>alter</strong> something, you usually make changes to it so that it fits you better, as in, for example, altering a pair of jeans that are too long.",
    },
    {
      num: 3,
      pair:
        "convert the whole top floor into a studio flat / transform our old garage into a lovely studio flat",
      verdict: "Different",
      explain:
        "If you <strong>convert</strong> something, you change it for a different purpose. If you <strong>transform</strong> something, you change it in order to make it much better.",
    },
    {
      num: 4,
      pair: "change your ways / modify your behaviour",
      verdict: "More or less the same",
      explain:
        "Both of these words can express the idea of changing some of the negative aspects of your behaviour in order to make it more acceptable. <em>Modify</em> usually suggests that small changes are involved.",
    },
    {
      num: 5,
      pair: "change your ways / change your tune",
      verdict: "Different",
      explain:
        "<strong>Change your tune</strong> means to behave differently or to express different opinions when your situation changes, for example when you are promoted from the shop floor to a management position.",
    },
    {
      num: 6,
      pair: "vary the menu / adapt the menu",
      verdict: "Different",
      explain:
        "If a restaurant <strong>varies</strong> the menu, it changes it regularly. If a restaurant <strong>adapts</strong> the menu, it makes changes to it to suit a particular situation or group of people, e.g. vegetarians, children, a wedding party.",
    },
    {
      num: 7,
      pair: "change sides / switch sides",
      verdict: "Same",
      explain:
        "Both can have the meaning of no longer sharing the opinions of the people or group you previously supported.",
    },
    {
      num: 8,
      pair: "switch to the euro / convert into euros",
      verdict: "Different",
      explain:
        "If a country <strong>switches</strong> to the euro, the euro is adopted as the official currency of that country, replacing the previous one. If someone <strong>converts</strong> money into euros, they change a certain amount of the money of their own country into euros in order to use it, for example, on holiday or on a business trip.",
    },
  ];

  function toFlipCards(esc) {
    return CARDS.map(function (item) {
      var vLow = item.verdict.toLowerCase();
      var verdictClass =
        vLow.indexOf("same") !== -1 && vLow.indexOf("different") === -1
          ? "mc1-sd-verdict--same"
          : "mc1-sd-verdict--diff";
      return {
        ariaLabel:
          "Pair " + item.num + ". Same or different? Flip for the answer.",
        frontHtml:
          '<div class="mb2-flip-kicker">Same or different?</div>' +
          '<p class="mb2-flip-body"><span class="mc1-sd-num">' +
          item.num +
          ".</span> " +
          esc(item.pair) +
          "</p>" +
          '<p class="mc1-sd-front-hint">Decide if the meaning is more or less the same, or different &mdash; then flip.</p>' +
          '<div class="mb2-flip-tap">Tap card to flip</div>',
        backHtml:
          '<div class="mb2-flip-kicker ' +
          verdictClass +
          '">' +
          esc(item.verdict) +
          "</div>" +
          '<p class="mb2-flip-body mc1-sd-back">' +
          item.explain +
          "</p>",
      };
    });
  }

  W.MC1_U2_CHANGES_SAME_DIFF = { CARDS: CARDS, toFlipCards: toFlipCards };
})(window);