/**
 * Unit 4 · SB Listening Part 3 — Joanna & Duncan · empathy (Meeting in the Middle).
 * Key: Macmillan SB answer key — 1B 2C 3A 4A 5C.
 * Audio + audioscript + hunt labs: add when track is on cpeaudio and script is verified.
 */
(function (w) {
  "use strict";

  var pack = w.__CPE_LISTENING_P3_MC__;
  if (!pack || !Array.isArray(pack.units)) return;

  pack.units.push({
    id: "u4-sb-p3-empathy",
    title: "Empathy in the workplace",
    trackLabel: "RF_C2_SB Track 4.x (pending on host)",
    audioSrc: "",
    instructionHtml:
      "You will hear part of a conversation between <strong>Joanna</strong>, an HR manager, and <strong>Duncan</strong>, a member of staff, about empathy. For questions <strong>1–5</strong>, choose the answer (<strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>) which fits best according to what you hear.",
    questions: [
      {
        num: 1,
        prompt: "Why has Duncan come to Joanna\u2019s office?",
        key: "B",
        choices: [
          {
            letter: "A",
            text: "to complain about an apparently inappropriate decision",
          },
          {
            letter: "B",
            text: "to clarify the nature of his work",
          },
          {
            letter: "C",
            text: "to enquire about the purpose of a course",
          },
          {
            letter: "D",
            text: "to discuss what kind of training he requires",
          },
        ],
        explainEn:
          "Duncan\u2019s visit is about understanding how his role fits the discussion of empathy training, not lodging a complaint or only picking a course off a list.",
        distractorWrongEn: {
          A: "He is not there primarily to challenge a decision.",
          C: "The course is part of the talk, but his reason for coming is broader than asking what the course is for.",
          D: "Training needs come later; first he clarifies his work situation.",
        },
      },
      {
        num: 2,
        prompt: "When dealing with disputes between employees, Joanna prioritises ...",
        key: "C",
        choices: [
          {
            letter: "A",
            text: "ensuring both parties are satisfied with the outcome.",
          },
          {
            letter: "B",
            text: "conducting research to uncover what really happened during the dispute.",
          },
          {
            letter: "C",
            text: "identifying who is responsible for the underlying problems.",
          },
          {
            letter: "D",
            text: "minimising the risk of similar issues arising again.",
          },
        ],
        explainEn:
          "Joanna stresses getting to the root cause and responsibility behind conflicts, not only smoothing outcomes or preventing repeats.",
        distractorWrongEn: {
          A: "Mutual satisfaction is not described as her top priority.",
          B: "She does not frame her approach as investigative research into events.",
          D: "Future prevention is secondary to understanding underlying responsibility.",
        },
      },
      {
        num: 3,
        prompt:
          "What technique does Joanna NOT use when attempting to understand Duncan\u2019s training needs?",
        key: "A",
        choices: [
          {
            letter: "A",
            text: "responding positively to his opinions and expectations",
          },
          {
            letter: "B",
            text: "explaining the hidden benefits of the training course",
          },
          {
            letter: "C",
            text: "presenting her own understanding of his desires and requirements",
          },
          {
            letter: "D",
            text: "using checking questions to obtain confirmation of her interpretations",
          },
        ],
        explainEn:
          "She mirrors, paraphrases and checks understanding, and may highlight course benefits, but does not simply agree with everything Duncan says.",
        distractorWrongEn: {
          B: "She does mention advantages of the training.",
          C: "She offers her reading of what he wants.",
          D: "She uses checking questions to confirm her understanding.",
        },
      },
      {
        num: 4,
        prompt: "What point does Joanna make about \u2018the dark side to empathy\u2019?",
        key: "A",
        choices: [
          {
            letter: "A",
            text: "You may experience it when you witness another person suffering.",
          },
          {
            letter: "B",
            text: "It\u2019s easier to influence somebody whose emotional state you understand.",
          },
          {
            letter: "C",
            text: "It typically involves emotional empathy without cognitive empathy.",
          },
          {
            letter: "D",
            text: "It can be used to trick people into believing they have defeated you.",
          },
        ],
        explainEn:
          "The \u201cdark side\u201d she describes is the distress that can come from feeling others\u2019 pain when you see them suffer.",
        distractorWrongEn: {
          B: "Manipulation through understanding is not the point she makes here.",
          C: "She does not contrast emotional and cognitive empathy in that way.",
          D: "Tricking someone they have won is not her example.",
        },
      },
      {
        num: 5,
        prompt: "Why does Joanna avoid giving any examples of empathy techniques?",
        key: "C",
        choices: [
          {
            letter: "A",
            text: "She believes empathy should never be used for manipulation.",
          },
          {
            letter: "B",
            text: "She is reluctant to pre-empt the content of the training course.",
          },
          {
            letter: "C",
            text: "She thinks Duncan is more likely to respond positively to his own ideas.",
          },
          {
            letter: "D",
            text: "She is trying to sway Duncan into supporting her viewpoint.",
          },
        ],
        explainEn:
          "She wants Duncan to generate his own examples so he engages with ideas that feel personal and convincing to him.",
        distractorWrongEn: {
          A: "A blanket rule against manipulation is not her stated reason.",
          B: "Spoiling course content is not the main motive given.",
          D: "She is eliciting his ideas, not pushing a fixed agenda.",
        },
      },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);