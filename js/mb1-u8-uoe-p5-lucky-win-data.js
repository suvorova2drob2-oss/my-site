/**
 * Mastering B1 Exams · Unit 8 · Use of English Part 5 · A lucky win.
 * Passage verbatim from coursebook scan. MC table: verify against full book page if letters differ.
 */
(function (W) {
  W.MB1_U8_UOE_P5_LUCKY = {
    id: "mb1-u8-uoe-p5-lucky",
    title: "A LUCKY WIN",
    showTitleBanner: false,
    gapSelectLettersOnly: true,
    bannerClass: "mb1-uoe-title-banner--court",
    examTipHtml:
      "<strong>Reading Part 5 &middot; Multiple-choice cloze</strong><ul class=\"mb1-lp3-tip-list\">" +
      "<li>Read the title and the text quickly, then choose the best word (<strong>A</strong>&ndash;<strong>D</strong>) for each gap.</li>" +
      "<li>Look at the words <em>before</em> and <em>after</em> each gap &mdash; collocations (e.g. <em>take part</em>, <em>at first</em>, <em>bring luck</em>) often decide the answer.</li>" +
      "</ul>",
    instruction:
      "Read the text. For questions 1&ndash;6, choose which answer (<strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>) best fits each gap.",
    passage:
      "<p>I&rsquo;ll never forget the day I won the tennis competition at my local club. When I decided to take {{1}}, I didn&rsquo;t think I could win it. The other competitors were {{2}} good at tennis. At {{3}}, I was quite nervous, and I lost my first match. But then, my sister gave me a penny to bring me {{4}} and I put it in my pocket. After that, when I stepped on to the {{5}}, I played with much more confidence, and I kept winning. Although my final match was quite {{6}}, I was delighted when I won! My family were so proud of me, and now, I always keep my sister&rsquo;s penny in my pocket whenever I play.</p>",
    gaps: [
      {
        num: 1,
        key: "B",
        options: [
          { letter: "A", word: "place" },
          { letter: "B", word: "part" },
          { letter: "C", word: "point" },
          { letter: "D", word: "care" },
        ],
      },
      {
        num: 2,
        key: "C",
        options: [
          { letter: "A", word: "very" },
          { letter: "B", word: "quite" },
          { letter: "C", word: "really" },
          { letter: "D", word: "too" },
        ],
      },
      {
        num: 3,
        key: "A",
        options: [
          { letter: "A", word: "first" },
          { letter: "B", word: "last" },
          { letter: "C", word: "once" },
          { letter: "D", word: "end" },
        ],
      },
      {
        num: 4,
        key: "A",
        options: [
          { letter: "A", word: "luck" },
          { letter: "B", word: "chance" },
          { letter: "C", word: "hope" },
          { letter: "D", word: "wish" },
        ],
      },
      {
        num: 5,
        key: "A",
        options: [
          { letter: "A", word: "court" },
          { letter: "B", word: "pitch" },
          { letter: "C", word: "track" },
          { letter: "D", word: "ring" },
        ],
      },
      {
        num: 6,
        key: "B",
        options: [
          { letter: "A", word: "tough" },
          { letter: "B", word: "close" },
          { letter: "C", word: "easy" },
          { letter: "D", word: "quick" },
        ],
      },
    ],
  };
})(typeof window !== "undefined" ? window : this);
