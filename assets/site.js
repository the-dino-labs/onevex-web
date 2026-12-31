// Statistics: Umami Cloud (EU), no cookies. Paste the onevex.fit website ID below.
// While it is empty, nothing loads. Not loaded with Do Not Track, Global Privacy
// Control or after "Opt out of statistics". Keep in sync with /privacy/, section 8.
(function () {
  "use strict";
  var ID = "", SRC = "https://cloud.umami.is/script.js", KEY = "umami.disabled";
  var off = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;
  function out() { try { return localStorage.getItem(KEY) !== null; } catch (e) { return true; } }
  if (ID && !off && !out() && /^(www\.)?onevex\.fit$/.test(location.hostname)) {
    var s = document.createElement("script");
    s.defer = true; s.src = SRC;
    s.setAttribute("data-website-id", ID);
    s.setAttribute("data-do-not-track", "true");
    document.head.appendChild(s);
  }
  var b = document.getElementById("stats");
  if (b) {
    var label = function () {
      b.disabled = off;
      b.textContent = off ? "Statistics off (browser setting)" : out() ? "Statistics off. Turn back on" : "Opt out of statistics";
    };
    b.addEventListener("click", function () {
      try { out() ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, "1"); } catch (e) {}
      label();
    });
    label();
  }
  // Closing headline: from 26 December to 31 January it says "New year. One app."
  var offer = document.getElementById("offer"), d = new Date();
  if (offer && (d.getMonth() === 0 || (d.getMonth() === 11 && d.getDate() > 25))) offer.textContent = "New year. One app.";
  // Feature story: the phone follows the section on screen.
  var shots = document.querySelectorAll(".feat aside img"), arts = document.querySelectorAll(".feat article");
  if (shots.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = Array.prototype.indexOf.call(arts, e.target);
        shots.forEach(function (im, k) { im.classList.toggle("on", k === i); });
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    arts.forEach(function (a) { io.observe(a); });
  }
})();
