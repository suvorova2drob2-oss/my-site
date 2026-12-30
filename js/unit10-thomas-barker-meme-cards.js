/**
 * Unit 10 · WB Track 10 · Thomas Barker — meme flip cards (Lexical games · Memes).
 * Media: listening/unit10/fce/thomas-barker-ex-criminal/memes/img/*.mp4 (loop) + .webp poster.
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

  global.UNIT10_THOMAS_BARKER_MEME_CARDS = [
    card(
      "01-blame-upbringing",
      "blame their upbringing",
      "I know it's common for people who've gone bad to blame their family and their upbringing, but quite honestly, I can't really do that.",
      "blame their family and their upbringing"
    ),
    card(
      "02-didnt-row-much",
      "they didn't row much",
      "My parents weren't very rich, but they both worked hard and they didn't row much.",
      "didn't row much"
    ),
    card(
      "03-fell-bad-crowd",
      "fell in with a bad crowd",
      "Before I started school, I was a little angel! Then, I suppose I fell in with a bad crowd.",
      "fell in with a bad crowd"
    ),
    card(
      "04-very-persuasive",
      "kids were very persuasive",
      "And these were kids at primary school – about ten years old! But these kids were very persuasive.",
      "very persuasive"
    ),
    card(
      "05-shoplift-sweets",
      "shoplift sweets",
      "They used to shoplift sweets and drinks from the local newsagent's, and because I didn't want to be different, I did the same.",
      "shoplift sweets"
    ),
    card(
      "06-got-away-with-it",
      "we got away with it",
      "We got away with it, so we did it again and again at a load of different shops.",
      "got away with it"
    ),
    card(
      "07-never-crossed-mind",
      "it never crossed my mind",
      "Somehow, it never crossed my mind that the police would find us!",
      "never crossed my mind"
    ),
    card(
      "08-umbrella",
      "she came at us with an umbrella",
      "We were burgling an old lady's house and we didn't know it but she was still at home and came at us with an umbrella!",
      "came at us with an umbrella"
    ),
    card(
      "09-stretch-prison",
      "do a stretch in prison",
      "We got caught and I ended up doing a stretch in prison.",
      "doing a stretch in prison"
    ),
    card(
      "10-brought-senses",
      "it brought me to my senses",
      "It brought me to my senses.",
      "brought me to my senses"
    ),
    card(
      "11-shut-door",
      "shut the door on me",
      "However, I wouldn't have blamed them if they'd shut the door on me.",
      "shut the door on me"
    ),
    card(
      "12-help-me-out",
      "help me out",
      "I wish there had been someone to help me out when I was at that stage.",
      "help me out"
    )
  ];
})(typeof window !== "undefined" ? window : globalThis);