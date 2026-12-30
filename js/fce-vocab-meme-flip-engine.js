/**
 * FCE Vocabulary — meme flip cards.
 * Front: meme image only · back: phrase, then example below.
 * window.FCE_VOCAB_MEME_FLIP.mount({ rootId, cards })
 */
(function (global) {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightExample(example, chunk) {
    var ex = String(example || "");
    var hl = String(chunk || "").trim();
    if (!hl) return esc(ex);
    var ix = ex.toLowerCase().indexOf(hl.toLowerCase());
    if (ix < 0) return esc(ex);
    return (
      esc(ex.slice(0, ix)) +
      '<strong class="meme-hl">' +
      esc(ex.slice(ix, ix + hl.length)) +
      "</strong>" +
      esc(ex.slice(ix + hl.length))
    );
  }

  function mount(opts) {
    var root = document.getElementById(opts.rootId || "meme-flip-root");
    if (!root) return;
    var cards = (opts.cards || []).slice();
    if (!cards.length) {
      root.innerHTML =
        '<p class="meme-empty">No meme cards in this folder yet.</p>';
      return;
    }

    var idx = 0;
    var flipped = false;
    var hasVideoCards = cards.some(function (c) {
      return c && c.video;
    });
    var defaultHint = hasVideoCards
      ? "Clip under the picture: ▶ on the video bar, or Play clip below. Tap the picture (not the bar) to flip."
      : "Picture only — guess the phrase, then tap to flip and check";

    root.innerHTML =
      '<div class="meme-flip-box' +
      (opts.compact ? " meme-flip-box--compact" : "") +
      '">' +
      '<p class="meme-flip-hud" id="memeFlipHud"></p>' +
      '<div class="meme-flip-stage">' +
      '<button type="button" class="meme-flip-btn meme-flip-side" id="memeFlipPrev" aria-label="Previous card">←</button>' +
      '<div class="meme-flip-scene' +
      (opts.compact ? " meme-flip-scene--compact" : "") +
      '" id="memeFlipScene" tabindex="0" role="button" aria-label="Meme card — tap to flip">' +
      '<div class="meme-flip-inner" id="memeFlipInner">' +
      '<div class="meme-flip-face meme-flip-front" id="memeFlipFront"></div>' +
      '<div class="meme-flip-face meme-flip-back" id="memeFlipBack"></div>' +
      "</div></div>" +
      '<button type="button" class="meme-flip-btn meme-flip-side meme-flip-side--next" id="memeFlipNext" aria-label="Next card">→</button>' +
      "</div>" +
      '<div class="meme-flip-media-bar" id="memeFlipMediaBar" hidden>' +
      '<button type="button" class="meme-flip-btn meme-flip-btn--primary" id="memeFlipPlayClip">▶ Play clip</button>' +
      '<a class="meme-flip-open-vid" id="memeFlipOpenVid" href="#" target="_blank" rel="noopener">Open clip</a>' +
      '<span class="meme-flip-media-status" id="memeFlipMediaStatus" aria-live="polite"></span>' +
      "</div>" +
      '<p class="meme-flip-hint">' +
      esc(opts.hintText || defaultHint) +
      "</p></div>";

    var hud = document.getElementById("memeFlipHud");
    var inner = document.getElementById("memeFlipInner");
    var front = document.getElementById("memeFlipFront");
    var back = document.getElementById("memeFlipBack");
    var scene = document.getElementById("memeFlipScene");
    var mediaBar = document.getElementById("memeFlipMediaBar");
    var playClipBtn = document.getElementById("memeFlipPlayClip");
    var openVidLink = document.getElementById("memeFlipOpenVid");
    var mediaStatus = document.getElementById("memeFlipMediaStatus");
    var activeVideo = null;

    function render() {
      var c = cards[idx];
      flipped = false;
      inner.classList.remove("is-flipped");
      hud.textContent = (idx + 1) + " / " + cards.length;
      var hints = (c.hints || [])
        .map(function (h) {
          return '<span class="meme-flip-front-hint">' + esc(h) + "</span>";
        })
        .join("");
      var hintsRow = hints
        ? '<div class="meme-flip-front-hints">' + hints + "</div>"
        : "";
      var imgCls =
        "meme-flip-img" + (hints ? " meme-flip-img--with-hints" : "");
      var mediaHtml;
      if (c.video) {
        mediaHtml =
          '<video class="' +
          imgCls +
          ' meme-flip-vid" src="' +
          esc(c.video) +
          '" poster="' +
          esc(c.img || "") +
          '" controls loop muted playsinline preload="metadata"></video>';
      } else {
        mediaHtml =
          '<img class="' +
          imgCls +
          '" src="' +
          esc(c.img) +
          '" alt="" loading="lazy" />';
      }
      front.innerHTML =
        '<div class="meme-flip-front-stack">' + mediaHtml + hintsRow + "</div>";
      var phrase = c.headword || c.phrase || "";
      var example = c.example || c.sentence || "";
      var backPhrase = phrase
        ? '<p class="meme-phrase">' + esc(phrase) + "</p>"
        : "";
      back.innerHTML =
        '<div class="meme-back-stack">' +
        backPhrase +
        '<p class="meme-example' +
        (phrase ? "" : " meme-example--solo") +
        '">' +
        highlightExample(example, c.highlight) +
        "</p>" +
        "</div>";
      if (mediaBar) mediaBar.hidden = !c.video;
      if (mediaStatus) mediaStatus.textContent = "";
      if (playClipBtn) playClipBtn.hidden = !c.video;
      if (openVidLink) {
        openVidLink.hidden = !c.video;
        openVidLink.href = c.video || "#";
      }
      wireFrontVideo(c.video);
    }

    function wireFrontVideo(videoSrc) {
      var vid = front.querySelector("video.meme-flip-vid");
      activeVideo = vid || null;
      if (!vid) return;
      vid.muted = true;
      vid.defaultMuted = true;
      vid.setAttribute("playsinline", "");
      vid.setAttribute("controlsList", "nodownload");
      function setStatus(msg) {
        if (mediaStatus) mediaStatus.textContent = msg || "";
      }
      function tryPlay() {
        if (!vid) return;
        vid.muted = true;
        try {
          vid.currentTime = 0;
        } catch (err) {}
        var p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {
            setStatus(
              location.protocol === "file:"
                ? "Браузер блокирует клип с диска — запусти npm run dev и открой через localhost."
                : "Нажми ▶ на полоске под картинкой или Open clip."
            );
          });
        }
      }
      vid.onplaying = function () {
        setStatus("Клип идёт (зациклен).");
      };
      vid.onerror = function () {
        setStatus("Файл не загрузился: " + (videoSrc || "video"));
      };
      if (location.protocol === "file:") {
        setStatus("Лучше открыть через npm run dev (не file://).");
      } else {
        setStatus("Нажми ▶ на видео или Play clip.");
      }
    }

    function onPlayClipClick(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
      }
      if (activeVideo) {
        activeVideo.muted = true;
        var p = activeVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
      }
    }

    function toggleFlip() {
      flipped = !flipped;
      inner.classList.toggle("is-flipped", flipped);
    }

    function go(delta) {
      idx = (idx + delta + cards.length) % cards.length;
      render();
    }

    scene.addEventListener("click", function (e) {
      if (e.target.closest("button, a, video")) return;
      toggleFlip();
    });
    if (playClipBtn) {
      playClipBtn.addEventListener("click", onPlayClipClick, true);
      playClipBtn.addEventListener("pointerdown", onPlayClipClick, true);
    }
    if (mediaBar) {
      mediaBar.addEventListener("click", function (e) {
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === "function") {
          e.stopImmediatePropagation();
        }
      }, true);
    }
    if (openVidLink) {
      openVidLink.addEventListener("click", function (e) {
        e.stopPropagation();
      }, true);
    }
    scene.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        toggleFlip();
      }
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    document.getElementById("memeFlipPrev").addEventListener("click", function () {
      go(-1);
    });
    document.getElementById("memeFlipNext").addEventListener("click", function () {
      go(1);
    });

    render();
    return { go: go, render: render, setCards: function (next) {
      cards = (next || []).slice();
      idx = 0;
      render();
    }};
  }

  global.FCE_VOCAB_MEME_FLIP = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis);
