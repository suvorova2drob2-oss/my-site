/**
 * Unit 10 · Phrasal verbs OUT · Exercise 1 — meme flip cards.
 * Media: unit10-vocabulary/phrasal-out-exercise-1/memes/img/
 */
(function (global) {
  "use strict";

  function card(id, headword, example, highlight) {
    var base = "img/" + id;
    return {
      id: id,
      headword: headword,
      img: base + ".jpg",
      video: base + ".mp4",
      example: example,
      highlight: highlight,
      hints: []
    };
  }

  global.UNIT10_PHRASAL_OUT_MEME_CARDS = [
    card(
      "01-run-out-drink",
      "run out of drink at the party",
      "We ran out of drink at the party and had to go and buy some more.",
      "ran out of drink"
    ),
    card(
      "02-turn-out-fake-news",
      "turn out to be fake news",
      "The President was reported to have resigned, but it turned out to be fake news.",
      "turned out to be fake news"
    ),
    card(
      "03-sort-out-problems",
      "sort out your problems",
      "I can't sort out your problems for you; you've got to solve them yourself.",
      "sort out your problems"
    ),
    card(
      "04-find-out-truth",
      "find out the truth about her husband",
      "She wanted to find out the truth about her husband, so she hired a private detective.",
      "find out the truth"
    ),
    card(
      "05-fell-out-friend",
      "fall out with her friend",
      "Patsy fell out with her best friend last week after a huge argument.",
      "fell out with her best friend"
    ),
    card(
      "06-hand-out-books",
      "give out the books (hand out)",
      "Could I have a volunteer to give out the books?",
      "give out the books"
    )
  ];
})(typeof window !== "undefined" ? window : globalThis);