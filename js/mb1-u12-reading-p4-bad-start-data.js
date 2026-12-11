/**
 * Unit 12 · Reading Part 4 · A bad start
 */
(function (W) {
  W.MB1_U12_READING_P4 = {
    examTipHtml:
      "<strong>Don&rsquo;t forget!</strong> Read the whole text before choosing sentences <strong>A</strong>&ndash;<strong>H</strong>.",
    speakEx1:
      "Work in pairs. Have you ever had any problems with technology? What happened?",
    ex2Instr: "Read the article quickly. Complete the summary with the correct option.",
    ex2Summary: { prompt: "The text describes", key: "a", options: [
      { letter: "a", text: "what was difficult about the writer&rsquo;s job." },
      { letter: "b", text: "how the writer got her first job in an office." },
      { letter: "c", text: "why the writer dislikes working with technology." },
    ]},
    ex3Instr:
      "Five sentences have been removed from the article. Choose from <strong>A</strong>&ndash;<strong>H</strong> the sentence which fits each gap (1&ndash;5).",
    gapped: {
      title: "A BAD START",
      bankTitle: "Sentences A\u2013H",
      key: { 1: "H", 2: "D", 3: "B", 4: "E", 5: "A" },
      options: [
        { letter: "A", text: "I got another job a year later, and I stayed at the company for 20 years." },
        { letter: "B", text: "However, the worst thing happened the week after." },
        { letter: "C", text: "There were lots of new employees like me in the company." },
        { letter: "D", text: "In those days, the screens looked like big boxes!" },
        { letter: "E", text: "After that experience, I decided to go on a computer course." },
        { letter: "F", text: "So, I asked a friend to help me understand computers." },
        { letter: "G", text: "In the second week, I realised using the computer was quite easy." },
        { letter: "H", text: "After all, it was my first day in my first job, and I had no idea how to use a computer!" },
      ],
      body: [
        "<p>I grew up in the 1980s, when hardly anybody sent emails, and I got my first job in 1996. It was as an assistant in a big office in London. When I arrived for my first day, I remember sitting down at my desk and seeing the huge computer in front of me. {{1}} To be honest, I was a little scared. I think that was normal. {{2}} I thought the only kind of program was on TV! My manager was very kind to me though, and he explained how to use the computer. However, it was a lot of information! I did try to write some of it down, but I didn&rsquo;t get all of it.</p>",
        "<p>In the first week of the job, I forgot my password for my computer, deleted an important document, and broke the printer! {{3}} My boss had complained about one of our customers, and I mixed up the &lsquo;subject&rsquo; box and the &lsquo;to&rsquo; box on the email &ndash; and sent the complaint to the customer! My boss was furious with me. In fact, he was so angry that I lost my job!</p>",
        "<p>{{4}} I was not the best student in the class, but I was determined to learn. If I hadn&rsquo;t done that, I would never have been brave enough to go back into an office. {{5}} Computers don&rsquo;t scare me now. In fact, I&rsquo;m probably better with computers than most of my friends, and maybe even my kids!</p>",
      ],
    },
    ex4Instr: "Work in pairs. When did you learn how to use a computer?",
  };
})(typeof window !== "undefined" ? window : undefined);
