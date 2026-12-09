/**
 * CPE Unit 1 · Writing Part 2 Article — multiple identities (THIS IS US workbook).
 */
(function (W) {
  "use strict";

  W.U1_CPE_WRITING_ARTICLE_IDENTITIES = {
    id: "u1_cpe_writing_article_identities",
    taskPrompt:
      "A popular online magazine has asked readers to submit articles about the multiple identities that we have in our lives. The article should compare the writer\u2019s personal experiences with those of others of a similar age to make general points about what makes us who we are.",
    wordLimit: { min: 280, max: 320 },
    examTaskPrompt:
      "A magazine for English-language learners has invited readers to write articles about how the different languages we speak may affect our personal identities. Writers are encouraged to reflect on their own experiences as speakers of more than one language, and to make general points about the relationship between our languages and our identities.",
    modelTitle: "WHAT MAKES US WHO WE ARE?",
    modelParagraphs: [
      "Like most twenty-somethings, I\u2019m currently undergoing something of an identity crisis. Until recently, life was mapped out for me in minute detail: go to school, study for exams, get into uni, study harder. But what happens when you reach the end of that production line? When the world is suddenly your oyster and you\u2019re finally free to decide what happens next, the lack of constraints can feel utterly overwhelming. Who exactly am I? Who do I want to be?",
      "Some of my former classmates from school have already established clear-cut identities for themselves: as police officers, shop assistants, home-owners, parents. I often wonder whether they are still fundamentally the same people that I knew growing up, or whether their new responsibilities have shaped their identities beyond recognition. This also leads me to contemplate who I might be now if I had made different life choices in my teens.",
      "Such introspection inevitably makes me question my own current identity. What do strangers see when they look at me? A young intellectual on the cusp of a glittering career, or a drifter lost in a haze of self-doubt? Possibly neither, but the chances are that my identity, at least in other people\u2019s eyes, is built on more objective criteria: I\u2019m a son, a brother, a reliable friend, a recent graduate, a job-seeker, an avid gamer, a language-lover, an introvert.",
      "At the end of the day, these are mere labels that we attach to ourselves and to others. Our identities can help to nudge us in certain directions, but they do not define who we are. I\u2019ve come to realise that I don\u2019t need a single label for myself. I\u2019m a complex individual with multiple and even conflicting identities \u2013 just like everybody else \u2013 and that\u2019s something I\u2019m only now becoming comfortable with.",
    ],
    howToGoAboutIt: [
      "If you\u2019re writing an article that is philosophical in nature, including questions can make a strong impression. These could be rhetorical questions (i.e. questions for the reader to consider) or questions that you ask yourself (e.g. to express your own doubts). However, don\u2019t forget to answer the questions, because you must also present your opinions.",
      "Another powerful technique is to use metaphors to make your writing more vivid. E.g. <em>We all wear a mask from time to time to cover up how we really feel.</em>",
    ],
    ex2Keys: {
      1: ["1 and 3", "1, 3", "1 & 3", "paragraphs 1 and 3", "1+3"],
      2: ["2", "paragraph 2"],
      3: ["4", "paragraph 4", "3 and 4", "3, 4"],
    },
    usefulLanguage: [
      {
        n: 1,
        hint: "Relating personal experiences (para 1)",
        accept: ["like most twenty-somethings", "like most twenty somethings"],
      },
      {
        n: 2,
        hint: "Relating personal experiences (para 4)",
        accept: ["just like everybody else", "just like everyone else"],
      },
      {
        n: 3,
        hint: "Self-reflection (para 2)",
        accept: ["i often wonder whether", "i often wonder if"],
      },
      {
        n: 4,
        hint: "Self-reflection (para 2)",
        accept: ["this also leads me to contemplate"],
      },
      {
        n: 5,
        hint: "Self-reflection (para 3)",
        accept: [
          "such introspection inevitably makes me question my own current identity",
          "what do strangers see when they look at me",
        ],
      },
      {
        n: 6,
        hint: "Self-reflection (para 4)",
        accept: ["i've come to realise", "i have come to realise", "ive come to realise"],
      },
      {
        n: 7,
        hint: "Self-reflection (para 4)",
        accept: [
          "that's something i'm only now becoming comfortable with",
          "that is something i am only now becoming comfortable with",
        ],
      },
    ],
    collocations: [
      { n: 1, parts: ["establish", "for themselves"], labels: ["to ", " an identity "] },
      { n: 2, parts: ["oyster"], labels: ["the world is your "] },
      { n: 3, parts: ["clear-cut"], labels: ["(to have) a ", " identity (for yourself)"] },
      { n: 4, parts: ["shape", "recognition"], labels: ["to ", " somebody\u2019s identity beyond "] },
      { n: 5, parts: ["cusp", "glittering"], labels: ["on the ", " of a ", " career"] },
      { n: 6, parts: ["haze", "self-doubt"], labels: ["to be lost in a ", " of ", ""] },
      { n: 7, parts: ["eyes"], labels: ["in other people\u2019s "] },
      { n: 8, parts: ["avid"], labels: ["an ", " gamer"] },
      { n: 9, parts: ["end", "day"], labels: ["at the ", " of the "] },
      { n: 10, parts: ["mere", "attach"], labels: ["", " labels that we ", " to ourselves"] },
      { n: 11, parts: ["nudge", "direction"], labels: ["to ", " somebody in a certain ", ""] },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);