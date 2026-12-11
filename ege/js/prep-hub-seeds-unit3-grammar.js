/**

 * Prep hub — Level 3 · Grammar (CPE).

 */

(function (W) {

    "use strict";



    var talkingAboutTheFuture = {

        id: "u3_grammar_talking_about_the_future",

        title: "Language focus \u2014 Talking about the future",

        subtitle: "Future forms \u00b7 Exercise 1 \u00b7 six MC sentences",

        kind: "prep-link",

        href:

            "unit3-grammar/cpe/talking-about-the-future/index.html?course=cpe&backLabel=" +

            encodeURIComponent("Grammar \u2014 Level 3"),

    };



    var willShallWould = {

        id: "u3_grammar_will_shall_would",

        title: "Will, shall and would",

        subtitle: "Exercises 1\u20132 \u00b7 matching a\u2013h \u00b7 will / would / shall gaps",

        kind: "prep-link",

        href:

            "unit3-grammar/cpe/will-shall-would/index.html?course=cpe&backLabel=" +

            encodeURIComponent("Grammar \u2014 Level 3"),

    };



    W.PREP_HUB_U3_GRAMMAR_SEEDS = {

        folderGrammar: {

            title: "Grammar",

            subtitle: "Unit 3 \u00b7 Language focus (CPE)",

        },

        seededTasks: [talkingAboutTheFuture, willShallWould],

        taskIdsOrdered: [talkingAboutTheFuture.id, willShallWould.id],

        talkingAboutTheFutureTask: talkingAboutTheFuture,

        willShallWouldTask: willShallWould,

    };

})(typeof window !== "undefined" ? window : globalThis);
