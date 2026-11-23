/**
 * CPE Unit 1 · Speaking Part 3 Long turn + signposting phrases (Student's Book).
 */
(function (W) {
  "use strict";

  W.U1_CPE_SPEAKING_PART3 = {
    id: "u1_speak_p3_long_turn",
    tag: "CPE Unit 1 \u00b7 Speaking \u00b7 Part 3",
    title: "Long turn",
    leadHtml:
      "Work in pairs. Take turns talking on your own for <strong>about two minutes</strong>. " +
      "Use the <strong>signposting phrases</strong> on the right while you speak &mdash; tick each one <strong>only after you say it out loud</strong>.",
    speakIntro:
      "Work in pairs. You are going to take turns talking on your own for about two minutes. Before you do the speaking task, read the information in the boxes below.",
    photo: {
      src: "img/community-garden.jpg",
      alt:
        "Adults and children working together in a community garden with raised beds.",
    },
    rounds: [
      {
        num: 1,
        studentA: {
          lead: "Talk for about two minutes about the question below.",
          question: "What has the most influence on people\u2019s values?",
          bullets: ["age", "education", "community"],
        },
        studentB: {
          lead:
            "When Student A has finished, say whether schools or parents should be responsible for teaching values to young people.",
        },
      },
      {
        num: 2,
        changeRolesLabel: "Now change roles.",
        studentB: {
          lead: "Talk for about two minutes about the question below.",
          question: "What are the qualities of a good citizen?",
          bullets: ["being respectful", "being responsible", "being helpful"],
        },
        studentA: {
          lead:
            "When Student B has finished, say to what extent you think it\u2019s important for people to be informed about local political issues.",
        },
      },
    ],
    signpostCategories: [
      {
        id: "intro",
        title: "Introducing your first main point",
        phrases: [
          { id: "sp_intro_1", html: "<b>First and foremost</b> &hellip;" },
          { id: "sp_intro_2", html: "<b>To start off with</b> &hellip;" },
        ],
      },
      {
        id: "transition",
        title: "Transitioning to another main point",
        phrases: [
          { id: "sp_trans_1", html: "<b>Moving on</b> &hellip;" },
          { id: "sp_trans_2", html: "<b>Now, turning to</b> &hellip;" },
        ],
      },
      {
        id: "example",
        title: "Introducing an example",
        phrases: [
          { id: "sp_ex_1", html: "<b>For instance</b> &hellip;" },
          { id: "sp_ex_2", html: "<b>A case in point is</b> &hellip;" },
        ],
      },
      {
        id: "summary",
        title: "Summarising",
        phrases: [
          { id: "sp_sum_1", html: "<b>In summary,</b> &hellip;" },
          { id: "sp_sum_2", html: "<b>To recap,</b> &hellip;" },
        ],
      },
    ],
    mission: {
      minPhrases: 3,
      minCategories: 2,
    },
  };
})(typeof window !== "undefined" ? window : globalThis);