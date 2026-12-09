/**
 * Prep hub — Level 1 linked folders (CPE Levels hub).
 * Load after unit1 seeds (vocab, grammar, listening, reading, uoe, speaking) + prep-site-content.js.
 */
(function (W) {
    "use strict";

    W.PREP_LEGACY_U1_LEXICAL_GAMES_FOLDER_ID = "prep_legacy_u1_lexical_games";
    W.PREP_LEGACY_U1_GAMES_FOLDER_ID = "prep_legacy_u1_games";
    W.PREP_LEGACY_U1_VOCAB_FOLDER_ID = "prep_legacy_u1_vocab";
    W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID = "prep_legacy_u1_grammar";
    W.PREP_LEGACY_U1_LISTENING_FOLDER_ID = "prep_legacy_u1_listening";
    W.PREP_LEGACY_U1_READING_FOLDER_ID = "prep_legacy_u1_reading";
    W.PREP_LEGACY_U1_UOE_FOLDER_ID = "prep_legacy_u1_uoe";
    W.PREP_LEGACY_U1_SPEAKING_FOLDER_ID = "prep_legacy_u1_speaking";
    W.PREP_LEGACY_U1_WRITING_FOLDER_ID = "prep_legacy_u1_writing";

    /** Part 6 moved from combined UoE folder → Reading folder */
    var U1_PART6_MIGRATED_TASK_IDS = ["u1_uoe_part6_super_recognisers"];

    function getU1LexGamesPack() {
        return W.PREP_HUB_U1_LEXICAL_GAMES_SEEDS || null;
    }

    function getU1GamesPack() {
        return W.PREP_HUB_U1_GAMES_SEEDS || null;
    }

    function getU1VocabPack() {
        return W.PREP_HUB_U1_VOCAB_SEEDS || null;
    }

    function getU1GrammarPack() {
        return W.PREP_HUB_U1_GRAMMAR_SEEDS || null;
    }

    function getU1ListeningPack() {
        return W.PREP_HUB_U1_LISTENING_SEEDS || null;
    }

    function getU1ReadingPack() {
        return W.PREP_HUB_U1_READING_SEEDS || null;
    }

    function getU1UoePack() {
        return W.PREP_HUB_U1_UOE_SEEDS || null;
    }

    function getU1SpeakingPack() {
        return W.PREP_HUB_U1_SPEAKING_SEEDS || null;
    }

    function getU1WritingPack() {
        return W.PREP_HUB_U1_WRITING_SEEDS || null;
    }

    function mergeSeededTasks(fld, seeds) {
        fld.tasks = Array.isArray(fld.tasks) ? fld.tasks : [];
        var ch = false;
        seeds.forEach(function (seedTask) {
            if (!seedTask || !seedTask.id) return;
            if (
                !fld.tasks.some(function (t) {
                    return t && String(t.id) === String(seedTask.id);
                })
            ) {
                fld.tasks.push(seedTask);
                ch = true;
            }
        });
        return ch;
    }

    function pruneMigratedTasks(fld, migratedIds) {
        if (!fld || !Array.isArray(fld.tasks) || !Array.isArray(migratedIds) || !migratedIds.length) return false;
        var before = fld.tasks.length;
        fld.tasks = fld.tasks.filter(function (t) {
            if (!t || t.id == null) return false;
            return migratedIds.indexOf(String(t.id)) === -1;
        });
        return fld.tasks.length !== before;
    }

    function ensureLinkedFolder(opts) {
        if (typeof PrepSiteContent === "undefined" || !PrepSiteContent.load || !PrepSiteContent.save) return false;
        if (!opts || !opts.shell) return false;

        var d = PrepSiteContent.load();
        d.folders = d.folders || [];
        var id = String(opts.folderId == null ? "" : opts.folderId);
        var shell = opts.shell;
        var seeds = Array.isArray(opts.seeds) ? opts.seeds : [];
        var linkedUnit = opts.linkedUnit != null ? Number(opts.linkedUnit) : 1;

        for (var i = 0; i < d.folders.length; i++) {
            if (String(d.folders[i].id == null ? "" : d.folders[i].id) !== id) continue;
            var f = d.folders[i];
            var changed = false;
            if (Number(f.linkedUnit) !== linkedUnit) {
                f.linkedUnit = linkedUnit;
                changed = true;
            }
            if (f.parentFolderId) {
                delete f.parentFolderId;
                changed = true;
            }
            if (shell.title && f.title !== shell.title) {
                f.title = shell.title;
                changed = true;
            }
            if (shell.subtitle && f.subtitle !== shell.subtitle) {
                f.subtitle = shell.subtitle;
                changed = true;
            }
            if (Array.isArray(opts.pruneTaskIds) && pruneMigratedTasks(f, opts.pruneTaskIds)) changed = true;
            if (mergeSeededTasks(f, seeds)) changed = true;
            if (changed) PrepSiteContent.save(d);
            return true;
        }

        d.folders.unshift({
            id: id,
            type: "folder",
            title: shell.title,
            subtitle: shell.subtitle,
            goal: "",
            linkedUnit: linkedUnit,
            sections: [],
            tasks: seeds.slice(),
        });
        PrepSiteContent.save(d);
        return true;
    }

    W.hubLegacyU1LinkedFolderSortKey = function (folderId) {
        var s = String(folderId == null ? "" : folderId);
        if (s === String(W.PREP_LEGACY_U1_LEXICAL_GAMES_FOLDER_ID)) return -1;
        if (s === String(W.PREP_LEGACY_U1_GAMES_FOLDER_ID)) return 0;
        if (s === String(W.PREP_LEGACY_U1_VOCAB_FOLDER_ID)) return 1;
        if (s === String(W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID)) return 2;
        if (s === String(W.PREP_LEGACY_U1_LISTENING_FOLDER_ID)) return 3;
        if (s === String(W.PREP_LEGACY_U1_READING_FOLDER_ID)) return 4;
        if (s === String(W.PREP_LEGACY_U1_UOE_FOLDER_ID)) return 5;
        if (s === String(W.PREP_LEGACY_U1_SPEAKING_FOLDER_ID)) return 6;
        if (s === String(W.PREP_LEGACY_U1_WRITING_FOLDER_ID)) return 7;
        return 10;
    };

    W.ensurePrepUnit1VocabularyFolder = function () {
        var pack = getU1VocabPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_VOCAB_SEEDS — load js/prep-hub-seeds-unit1-vocabulary.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_VOCAB_FOLDER_ID,
            shell: pack.folderVocabulary,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [
                      pack.personalityIdiomsMatchingTask,
                      pack.feelingsEmotionsPrepositionsTask,
                      pack.feelingsEmotionsTask,
                      pack.sConsonantWordBoxTask,
                      pack.selfCompoundsTask,
                  ].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1GrammarFolder = function () {
        var pack = getU1GrammarPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_GRAMMAR_SEEDS — load js/prep-hub-seeds-unit1-grammar.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID,
            shell: pack.folderGrammar,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [pack.thePresentTask].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1ListeningFolder = function () {
        var pack = getU1ListeningPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_LISTENING_SEEDS — load js/prep-hub-seeds-unit1-listening.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_LISTENING_FOLDER_ID,
            shell: pack.folderListening,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part1Task].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1ReadingFolder = function () {
        var pack = getU1ReadingPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_READING_SEEDS — load js/prep-hub-seeds-unit1-reading.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_READING_FOLDER_ID,
            shell: pack.folderReading,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [pack.part6SuperRecognisersTask].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1SpeakingFolder = function () {
        var pack = getU1SpeakingPack();
        if (!pack) {
            try {
                console.warn(
                    "[Prep hub] Missing PREP_HUB_U1_SPEAKING_SEEDS — load js/prep-hub-seeds-unit1-speaking.js"
                );
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_SPEAKING_FOLDER_ID,
            shell: pack.folderSpeaking,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part1Task].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1WritingFolder = function () {
        var pack = getU1WritingPack();
        if (!pack) {
            try {
                console.warn(
                    "[Prep hub] Missing PREP_HUB_U1_WRITING_SEEDS — load js/prep-hub-seeds-unit1-writing.js"
                );
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_WRITING_FOLDER_ID,
            shell: pack.folderWriting,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [pack.articleIdentitiesTask].filter(Boolean),
            linkedUnit: 1,
        });
    };

    W.ensurePrepUnit1UoeFolder = function () {
        var pack = getU1UoePack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_UOE_SEEDS — load js/prep-hub-seeds-unit1-uoe.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U1_UOE_FOLDER_ID,
            shell: pack.folderUoe,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [pack.part1FashionForRentTask, pack.part2JobTitlesTask, pack.prepositionsDrillTask].filter(Boolean),
            linkedUnit: 1,
            pruneTaskIds: U1_PART6_MIGRATED_TASK_IDS,
        });
    };

    W.ensurePrepUnit1LexicalGamesFolder = function () {
        if (typeof PrepSiteContent === "undefined" || !PrepSiteContent.load || !PrepSiteContent.save) return;
        var pack = getU1LexGamesPack();
        if (!pack || !pack.folderLexical) {
            try {
                console.warn(
                    "[Prep hub] Missing PREP_HUB_U1_LEXICAL_GAMES_SEEDS — load js/prep-hub-seeds-unit1-lexgames.js"
                );
            } catch (eLx) {}
            return;
        }
        var shell = pack.folderLexical;
        var d = PrepSiteContent.load();
        d.folders = d.folders || [];
        var id = W.PREP_LEGACY_U1_LEXICAL_GAMES_FOLDER_ID;
        var canonTitle = shell.title || "Vocab Gym";
        var canonSubtitle =
            shell.subtitle ||
            "Word Bank & phrase modes from Unit 1 · Listening Track 1.1 · separate from textbook folders below";
        for (var i = 0; i < d.folders.length; i++) {
            if (String(d.folders[i].id == null ? "" : d.folders[i].id) !== String(id)) continue;
            var f = d.folders[i];
            if (Number(f.linkedUnit) !== 1) {
                f.linkedUnit = 1;
                PrepSiteContent.save(d);
            }
            var metaChanged = false;
            if ((f.title || "").trim() !== canonTitle) {
                f.title = canonTitle;
                metaChanged = true;
            }
            if ((f.subtitle || "").trim() !== canonSubtitle) {
                f.subtitle = canonSubtitle;
                metaChanged = true;
            }
            if (metaChanged) PrepSiteContent.save(d);
            return;
        }
        d.folders.unshift({
            id: id,
            type: "folder",
            title: canonTitle,
            subtitle: canonSubtitle,
            goal: "",
            linkedUnit: 1,
            sections: [],
            tasks: [],
        });
        PrepSiteContent.save(d);
    };

    W.ensurePrepUnit1GamesFolder = function () {
        if (typeof PrepSiteContent === "undefined" || !PrepSiteContent.load || !PrepSiteContent.save) return;
        var pack = getU1GamesPack();
        if (!pack || !pack.hubTask) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U1_GAMES_SEEDS — load js/prep-hub-seeds-unit1-games.js");
            } catch (eG) {}
            return;
        }
        var id = W.PREP_LEGACY_U1_GAMES_FOLDER_ID;
        var canon = pack.folderGames;
        var seedIds = pack.taskIdsOrdered ? pack.taskIdsOrdered.slice() : [String(pack.hubTask.id)];
        var d = PrepSiteContent.load();
        d.folders = d.folders || [];
        function patchGamesTasks(fld) {
            fld.tasks = Array.isArray(fld.tasks) ? fld.tasks : [];
            var hasAll = seedIds.every(function (fid) {
                return fld.tasks.some(function (t) {
                    return t && String(t.id) === fid;
                });
            });
            if (hasAll) return false;
            seedIds.forEach(function (tid) {
                if (
                    fld.tasks.some(function (t) {
                        return t && String(t.id) === tid;
                    })
                ) {
                    return;
                }
                if (String(tid) === String(pack.hubTask.id)) fld.tasks.push(pack.hubTask);
            });
            return true;
        }
        for (var i = 0; i < d.folders.length; i++) {
            if (String(d.folders[i].id == null ? "" : d.folders[i].id) !== String(id)) continue;
            var f = d.folders[i];
            var changed = false;
            if (Number(f.linkedUnit) !== 1) {
                f.linkedUnit = 1;
                changed = true;
            }
            if (canon.title && (f.title || "").trim() !== canon.title) {
                f.title = canon.title;
                changed = true;
            }
            if (canon.subtitle && (f.subtitle || "").trim() !== canon.subtitle) {
                f.subtitle = canon.subtitle;
                changed = true;
            }
            if (patchGamesTasks(f)) changed = true;
            if (changed) PrepSiteContent.save(d);
            return;
        }
        d.folders.unshift({
            id: id,
            type: "folder",
            title: canon.title || "Playground",
            subtitle: canon.subtitle || "",
            goal: "",
            linkedUnit: 1,
            sections: [],
            tasks: [pack.hubTask],
        });
        PrepSiteContent.save(d);
    };

    W.hubPrepPlaygroundHrefU1 = function () {
        var pgHref = "games/cpe/unit1/index.html?course=cpe";
        try {
            if (W.PREP_HUB_U1_GAMES_SEEDS && W.PREP_HUB_U1_GAMES_SEEDS.hubTask && W.PREP_HUB_U1_GAMES_SEEDS.hubTask.href) {
                var h = String(W.PREP_HUB_U1_GAMES_SEEDS.hubTask.href || "").trim();
                if (h) pgHref = h;
            }
        } catch (ePg1) {}
        return pgHref;
    };

    W.PREP_U1_VOCAB_GYM_SCRIPT_CHAIN = [
        "js/unit1-cpe-listening-p1-lexis.js",
        "js/prep-hub-unit1-lexgames.js",
    ];

    W.PREP_U1_STICKY_SCRIPT_CHAIN = ["js/unit1-sticky-packs.js", "js/unit1-sticky-registry.js"];

    W.ensurePrepU1VocabGymScripts = function () {
        if (W.__prepU1VocabGymScriptsReady) return Promise.resolve();
        if (W.__prepU1VocabGymScriptsPromise) return W.__prepU1VocabGymScriptsPromise;
        if (typeof W.prepLoadScriptChain !== "function") {
            return Promise.reject(new Error("prep-script-loader.js is missing"));
        }
        W.__prepU1VocabGymScriptsPromise = W.prepLoadScriptChain(W.PREP_U1_VOCAB_GYM_SCRIPT_CHAIN)
            .then(function () {
                W.__prepU1VocabGymScriptsReady = true;
            })
            .catch(function (err) {
                W.__prepU1VocabGymScriptsPromise = null;
                throw err;
            });
        return W.__prepU1VocabGymScriptsPromise;
    };

    W.ensurePrepU1StickyScripts = function () {
        return W.ensurePrepU1VocabGymScripts().then(function () {
            if (W.__prepU1StickyScriptsReady) return;
            if (typeof W.prepLoadScriptChain !== "function") {
                return Promise.reject(new Error("prep-script-loader.js is missing"));
            }
            if (W.__prepU1StickyScriptsPromise) return W.__prepU1StickyScriptsPromise;
            W.__prepU1StickyScriptsPromise = W.prepLoadScriptChain(W.PREP_U1_STICKY_SCRIPT_CHAIN)
                .then(function () {
                    W.__prepU1StickyScriptsReady = true;
                })
                .catch(function (err) {
                    W.__prepU1StickyScriptsPromise = null;
                    throw err;
                });
            return W.__prepU1StickyScriptsPromise;
        });
    };

    function prepU1VocabGymCall(coreName, args) {
        return W.ensurePrepU1VocabGymScripts()
            .then(function () {
                var fn = W[coreName];
                if (typeof fn !== "function") {
                    throw new Error(coreName + " is not available after U1 Vocab Gym load");
                }
                return fn.apply(W, args || []);
            })
            .catch(function (err) {
                if (typeof console !== "undefined" && console.error) console.error(err);
                if (typeof hubToastShow === "function") {
                    hubToastShow("Could not load Unit 1 Vocab Gym — refresh and try again.");
                }
            });
    }

    function prepU1StickyVocabGymCall(coreName, args) {
        return W.ensurePrepU1StickyScripts()
            .then(function () {
                var fn = W[coreName];
                if (typeof fn !== "function") {
                    throw new Error(coreName + " is not available after U1 sticky load");
                }
                return fn.apply(W, args || []);
            })
            .catch(function (err) {
                if (typeof console !== "undefined" && console.error) console.error(err);
                if (typeof hubToastShow === "function") {
                    hubToastShow("Could not load Unit 1 Vocab Gym — refresh and try again.");
                }
            });
    }

    W.openUnit1LexGamesHub = function () {
        prepU1VocabGymCall("prepOpenUnit1LexGamesHubCore", []);
    };

    W.openUnit1WordBank = function (theme) {
        prepU1VocabGymCall("prepOpenUnit1WordBankCore", [theme]);
    };

    W.openUnit1LexReadingPick = function (mode) {
        prepU1VocabGymCall("prepOpenUnit1LexReadingPickCore", [mode]);
    };

    W.openUnit1StickyGame = function () {
        prepU1StickyVocabGymCall("prepOpenUnit1StickyGameCore", []);
    };

    W.openUnit1PrepEscapeRoom = function () {
        prepU1VocabGymCall("prepOpenUnit1PrepEscapeRoomCore", []);
    };

    W.ensurePrepUnit1LinkedShells = function () {
        W.ensurePrepUnit1LexicalGamesFolder();
        W.ensurePrepUnit1GamesFolder();
        W.ensurePrepUnit1VocabularyFolder();
        W.ensurePrepUnit1GrammarFolder();
        W.ensurePrepUnit1ListeningFolder();
        W.ensurePrepUnit1ReadingFolder();
        W.ensurePrepUnit1UoeFolder();
        W.ensurePrepUnit1SpeakingFolder();
        W.ensurePrepUnit1WritingFolder();
    };

    W.prepHubUnit1EnsureByFolderId = function (folderId) {
        var fid = String(folderId == null ? "" : folderId);
        if (!fid) return false;
        if (fid === String(W.PREP_LEGACY_U1_LEXICAL_GAMES_FOLDER_ID)) {
            W.ensurePrepUnit1LexicalGamesFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_GAMES_FOLDER_ID)) {
            W.ensurePrepUnit1GamesFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_VOCAB_FOLDER_ID)) {
            W.ensurePrepUnit1VocabularyFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID)) {
            W.ensurePrepUnit1GrammarFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_LISTENING_FOLDER_ID)) {
            W.ensurePrepUnit1ListeningFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_READING_FOLDER_ID)) {
            W.ensurePrepUnit1ReadingFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_UOE_FOLDER_ID)) {
            W.ensurePrepUnit1UoeFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_SPEAKING_FOLDER_ID)) {
            W.ensurePrepUnit1SpeakingFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U1_WRITING_FOLDER_ID)) {
            W.ensurePrepUnit1WritingFolder();
            return true;
        }
        return false;
    };

    W.hubUnit1LegacyFolderHubHref = function (folderId) {
        var fid = String(folderId || "");
        if (fid === String(W.PREP_LEGACY_U1_VOCAB_FOLDER_ID)) {
            return "unit1-vocabulary/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID)) {
            return "unit1-grammar/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_LISTENING_FOLDER_ID)) {
            return "unit1-listening/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_READING_FOLDER_ID)) {
            return "unit1-reading/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_UOE_FOLDER_ID)) {
            return "unit1-use-of-english/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_SPEAKING_FOLDER_ID)) {
            return "unit1-speaking/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        if (fid === String(W.PREP_LEGACY_U1_WRITING_FOLDER_ID)) {
            return "unit1-writing/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 1");
        }
        return null;
    };
})(typeof window !== "undefined" ? window : globalThis);
