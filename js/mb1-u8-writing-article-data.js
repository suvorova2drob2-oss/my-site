/**
 * Mastering B1 Exams · Unit 8 · Writing Part 2 · Article (favourite sport).
 */
(function (W) {
  W.MB1_U8_WRITING_ARTICLE = {
    speakEx1Intro:
      "Work in groups. Read the Writing Part 2 task below and answer the questions.",
    speakEx1Questions: [
      "What sport would you choose to write about? Why?",
      "What type of vocabulary would you include?",
    ],
    taskHeading: "Articles wanted!",
    taskBullets: [
      "What is your favourite sport? Why do you like it?",
      "Do you prefer doing it or watching it? Why?",
    ],
    taskFooter:
      "The best articles answering these questions will be published next month.",
    wordLimit: "Write your article in about 100 words.",
    ex2Intro: "Read the model answer below and answer the questions.",
    ex2Questions: [
      "What sport did the student write about?",
      "What do they like about it?",
    ],
    modelTitle: "A great sport for everyone",
    modelParagraphs: [
      "The sport that I like the most is swimming. There are many <strong>amazing</strong> outdoor places where people can go swimming such as <strong>pools</strong>, <strong>lakes</strong>, <strong>rivers</strong> and the <strong>sea</strong>. You only need a <strong>swimsuit</strong> or <strong>trunks</strong>, but some people like to wear <strong>goggles</strong> to <strong>protect</strong> their eyes. For me, swimming is a <strong>fantastic</strong> way to <strong>exercise</strong>, and I also like to be <strong>outside</strong> in the <strong>sunshine</strong>.",
      "I enjoy watching swimming <strong>competitions</strong> on TV because the <strong>swimmers</strong> are <strong>professionals</strong>. However, in my opinion, it&rsquo;s better to <strong>play</strong> sports than <strong>watch</strong> them. If you only watch sports, you won&rsquo;t get any health <strong>benefits</strong>.",
    ],
    sortCategories: [
      { id: "places", label: "Places", example: "pools", slots: 3, answers: "lakes|rivers|sea" },
      { id: "people", label: "People", slots: 2, answers: "swimmers|professionals" },
      { id: "verbs", label: "Verbs", slots: 4, answers: "protect|exercise|play|watch" },
      { id: "equipment", label: "Equipment", slots: 3, answers: "swimsuit|trunks|goggles" },
      { id: "nouns", label: "Other nouns", slots: 3, answers: "competitions|sunshine|benefits" },
      { id: "adj", label: "Adjectives", slots: 2, answers: "amazing|fantastic" },
    ],
    topicOddOneOut: [
      { sport: "tennis", words: ["net", "stick", "racket"], key: "stick" },
      { sport: "swimming", words: ["gloves", "goggles", "cap"], key: "gloves" },
      { sport: "cycling", words: ["bike", "helmet", "match"], key: "match" },
      { sport: "skateboarding", words: ["knee pads", "ramp", "boots"], key: "boots" },
      { sport: "basketball", words: ["court", "pitch", "hoop"], key: "pitch" },
    ],
    topicGapItems: [
      {
        num: 1,
        before: "Don\u2019t forget to wear a ",
        after: " when you go cycling.",
        ans: "helmet",
      },
      {
        num: 2,
        before: "To score points in basketball, the ball must go through the ",
        after: ".",
        ans: "hoop",
      },
      {
        num: 3,
        before: "Saltwater can hurt your eyes so wear ",
        after: ".",
        ans: "goggles",
      },
      {
        num: 4,
        before: "At the start of the match, my new tennis ",
        after: " fell on the ground and broke.",
        ans: "racket",
      },
      {
        num: 5,
        before: "Beginner skateboarders should wear helmets and ",
        after: ".",
        ans: "knee pads",
      },
      {
        num: 6,
        before: "A tennis court has a ",
        after: " in the middle.",
        ans: "net",
      },
    ],
    ex4Intro:
      "You are going to write your own answer to the task in Exercise 1. Before you begin, make a list of some vocabulary you can include from the useful language box and the table in Exercise 3.",
    ex5Intro: "Now write your article in about 100 words.",
    footnote: "For more information about writing articles, see page 195.",
  };
})(typeof window !== "undefined" ? window : undefined);