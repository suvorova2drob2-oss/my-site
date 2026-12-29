/**
 * Unit 2 CPE Listening — Part 2 Sentence completion · Sleep Hotels (sleep tourism podcast).
 * Audio + answer key + audioscript — add to this file when ready.
 */
(function (W) {
    "use strict";

    W.U2_LISTENING_PART2_SLEEP_HOTELS = {
        title: "Sleep Hotels",
        unitTag: "CPE Unit 2 · Listening · Part 2",
        trackLabel: "Workbook Track 2",
        audioSrc:
            "https://storage.yandexcloud.net/cpeaudio/cpe/RF_C2_WB_Track%202.mp3",
        checkEnabled: true,
        instructionHtml:
            "<strong>2</strong> You will hear part of a podcast about sleep tourism. For questions 1&ndash;9, complete the sentences with a word or short phrase.",
        tipsHtml:
            "<ul>" +
            "<li>Each space needs a word or short phrase. You are not expected to change the form of the words (e.g. plural or tense) &mdash; the gapped words will appear in the correct form in the script.</li>" +
            "<li>Answers are given in the same order in the script. You may hear something a few seconds before it is clear that it is the missing information &mdash; remember what you heard.</li>" +
            "<li>Before you listen, read the sentences carefully to predict what is missing (e.g. a noun phrase).</li>" +
            "<li>You&rsquo;ll hear the recording twice. Use the second listening to check your answers.</li>" +
            "</ul>",
        items: [
            {
                n: 1,
                html:
                    "The priority for sleep hotels is to give their guests a " +
                    '<input type="text" class="gap-inp" id="gap-1" autocomplete="off" spellcheck="false" aria-label="Gap 1" />' +
                    ".",
            },
            {
                n: 2,
                html:
                    "Recently, increased awareness of the health benefits of sleep has meant many ambitious and successful people no longer deem it to be a " +
                    '<input type="text" class="gap-inp" id="gap-2" autocomplete="off" spellcheck="false" aria-label="Gap 2" />' +
                    ".",
            },
            {
                n: 3,
                html:
                    "In a traditional hotel, sounds from both its " +
                    '<input type="text" class="gap-inp" id="gap-3" autocomplete="off" spellcheck="false" aria-label="Gap 3" />' +
                    " and the street can prevent guests from sleeping well.",
            },
            {
                n: 4,
                html:
                    "Blackout curtains are vital for preventing the light of " +
                    '<input type="text" class="gap-inp" id="gap-4" autocomplete="off" spellcheck="false" aria-label="Gap 4" />' +
                    " entering the room when guests are trying to fall asleep.",
            },
            {
                n: 5,
                html:
                    "It is likely that hotels will need to renovate or replace their " +
                    '<input type="text" class="gap-inp" id="gap-5" autocomplete="off" spellcheck="false" aria-label="Gap 5" />' +
                    " in order to cater for sleep tourists.",
            },
            {
                n: 6,
                html:
                    "Each sleep-hotel guest should be allowed to select their own " +
                    '<input type="text" class="gap-inp" id="gap-6" autocomplete="off" spellcheck="false" aria-label="Gap 6" />' +
                    " from a handful of options.",
            },
            {
                n: 7,
                html:
                    "It&rsquo;s recommended that guests ought to be able to listen to " +
                    '<input type="text" class="gap-inp" id="gap-7" autocomplete="off" spellcheck="false" aria-label="Gap 7" />' +
                    " or drink herbal tea to help them to fall asleep.",
            },
            {
                n: 8,
                html:
                    "A persistent inability to sleep may be the result of insomnia, sleep apnoea or another " +
                    '<input type="text" class="gap-inp" id="gap-8" autocomplete="off" spellcheck="false" aria-label="Gap 8" />' +
                    ".",
            },
            {
                n: 9,
                html:
                    "Sleep tourism may offer a " +
                    '<input type="text" class="gap-inp" id="gap-9" autocomplete="off" spellcheck="false" aria-label="Gap 9" />' +
                    " by teaching people to sleep more soundly on a permanent basis.",
            },
        ],
        gapIds: ["gap-1", "gap-2", "gap-3", "gap-4", "gap-5", "gap-6", "gap-7", "gap-8", "gap-9"],
        answerKey: {
            "gap-1": ["decent night's sleep", "decent night sleep"],
            "gap-2": ["needless luxury"],
            "gap-3": ["communal areas"],
            "gap-4": ["flashing neon signs", "neon signs"],
            "gap-5": ["air-conditioning systems", "air conditioning systems"],
            "gap-6": ["mattress", "mattresses"],
            "gap-7": ["whale music"],
            "gap-8": ["underlying medical condition"],
            "gap-9": ["life-changing experience", "life changing experience"],
        },
        answerKeyDisplay: {
            "gap-1": "decent night's sleep",
            "gap-2": "needless luxury",
            "gap-3": "communal areas",
            "gap-4": "flashing neon signs",
            "gap-5": "air-conditioning systems",
            "gap-6": "mattress",
            "gap-7": "whale music",
            "gap-8": "underlying medical condition",
            "gap-9": "life-changing experience",
        },
        audioscriptTitle: "Listening Part 2 Sentence completion",
        audioscriptTrack: "Workbook Track 2",
        transcriptParagraphs: [
            {
                html:
                    "Hi and welcome to today&rsquo;s travel podcast, about one of the strangest new trends: sleep tourism. Of course, the fundamental purpose of a hotel is as a place to sleep, yet most hotel facilities encourage us to do anything but that, from late-night eateries to dawn-till-dusk entertainment. It&rsquo;s not uncommon to return from a holiday even more exhausted than before. So the idea of sleep tourism is that hotels prioritise a decent night&rsquo;s sleep above all else, with innovative techniques to help you to nod off quickly and snooze soundly till morning.",
            },
            {
                html:
                    "Sleep is also making quite a comeback these days, with a much wider realisation that our physical and mental health is intimately connected with the quality of our sleep, after decades of being scorned by high-achievers as a needless luxury when they should be working or networking. In a nutshell, if you&rsquo;re not getting enough sleep, you&rsquo;re making yourself ill. You might get away with it for a while, but you&rsquo;ll pay the price in the end. Not to put too fine a point on it, the longer you sleep, the longer you&rsquo;ll live, all other things being equal.",
            },
            {
                html:
                    "So how is a sleep-centred hotel different from a normal one? For a start, the rooms have high-tech soundproofing, to keep the noises from the street &ndash; and from the hotel&rsquo;s communal areas &ndash; out of your ears. That&rsquo;ll be a welcome change for anyone who&rsquo;s tried to kip in a regular hotel. We&rsquo;re talking about soundproofed walls, top-notch double-glazing and solid, tight-sealing doors.",
            },
            {
                html:
                    "The next issue is light: you don&rsquo;t want to be kept awake by flashing neon signs outside your window, or indeed to be awakened at the crack of dawn by glorious sunshine. So the rooms need heavy blackout curtains to cover the windows without even a crack of daylight peeping through.",
            },
            {
                html:
                    "Of course, having sealed the room to keep out noise and light, you&rsquo;ve created a new problem: a lack of fresh air. Most decent hotels already have air-conditioning systems, but they&rsquo;re usually a poor substitute for the real thing: too stuffy, too intense, too noisy. Sleep hotels will almost certainly have to overhaul theirs if they want their customers to sleep like logs.",
            },
            {
                html:
                    "Next, of course, is the bed. I don&rsquo;t know about you, but I&rsquo;ve had to put up with some dreadful hotel beds over the years, even in supposedly luxurious hotels. That&rsquo;s because we all have different perspectives on the perfect mattress. Some prefer a soft one to sink into; others are most at home on something far more rigid. So, as I see it, those staying in sleep hotels ought to be given a choice of at least three, tailored to their own preferences.",
            },
            {
                html:
                    "As for bedding, the possibilities are endless &ndash; and so should be the range of choices. Do you prefer a light and fluffy duvet? Do you need to be constrained by a weighted blanket? And so on, and so on. Finally, the hotel must offer a wide range of additional services to help its guests to drift off, from foot massages to herbal tea, and from whale music to scented pillow mist.",
            },
            {
                html:
                    "All these things can help, but they&rsquo;re still no guarantee of a good night&rsquo;s rest. Indeed, if, in spite of all these sleep inducements you&rsquo;re still unable to nod off, it could well be a sign of an underlying medical condition, be it severe stress, insomnia, sleep apnoea or restless leg syndrome. For this reason, it&rsquo;s vital for sleep hotels to provide medical consultations beyond simply pampering their guests.",
            },
            {
                html:
                    "The real benefit of sleep tourism might not be that you get a decent night&rsquo;s sleep or two, but rather that you learn techniques that&rsquo;ll help you sleep better on a permanent basis. In other words, don&rsquo;t dismiss sleep tourism as the latest fad designed to extract as much cash as possible out of affluent tourists &ndash; although there&rsquo;s certainly some truth in that. Instead, think of it as a life-changing experience for those who are struggling with the nightmare of poor-quality sleep.",
            },
        ],
    };
})(typeof window !== "undefined" ? window : globalThis);