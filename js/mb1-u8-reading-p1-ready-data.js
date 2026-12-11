/**
 * Mastering B1 Exams · Unit 8 · Ready for Reading · Part 1 Multiple choice.
 */
(function (W) {
  var postcard =
    '<div class="mb1-u8-postcard">' +
    '<div class="mb1-u8-postcard-msg">' +
    "<p>Hi Ollie,</p>" +
    "<p><u>I&rsquo;m having a great time in Greece!</u><br/>We&rsquo;ve been to the beach every day.</p>" +
    "<p><u>It&rsquo;s a bit too hot for my sister,</u> but for me it&rsquo;s perfect. <u>I&rsquo;ve been swimming,</u> and I&rsquo;m teaching her to swim too!</p>" +
    "<p>See you soon!</p>" +
    "<p class=\"mb1-u8-postcard-sign\">Chad</p>" +
    "</div>" +
    '<div class="mb1-u8-postcard-addr">' +
    "<p>Ollie Walters</p>" +
    "<p>51 Grange Close</p>" +
    "<p>Bedford</p>" +
    "<p>MK40 1BD</p>" +
    "<p>United Kingdom</p>" +
    "</div></div>";

  W.MB1_U8_READING_P1_READY = {
    id: "mb1-u8-reading-p1-ready",
    title: "Reading Part 1 · Ready for Reading",
    carousel: true,
    carouselLabelMode: "number",
    ex1Intro: "Work in pairs. Read the text below and answer the questions.",
    pairQuestions: [
      "Who likes Greece?",
      "Does Chad&rsquo;s sister like hot weather?",
      "Who can swim? Who can&rsquo;t swim?",
    ],
    examTipHtml:
      "<strong>Don&rsquo;t forget!</strong> You might see words from all the options <strong>A</strong>, <strong>B</strong> and <strong>C</strong> in the text, but only one is correct. Do not just match words from the answer options. Make sure that the whole sentence agrees with the information in the text.",
    speakEx2Intro:
      "Work in pairs. Read the answer options (<strong>A</strong>&ndash;<strong>C</strong>) below. Which answer is correct? Why?",
    speakEx2Choices: [
      { letter: "A", text: "Chad\u2019s sister doesn\u2019t like Greece." },
      { letter: "B", text: "Chad\u2019s sister loves hot weather." },
      { letter: "C", text: "Chad\u2019s sister can\u2019t swim." },
    ],
    speakEx2Key: "C",
    instruction:
      "<strong>3</strong> Read texts 2&ndash;5 and choose the correct option (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    postcardHtml: postcard,
    items: [
      {
        num: 2,
        stimulusHtml:
          '<div class="mb1-rp1-campus">' +
          '<span class="mb1-rp1-badge">2</span>' +
          '<p class="mb1-rp1-campus-title">SUMMER CAMP!</p>' +
          "<p>Interested in games, football and art? Pinnacle Summer Camp will take place in August for people between the ages of 10 and 16. You must reserve a place by emailing info@pinsc.info, with your contact information.</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "The camp is not for younger teenagers." },
          { letter: "B", text: "You should be good at sports to go to the camp." },
          { letter: "C", text: "It\u2019s essential to book the camp in advance." },
        ],
        key: "C",
      },
      {
        num: 3,
        stimulusHtml:
          '<div class="mb1-rp1-label mb1-rp1-label--juice">' +
          '<span class="mb1-rp1-badge">3</span>' +
          '<p class="mb1-rp1-label-mat">THIS JUICE IS MADE WITH REAL FRUIT.</p>' +
          "<p>Once opened, keep in the fridge and use within 48 hours. Best served with ice.</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "You must consume the drink quickly." },
          { letter: "B", text: "You must keep the drink cool." },
          { letter: "C", text: "You must add ice to the drink." },
        ],
        key: "B",
      },
      {
        num: 4,
        stimulusHtml:
          '<div class="mb1-rp1-email">' +
          '<span class="mb1-rp1-badge">4</span>' +
          "<p><span class=\"lbl\">TO:</span> Sarah</p>" +
          "<p><span class=\"lbl\">FROM:</span> Tess</p>" +
          "<p><span class=\"lbl\">SUBJECT:</span> Later</p>" +
          "<p class=\"mb1-rp1-email-body\">Sarah, I forgot to book the tennis court for tonight. Can you do it? I&rsquo;m in a meeting all day, so I can&rsquo;t call. Tess</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "Tess is too busy to book the court." },
          { letter: "B", text: "Tess can\u2019t play tennis tonight." },
          { letter: "C", text: "Tess will call Sarah after her meeting." },
        ],
        key: "A",
      },
      {
        num: 5,
        stimulusHtml:
          '<div class="mb1-rp1-notice">' +
          '<span class="mb1-rp1-badge">5</span>' +
          '<p class="mb1-rp1-notice-title">ALL VISITORS</p>' +
          "<p>You must report to reception and get a badge before you enter the building. Please give the name of the person you are visiting.</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "Visitors can wait in reception." },
          { letter: "B", text: "Visitors need to wear a badge." },
          { letter: "C", text: "Visitors should say their names." },
        ],
        key: "B",
      },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);