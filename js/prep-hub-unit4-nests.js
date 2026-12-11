/**
 * Prep hub — Level 4 linked folders (CPE Levels hub).
 * Load after prep-hub-seeds-unit4-reading.js, prep-hub-seeds-unit4-grammar.js, prep-hub-seeds-unit4-vocabulary.js, prep-hub-seeds-unit4-uoe.js, prep-hub-seeds-unit4-listening.js, prep-hub-seeds-unit4-writing.js and prep-site-content.js.
 */
(function (W) {
    "use strict";

    W.PREP_LEGACY_U4_READING_FOLDER_ID = "prep_legacy_u4_reading";
    W.PREP_LEGACY_U4_GRAMMAR_FOLDER_ID = "prep_legacy_u4_grammar";
    W.PREP_LEGACY_U4_VOCAB_FOLDER_ID = "prep_legacy_u4_vocab";
    W.PREP_LEGACY_U4_UOE_FOLDER_ID = "prep_legacy_u4_uoe";
    W.PREP_LEGACY_U4_LISTENING_FOLDER_ID = "prep_legacy_u4_listening";
    W.PREP_LEGACY_U4_WRITING_FOLDER_ID = "prep_legacy_u4_writing";

    function getU4ReadingPack() {
        return W.PREP_HUB_U4_READING_SEEDS || null;
    }

    function getU4GrammarPack() {
        return W.PREP_HUB_U4_GRAMMAR_SEEDS || null;
    }

    function getU4VocabPack() {
        return W.PREP_HUB_U4_VOCAB_SEEDS || null;
    }

    function getU4UoePack() {
        return W.PREP_HUB_U4_UOE_SEEDS || null;
    }

    function getU4ListeningPack() {
        return W.PREP_HUB_U4_LISTENING_SEEDS || null;
    }

    function getU4WritingPack() {
        return W.PREP_HUB_U4_WRITING_SEEDS || null;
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

    function ensureLinkedFolder(opts) {
        if (typeof PrepSiteContent === "undefined" || !PrepSiteContent.load || !PrepSiteContent.save) return false;
        if (!opts || !opts.shell) return false;

        var d = PrepSiteContent.load();
        d.folders = d.folders || [];
        var id = String(opts.folderId == null ? "" : opts.folderId);
        var shell = opts.shell;
        var seeds = Array.isArray(opts.seeds) ? opts.seeds : [];
        var linkedUnit = opts.linkedUnit != null ? Number(opts.linkedUnit) : 4;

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

    W.ensurePrepUnit4ReadingFolder = function () {
        var pack = getU4ReadingPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_READING_SEEDS — load js/prep-hub-seeds-unit4-reading.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_READING_FOLDER_ID,
            shell: pack.folderReading,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part6ArgueLessTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4GrammarFolder = function () {
        var pack = getU4GrammarPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_GRAMMAR_SEEDS — load js/prep-hub-seeds-unit4-grammar.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_GRAMMAR_FOLDER_ID,
            shell: pack.folderGrammar,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.modalsTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4VocabularyFolder = function () {
        var pack = getU4VocabPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_VOCAB_SEEDS — load js/prep-hub-seeds-unit4-vocabulary.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_VOCAB_FOLDER_ID,
            shell: pack.folderVocab,
            seeds: Array.isArray(pack.seededTasks)
                ? pack.seededTasks
                : [pack.nounPhrasesNominalTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4UoeFolder = function () {
        var pack = getU4UoePack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_UOE_SEEDS — load js/prep-hub-seeds-unit4-uoe.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_UOE_FOLDER_ID,
            shell: pack.folderUoe,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part1GrudgesTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4ListeningFolder = function () {
        var pack = getU4ListeningPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_LISTENING_SEEDS — load js/prep-hub-seeds-unit4-listening.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_LISTENING_FOLDER_ID,
            shell: pack.folderListening,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part3EmpathyTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4WritingFolder = function () {
        var pack = getU4WritingPack();
        if (!pack) {
            try {
                console.warn("[Prep hub] Missing PREP_HUB_U4_WRITING_SEEDS — load js/prep-hub-seeds-unit4-writing.js");
            } catch (eSeed) {}
            return false;
        }
        return ensureLinkedFolder({
            folderId: W.PREP_LEGACY_U4_WRITING_FOLDER_ID,
            shell: pack.folderWriting,
            seeds: Array.isArray(pack.seededTasks) ? pack.seededTasks : [pack.part2FormalLetterTask].filter(Boolean),
            linkedUnit: 4,
        });
    };

    W.ensurePrepUnit4LinkedShells = function () {
        W.ensurePrepUnit4ReadingFolder();
        W.ensurePrepUnit4GrammarFolder();
        W.ensurePrepUnit4VocabularyFolder();
        W.ensurePrepUnit4UoeFolder();
        W.ensurePrepUnit4ListeningFolder();
        W.ensurePrepUnit4WritingFolder();
    };

    W.prepHubUnit4EnsureByFolderId = function (folderId) {
        var fid = String(folderId == null ? "" : folderId);
        if (!fid) return false;
        if (fid === String(W.PREP_LEGACY_U4_READING_FOLDER_ID)) {
            W.ensurePrepUnit4ReadingFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U4_GRAMMAR_FOLDER_ID)) {
            W.ensurePrepUnit4GrammarFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U4_VOCAB_FOLDER_ID)) {
            W.ensurePrepUnit4VocabularyFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U4_UOE_FOLDER_ID)) {
            W.ensurePrepUnit4UoeFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U4_LISTENING_FOLDER_ID)) {
            W.ensurePrepUnit4ListeningFolder();
            return true;
        }
        if (fid === String(W.PREP_LEGACY_U4_WRITING_FOLDER_ID)) {
            W.ensurePrepUnit4WritingFolder();
            return true;
        }
        return false;
    };

    W.hubUnit4LegacyFolderHubHref = function (folderId) {
        var fid = String(folderId || "");
        if (fid === String(W.PREP_LEGACY_U4_READING_FOLDER_ID)) {
            return "unit4-reading/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        if (fid === String(W.PREP_LEGACY_U4_GRAMMAR_FOLDER_ID)) {
            return "unit4-grammar/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        if (fid === String(W.PREP_LEGACY_U4_VOCAB_FOLDER_ID)) {
            return "unit4-vocabulary/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        if (fid === String(W.PREP_LEGACY_U4_UOE_FOLDER_ID)) {
            return "unit4-use-of-english/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        if (fid === String(W.PREP_LEGACY_U4_LISTENING_FOLDER_ID)) {
            return "unit4-listening/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        if (fid === String(W.PREP_LEGACY_U4_WRITING_FOLDER_ID)) {
            return "unit4-writing/cpe/index.html?course=cpe&backLabel=" + encodeURIComponent("Level 4");
        }
        return null;
    };
})(typeof window !== "undefined" ? window : globalThis);