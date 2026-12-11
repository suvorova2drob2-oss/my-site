/**
 * Unit 2 CPE Listening — Part 2 Sentence completion · Sleep Hotels (sleep tourism podcast).
 * Audio + answer key + audioscript — add to this file when ready.
 */
(function (W) {
    "use strict";

    W.U2_LISTENING_PART2_SLEEP_HOTELS = {
        title: "Sleep Hotels",
        unitTag: "CPE Unit 2 · Listening · Part 2",
        trackLabel: "Audio — coming soon",
        audioSrc: "",
        checkEnabled: false,
        instructionHtml:
            "<strong>2</strong> You will hear part of a podcast about sleep tourism. For questions 1&ndash;9, complete the sentences with a word or short phrase.",
        tipsHtml:
            "<p class=\"tips-title\">Don&rsquo;t forget!</p>" +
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
        answerKey: {},
        answerKeyDisplay: {},
        audioscriptTitle: "Listening Part 2 Sentence completion",
        audioscriptTrack: "",
        transcriptParagraphs: [],
    };
})(typeof window !== "undefined" ? window : globalThis);