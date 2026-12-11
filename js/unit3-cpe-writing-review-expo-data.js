/**

 * CPE Unit 3 · Writing Part 2 Review — technology conference (Ahead of the Curve).

 * Model paragraphs: transcribe verbatim from SB when scan is available (modelPending).

 */

(function (W) {

  "use strict";



  W.U3_CPE_WRITING_REVIEW_EXPO = {

    id: "u3_cpe_writing_p2_review_expo",

    taskPrompt:

      "You recently attended a technology conference where manufacturers presented their latest innovations. You have decided to write a review of the conference for a friend\u2019s blog, which is aimed at a general audience, to help them decide whether to attend next year. In your review, you should mention the features of the conference that you enjoyed as well as those that could be improved.",

    wordLimit: { min: 280, max: 320 },

    examTaskPrompt:

      "A magazine for university students from a range of disciplines has asked readers to submit reviews of a film or TV show about the future for an upcoming special edition. In your review, you should outline the predictions made in your chosen film or show, and evaluate their probability of coming true. You should also indicate whether you recommend the film or show to the magazine\u2019s readers.",

    modelTitle: "Tomorrow Today Expo \u2013 a mind-blowing glimpse of the future.",

    modelPending: true,

    modelParagraphs: [],

    ex1Questions: [

      "What does the task say about the target readers? How might that impact your writing style?",

      "What is the main purpose of your review? What else must you include in it?",

    ],

    ex1Hints: [

      "Readers: a **general audience** on a friend\u2019s blog \u2014 chatty, clear, engaging review English (not academic or overly formal).",

      "Purpose: help them **decide whether to attend next year** \u2014 balanced **highlights you enjoyed** plus **what could be improved** (and ideally how).",

    ],

    ex2Items: [

      { id: "a", text: "make the review relevant for the target reader" },

      { id: "b", text: "provide basic background information about the event" },

      { id: "c", text: "add details to make the event feel real" },

      { id: "d", text: "mention the highlights" },

      { id: "e", text: "suggest what could be improved \u2013 and how to improve it" },

      { id: "f", text: "make a clear recommendation" },

    ],

    ex2Keys: {

      a: ["1", "paragraph 1"],

      b: ["1", "paragraph 1"],

      c: ["2", "paragraph 2"],

      d: ["2", "paragraph 2"],

      e: ["2 and 3", "2, 3", "2 & 3", "3", "2 and 4", "2, 4"],

      f: ["4", "paragraph 4"],

    },

    howToGoAboutIt: [

      "At C2, let your opinion **shine through** vocabulary (powerful adjectives/adverbs), not only explicit phrases like *In my opinion*.",

      "Use a **variety of future forms** so the text feels sophisticated; after drafting, hunt for *will* / *going to* and try richer alternatives where they fit.",

      "Balance **highlights** and **constructive criticism** with practical fixes so your friend can decide about next year.",

    ],

    ex3Groups: [

      {

        para: 1,

        items: [

          { gloss: "extremely fast", accept: ["breakneck", "blistering", "lightning-fast", "lightning fast"] },

          { gloss: "important/successful", accept: ["high-profile", "high profile", "groundbreaking"] },

          { gloss: "most exciting", accept: ["unmissable"] },

          { gloss: "famous/respected", accept: ["eminent", "world-renowned", "world renowned", "renowned"] },

          { gloss: "familiar", accept: ["au fait", "au fait with"] },

          { gloss: "modern", accept: ["cutting-edge", "cutting edge", "state-of-the-art", "state of the art"] },

        ],

      },

      {

        para: 2,

        items: [

          { gloss: "definitely", accept: ["certainly", "undoubtedly", "definitely"] },

          { gloss: "very", accept: ["incredibly", "absolutely", "extraordinarily"] },

          { gloss: "unavoidably", accept: ["inevitably", "unavoidably"] },

          { gloss: "incredible", accept: ["mind-blowing", "mind blowing", "unbelievable", "incredible"] },

        ],

      },

      {

        para: 3,

        items: [

          { gloss: "amazing (first)", accept: ["spectacular", "phenomenal", "stunning"] },

          { gloss: "amazing (second)", accept: ["phenomenal", "spectacular", "stunning"] },

          { gloss: "unfortunately", accept: ["unfortunately", "sadly", "regrettably"] },

          { gloss: "famous", accept: ["high-profile", "high profile", "eminent", "world-renowned"] },

        ],

      },

      {

        para: 4,

        items: [

          { gloss: "scared/embarrassed", accept: ["intimidated", "bewildered", "out of your depth"] },

          { gloss: "marvellous", accept: ["marvellous", "marvelous", "wonderful", "fantastic"] },

          { gloss: "memorable", accept: ["unforgettable", "memorable"] },

        ],

      },

    ],

    ex4Hint:

      "Hunt four future expressions **without *will*** (e.g. *be due to*, *be set to*, *be about to*, present continuous for arrangements, *might* / *could* + infinitive). Type one phrase per line from the model.",

    ex4Accept: [

      ["due to return", "is due to", "are due to"],

      ["set to", "is set to", "are set to"],

      ["about to", "is about to"],

      ["going to be held", "is being held", "is expanding", "scheduled to", "is scheduled", "might well", "could well", "bound to"],

    ],

    ex5Useful: [

      {

        id: 1,

        label: "(1)",

        html:

          'The <input class="ul-gap" data-ul="1a" /> <input class="ul-gap" data-ul="1b" /> <input class="ul-gap" data-ul="1c" /> me was <input class="ul-gap" data-ul="1d" /> \u2026',

        keys: { "1a": ["thing"], "1b": ["that"], "1c": ["impressed"], "1d": ["how", "the"] },

      },

      {

        id: 2,

        label: "(2)",

        html:

          'This mild disappointment <input class="ul-gap" data-ul="2a" /> <input class="ul-gap" data-ul="2b" /> <input class="ul-gap" data-ul="2c" /> <input class="ul-gap" data-ul="2d" /> <input class="ul-gap" data-ul="2e" /> by \u2026',

        keys: {

          "2a": ["was"],

          "2b": ["more"],

          "2c": ["than"],

          "2d": ["offset", "made"],

          "2e": ["up"],

        },

      },

      {

        id: 3,

        label: "(3)",

        html:

          '<input class="ul-gap" data-ul="3a" /> <input class="ul-gap" data-ul="3b" /> <input class="ul-gap" data-ul="3c" /> <input class="ul-gap" data-ul="3d" /> <input class="ul-gap" data-ul="3e" />, that such attractions are \u2026',

        keys: {

          "3a": ["just"],

          "3b": ["don't", "do", "dont"],

          "3c": ["be"],

          "3d": ["surprised"],

          "3e": ["though", "if"],

        },

      },

      {

        id: 4,

        label: "(4)",

        html:

          '<input class="ul-gap" data-ul="4a" /> <input class="ul-gap" data-ul="4b" />, some activities are less entertaining than others, <input class="ul-gap" data-ul="4c" /> <input class="ul-gap" data-ul="4d" /> <input class="ul-gap" data-ul="4e" /> <input class="ul-gap" data-ul="4f" />.',

        keys: {

          "4a": ["that"],

          "4b": ["said"],

          "4c": ["so"],

          "4d": ["be"],

          "4e": ["sure"],

          "4f": ["to"],

        },

      },

      {

        id: 5,

        label: "(5)",

        html:

          'Perhaps if \u2026, this issue <input class="ul-gap" data-ul="5a" /> <input class="ul-gap" data-ul="5b" /> <input class="ul-gap" data-ul="5c" /> <input class="ul-gap" data-ul="5d" /> <input class="ul-gap" data-ul="5e" />',

        keys: {

          "5a": ["could"],

          "5b": ["have"],

          "5c": ["been"],

          "5d": ["easily", "largely"],

          "5e": ["avoided", "averted"],

        },

      },

      {

        id: 6,

        label: "(6)",

        html:

          '<input class="ul-gap" data-ul="6a" /> <input class="ul-gap" data-ul="6b" /> a few organisational tweaks <input class="ul-gap" data-ul="6c" /> <input class="ul-gap" data-ul="6d" /> <input class="ul-gap" data-ul="6e" /> <input class="ul-gap" data-ul="6f" /> <input class="ul-gap" data-ul="6g" /> glitches.',

        keys: {

          "6a": ["with"],

          "6b": ["just", "only"],

          "6c": ["we"],

          "6d": ["could"],

          "6e": ["have"],

          "6f": ["prevented", "avoided"],

          "6g": ["such", "these"],

        },

      },

    ],

    ex6Collocations: [

      { n: 1, stem: "to", tail: "innovations", accept: ["showcase", "present"] },

      { n: 2, stem: "to", tail: "challenges and opportunities", accept: ["face", "embrace", "tackle"] },

      { n: 3, stem: "to", tail: "shoulders with (famous people)", accept: ["rub"] },

      { n: 4, stem: "to", tail: "your mind", accept: ["blow"] },

      { n: 5, stem: "to", tail: "your turn", accept: ["wait", "bide"] },

      { n: 6, stem: "to", tail: "technical jargon", accept: ["wade", "grapple", "digest", "parse"] },

      { n: 7, stem: "your head is", tail: "", accept: ["spinning", "reeling"] },

      {

        n: 8,

        stem: "to allow (a potentially overwhelming experience) to",

        tail: "over you",

        accept: ["wash"],

      },

    ],

  };

})(typeof window !== "undefined" ? window : globalThis);


