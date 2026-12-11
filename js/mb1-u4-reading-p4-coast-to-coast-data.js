/**
 * Mastering B1 Exams · Unit 4 · Reading Part 4 · From coast to coast by bike
 */
(function (W) {
  W.MB1_U4_READING_P4 = {
    examTipHtml:
      "<strong>How to go about it</strong><ul class=\"mb1-lp3-tip-list\">" +
      "<li>In Part 4, the text describes a series of events, so read the whole text first to understand the narrative.</li>" +
      "<li>Look at sentences A&ndash;H. Choose the one that fits each gap. Pay attention to pronouns (<em>it, these</em>) and linkers (<em>however, also, for this reason</em>). Linking words are in bold in this task.</li>" +
      "<li>Read the whole text again at the end to check if the answers make sense.</li>" +
      "</ul>",
    speakEx1:
      "Work in pairs. Look at the photograph of people cycling in the mountains. What do you think they are enjoying about this activity?",
    speakEx1Image: "img/ex1-cycling.png",
    ex2Instr:
      "Read the blog post, ignoring the gaps for now. Does the writer mention any of your ideas from Exercise 1?",
    ex3Instr:
      "Five sentences have been removed from the blog post. Choose from the sentences <strong>A</strong>&ndash;<strong>H</strong> the one which fits each gap (1&ndash;5). There are three extra sentences which you do not need to use.",
    gapped: {
      title: "FROM COAST TO COAST BY BIKE",
      bankTitle: "Sentences A\u2013H",
      key: { 1: "E", 2: "H", 3: "C", 4: "F", 5: "A" },
      options: [
        { letter: "A", text: "And, so far, it has been quite enjoyable." },
        {
          letter: "B",
          text: "<strong>Because of this</strong>, I didn&rsquo;t know exactly what to expect.",
        },
        { letter: "C", text: "It was <strong>also</strong> made of soft dirt." },
        {
          letter: "D",
          text: "I haven&rsquo;t been able to post any of these pictures on social media.",
        },
        { letter: "E", text: "<strong>But</strong> I&rsquo;ve never been on one like this before." },
        { letter: "F", text: "Even with <strong>these</strong>, it was a challenging ride." },
        { letter: "G", text: "This meant we had to carry extra weight." },
        { letter: "H", text: "The road was mostly flat." },
      ],
      body: [
        "<p>Hello from Mendoza, Argentina. I&rsquo;ve just finished another amazing day of cycling. In total, my fellow cyclists and I are going to ride 1,600 kilometres, starting in Valpara&iacute;so, Chile, and finishing in Buenos Aires, Argentina. Over the years, I&rsquo;ve participated in a number of organised bike tours. {{1}} Imagine crossing an entire continent by bike!</p>",
        "<p>Our tour started three days ago in the historic centre of Valpara&iacute;so in Chile, a five-minute walk from the Pacific Ocean. For the first 20 km, we followed the coast. {{2}} We then turned away from the sea and started climbing up and up through the Central Valley, a beautiful wine-growing region of Chile. By the early evening, we had reached 1,300 metres above sea level.</p>",
        "<p>Yesterday morning, we woke up early. After a big breakfast, we got back on our bikes. The mountain road was steep, consisting of turn after turn. {{3}} This meant we had to put special tyres on our bicycles the night before.</p>",
        "<p>It was a long day. Thankfully, the cycling company arranged breaks every couple of hours, setting up a table with all the food and water we would need. {{4}} By sunset, we had climbed high in the Andes mountains: over 3,800 metres above sea level. From our hotel, there were views of Aconcagua, the highest mountain in South America.</p>",
        "<p>We&rsquo;re now on day three. {{5}} All this morning, we rode down from the mountains, pausing from time to time to enjoy the views, finally finishing here in the lovely city of Mendoza. We still have many kilometres left to ride &ndash; there is still the Pampas region of Argentina to cross before we reach Buenos Aires. But the most difficult part of the trip is now behind us.</p>",
      ],
    },
    ex4Instr:
      "Linking words and expressions often help you choose the correct missing sentence. In each sentence (1&ndash;6), complete the expression in bold with the correct word from the box.",
    linkerBox: ["course", "despite", "fact", "spite", "way", "why"],
    linkerItems: [
      {
        num: 1,
        before: "She is a natural runner.",
        after: "<strong>this</strong>, she finds it boring and prefers cycling.",
        ans: "despite|Despite",
      },
      {
        num: 2,
        before: "My old bike seat was a bit uncomfortable. <strong>That&rsquo;s</strong>",
        after: "I bought this new one.",
        ans: "why",
      },
      {
        num: 3,
        before: "They love these organised bike trips. <strong>In</strong>",
        after: ", they&rsquo;re doing another one this spring.",
        ans: "fact",
      },
      {
        num: 4,
        before: "Let&rsquo;s stop here. <strong>That</strong>",
        after: ", we can look at the map and decide which route to take.",
        ans: "way",
      },
      {
        num: 5,
        before: "I always carry lots of water. <strong>And of</strong>",
        after: ", I remind the other riders to do the same.",
        ans: "course",
      },
      {
        num: 6,
        before: "They arrived in winter. <strong>In</strong>",
        mid: "of this",
        after: ", the weather was surprisingly mild.",
        ans: "spite",
      },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);