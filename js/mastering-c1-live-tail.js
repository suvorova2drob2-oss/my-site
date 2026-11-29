/**
 * Mastering C1 — same Live FAB as FCE (ege-live-room-bar + fce-live-boot).
 * Include once before </body> on any MC1 page (depth auto from this script URL).
 */
(function (w, d) {
  "use strict";
  if (w.__MC1_LIVE_TAIL_LOADED__) return;
  w.__MC1_LIVE_TAIL_LOADED__ = true;

  if (d.getElementById("ege-live-root")) return;
  if (d.querySelector("script[src*='fce-live-boot.js']")) return;
  if (d.body && d.body.hasAttribute("data-no-fce-live")) return;

  function siteRoot() {
    var nodes = d.querySelectorAll("script[src*='mastering-c1-live-tail.js']");
    var src = nodes.length ? nodes[nodes.length - 1].src : "";
    if (src) return src.replace(/js\/mastering-c1-live-tail\.js.*$/i, "");
    return "";
  }

  var root = siteRoot();
  if (!root) return;

  function asset(rel) {
    return root + String(rel || "").replace(/^\//, "");
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = d.createElement("script");
      s.src = src;
      s.async = false;
      s.setAttribute("vite-ignore", "");
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error(src));
      };
      (d.body || d.documentElement).appendChild(s);
    });
  }

  if (!d.querySelector("link[href*='ege-live-room-bar.css']")) {
    var link = d.createElement("link");
    link.rel = "stylesheet";
    link.href = asset("ege/css/ege-live-room-bar.css?v=23");
    d.head.appendChild(link);
  }

  var chain = [
    asset("js/live-game-api.js"),
    asset("js/live-game-api-http.js?v=17"),
    asset("ege/js/ege-live-config.js?v=8"),
    asset("ege/js/ege-player-name.js"),
    asset("ege/js/ege-live-room-bar.js?v=23"),
    asset("js/fce-live-boot.js?v=6")
  ];

  chain
    .reduce(function (p, src) {
      return p.then(function () {
        return loadScript(src);
      });
    }, Promise.resolve())
    .catch(function (err) {
      try {
        console.warn("[mastering-c1-live-tail]", err && err.message ? err.message : err);
      } catch (e) {}
    });
})(window, document);