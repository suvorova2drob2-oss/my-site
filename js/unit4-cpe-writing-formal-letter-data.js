/**
 * CPE Unit 4 · Writing Part 2 · Formal letter (Meeting in the Middle).
 * Model letter transcribed verbatim from SB (Ms Smith).
 */
(function (W) {
  "use strict";

  W.U4_CPE_WRITING_FORMAL_LETTER = {
    id: "u4_cpe_writing_p2_formal_letter",
    taskPrompt:
      "You have been asked by a friend (whose English isn\u2019t as good as yours) to conduct some interviews with local business leaders about the negotiation skills they use. The interviews will form part of a course for young people. You have decided to write a letter to the managing director of an important local company to request such an interview. In your letter, you should provide some background to the course and the type of information that you are hoping to collect. You should also show how the interview may be beneficial for the interviewee.",
    wordLimit: { min: 280, max: 320 },
    modelSalutation: "Dear Ms Smith,",
    modelClosing: "Best regards,",
    modelParagraphs: [
      "I am writing on behalf of a friend who is developing a business skills course for disadvantaged young people. The course will tap into the expertise of local business leaders to help trainees fulfil their potential. I am writing to you because your company is highly respected and I believe your testimony would be inspirational for course participants.",
      "The course will help young people from deprived backgrounds, many of whom have dropped out of school with no qualifications, by giving them the skills and inspiration to succeed in the world of work. While the course covers a wide range of business skills, the module currently under development focuses on negotiations. Trainees will watch and analyse video interviews with prominent business leaders such as yourself and practise the techniques discussed in the interviews during role-plays.",
      "If you agree to be interviewed, I will send more detailed guidance to help you plan your responses. What we are particularly looking for is authentic stories from real people about challenges they have overcome and techniques they have deployed. The case studies may come from high-powered international negotiations, but just as useful will be informal, small-scale negotiations to resolve disputes and reach an amicable compromise.",
      "While we cannot offer financial compensation for your input, we believe the intangible benefits could be considerable: you will cement your reputation as a respected business leader, your company will be more attractive as a workplace for successful course participants equipped with invaluable business skills, and you will gain the satisfaction of making a vital difference to the lives of countless young people who might otherwise fall through the cracks of society.",
      "If you would like to take part, please contact me at your earliest convenience so that we may arrange a time for the interview. Should you have any questions or concerns, please do not hesitate to contact me. I look forward to hearing from you.",
    ],
    ex1Questions: [
      "What are the three points that you must address in your answer?",
      "For each point, what information has been provided? What will you need to invent?",
      "What other information should you add (e.g. in your introduction and final paragraph)?",
    ],
    ex1Hints: [
      "Background to the **course**; the **type of information** you hope to collect in the interview; how the interview may **benefit the interviewee** (plus a formal request for the interview).",
      "Provided: interviews for a **young people\u2019s course**, focus on **negotiation skills**, letter to a **managing director**. Invent: concrete **course details**, your **friend\u2019s role**, **company name**, plausible **interview format**, specific **benefits**.",
      "Open with **who you are** and why you are writing; close with a **clear next step** (contact details, willingness to answer questions) and polite **formal letter conventions**.",
    ],
    ex2Items: [
      { id: "a", text: "Reassure the reader that she will have time to prepare in advance and doesn\u2019t need to be an expert." },
      { id: "b", text: "Clarify that the interview will be about negotiations (not other business skills)." },
      { id: "c", text: "Tell the reader what she needs to do next." },
      { id: "d", text: "Flatter the reader (i.e. say positive things about her)." },
      { id: "e", text: "Clarify the form and focus of the interview." },
      { id: "f", text: "Try to encourage the reader to want to support the trainees." },
      { id: "g", text: "Avoid a potentially embarrassing misunderstanding." },
    ],
    ex2Keys: {
      a: ["3", "paragraph 3"],
      b: ["2", "paragraph 2"],
      c: ["5", "paragraph 5"],
      d: ["1", "paragraph 1", "1 and 4", "1, 4"],
      e: ["2 and 3", "2, 3", "2 & 3", "2 and 4", "2, 4"],
      f: ["4", "paragraph 4"],
      g: ["3", "paragraph 3"],
    },
    howToGoAboutIt: [
      "Read your finished letter for **repeated words** \u2014 some repetition is natural, but too much sounds clumsy; swap in **synonyms** or near-synonyms where you can.",
      "When persuading, **<em>will</em>** (not <em>would</em>) can make future benefits feel **more certain** \u2014 notice how the model does this in one paragraph.",
    ],
    ex3Groups: [
      {
        para: "1 \u2192 2",
        items: [
          { gloss: "disadvantaged", accept: ["deprived"] },
          { gloss: "respected", accept: ["prominent", "highly respected"] },
          { gloss: "course participants", accept: ["trainees"] },
        ],
      },
      {
        para: "2",
        items: [
          { gloss: "skills (first)", accept: ["skills", "expertise"] },
          { gloss: "skills (second)", accept: ["techniques"] },
        ],
      },
      {
        para: "3",
        items: [
          { gloss: "stories (first)", accept: ["stories", "case studies"] },
          { gloss: "stories (second)", accept: ["case studies"] },
        ],
      },
      {
        para: "4",
        items: [
          { gloss: "considerable (first)", accept: ["considerable", "invaluable", "vital"] },
          { gloss: "considerable (second)", accept: ["countless", "invaluable", "vital"] },
        ],
      },
    ],
    ex4Accept: ["4", "paragraph 4", "para 4"],
    ex5Useful: [
      {
        label: "(1)",
        html:
          'I am writing <input class="ul-gap" data-ul="1a" /> <input class="ul-gap" data-ul="1b" /> <input class="ul-gap" data-ul="1c" /> <input class="ul-gap" data-ul="1d" /> a friend who \u2026',
        keys: { "1a": ["on"], "1b": ["behalf"], "1c": ["of"], "1d": ["a"] },
      },
      {
        label: "(2)",
        html:
          'I am writing to you <input class="ul-gap" data-ul="2a" /> your company is highly respected and I believe \u2026',
        keys: { "2a": ["because", "as"] },
      },
      {
        label: "(3)",
        html:
          'If you agree <input class="ul-gap" data-ul="3a" /> <input class="ul-gap" data-ul="3b" /> <input class="ul-gap" data-ul="3c" />, I will send <input class="ul-gap" data-ul="3d" /> <input class="ul-gap" data-ul="3e" /> <input class="ul-gap" data-ul="3f" /> \u2026',
        keys: {
          "3a": ["to"],
          "3b": ["be"],
          "3c": ["interviewed"],
          "3d": ["more"],
          "3e": ["detailed"],
          "3f": ["guidance"],
        },
      },
      {
        label: "(4)",
        html:
          'If you would like to take part, please contact me <input class="ul-gap" data-ul="4a" /> <input class="ul-gap" data-ul="4b" /> <input class="ul-gap" data-ul="4c" /> <input class="ul-gap" data-ul="4d" /> so that we <input class="ul-gap" data-ul="4e" /> <input class="ul-gap" data-ul="4f" /> <input class="ul-gap" data-ul="4g" /> a time for the interview.',
        keys: {
          "4a": ["at"],
          "4b": ["your"],
          "4c": ["earliest"],
          "4d": ["convenience"],
          "4e": ["may"],
          "4f": ["arrange"],
          "4g": ["a"],
        },
      },
      {
        label: "(5)",
        html:
          '<input class="ul-gap" data-ul="5a" /> <input class="ul-gap" data-ul="5b" /> <input class="ul-gap" data-ul="5c" /> <input class="ul-gap" data-ul="5d" /> questions or concerns, please do not <input class="ul-gap" data-ul="5e" /> <input class="ul-gap" data-ul="5f" /> <input class="ul-gap" data-ul="5g" /> <input class="ul-gap" data-ul="5h" /> me.',
        keys: {
          "5a": ["should"],
          "5b": ["you"],
          "5c": ["have"],
          "5d": ["any"],
          "5e": ["hesitate"],
          "5f": ["to"],
          "5g": ["contact"],
          "5h": ["me"],
        },
      },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);