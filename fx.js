/* Motion layer: purely decorative, off for reduced motion and touch hover. */
(function () {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* spotlight + 3D tilt on cards (event delegation, so re-rendered cards work) */
  if (fine) {
    var SEL = ".card, .case, .rec, .idea, .video";
    var cur = null;
    document.addEventListener("pointermove", function (e) {
      var t = e.target.closest && e.target.closest(SEL);
      if (cur && cur !== t) { cur.style.transform = ""; cur.classList.remove("fx-on"); }
      cur = t;
      if (!t) return;
      var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      t.classList.add("fx-on");
      t.style.setProperty("--mx", x * 100 + "%"); t.style.setProperty("--my", y * 100 + "%");
      t.style.transform = "perspective(900px) rotateX(" + ((0.5 - y) * 5).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg) translateY(-3px)";
    }, { passive: true });
    document.addEventListener("pointerleave", function () { if (cur) { cur.style.transform = ""; cur.classList.remove("fx-on"); cur = null; } }, true);

    /* magnetic hero buttons */
    $$(".hero-actions .btn").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* parallax drift of the hero glow while scrolling */
  var glow = document.querySelector(".hero-glow"), tick = false;
  if (glow) addEventListener("scroll", function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { glow.style.transform = "translate3d(0," + (scrollY * 0.18).toFixed(1) + "px,0)"; tick = false; });
  }, { passive: true });

  /* number count-up for elements marked data-countup="42" */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; io.unobserve(en.target);
        var el = en.target, to = parseFloat(el.dataset.countup), t0 = performance.now();
        (function step(t) { var p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
      });
    }, { threshold: 0.6 });
    $$("[data-countup]").forEach(function (n) { io.observe(n); });
  }
})();
