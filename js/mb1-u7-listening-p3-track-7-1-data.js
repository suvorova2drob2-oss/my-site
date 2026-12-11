/**

 * Mastering B1 Exams · Unit 7 · Ready for Listening Part 3 · Lars' tulip tour.

 * answers — add when audio / audioscript (p. 248) confirmed.

 */

(function (W) {

  var gap = function (num, prompt, suffix, answers) {

    return { num: num, prompt: prompt, suffix: suffix, answers: answers || null };

  };



  W.MB1_U7_LISTENING_P3 = {

    id: "mb1-u7-listen-p3-tulip",

    title: "Lars&rsquo; guided tulip tour in the Netherlands.",

    bannerImage: "img/tulip-banner.png",

    trackLabel: "Ready for Listening",

    audioSrc: "",

    partIntro:

      "In Part 3, there are some notes with six pieces of information removed. Listen to the recording and fill in the numbered gaps with the exact words you hear in the monologue to complete the missing information.",

    speakEx1:

      "Work in pairs. Talk about the plants and flowers in the area where you live.",

    examTipHtml:

      "<strong>How to go about it</strong><ul class=\"mb1-lp3-tip-list\">" +

      "<li>Read the instructions to make sure you understand who the speaker is and what the monologue is about.</li>" +

      "<li>Use the 20 seconds you have before the listening starts to read all the notes and try to predict the type of information you will need (e.g. food, number, etc.).</li>" +

      "<li>Write the exact word or noun phrase you hear in the recording &mdash; don&rsquo;t change the form of the word (e.g. singular / plural).</li>" +

      "<li>Check your answers and the spelling when you listen for the second time.</li>" +

      "</ul>",

    ex2Instruction:

      "<strong>2</strong> You will hear a tour guide called Lars talking about visiting attractions with tulips, a type of flower popular in the Netherlands. For questions 1&ndash;6, write the correct answer in each gap. Write <strong>one</strong> or <strong>two words</strong> or a <strong>number</strong> or a <strong>date</strong> or a <strong>time</strong>.",

    sections: [

      {

        heading: "Morning",

        gaps: [

          gap(

            1,

            "At a museum, visitors learn how tulips affected the Dutch",

            " in the 17th century."

          ),

          gap(

            2,

            "Visit a farm in Bollenstreek to see approximately",

            " varieties of tulips."

          ),

        ],

      },

      {

        heading: "Afternoon",

        gaps: [

          gap(

            3,

            "Eat some",

            " made of tulip bulbs at a 5-star restaurant."

          ),

          gap(

            4,

            "The best place to see Keukenhof Gardens is from a",

            "."

          ),

          gap(

            5,

            "Visitors will go on",

            " to see where tulips have been sold since 1862."

          ),

          gap(

            6,

            "To take tulip bulbs abroad, tourists must show a",

            " at customs."

          ),

        ],

      },

    ],

    gaps: [],

    ready: true,

  };

})(typeof window !== "undefined" ? window : {});
