// The lift: a phone squats with five apps on the bar. Every scroll step takes one off.
(function () {
  "use strict";
  var story = document.getElementById("story"); if (!story) return;
  var stage = story.querySelector(".stage"), svg = story.querySelector(".lift"), NS = "http://www.w3.org/2000/svg";
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var caps = [].slice.call(story.querySelectorAll(".cap")), wipes = story.querySelectorAll(".wipe"), count = story.querySelector(".count b"), roll = story.querySelector(".roll"), pips = story.querySelectorAll(".pips i"), hud = story.querySelector(".count"), shown = -1;
  var DARK = "#212121", BW = 250, BH = 541, PAD = 9, G = 900;
  // side, x, height, colour, label, scene in which it goes into the phone, width. Always in pairs.
  var PL = [[-1, 260, 300, "#95938d", "CHAT", 6, 42], [1, 260, 300, "#95938d", "SCREENSHOTS", 6, 42], [-1, 304, 284, "#f0ede8", "PHOTOS", 5, 42], [1, 304, 284, "#f0ede8", "CHECK-IN", 5, 42], [-1, 348, 262, "#f1611a", "SUPPLEMENTS", 4, 42], [1, 348, 262, "#f1611a", "STACKS", 4, 42], [-1, 392, 234, "#f0ede8", "MACROS", 3, 42], [1, 392, 234, "#f0ede8", "MEALS", 3, 42], [-1, 436, 204, "#f1611a", "WORKOUT LOG", 2, 42], [1, 436, 204, "#f1611a", "GYM PLAN", 2, 42]];
  var SCREEN = ["dashboard", "dashboard", "training", "nutrition", "supplements", "checkin", "dashboard"];
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); (p || svg).appendChild(e); return e; }
  var SK = "#f0ede8", SH = "#cbc2b3", OR = "#f1611a", OD = "#c44508", OL = "#ff8a4f", GR = "#4d4c4a", GD = "#383736", LN = 5;
  var defs = el("defs", {});
  function grad(id, x2, y2, stops) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: x2, y2: y2 }, defs); stops.forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1] }, g); }); }
  grad("steel", 0, 1, [[0, "#fff"], [.35, "#d6d3cc"], [1, "#8b8882"]]);
  grad("frame", 1, 1, [[0, "#b9b6b0"], [.3, "#6a6865"], [.6, "#8f8c87"], [1, "#454341"]]);
  var root = el("g", {}), shadow = el("ellipse", { cy: G + 3, ry: 14, fill: "#000", opacity: .28 }, root);
  function shape(g, fill, d) { return el("path", { fill: fill, d: d || "", "stroke-linejoin": "round" }, g); }
  function ink(g, d, w) { return el("path", { fill: "none", stroke: DARK, "stroke-width": w || 3.5, "stroke-linecap": "round", "stroke-linejoin": "round", d: d || "" }, g); }
  // paths along x from 0 to L, muscle on the upper side (-y)
  function U(L) { return "M0-26C" + .2 * L + "-39 " + .6 * L + "-35 " + L + "-17A17 17 0 0 1 " + L + " 17C" + .62 * L + " 27 " + .3 * L + " 30 0 25A26 26 0 0 1 0-26Z"; }
  function Us(L) { return "M-14 20C" + .2 * L + " 32 " + .62 * L + " 27 " + L + " 17C" + .75 * L + " 8 " + .4 * L + " 16 -14 20Z"; }
  function F(L) { return "M0-17C" + .16 * L + "-31 " + .46 * L + "-27 " + L + "-13V13C" + .6 * L + " 20 " + .3 * L + " 27 0 17A17 17 0 0 1 0-17Z"; }
  function Fs(L) { return "M0 17C" + .3 * L + " 27 " + .6 * L + " 20 " + L + " 13V4C" + .6 * L + " 8 " + .3 * L + " 13 0 17Z"; }
  function T(L) { return "M0-37C" + .3 * L + "-46 " + .7 * L + "-40 " + L + "-23A23 23 0 0 1 " + L + " 23C" + .7 * L + " 34 " + .3 * L + " 42 0 40Z"; }
  function Sn(L) { return "M0-22C" + .3 * L + "-25 " + .7 * L + "-20 " + L + "-15V15C" + .8 * L + " 17 " + .55 * L + " 36 " + .22 * L + " 32C" + .1 * L + " 30 0 26 0 22A22 22 0 0 1 0-22Z"; }
  function Ss(L) { return "M0 22C" + .1 * L + " 32 " + .3 * L + " 34 " + .5 * L + " 29C" + .75 * L + " 21 " + .8 * L + " 16 " + L + " 15V6C" + .7 * L + " 8 " + .35 * L + " 18 0 22Z"; }
  function pose(g, a, b) { g.setAttribute("transform", "translate(" + a + ") rotate(" + Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + ")"); return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  function edge(g) { return el("path", { fill: DARK, stroke: DARK, "stroke-width": LN * 2, "stroke-linejoin": "round" }, g); }
  function side(sd) { return el("g", { transform: "scale(" + sd + " 1)" }, root); }
  var legs = [-1, 1].map(function (sd) {
    var o = side(sd), s = el("g", {}, o), S = { g: s, e: edge(s), f: shape(s, SK), s: shape(s, SH), c: ink(s, "", 3) };
    var sock = el("g", {}, s); shape(sock, GR, "M-26-18.500C-14-17 -6-16 6-16V16C-6 16 -14 18.500 -26 22Z"); shape(sock, OR, "M-18-18V20L-11 18.500V-17Z"); ink(sock, "M-26-19V22", 3.500);
    var sh = el("g", { transform: "translate(150 " + G + ")" }, o);
    el("path", { d: "M-25-10C-29-28 -25-44 -21-55Q-1-62 19-55C20-42 31-36 47-31C67-26 76-18 77-6V4H-24Q-31-2 -25-10Z", fill: DARK, stroke: DARK, "stroke-width": LN * 2, "stroke-linejoin": "round" }, sh);
    shape(sh, OR, "M-25-10C-29-28 -25-44 -21-55Q-1-48 19-55C20-42 31-36 47-31C67-26 75-19 76-8Z");
    shape(sh, OD, "M-25-10C-28-24 -26-36 -23-47C-17-34 -14-22 -10-10ZM-10-10C14-18 40-18 76-10V-6H-10Z");
    shape(sh, OL, "M54-29C67-25 75-19 76-9H58C54-16 52-22 54-29Z"); ink(sh, "M54-29C51-22 53-15 58-9", 3);
    shape(sh, SK, "M-28-10H77C82-2 79 5 71 5H-21C-31 5 -33-3 -28-10Z"); shape(sh, SH, "M-30-2H79C78 3 75 5 71 5H-21C-27 5 -30 2 -30-2Z"); ink(sh, "M-28-10H77", 3.500);
    [[-9, 14], [1, 21], [11, 11]].forEach(function (r) { el("rect", { x: r[0] - 3, y: -27 - r[1] / 2, width: 6.500, height: r[1], rx: 3, fill: SK }, sh); });
    el("path", { d: "M17-47L28-52M23-40L35-45M32-35L43-40", stroke: SK, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, sh);
    el("path", { d: "M-21-55Q-1-47 19-55", stroke: DARK, "stroke-width": 3.500, fill: "none" }, sh);
    var t = el("g", {}, o), Q = { g: t, e: edge(t), f: shape(t, SK), s: shape(t, SH), h: shape(t, GR), hs: shape(t, GD), st: shape(t, OR), l: ink(t, "", 4) };
    var k = el("g", {}, o); // knee sleeve
    el("path", { d: "M-24-25Q2-33 25-23Q31 0 24 25Q0 33 -24 25Q-30 0 -24-25Z", fill: GR, stroke: DARK, "stroke-width": LN }, k);
    shape(k, GD, "M-25 12Q0 20 27 10L24 23Q0 30 -23 23Z"); el("path", { d: "M-17-27Q-23 0 -17 27M17-26Q23 0 17 27", stroke: OR, "stroke-width": 4.500, fill: "none" }, k);
    return { S: S, sock: sock, Q: Q, k: k };
  });
  var uppers = [-1, 1].map(function (sd) { var g = el("g", {}, side(sd)); return { g: g, e: edge(g), f: shape(g, SK), s: shape(g, SH), c: ink(g, "", 3) }; });
  var bar = el("g", {}, root);
  el("rect", { x: -478, y: -8, width: 956, height: 16, rx: 7, fill: "url(#steel)", stroke: DARK, "stroke-width": LN }, bar);
  [-1, 1].forEach(function (s) { el("rect", { x: s * 236 - 7, y: -19, width: 14, height: 38, rx: 5, fill: "url(#steel)", stroke: DARK, "stroke-width": LN }, bar); });
  var body = el("g", {}, root), clip = el("clipPath", { id: "scr" }, defs);
  el("rect", { x: -BW / 2, y: 0, width: BW, height: BH, rx: 35 }, clip);
  [[-1, 96, 26], [-1, 140, 48], [-1, 198, 48], [1, 152, 76]].forEach(function (r) { el("rect", { x: r[0] * (BW / 2 + PAD + 6) - 4, y: r[1], width: 8, height: r[2], rx: 3, fill: "#6a6865", stroke: DARK, "stroke-width": 3 }, body); });
  el("rect", { x: -BW / 2 - PAD - 5, y: -PAD - 5, width: BW + 2 * PAD + 10, height: BH + 2 * PAD + 10, rx: 50, fill: "url(#frame)", stroke: DARK, "stroke-width": LN }, body);
  el("rect", { x: -BW / 2 - PAD, y: -PAD, width: BW + 2 * PAD, height: BH + 2 * PAD, rx: 44, fill: "#000" }, body);
  var shots = {}, base = story.getAttribute("data-img");
  SCREEN.forEach(function (k) { if (!shots[k]) shots[k] = el("image", { href: base + k + ".webp", x: -BW / 2, y: 0, width: BW, height: BH, "clip-path": "url(#scr)" }, body); });
  function plate(p) {
    var o = el("g", {}, root), g = el("g", {}, o), w = p[6] || 52, e = w / 2, h = p[2], dk = { "#f1611a": OD, "#f0ede8": SH, "#95938d": "#75736e" }[p[3]], lt = { "#f1611a": OL, "#f0ede8": "#fff", "#95938d": "#b3b1ab" }[p[3]];
    el("rect", { x: -e, y: -h / 2, width: w, height: h, rx: w * .29, fill: p[3], stroke: DARK, "stroke-width": LN }, g);
    shape(g, dk, "M" + (e - 11) + " " + (3 - h / 2) + "Q" + (e - 2.5) + " " + (3 - h / 2) + " " + (e - 2.5) + " " + (13 - h / 2) + "V" + (h / 2 - 13) + "Q" + (e - 2.5) + " " + (h / 2 - 3) + " " + (e - 11) + " " + (h / 2 - 3) + "Z");
    el("path", { d: "M" + (8 - e) + " " + (18 - h / 2) + "V" + (h / 2 - 18), stroke: lt, "stroke-width": 3.500, "stroke-linecap": "round" }, g);
    el("text", { transform: "rotate(-90)", "text-anchor": "middle", x: 0, y: w * .15, "font-family": "Inter Tight,Inter,sans-serif", "font-weight": 900, "font-size": w * .48, "word-spacing": w * .16, fill: DARK }, g).textContent = p[4]; return o;
  }
  var plates = PL.map(plate), last = [plate([-1, 272, 190, "#f1611a", "ATHLETE", 0]), plate([1, 272, 190, "#f0ede8", "COACH", 0])];
  var fores = [-1, 1].map(function (sd) {
    var o = side(sd), g = el("g", {}, o), A = { g: g, e: edge(g), f: shape(g, SK), s: shape(g, SH), c: ink(g, "", 3) }, cuff = el("g", {}, g);
    el("path", { d: "M-30-17.500L-6-15.500V15.500L-30 18Z", fill: GR, stroke: DARK, "stroke-width": LN, "stroke-linejoin": "round" }, cuff); shape(cuff, OR, "M-22-15V15.500L-15 15V-14Z");
    var h = el("g", {}, o);
    el("path", { d: "M-25-6Q-25-20 -12-21H14Q26-20 26-6V12Q24 25 10 26H-10Q-25 24 -25 10Z", fill: OD, stroke: DARK, "stroke-width": LN }, h);
    [-19, -6.500, 6, 18.500].forEach(function (x, i) { var u = [-20, -24, -24, -21][i]; el("rect", { x: x - 6.500, y: u, width: 13, height: 35 - (i % 3 ? 0 : 3), rx: 6.500, fill: OR, stroke: DARK, "stroke-width": 3.500 }, h); el("path", { d: "M" + (x - 2) + " " + (u + 7) + "v7", stroke: OL, "stroke-width": 3.500, "stroke-linecap": "round" }, h); });
    el("path", { d: "M-24 12Q-22 5 -12 7L8 11Q15 14 13 20Q10 26 2 24L-14 23Q-24 21 -24 12Z", fill: OR, stroke: DARK, "stroke-width": 3.500, "stroke-linejoin": "round" }, h);
    A.cuff = cuff; A.h = h; return A;
  });
  var drops = [[-160, 60, 0], [168, 20, .5], [150, 130, .9]].map(function (d) {
    var g = el("g", {}, body); el("path", { "class": "drop", style: "animation-delay:" + d[2] + "s", d: "M0 -15 Q12 3 0 10 Q-12 3 0 -15", fill: "#f0ede8", stroke: DARK, "stroke-width": 3 }, g); g.setAttribute("transform", "translate(" + d[0] + " " + d[1] + ")"); return g;
  });
  function cl(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function seg(p, a, b) { var t = cl((p - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function joint(a, b, l, dir) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), 2 * l - .5) || 1, h = Math.sqrt(l * l - d * d / 4);
    return [(a[0] + b[0]) / 2 - dy / d * h * dir, (a[1] + b[1]) / 2 + dx / d * h * dir];
  }
  function line(L, a, j, b) { var d = "M" + a + "L" + j + "L" + b; L[0].setAttribute("d", d); L[1].setAttribute("d", d); }
  var W, H, small;
  function size() { W = stage.clientWidth; H = still ? Math.min(innerHeight, 760) : stage.clientHeight; small = W < 860; svg.setAttribute("viewBox", "0 0 " + W + " " + H); }
  function draw(p, time) {
    var off = 0, pop = 0;
    PL.forEach(function (q) { var g = seg(p, q[5] - .62, q[5] - .5); off += g; pop += Math.max(0, 1 - Math.abs(p - q[5] + .2) / .09); });
    var dip = seg(p, .3, .62) * (1 - seg(p, .8, 1.35));            // the second, deeper squat
    var up = cl(off / PL.length, 0, 1), press = seg(p, 5.55, 6);
    var shake = still ? 0 : (1 - up) * Math.sin(time / 38) * 1.5;
    var bottom = mix(824, 696, up) + dip * 14 + (still ? 0 : Math.sin(time / 520) * 2.5) + (pop > .02 ? pop * 10 : 0), top = bottom - BH, barY = mix(top + 44, top - 96, press), rot = still ? 0 : Math.sin(time / 430) * .9 * (1 - up);
    // place the athlete
    var sH = small ? Math.min(.62, (H - 425) / 650) : Math.min(.98, (H - 158 - 2 * Math.min(W * .056, H * .104, 82)) / 706), sS = small ? Math.min(.62, (H - 345) / 915) : Math.min(1.02, (H - 96) / 915, W / 1700);
    var mv = still ? 0 : seg(p, .45, .95), s = mix(sH, sS, mv) * (1 - (small ? .25 : .07) * press), x = W / 2 + (small ? 0 : mv * W * .2), gy = H - (small ? 26 : 34);
    root.setAttribute("transform", "translate(" + (x + shake) + " " + (gy - G * s) + ") scale(" + s + ")");
    stage.style.setProperty("--floor", (H - gy + 10 * s) + "px");
    shadow.setAttribute("rx", mix(310, 235, up));
    body.setAttribute("transform", "translate(0 " + (top - PAD) + ") rotate(" + rot * .5 + " 0 " + BH / 2 + ")");
    bar.setAttribute("transform", "translate(0 " + barY + ") rotate(" + rot + ")");
    var r = rot * Math.PI / 180;
    [-1, 1].forEach(function (sd, i) {
      var L = legs[i], hip = [66, bottom - 14], ank = [148, G - 50], kn = joint(hip, ank, 104, -1), S = L.S, Q = L.Q, n = pose(S.g, kn, ank);
      S.e.setAttribute("d", Sn(n)); S.f.setAttribute("d", Sn(n)); S.s.setAttribute("d", Ss(n)); S.c.setAttribute("d", "M" + n * .3 + " 12Q" + n * .45 + " 15 " + n * .6 + " 9"); L.sock.setAttribute("transform", "translate(" + n + ")");
      n = pose(Q.g, hip, kn); Q.e.setAttribute("d", T(n)); Q.f.setAttribute("d", T(n)); Q.s.setAttribute("d", "M" + .5 * n + " 36Q" + .8 * n + " 32 " + n + " 23Q" + .8 * n + " 16 " + .5 * n + " 20Z");
      Q.h.setAttribute("d", "M-6-39C" + .2 * n + "-47 " + .4 * n + "-47 " + .62 * n + "-43L" + .58 * n + " 41C" + .4 * n + " 45 " + .2 * n + " 45 -6 42Z"); Q.hs.setAttribute("d", "M-6 42V22L" + .59 * n + " 18L" + .58 * n + " 41C" + .4 * n + " 45 " + .2 * n + " 45 -6 42Z");
      Q.st.setAttribute("d", "M-6-14L" + .605 * n + "-18L" + .6 * n + "-6L-6-2Z"); Q.l.setAttribute("d", "M" + .62 * n + "-43Q" + .66 * n + " 0 " + .58 * n + " 41");
      L.k.setAttribute("transform", "translate(" + kn + ") rotate(" + (Math.atan2(ank[1] - hip[1], ank[0] - hip[0]) * 180 / Math.PI) + ")");
      var sh = [118, top + mix(142, 104, press)], hx = mix(203, 208, press), hd = [hx * Math.cos(r), barY + sd * hx * Math.sin(r)], al = mix(99, 113, press), eb = joint(sh, hd, al, 1), A = uppers[i], B = fores[i];
      n = pose(A.g, sh, eb); A.e.setAttribute("d", U(n)); A.f.setAttribute("d", U(n)); A.s.setAttribute("d", Us(n)); A.c.setAttribute("d", "M" + .3 * n + "-10Q" + .55 * n + "-3 " + .8 * n + "-8");
      n = pose(B.g, eb, hd); B.e.setAttribute("d", F(n)); B.f.setAttribute("d", F(n)); B.s.setAttribute("d", Fs(n)); B.c.setAttribute("d", "M" + .16 * n + "-9Q" + .36 * n + "-12 " + .5 * n + "-6"); B.cuff.setAttribute("transform", "translate(" + n + ")");
      B.h.setAttribute("transform", "translate(" + hd + ") rotate(" + sd * rot + ")");
    });
    PL.forEach(function (q, i) {
      var t = seg(p, q[5] - .62, q[5] - .2), px = q[0] * q[1], x0 = px * Math.cos(r), y0 = barY + px * Math.sin(r), xx = mix(x0, 0, t), yy = mix(y0, top + BH * .45, t) - Math.sin(t * Math.PI) * 170, sc = 1 - Math.pow(t, 3);
      plates[i].setAttribute("transform", "translate(" + xx + " " + yy + ") rotate(" + (rot + t * q[0] * -200) + ") scale(" + Math.max(sc, .001) + ")");
      plates[i].style.display = t >= 1 ? "none" : "";
    });
    var fin = seg(p, 5.72, 5.96);
    last.forEach(function (o, i) { var sd = i ? 1 : -1; o.style.display = fin > 0 ? "" : "none"; o.setAttribute("transform", "translate(" + sd * mix(520, 272, fin) + " " + barY + ") scale(" + Math.max(fin, .001) + ")"); });
    drops.forEach(function (d) { d.style.display = !still && p < 2.3 ? "" : "none"; });
    var sc = cl(Math.floor(p + .22), 0, 6);
    for (var k in shots) shots[k].style.display = SCREEN[sc] === k ? "" : "none";
    if (still) return;
    caps.forEach(function (c, i) {
      var inn = i ? seg(p, i - .46, i - .2) : 1, out = i === 6 ? 0 : seg(p, i + .28, i + .5), o = inn * (1 - out);
      c.style.opacity = o; c.style.visibility = o < .02 ? "hidden" : "visible"; c.style.transform = "translateY(" + ((1 - inn) * 46 - out * 46) + "px)";
    });
    for (var w = 0; w < wipes.length; w++) for (var b = 0; b < wipes[w].children.length; b++) {
      var st = +wipes[w].getAttribute("data-at") - .72 + (b * 3 % 5) * .035;
      wipes[w].children[b].style.transform = "translateY(" + (1 - seg(p, st, st + .34)) * 106 + "%)";
    }
    var left = 5 - Math.round(off / 2); 
    if (left !== shown) {
      shown = left; count.textContent = left === 1 ? "app" : left ? "apps" : "apps. Just you two.";
      roll.style.transform = "translateY(" + (left - 5) * 56 + "px)";
      for (var c = 0; c < pips.length; c++) pips[c].className = c < left ? "" : "off";
    }
    hud.style.opacity = seg(p, .55, .8);
    stage.setAttribute("data-scene", cl(Math.floor(p + .4), 0, 6));
  }
  size();
  if (still) { draw(0, 0); addEventListener("resize", function () { size(); draw(0, 0); }); return; }
  document.documentElement.classList.add("moves"); size();
  var p = -1, seen = true;
  new IntersectionObserver(function (e) { var was = seen; seen = e[0].isIntersecting; if (seen && !was) requestAnimationFrame(tick); }).observe(story);
  function target() { return cl(-story.getBoundingClientRect().top / H, 0, 6.6); }
  function tick(t) { if (!seen) return; var g = target(); p = p < 0 || Math.abs(g - p) > 2 ? g : p + (g - p) * .14; draw(p, t); requestAnimationFrame(tick); }
  addEventListener("resize", size); requestAnimationFrame(tick);
  if (location.hash === "#coach" || location.hash === "#features") setTimeout(function () { var e = document.querySelector(location.hash); e && e.scrollIntoView(); }, 60);
})();
