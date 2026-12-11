/**
 * Mastering B1 Exams · Unit 4 · Ready for Reading · Exercise 4.
 */
(function (W) {
  W.MB1_U4_READING_READY_R4 = {
    id: "mb1-u4-reading-ready-r4",
    title: "Ready for Reading",
    carousel: true,
    carouselLabelMode: "number",
    instruction:
      "<strong>4</strong> Read texts 1&ndash;5 and choose the correct option (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    examTipHtml:
      "<strong>Don&rsquo;t forget!</strong> Don&rsquo;t choose an option just because it has the same word or phrase as the text. It&rsquo;s important to compare each option with the <strong>meaning</strong> of the text.",
    footnote: "Go to the Additional materials on page 197.",
    items: [
      {
        num: 1,
        stimulusHtml:
          '<div class="mb1-rp1-msg mb1-u4-msg">' +
          '<span class="mb1-rp1-badge">1</span>' +
          "<p><strong>Zoe,</strong></p>" +
          "<p>Did you manage to go to the National Gallery to see the latest paintings on display? I&rsquo;m curious to know if you were as impressed as I was.</p>" +
          "<p class=\"mb1-rp1-msg-sign\">Ashley</p></div>",
        prompt: "Why did Ashley send this message?",
        choices: [
          { letter: "A", text: "to find out Zoe\u2019s opinion about an art exhibition" },
          { letter: "B", text: "to arrange with Zoe a suitable time to visit an art exhibition" },
          { letter: "C", text: "to ask Zoe whether an art exhibition is worth seeing" },
        ],
        key: "A",
      },
      {
        num: 2,
        stimulusHtml:
          '<div class="mb1-rp1-review mb1-u4-review">' +
          '<span class="mb1-rp1-badge">2</span>' +
          '<p class="mb1-u4-review-kicker">REVIEWS | APPS</p>' +
          '<p class="mb1-u4-stars" aria-label="4 out of 5 stars">\u2605\u2605\u2605\u2605\u2606</p>' +
          "<p><strong>What2Read app</strong> offers brilliant fiction and non-fiction recommendations that I almost always read. However, the thumbs-up and thumbs-down option for reviewing these titles is too limited.</p>" +
          '<p class="mb1-u4-review-by"><em>Julius, Madrid</em></p></div>',
        prompt: "What is Julius saying about the app?",
        choices: [
          { letter: "A", text: "Users occasionally receive book suggestions that are suitable." },
          { letter: "B", text: "There should be a wider range of books for users to choose from." },
          { letter: "C", text: "The way users provide feedback about books could be improved." },
        ],
        key: "C",
      },
      {
        num: 3,
        stimulusHtml:
          '<div class="mb1-rp1-sign mb1-u4-trail-sign">' +
          '<span class="mb1-rp1-badge">3</span>' +
          '<p class="mb1-u4-trail-title">ATTENTION!</p>' +
          "<p>When hiking on trails in Banff National Park, be aware of your surroundings and avoid approaching or following bears.</p></div>",
        prompt: "This notice is telling visitors",
        choices: [
          { letter: "A", text: "where they can go to see some wildlife." },
          { letter: "B", text: "how to behave if they come across any wildlife." },
          { letter: "C", text: "what to do to make dangerous wildlife go away." },
        ],
        key: "B",
      },
      {
        num: 4,
        stimulusHtml:
          '<div class="mb1-rp1-email mb1-u4-email">' +
          '<span class="mb1-rp1-badge">4</span>' +
          "<p><span class=\"lbl\">FROM:</span> Mr Yuan</p>" +
          "<p><span class=\"lbl\">TO:</span> Geography students</p>" +
          "<p class=\"mb1-rp1-email-body\">I should have mentioned earlier that you need to focus on how pollution is affecting the ocean region that you have decided to research this term.</p></div>",
        prompt: "What does Mr Yuan want his students to do?",
        choices: [
          { letter: "A", text: "confirm which ocean region they would like to study for their project" },
          { letter: "B", text: "consider including a broad range of information for their project" },
          { letter: "C", text: "concentrate on a particular issue for their project" },
        ],
        key: "C",
      },
      {
        num: 5,
        stimulusHtml:
          '<div class="mb1-rp1-ad mb1-u4-daintree">' +
          '<span class="mb1-rp1-badge">5</span>' +
          '<p class="mb1-u4-daintree-title">Explore Australia&rsquo;s Daintree Rainforest!</p>' +
          "<ul class=\"mb1-rp1-ad-list\">" +
          "<li>Adult-only guided walking tours</li>" +
          "<li>Through thick jungle and deep water-crossings</li>" +
          "<li>High level of fitness required</li>" +
          "<li>Limited spaces</li></ul></div>",
        prompt: "",
        choices: [
          { letter: "A", text: "People of any age may join the tour." },
          { letter: "B", text: "People must be in good shape to go on the tour." },
          { letter: "C", text: "People can expect a boat journey as part of the tour." },
        ],
        key: "B",
      },
    ],
  };
})(typeof window !== "undefined" ? window : {});