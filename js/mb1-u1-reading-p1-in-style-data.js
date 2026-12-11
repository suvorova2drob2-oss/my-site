/**
 * Mastering B1 Exams · Unit 1 · Reading Part 1 — short texts (In style).
 */
(function (W) {
  W.MB1_U1_READING_P1_IN_STYLE = {
    id: "mb1-u1-reading-p1-in-style",
    title: "Reading Part 1 · Short texts",
    carousel: true,
    carouselLabelMode: "number",
    instruction:
      "Read each text and choose the correct answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    items: [
      {
        num: 1,
        stimulusHtml:
          '<div class="mb1-rp1-sign">' +
          '<span class="mb1-rp1-badge">1</span>' +
          '<svg class="mb1-rp1-hanger" viewBox="0 0 64 32" aria-hidden="true"><path fill="currentColor" d="M8 28h48v3H8zm28-3 14-14a6 6 0 1 0-8.5-8.5L32 13 22.5 2.5A6 6 0 1 0 14 11l14 14z"/></svg>' +
          "<p class=\"mb1-rp1-sign-title\">FITTING ROOM<br>POLICY</p>" +
          "<p class=\"mb1-rp1-sign-lead\"><strong>No more than 5 items</strong><br>in the fitting room</p>" +
          "<p class=\"mb1-rp1-sign-foot\">Help our staff by putting all unwanted items on the counter before you leave</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "Remember to take your items with you when you leave." },
          { letter: "B", text: "If you want a different size from the counter, ask the staff." },
          { letter: "C", text: "You are only permitted to try on five items at a time." },
        ],
        key: "C",
      },
      {
        num: 2,
        stimulusHtml:
          '<div class="mb1-rp1-email">' +
          "<p><span class=\"lbl\">TO:</span> Guillermo</p>" +
          "<p><span class=\"lbl\">FROM:</span> Mark</p>" +
          "<p><span class=\"lbl\">SUBJECT:</span> Gallery tour</p>" +
          "<p class=\"mb1-rp1-email-body\">Just to remind you about the urban art gallery tour on Saturday. I&rsquo;ll wait for you at the entrance from 3.45 pm, but the guide says to be on time &ndash; she&rsquo;ll start no later than 4 pm. The tour finishes at 5 pm.</p>" +
          "</div>",
        prompt: "What is Mark doing?",
        choices: [
          { letter: "A", text: "warning Guillermo not to be late for the tour" },
          { letter: "B", text: "asking whether Guillermo can come to the tour" },
          { letter: "C", text: "helping Guillermo remember an invitation to the tour" },
        ],
        key: "C",
      },
      {
        num: 3,
        stimulusHtml:
          '<div class="mb1-rp1-ad">' +
          '<span class="mb1-rp1-badge">3</span>' +
          '<p class="mb1-rp1-ad-title"><span class="snow">SNOWBOARD</span> <span class="sale">FOR SALE</span></p>' +
          "<ul class=\"mb1-rp1-ad-list\">" +
          "<li>Not even three years old and in good condition</li>" +
          "<li class=\"emph\">Quick sale preferred</li>" +
          "<li>Offers welcome, but no less than 200 pounds, please</li>" +
          "<li class=\"contact\">Contact Zack 7975 747 356</li>" +
          "</ul></div>",
        prompt: "Choose the correct statement:",
        choices: [
          { letter: "A", text: "Zack\u2019s snowboard needs repairs." },
          { letter: "B", text: "Zack would accept 200 pounds for his snowboard." },
          { letter: "C", text: "Zack bought his snowboard three years ago." },
        ],
        key: "B",
      },
      {
        num: 4,
        stimulusHtml:
          '<div class="mb1-rp1-label">' +
          "<p class=\"mb1-rp1-label-mat\">50% wool &nbsp;&middot;&nbsp; 50% cotton</p>" +
          "<p>Think about the Earth while washing this product. Save energy and wash in cold water. Hanging your clothes out to dry means more fresh air for your clothes and for the planet.</p>" +
          "</div>",
        prompt: "",
        choices: [
          { letter: "A", text: "Wool clothing must be washed in cold water." },
          { letter: "B", text: "Drying this product in a machine will cause damage to it." },
          { letter: "C", text: "Wash at this temperature to help the environment." },
        ],
        key: "C",
      },
      {
        num: 5,
        stimulusHtml:
          '<div class="mb1-rp1-phone">' +
          '<span class="mb1-rp1-badge">5</span>' +
          '<div class="mb1-rp1-phone-screen">' +
          "<p>Hi Ashley</p>" +
          "<p>We&rsquo;re walking to the park right now, but it&rsquo;s starting to rain. I think we have to postpone our basketball game. What about tomorrow? I have to work in the morning, but I&rsquo;m free all afternoon.</p>" +
          "<p class=\"mb1-rp1-phone-sign\">Charlotte</p>" +
          "</div></div>",
        prompt: "Charlotte is writing to",
        choices: [
          { letter: "A", text: "ask if Ashley is available to play basketball." },
          { letter: "B", text: "cancel plans she had made with Ashley." },
          { letter: "C", text: "complain about the bad weather." },
        ],
        key: "A",
      },
    ],
  };
})(typeof window !== "undefined" ? window : this);