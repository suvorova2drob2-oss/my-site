"""
Generate Mastering B1 Exams units 10–12 (interactive shells + data).
Does not delete existing files; only writes/creates paths listed below.
"""
from __future__ import annotations

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MB1 = ROOT / "mastering-b1-exams"
JS = ROOT / "js"


def write(rel: str, text: str) -> None:
    p = ROOT / rel.replace("/", "\\") if "\\" not in rel else ROOT / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    if p.exists():
        old = p.read_text(encoding="utf-8")
        if old == text:
            return
    p.write_text(text, encoding="utf-8")
    print("wrote", p.relative_to(ROOT))


def hub_skill(unit: int, theme: str, skill: str, title: str, cards: list[tuple[str, str, str]]) -> str:
    depth = "../../../" if skill else ""
    cards_html = ""
    for href, h2, p in cards:
        cards_html += (
            f'      <a class="ex-card" href="{href}">\n'
            f"        <h2>{h2}</h2>\n"
            f"        <p>{p}</p>\n"
            f'        <span class="go">Open &rarr;</span>\n'
            f"      </a>\n"
        )
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mastering B1 Exams — Unit {unit} · {title}</title>
  <meta name="prep-page-track" content="b1" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Manrope:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../../css/mastering-b1-exams-exercise.css" />
</head>
<body class="mb1-ex">
  <main class="page">
    <header class="top">
      <div>
        <div class="tag">Unit {unit} &middot; {theme}</div>
        <h1>{title}</h1>
      </div>
      <a class="back" href="../index.html">&larr; Unit {unit}</a>
    </header>
    <section class="ex-grid">
{cards_html}    </section>
  </main>
  <script src="../../../js/mastering-b1-exams-live-tail.js"></script>
</body>
</html>
"""


def clone_html(src: Path, dst: Path, subs: dict[str, str]) -> None:
    text = src.read_text(encoding="utf-8")
    for k, v in subs.items():
        text = text.replace(k, v)
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(text, encoding="utf-8")
    print("cloned", dst.relative_to(ROOT))


def patch_hub_js() -> None:
    path = JS / "mastering-b1-unit-hub.js"
    text = path.read_text(encoding="utf-8")
    block = """
    "10:speaking": "speaking/index.html",
    "10:vocabulary": "vocabulary/index.html",
    "10:reading": "reading/index.html",
    "10:grammar": "grammar/index.html",
    "10:writing": "writing/index.html",
    "10:listening": "listening/index.html",
    "10:uoe": "uoe/index.html",
    "11:speaking": "speaking/index.html",
    "11:vocabulary": "vocabulary/index.html",
    "11:reading": "reading/index.html",
    "11:grammar": "grammar/index.html",
    "11:writing": "writing/index.html",
    "11:listening": "listening/index.html",
    "11:uoe": "uoe/index.html",
    "12:speaking": "speaking/index.html",
    "12:vocabulary": "vocabulary/index.html",
    "12:reading": "reading/index.html",
    "12:grammar": "grammar/index.html",
    "12:writing": "writing/index.html",
    "12:listening": "listening/index.html",
    "12:uoe": "uoe/index.html",
"""
    if '"10:reading"' not in text:
        text = text.replace(
            '    "9:uoe": "uoe/index.html",\n  };',
            '    "9:uoe": "uoe/index.html",\n' + block + "  };",
        )
        path.write_text(text, encoding="utf-8")
        print("patched mastering-b1-unit-hub.js")


def main() -> None:
    # --- Data: Unit 10 Reading P3 ---
    write(
        "js/mb1-u10-reading-p3-doctors-data.js",
        r'''/**
 * Mastering B1 Exams · Unit 10 · Reading Part 3 · Doctors without Borders
 */
(function (W) {
  W.MB1_U10_READING_P3_DOCTORS = {
    dontForgetHtml:
      "If you are not sure about a question, guess. You do not lose points for a wrong answer.",
    speakEx1:
      "Work in pairs. Look at the photograph and discuss the questions.",
    speakEx1Questions: [
      "What is the doctor doing?",
      "What do you think is difficult about her job?",
      "Why do some people work helping people in other countries?",
    ],
    speakEx2:
      "Quickly read the article. Did she enjoy her experience?",
    mcInstr:
      "Read the article. For questions 1&ndash;5, choose the correct answer (<strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>).",
    examExpectHtml:
      "<strong>What to expect in the exam</strong><ul class=\"mb1-lp3-tip-list\">" +
      "<li>Five multiple-choice questions with four options each.</li>" +
      "<li>Questions 1&ndash;4 follow the order of the text; question 5 tests general understanding.</li></ul>",
    examHowHtml:
      "<strong>How to go about it</strong><ul class=\"mb1-lp3-tip-list\">" +
      "<li>Read quickly for gist, then scan for each question.</li>" +
      "<li>Cross out options you are sure are wrong.</li></ul>",
    speakEx3:
      "In groups, think of other jobs that people volunteer to do. Decide what each person in the group would be best at.",
    passageTitle: "DOCTORS WITHOUT BORDERS",
    passageDeck: "My Year with",
    passageHtml:
      "<p>My name is Chloe Bell, and I got my medical degree six years ago. I always wanted to help people and that&rsquo;s the reason I decided to become a doctor. I didn&rsquo;t always enjoy studying, but I loved all the practical work that we did, like working with patients. When I finished, I worked in a local hospital in the UK for four years, but then another student from my course told me that he had worked for Doctors without Borders. It&rsquo;s a charity that sends doctors to places that need help. He applied after he had seen an advert on TV about it. He said it was an amazing experience.</p>" +
      "<p>I thought the idea of taking some time off from my job and helping people in another country was really exciting, so I did some research on the internet about the organisation. I found out that the doctors often make a big difference to the areas they work in, so I decided to apply. When I told my parents what I wanted to do, they said that I was crazy! I think they couldn&rsquo;t understand why I wanted to leave my great job. I was worried too, at first. When I got on the plane to Madagascar, I didn&rsquo;t know if I had made the right decision, and for the first few months, it was very difficult. I didn&rsquo;t speak the local language, and I didn&rsquo;t have access to all the things I had at my hospital back home &ndash; people couldn&rsquo;t always get a prescription for medicine. Medicine was hard to find. And sometimes there weren&rsquo;t enough beds for patients.</p>" +
      "<p>I soon realised what a big difference my skills made. After the first few months, I felt much better, and by the time I had to leave, I didn&rsquo;t want to go! The experience changed my life. I didn&rsquo;t realise how easy life is at home, and how lucky we are to have lots of medicine and doctors. When I came back home, I returned to my old job, but the work doesn&rsquo;t make me as happy. I would like to go and work with Doctors without Borders again one day. I made lots of friends in Madagascar and I think about them every day. We are still in contact, and I hope to see them again soon &ndash; this time just for a holiday!</p>",
    questions: [
      {
        num: 1,
        prompt: "How did Chloe find out about Doctors without Borders?",
        key: "A",
        options: [
          { letter: "A", text: "from a person she knew" },
          { letter: "B", text: "on the internet" },
          { letter: "C", text: "from her workplace" },
          { letter: "D", text: "on the television" },
        ],
      },
      {
        num: 2,
        prompt: "How did Chloe&rsquo;s parents feel about her decision?",
        key: "C",
        options: [
          { letter: "A", text: "They were surprised." },
          { letter: "B", text: "They supported her decision." },
          { letter: "C", text: "They disliked the idea." },
          { letter: "D", text: "They thought it was interesting." },
        ],
      },
      {
        num: 3,
        prompt: "When Chloe arrived in Madagascar",
        key: "C",
        options: [
          { letter: "A", text: "it was difficult to find a place to stay." },
          { letter: "B", text: "she started learning to speak a new language." },
          { letter: "C", text: "it was very different to how she had worked before." },
          { letter: "D", text: "she thought she had made a bad decision." },
        ],
      },
      {
        num: 4,
        prompt: "What does Chloe say about Madagascar now?",
        key: "B",
        options: [
          { letter: "A", text: "She aims to go back and work there again." },
          { letter: "B", text: "She would like to visit the people she met." },
          { letter: "C", text: "She is a better doctor because of the experience." },
          { letter: "D", text: "She has arranged to go on holiday there soon." },
        ],
      },
      {
        num: 5,
        prompt: "What would be a good introduction to this article?",
        key: "D",
        options: [
          { letter: "A", text: "Chloe Bell explains why everyone should do a year with Doctors without Borders." },
          { letter: "B", text: "In this article, Chloe Bell tells us how doctors can help overseas." },
          { letter: "C", text: "Doctor Chloe Bell tells us about her experience volunteering at home and overseas." },
          { letter: "D", text: "For Chloe Bell, a year working overseas was one she will never forget." },
        ],
      },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )

    write(
        "js/mb1-u10-uoe-p6-camino-data.js",
        r'''/**
 * Mastering B1 Exams · Unit 10 · Open cloze · Camino de Santiago diary
 */
(function (W) {
  W.MB1_U10_UOE_P6_CAMINO = {
    instruction:
      "For questions 1&ndash;6, read the diary entry below and think of the word which best fits each gap. Use only one word in each gap.",
    bannerTitle: "The Camino de Santiago",
    dontForgetHtml:
      "<strong>Don&rsquo;t forget!</strong><ul class=\"mb1-oc-tip-list\">" +
      "<li>Look at the words before and after each gap.</li>" +
      "<li>Use only <strong>ONE</strong> word per gap.</li></ul>",
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )

    write(
        "js/mb1-u10-listening-p4-track-10-1-data.js",
        r'''/**
 * Unit 10 · Listening Part 4 · Track 10.1 · Marsha Jones (skiing)
 */
(function (W) {
  W.MB1_U10_LISTENING_P4 = {
    id: "mb1-u10-listen-10-1",
    trackLabel: "Track 10.1",
    audioSrc: "",
    examTipHtml:
      "<strong>How to go about it</strong><ul class=\"mb1-lp3-tip-list\">" +
      "<li>Read the questions before you listen. Underline key words.</li>" +
      "<li>Put a cross next to wrong options while you listen.</li></ul>",
    introHtml:
      "<strong>10.1</strong> You will hear an interview with a woman called Marsha Jones about an accident that she had on a skiing holiday. For questions 1&ndash;6, choose the best answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    examNote: "You hear the recording twice in the exam.",
    speakEx1: "Do you think skiing is dangerous? Why/Why not?",
    questions: [
      { num: 1, prompt: "Marsha decided to go skiing because", key: "B", options: [
        { letter: "A", text: "her family don&rsquo;t like cultural holidays." },
        { letter: "B", text: "she wanted a new experience." },
        { letter: "C", text: "she enjoys learning different sports." },
      ]},
      { num: 2, prompt: "What did the ski instructor do in the class?", key: "A", options: [
        { letter: "A", text: "reminded them of the basics" },
        { letter: "B", text: "helped them when they fell over" },
        { letter: "C", text: "taught them some new skills" },
      ]},
      { num: 3, prompt: "Why did Marsha have an accident?", key: "C", options: [
        { letter: "A", text: "She wasn&rsquo;t skiing fast enough." },
        { letter: "B", text: "She wasn&rsquo;t careful of other skiers." },
        { letter: "C", text: "She wasn&rsquo;t prepared properly." },
      ]},
      { num: 4, prompt: "After the accident, Marsha", key: "A", options: [
        { letter: "A", text: "took some medicine." },
        { letter: "B", text: "had an operation." },
        { letter: "C", text: "stayed in the hotel." },
      ]},
      { num: 5, prompt: "What did Marsha do for the rest of the holiday?", key: "C", options: [
        { letter: "A", text: "stayed in the hotel" },
        { letter: "B", text: "read some books" },
        { letter: "C", text: "visited local places" },
      ]},
      { num: 6, prompt: "Marsha would like to", key: "B", options: [
        { letter: "A", text: "take up a different sport." },
        { letter: "B", text: "continue to learn to ski." },
        { letter: "C", text: "have a different instructor." },
      ]},
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )

    write(
        "js/mb1-u10-listening-p3-track-10-2-data.js",
        r'''/**
 * Unit 10 · Listening Part 3 · Track 10.2 · Yoga weekend
 */
(function (W) {
  W.MB1_U10_LISTENING_P3 = {
    id: "mb1-u10-listen-p3-10-2",
    trackLabel: "Track 10.2",
    audioSrc: "",
    title: "TALLTREES YOGA WEEKEND",
    introHtml:
      "<strong>10.2</strong> You will hear a yoga instructor called David talking to new guests on a yoga weekend. For questions 1&ndash;6, write the correct answer in each gap. Write one or two words or a number or a date or time.",
    examNote: "You hear the recording twice in the exam.",
    speakEx1: "Look at the photograph. Is this kind of activity something you would like to do?",
    gaps: [
      { num: 1, label: "For yoga classes: Wear", answers: ["comfortable clothing", "comfortable clothes", "comfortable"] },
      { num: 2, label: "Morning classes:", suffix: "am in the garden", answers: ["7.30", "7:30", "half past seven", "7.30 am"] },
      { num: 3, label: "Breakfast: bread, yoghurt, fruit and", answers: ["juice"] },
      { num: 4, label: "Lunch: guests will", suffix: "together", answers: ["cook"] },
      { num: 5, label: "Sunday – go to the", suffix: "for a painting class", answers: ["lake"] },
      { num: 6, label: "Final class: 8 pm then have a", suffix: "before bed", answers: ["snack"] },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )

    dream_homes = r'''/**
 * Unit 11 · Reading Part 2 · Dream homes A–H
 */
(function (W) {
  W.MB1_U11_READING_P2 = {
    id: "mb1-u11-rp2-homes",
    title: "DREAM HOMES",
    instruction:
      "Read the eight descriptions of homes to rent (<strong>A</strong>&ndash;<strong>H</strong>). For the people 1&ndash;5, decide which place would be the most suitable.",
    examTip:
      "Match <strong>ALL</strong> the information in each description 1&ndash;5. Distractors may match only some details.",
    passages: [
      { letter: "A", name: "MILLGATE TOWER", body: "<p>Brand new building! This huge penthouse apartment is located in the city centre with great views of the city and just minutes away from the river. The apartment has four bedrooms, one large family bathroom and a second shower room, and a garage. A gym will be opened on the ground floor next month. Pets allowed. &pound;2500 per month</p>" },
      { letter: "B", name: "12 LANDSDOWNE ROAD", body: "<p>This is a beautiful house just 20 minutes&rsquo; walk from the centre of town. The house has a large kitchen and living room, as well as a good-sized garden. There are six bedrooms and two bathrooms. In a quiet location, this house is also a short walk away from shops and schools. &pound;1700 per month</p>" },
      { letter: "C", name: "12A PITCHFORD COURT", body: "<p>A lovely, one-bedroom flat in the town centre. The flat is above a shop and near all the bars and restaurants in town. There is a small, shared garden at the back of the building which is perfect for relaxing or barbecues! Pets allowed. &pound;700 per month</p>" },
      { letter: "D", name: "FLAT 10A PORTLAND PLACE", body: "<p>This is a stylish one-bedroom apartment in the city centre. The flat has one bathroom and a small balcony. The kitchen and bathroom are new, and the building is very modern. The building is cleaned once a week (included in the rent). It is five minutes&rsquo; walk from a main train station and has great transport links. &pound;1050 per month</p>" },
      { letter: "E", name: "DAYTON MANOR", body: "<p>The best house in the area! This is a large country house, and it was built in 1800. The house has seven bedrooms, three bathrooms and a large garden with swimming pool. The property is in the countryside with views of the hills and sea. The nearest town is a thirty-minute drive away. Pets allowed. &pound;2800 per month</p>" },
      { letter: "F", name: "6C ADDINGTON WAY", body: "<p>This is a truly wonderful two-bedroom ground-floor flat in a quiet part of town. It is just minutes away from the train station with many direct trains to the city. It has a garden and a large open-plan kitchen and living room. The flat is being decorated at the moment. No pets allowed. &pound;900 per month</p>" },
      { letter: "G", name: "FLAT 11 CHESTERFIELD COURT", body: "<p>This is a great one-bedroom, one-bathroom second-floor flat with a balcony. The building has a lift to all floors. The flat is located on the edge of a quiet village, with great views of the countryside. The town has a few shops and a caf&eacute;, and there are buses and trains to the city. &pound;675 per month</p>" },
      { letter: "H", name: "27 PEMBERTON ROAD", body: "<p>Lovely ground-floor flat with a garden in a small, historic village. It has one bedroom, one bathroom and a large lounge. There is a train station in the next village, which is a 16-minute drive away. Pets allowed. Ideal for elderly people or people looking for a quiet life in the countryside. &pound;1000 per month</p>" },
    ],
    people: [
      { num: 1, text: "Chris and Katie have just got married and they want a cheap, small flat as their first home. They love going out and having fun, and they also have a puppy.", key: "C" },
      { num: 2, text: "Deborah has retired and wants to sell her large four-bedroom home and rent something smaller without a garden. She enjoys history and countryside walks, but also wants to have easy access to the city.", key: "G" },
      { num: 3, text: "Hannah and Daryl are looking for a family home for themselves and their three children. They&rsquo;d like a place with plenty of space for the children to play, but that is also near the local facilities.", key: "B" },
      { num: 4, text: "Ra&uacute;l wants to rent a place near his office in the city so that he doesn&rsquo;t have to travel so far to work every day. He wants a small place that he can use during the week, and then spend weekends at his larger home with his family.", key: "D" },
      { num: 5, text: "Naveen is looking for a place for him and his father. His father has difficulty walking, but loves to sit and relax in the garden, while Naveen needs easy access to the city centre for his work.", key: "F" },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
'''
    write("js/mb1-u11-reading-p2-dream-homes-data.js", dream_homes)

    taj = r'''/**
 * Unit 11 · Reading Part 5 MC cloze · The Taj Mahal
 */
(function (W) {
  W.MB1_U11_UOE_P5_TAJ = {
    id: "mb1-u11-rp5-taj",
    title: "THE TAJ MAHAL",
    instruction:
      "Read the text. For questions 1&ndash;6, choose which answer (<strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>) best fits each gap.",
    examTipHtml:
      "<strong>Reading Part 5</strong> &mdash; look at collocations and linking words around each gap.",
    passage:
      "<p>The Taj Mahal in India is perhaps one of the most famous, and romantic, buildings in the world. It was built as a symbol of love from Emperor Shah Jahan in memory of his wife, and it {{1}} 22 years to complete. It is located in the eastern part of the city of Agra {{2}} the river Yamuna. {{3}} the building is one of the most beautiful in India, it was forgotten for many years until the beginning of the 1900s, when it was repaired, and the modern gardens were designed. Now, the Taj Mahal {{4}} millions of tourists every year. It is so popular, and makes so much money, that traffic is not {{5}} near the area. Tourists must walk or get an electric bus to see it in order to keep pollution levels {{6}} and make the area more pleasant.</p>",
    gaps: [
      { num: 1, key: "C", options: [{ letter: "A", word: "passed" }, { letter: "B", word: "ran" }, { letter: "C", word: "took" }, { letter: "D", word: "had" }] },
      { num: 2, key: "B", options: [{ letter: "A", word: "about" }, { letter: "B", word: "along" }, { letter: "C", word: "among" }, { letter: "D", word: "against" }] },
      { num: 3, key: "D", options: [{ letter: "A", word: "Because" }, { letter: "B", word: "After" }, { letter: "C", word: "Unless" }, { letter: "D", word: "Although" }] },
      { num: 4, key: "C", options: [{ letter: "A", word: "assists" }, { letter: "B", word: "attends" }, { letter: "C", word: "attracts" }, { letter: "D", word: "admires" }] },
      { num: 5, key: "B", options: [{ letter: "A", word: "supported" }, { letter: "B", word: "allowed" }, { letter: "C", word: "driven" }, { letter: "D", word: "involved" }] },
      { num: 6, key: "A", options: [{ letter: "A", word: "low" }, { letter: "B", word: "pure" }, { letter: "C", word: "last" }, { letter: "D", word: "close" }] },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
'''
    write("js/mb1-u11-uoe-p5-taj-mahal-data.js", taj)

    u12_p4 = r'''/**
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
'''
    write("js/mb1-u12-reading-p4-bad-start-data.js", u12_p4)

    gaming = r'''/**
 * Unit 12 · Reading Part 5 · Why gaming is good
 */
(function (W) {
  W.MB1_U12_UOE_P5_GAMING = {
    id: "mb1-u12-rp5-gaming",
    title: "WHY GAMING IS GOOD",
    instruction:
      "Read the text. For questions 1&ndash;6, choose which answer (<strong>A</strong>, <strong>B</strong>, <strong>C</strong> or <strong>D</strong>) best fits each gap.",
    passage:
      "<p>Most people have played a video game once or twice in their lives, but not everybody {{1}} this into a hobby. In fact, some people even see it as a {{2}} of time. However, gaming can help our ability to think and solve problems and react quickly to what is happening. These are also great {{3}} to develop in life, and they aren&rsquo;t the only ones that video games can help us with. People who play video games can also learn to do many things at {{4}}. They develop this from gaming, where they may be looking for dangers, moving their character around, and looking at their scores. They can also help improve our social {{5}}. Nowadays, many games {{6}} communicating with other people in some way.</p>",
    gaps: [
      { num: 1, key: "B", options: [{ letter: "A", word: "brings" }, { letter: "B", word: "turns" }, { letter: "C", word: "passes" }, { letter: "D", word: "puts" }] },
      { num: 2, key: "C", options: [{ letter: "A", word: "block" }, { letter: "B", word: "hole" }, { letter: "C", word: "waste" }, { letter: "D", word: "loss" }] },
      { num: 3, key: "D", options: [{ letter: "A", word: "ways" }, { letter: "B", word: "manners" }, { letter: "C", word: "forms" }, { letter: "D", word: "skills" }] },
      { num: 4, key: "B", options: [{ letter: "A", word: "same" }, { letter: "B", word: "once" }, { letter: "C", word: "time" }, { letter: "D", word: "sudden" }] },
      { num: 5, key: "D", options: [{ letter: "A", word: "worlds" }, { letter: "B", word: "parts" }, { letter: "C", word: "times" }, { letter: "D", word: "lives" }] },
      { num: 6, key: "A", options: [{ letter: "A", word: "involve" }, { letter: "B", word: "display" }, { letter: "C", word: "attach" }, { letter: "D", word: "experience" }] },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
'''
    write("js/mb1-u12-uoe-p5-gaming-data.js", gaming)

    # Hubs
    for unit, theme, skills in [
        (10, "Getting better", {
            "reading": [("part3-doctors-without-borders/index.html", "Part 3 · Multiple choice", "Chloe Bell &mdash; <strong>Doctors without Borders</strong>.")],
            "uoe": [("part6-open-cloze-camino/index.html", "Part 6 · Open cloze", "Camino de Santiago diary.")],
            "listening": [
                ("part4-track-10-1/index.html", "Part 4 · Track 10.1", "Marsha Jones &mdash; skiing interview."),
                ("part3-track-10-2/index.html", "Part 3 · Track 10.2", "Talltrees yoga &mdash; gap fill."),
            ],
            "grammar": [("reported-speech/index.html", "Reported speech", "Statements and questions &mdash; Ex. <strong>1&ndash;8</strong>.")],
            "vocabulary": [
                ("health/index.html", "Health", "Verbs + nouns collocations."),
                ("strong-weak-adjectives/index.html", "Strong and weak adjectives", "Ex. <strong>1&ndash;5</strong>."),
            ],
            "writing": [
                ("part1-email-emily/index.html", "Writing Part 1 · Email", "Emily &mdash; broken arm / weekend."),
                ("part2-article-healthy/index.html", "Writing Part 2 · Article", "How healthy are you?"),
            ],
            "speaking": [
                ("part1-interview/index.html", "Speaking Part 1", "Health and habits interview."),
                ("part2-extended-turn/index.html", "Speaking Part 2", "Health problems photos."),
            ],
        }),
        (11, "House and home", {
            "reading": [
                ("part2-dream-homes/index.html", "Part 2 · Matching", "Dream homes <strong>A&ndash;H</strong>."),
                ("part5-taj-mahal/index.html", "Part 5 · MC cloze", "<strong>The Taj Mahal</strong>."),
            ],
            "listening": [
                ("part2-track-11-1/index.html", "Part 2 · Track 11.1", "Six situations MC."),
                ("part1-track-11-2/index.html", "Part 1 · Track 11.2", "Picture MC (seven situations)."),
            ],
            "grammar": [
                ("passive/index.html", "Passive", "Present / past / future passive."),
                ("have-get-something-done/index.html", "Have / get something done", "Language focus Ex. <strong>1&ndash;3</strong>."),
            ],
            "vocabulary": [
                ("buildings/index.html", "Buildings", "Types of homes vocabulary."),
                ("household-objects/index.html", "Household objects", "Rooms and objects."),
                ("chores/index.html", "Chores", "Blog gap-fill collocations."),
            ],
            "writing": [
                ("part1-email-arnie/index.html", "Writing Part 1 · Email", "Arnie &mdash; new home."),
                ("part2-article-dream-house/index.html", "Writing Part 2 · Article", "Your dream house notice."),
            ],
            "speaking": [
                ("part1-interview/index.html", "Speaking Part 1", "Home and free time."),
                ("part4-general-conversation/index.html", "Speaking Part 4", "Useful language for opinions."),
            ],
            "uoe": [("part5-taj-mahal/index.html", "Part 5 · MC cloze", "Same task as Reading &mdash; exam practice.")],
        }),
        (12, "Technology today", {
            "reading": [
                ("part4-bad-start/index.html", "Part 4 · Gapped text", "<strong>A bad start</strong>."),
                ("part5-gaming-good/index.html", "Part 5 · MC cloze", "<strong>Why gaming is good</strong>."),
            ],
            "listening": [
                ("part3-track-12-1/index.html", "Part 3 · Track 12.1", "Robot show &mdash; gap fill."),
                ("part2-track-12-2/index.html", "Part 2 · Track 12.2", "Six situations MC."),
            ],
            "grammar": [
                ("third-conditional/index.html", "Third conditional", "Pete&rsquo;s job interview letter."),
                ("future-continuous/index.html", "Future continuous", "Language focus from unit."),
            ],
            "vocabulary": [("computers-devices/index.html", "Computers and devices", "Verb collocations Ex. <strong>1&ndash;2</strong>.")],
            "writing": [("part2-story-laboratory/index.html", "Writing Part 2 · Story", "As I entered the laboratory&hellip;")],
            "speaking": [
                ("part1-interview/index.html", "Speaking Part 1", "Technology discussion."),
                ("part2-extended-turn/index.html", "Speaking Part 2", "Photo description."),
            ],
            "uoe": [("part5-gaming-good/index.html", "Part 5 · MC cloze", "Gaming text.")],
        }),
    ]:
        for skill, card_list in skills.items():
            write(
                f"mastering-b1-exams/unit{unit}/{skill}/index.html",
                hub_skill(unit, theme, skill, skill.capitalize(), card_list),
            )

    # Clone exercise pages (U10 Reading P3: use hand-written HTML in repo — no banner scan)

    u2_rp2 = MB1 / "unit2/reading/part2-clothing-websites/index.html"
    clone_html(
        u2_rp2,
        MB1 / "unit11/reading/part2-dream-homes/index.html",
        {
            "Clothing websites": "Dream homes",
            "mb1-u2-reading-p2-clothing-websites-data.js": "mb1-u11-reading-p2-dream-homes-data.js",
            "MB1_U2_READING_P2": "MB1_U11_READING_P2",
            "Unit 2": "Unit 11",
        },
    )

    u8_p5 = MB1 / "unit8/uoe/part5-mc-cloze-lucky-win/index.html"
    for unit, slug, varname, datafile in [
        (11, "part5-taj-mahal", "MB1_U11_UOE_P5_TAJ", "mb1-u11-uoe-p5-taj-mahal-data.js"),
        (12, "part5-gaming-good", "MB1_U12_UOE_P5_GAMING", "mb1-u12-uoe-p5-gaming-data.js"),
    ]:
        dest = MB1 / f"unit{unit}/reading/{slug}/index.html"
        if unit == 11:
            clone_html(
                u8_p5,
                dest,
                {
                    "Unit 8": "Unit 11",
                    "A lucky win": "The Taj Mahal",
                    "mb1-u8-uoe-p5-lucky-win-data.js": datafile,
                    "MB1_U8_UOE_P5_LUCKY": varname,
                    "LUCKY": "TAJ",
                    "lucky": "taj",
                },
            )
        else:
            clone_html(
                u8_p5,
                dest,
                {
                    "Unit 8": "Unit 12",
                    "A lucky win": "Why gaming is good",
                    "mb1-u8-uoe-p5-lucky-win-data.js": datafile,
                    "MB1_U8_UOE_P5_LUCKY": varname,
                    "LUCKY": "GAMING",
                    "lucky": "gaming",
                },
            )
        # duplicate under uoe for unit 11/12
        uoe_dest = MB1 / f"unit{unit}/uoe/{slug}/index.html"
        uoe_dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(dest, uoe_dest)

    u4_p4 = MB1 / "unit4/reading/part4-coast-to-coast/index.html"
    clone_html(
        u4_p4,
        MB1 / "unit12/reading/part4-bad-start/index.html",
        {
            "From coast to coast by bike": "A bad start",
            "Coast to coast": "Bad start",
            "mb1-u4-reading-p4-coast-to-coast-data.js": "mb1-u12-reading-p4-bad-start-data.js",
            "MB1_U4_READING_P4": "MB1_U12_READING_P4",
            "Unit 4": "Unit 12",
            "mb1U4": "mb1U12",
        },
    )

    u6_p4 = MB1 / "unit6/listening/part4-track-6-1/index.html"
    clone_html(
        u6_p4,
        MB1 / "unit10/listening/part4-track-10-1/index.html",
        {
            "Unit 6": "Unit 10",
            "Track 6.1": "Track 10.1",
            "Zoe": "Marsha Jones",
            "6.1": "10.1",
            "mb1-u6-listening-track-6-1-data.js": "mb1-u10-listening-p4-track-10-1-data.js",
            "MB1_U6_LISTENING_P4": "MB1_U10_LISTENING_P4",
            "mb1Lp6": "mb1Lp10",
            "cruise-banner.jpg": "img/ski-banner.jpg",
        },
    )

    # Camino open cloze page from unit6 panama template
    u6_oc = MB1 / "unit6/uoe/part6-open-cloze/index.html"
    camino_html = u6_oc.read_text(encoding="utf-8")
    camino_html = camino_html.replace("Unit 6", "Unit 10")
    camino_html = camino_html.replace("Panama Canal", "Camino de Santiago")
    camino_html = camino_html.replace("panama", "camino")
    camino_html = camino_html.replace("mb1-u6-uoe-p6-data.js", "mb1-u10-uoe-p6-camino-data.js")
    camino_html = camino_html.replace("MB1_U6_UOE_P6", "MB1_U10_UOE_P6_CAMINO")
    camino_html = camino_html.replace("mb1U6Oc", "mb1U10Oc")
    camino_html = re.sub(
        r"<section class=\"gr-block\" id=\"mb1-u6-oc-gaps\"[\s\S]*?</section>",
        '''<section class="gr-block" id="mb1-u10-oc-gaps" data-gap-ex>
      <div class="mb1-oc-passage-light">
        <p>The Camino de Santiago in northern Spain is probably one of the
          <span class="mb1-gap-num">(1)</span>
          <input class="gap" data-ans="most" autocomplete="off" spellcheck="false" aria-label="Gap 1" size="6" />
          famous walks in the world. Many people from many different countries come to Spain to do it. Just last year I decided
          <span class="mb1-gap-num">(2)</span>
          <input class="gap" data-ans="to" autocomplete="off" spellcheck="false" aria-label="Gap 2" size="5" />
          walk the path. I had always wanted to, and I thought it would be a great way to get fit too. I&rsquo;ve
          <span class="mb1-gap-num">(3)</span>
          <input class="gap" data-ans="been" autocomplete="off" spellcheck="false" aria-label="Gap 3" size="6" />
          training for the journey ever since, and I&rsquo;m fitter
          <span class="mb1-gap-num">(4)</span>
          <input class="gap" data-ans="than" autocomplete="off" spellcheck="false" aria-label="Gap 4" size="6" />
          ever.</p>
        <p>I am writing this from the start
          <span class="mb1-gap-num">(5)</span>
          <input class="gap" data-ans="of" autocomplete="off" spellcheck="false" aria-label="Gap 5" size="5" />
          the route now. Tomorrow will be my first day of walking the Camino de Santiago. The path is around 800 kilometres long and it is not easy. It will take me around 30 days.
          <span class="mb1-gap-num">(6)</span>
          <input class="gap" data-ans="If" autocomplete="off" spellcheck="false" aria-label="Gap 6" size="5" />
          I can finish this walk, I&rsquo;ll be so happy! This is the start of a great adventure!</p>
      </div>
      <div class="gr-btn-row">
        <button type="button" data-act="check">Check</button>
        <button type="button" data-act="reset">Clear</button>
      </div>
      <div class="gap-feedback" role="status" aria-live="polite"></div>
    </section>''',
        camino_html,
        count=1,
    )
    write("mastering-b1-exams/unit10/uoe/part6-open-cloze-camino/index.html", camino_html)

    u5_p3 = MB1 / "unit5/listening/part3-track-5-2/index.html"
    # Listening P3 yoga - clone from unit5 track 5-2 if exists
    if u5_p3.is_file():
        clone_html(
            u5_p3,
            MB1 / "unit10/listening/part3-track-10-2/index.html",
            {
                "Unit 5": "Unit 10",
                "5.2": "10.2",
                "mb1-u5-listening-track-5-2-data.js": "mb1-u10-listening-p3-track-10-2-data.js",
                "MB1_U5_LISTENING_P3": "MB1_U10_LISTENING_P3",
            },
        )

    write(
        "js/mb1-u11-listening-p2-track-11-1-data.js",
        r'''(function (W) {
  W.MB1_U11_LISTENING_P2 = {
    id: "mb1-u11-listen-p2-11-1",
    trackLabel: "Track 11.1",
    audioSrc: "",
    introHtml: "<strong>11.1</strong> You will hear people talking in six different situations. For questions 1&ndash;6, choose the best answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    questions: [
      { num: 1, situation: "You will hear two flatmates talking about a washing machine.", prompt: "What do they agree about?", key: "A", options: [
        { letter: "A", text: "They should try to fix the old one." },
        { letter: "B", text: "They will need to spend a lot of money." },
        { letter: "C", text: "They should look online for a new one." },
      ]},
      { num: 2, situation: "You will hear part of a town meeting.", prompt: "How does the mayor feel about the new office building?", key: "C", options: [
        { letter: "A", text: "It will be good for employment." },
        { letter: "B", text: "It might hurt family businesses in the area." },
        { letter: "C", text: "They should change the location." },
      ]},
      { num: 3, situation: "You will hear a man asking for directions.", prompt: "The woman suggests that the man should", key: "C", options: [
        { letter: "A", text: "call for help." },
        { letter: "B", text: "go another day." },
        { letter: "C", text: "get a taxi." },
      ]},
      { num: 4, situation: "You will hear two friends discussing their neighbours.", prompt: "What is the problem?", key: "B", options: [
        { letter: "A", text: "They are unfriendly." },
        { letter: "B", text: "They are loud." },
        { letter: "C", text: "They are messy." },
      ]},
      { num: 5, situation: "You will hear a tour guide talking about a castle.", prompt: "The location for the castle was chosen because", key: "C", options: [
        { letter: "A", text: "it was safe." },
        { letter: "B", text: "it was near a town." },
        { letter: "C", text: "it was a special place." },
      ]},
      { num: 6, situation: "You will hear two people talking about cleaning their houses.", prompt: "They both think that", key: "C", options: [
        { letter: "A", text: "it&rsquo;s a boring job." },
        { letter: "B", text: "it&rsquo;s worth paying someone." },
        { letter: "C", text: "it&rsquo;s better to do it daily." },
      ]},
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )
    write(
        "js/mb1-u12-listening-p2-track-12-2-data.js",
        r'''(function (W) {
  W.MB1_U12_LISTENING_P2 = {
    id: "mb1-u12-listen-p2-12-2",
    trackLabel: "Track 12.2",
    audioSrc: "",
    introHtml: "<strong>12.2</strong> You will hear people talking in six different situations. For questions 1&ndash;6, choose the best answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    questions: [
      { num: 1, situation: "You will hear two friends talking about buying a mobile phone.", prompt: "The man says that", key: "A", options: [
        { letter: "A", text: "he needs to talk to an expert before buying one." },
        { letter: "B", text: "it would be easier to buy one online." },
        { letter: "C", text: "he doesn&rsquo;t like going to phone shops." },
      ]},
      { num: 2, situation: "You will hear a man telling a friend about a technology problem.", prompt: "What is the problem with?", key: "B", options: [
        { letter: "A", text: "a printer" },
        { letter: "B", text: "a document" },
        { letter: "C", text: "an email" },
      ]},
      { num: 3, situation: "You will hear two friends discussing electric cars.", prompt: "They both agree that", key: "C", options: [
        { letter: "A", text: "more people should buy them." },
        { letter: "B", text: "they are too expensive." },
        { letter: "C", text: "the technology is extraordinary." },
      ]},
      { num: 4, situation: "You will hear two friends talking about a robot cleaner.", prompt: "The man says he", key: "C", options: [
        { letter: "A", text: "bought a cheap one first." },
        { letter: "B", text: "asked friends for advice." },
        { letter: "C", text: "researched different products." },
      ]},
      { num: 5, situation: "You will hear two colleagues talking about a conference.", prompt: "What does the man say about it?", key: "B", options: [
        { letter: "A", text: "He&rsquo;s looking forward to it." },
        { letter: "B", text: "He won&rsquo;t be attending it." },
        { letter: "C", text: "He isn&rsquo;t interested in it." },
      ]},
      { num: 6, situation: "You will hear two friends talking about a mobile phone app.", prompt: "What does the man think about the app?", key: "C", options: [
        { letter: "A", text: "He&rsquo;s delighted by the design." },
        { letter: "B", text: "He&rsquo;s amazed at the price." },
        { letter: "C", text: "He&rsquo;s pleased with the content." },
      ]},
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )
    write(
        "js/mb1-u12-listening-p3-track-12-1-data.js",
        r'''(function (W) {
  W.MB1_U12_LISTENING_P3 = {
    id: "mb1-u12-listen-p3-12-1",
    trackLabel: "Track 12.1",
    audioSrc: "",
    title: "ROBOT SHOW",
    introHtml: "<strong>12.1</strong> You will hear a radio presenter called Steven Porter talking about a robot show. For questions 1&ndash;6, write the correct answer in each gap.",
    gaps: [
      { num: 1, label: "ROBEAR: This robot moves", suffix: "people from place to place.", answers: ["elderly"] },
      { num: 2, label: "It will soon be used in", suffix: ".", answers: ["hospitals", "people's homes", "peoples homes", "homes"] },
      { num: 3, label: "SPOT: useful for more", suffix: "activities.", answers: ["dangerous"] },
      { num: 4, label: "CAFÉ X: A café which functions without", suffix: "", answers: ["staff"] },
      { num: 5, label: "GEMINOID HI-1: This is a robot that", suffix: "its inventor.", answers: ["looks like", "resembles"] },
      { num: 6, label: "Next robot show starts on", suffix: "in London.", answers: ["29th october", "29 october", "the 29th of october", "29th of october"] },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
''',
    )

    u7_lp2 = MB1 / "unit7/listening/part2-ready-for-listening/index.html"
    if u7_lp2.is_file():
        for u, track, data, varname in [
            (11, "11-1", "mb1-u11-listening-p2-track-11-1-data.js", "MB1_U11_LISTENING_P2"),
            (12, "12-2", "mb1-u12-listening-p2-track-12-2-data.js", "MB1_U12_LISTENING_P2"),
        ]:
            clone_html(
                u7_lp2,
                MB1 / f"unit{u}/listening/part2-track-{track}/index.html",
                {
                    "Unit 7": f"Unit {u}",
                    "Ready for Listening": f"Track {track.replace('-', '.')}",
                    "part2-ready-for-listening": f"part2-track-{track}",
                    "mb1-u7-listening-part2-ready-data.js": data,
                    "MB1_U7_LISTENING_PART2": varname,
                    "mb1U7Lp2": f"mb1U{u}Lp2",
                },
            )
    if u5_p3.is_file():
        clone_html(
            u5_p3,
            MB1 / "unit12/listening/part3-track-12-1/index.html",
            {
                "Unit 5": "Unit 12",
                "5.2": "12.1",
                "mb1-u5-listening-track-5-2-data.js": "mb1-u12-listening-p3-track-12-1-data.js",
                "MB1_U5_LISTENING_P3": "MB1_U12_LISTENING_P3",
            },
        )

    # Speaking stubs from unit9
    u9_sp = MB1 / "unit9/speaking/part1-interview/index.html"
    for u, theme in [(10, "Getting better"), (11, "House and home"), (12, "Technology today")]:
        clone_html(
            u9_sp,
            MB1 / f"unit{u}/speaking/part1-interview/index.html",
            {"Unit 9": f"Unit {u}", "Lifelong learning": theme, "mb1-u9-speaking-data.js": f"mb1-u{u}-speaking-data.js"},
        )
        if not (JS / f"mb1-u{u}-speaking-data.js").is_file():
            write(
                f"js/mb1-u{u}-speaking-data.js",
                f"""(function (W) {{
  W.MB1_U{u}_SPEAKING = {{
    part1Instr: "Work with a partner. Discuss the questions.",
    part1Questions: ["See Speaking Part 1 in the coursebook for this unit."],
  }};
}})(typeof window !== "undefined" ? window : undefined);
""",
            )

    # Grammar / vocab / writing minimal stubs
    stub_gr = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{title}</title>
  <meta name="prep-page-track" content="b1" />
  <link rel="stylesheet" href="{css}css/mastering-b1-exams-exercise.css" />
  <link rel="stylesheet" href="{css}css/mastering-b1-exams-grammar.css" />
</head>
<body class="mb1-ex">
  <main class="page">
    <header class="top">
      <div><div class="tag">{tag}</div><h1>{h1}</h1></div>
      <a class="back" href="../index.html">&larr; {back}</a>
    </header>
    <section class="gr-block">
      <p class="gr-instr">{body}</p>
      <p class="speak-cue">Open your Ready for B1 Student&rsquo;s Book at this unit for the full tables and SPEAK tasks.</p>
    </section>
  </main>
  <script src="{css}js/mastering-b1-exams-live-tail.js"></script>
</body>
</html>
"""
    stubs = [
        ("unit10/grammar/reported-speech", "Unit 10 · Grammar", "Reported speech", "Getting better", "Grammar", "Language focus — reported statements and questions (Ex. 1–8)."),
        ("unit10/vocabulary/health", "Unit 10 · Vocabulary", "Health", "Getting better", "Vocabulary", "Collocations: take time off, make an appointment, have an operation, etc."),
        ("unit10/vocabulary/strong-weak-adjectives", "Unit 10 · Vocabulary", "Strong and weak adjectives", "Getting better", "Vocabulary", "Weak vs strong pairs — boiling, thrilled, exhausted …"),
        ("unit11/grammar/passive", "Unit 11 · Grammar", "Passive", "House and home", "Grammar", "Present / past / future passive (Ex. 6)."),
        ("unit11/grammar/have-get-something-done", "Unit 11 · Grammar", "Have / get something done", "House and home", "Grammar", "have/get + object + past participle."),
        ("unit11/vocabulary/buildings", "Unit 11 · Vocabulary", "Buildings", "House and home", "Vocabulary", "Types of homes and buildings."),
        ("unit11/vocabulary/household-objects", "Unit 11 · Vocabulary", "Household objects", "House and home", "Vocabulary", "Rooms — kitchen, bathroom, bedroom items."),
        ("unit11/vocabulary/chores", "Unit 11 · Vocabulary", "Chores", "House and home", "Vocabulary", "make the bed, do the washing up, tidy up …"),
        ("unit12/grammar/third-conditional", "Unit 12 · Grammar", "Third conditional", "Technology today", "Grammar", "Pete&rsquo;s job interview letter — gaps in data page when added."),
        ("unit12/grammar/future-continuous", "Unit 12 · Grammar", "Future continuous", "Technology today", "Grammar", "will be + -ing forms."),
        ("unit12/vocabulary/computers-devices", "Unit 12 · Vocabulary", "Computers and devices", "Technology today", "Vocabulary", "save/delete a file, install an app, enter a password …"),
    ]
    for path, title, h1, theme, back, body in stubs:
        depth = path.count("/")
        css = "../" * (depth + 1)
        write(
            f"mastering-b1-exams/{path}/index.html",
            stub_gr.format(title=title, tag=f"Unit · {theme}", h1=h1, back=back, body=body, css=css),
        )

    # Writing stubs from unit8 email
    u8_w = MB1 / "unit8/writing/part1-email/index.html"
    if u8_w.is_file():
        for path, title in [
            ("unit10/writing/part1-email-emily", "Emily — broken arm"),
            ("unit11/writing/part1-email-arnie", "Arnie — new home"),
        ]:
            clone_html(u8_w, MB1 / f"{path}/index.html", {"Unit 8": path.split("/")[0].replace("unit", "Unit "), "email": path.split("-")[-1]})

    patch_hub_js()
    print("Rollout complete.")


if __name__ == "__main__":
    main()