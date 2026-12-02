/* Hero effects: particle network, typed line, toolkit → projects link. */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lang = () => window.currentLang || "pt";

  /* ---- typed line ---- */
  const typed = document.querySelector("[data-typed]");
  const PHRASES = {
    pt: ["sistemas RAG auditáveis", "agentes de IA avaliados", "pipelines de dados", "APIs e backends", "dashboards de impacto social"],
    en: ["auditable RAG systems", "evaluated AI agents", "data pipelines", "APIs and backends", "social-impact dashboards"]
  };
  if (typed) {
    let pi = 0, ci = 0, del = false, tm;
    const tick = () => {
      const list = PHRASES[lang()];
      const word = list[pi % list.length];
      if (reduce) { typed.textContent = word; pi++; tm = setTimeout(tick, 3000); return; }
      ci += del ? -1 : 1;
      typed.textContent = word.slice(0, ci);
      let wait = del ? 28 : 55;
      if (!del && ci === word.length) { del = true; wait = 1700; }
      else if (del && ci === 0) { del = false; pi++; wait = 300; }
      tm = setTimeout(tick, wait);
    };
    tick();
    addEventListener("langchange", () => { clearTimeout(tm); ci = 0; del = false; tick(); });
  }

  /* ---- particle network behind the hero ---- */
  const cv = document.querySelector("[data-hero-canvas]");
  if (cv && !reduce && cv.getContext) {
    const ctx = cv.getContext("2d");
    const hero = cv.parentElement;
    let w = 0, h = 0, pts = [], raf = null, visible = true;
    const mouse = { x: -999, y: -999 };
    const color = () => getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim() || "#7aa7ff";
    let rgb = "122,167,255";
    const toRgb = (hex) => { const m = hex.replace("#", "").match(/.{2}/g); return m ? m.map((x) => parseInt(x, 16)).join(",") : rgb; };
    function size() {
      const r = hero.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(70, Math.round(w * h / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
      rgb = toRgb(color());
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.fillStyle = `rgba(${rgb},.55)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.4, 0, 6.3); ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) { ctx.strokeStyle = `rgba(${rgb},${(1 - d / 120) * .16})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const a = pts[i], dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 170) { ctx.strokeStyle = `rgba(${rgb},${(1 - dm / 170) * .5})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : null;
    }
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    size(); start();
    addEventListener("resize", size);
    hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    document.addEventListener("visibilitychange", start);
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; start(); }).observe(hero);
    new MutationObserver(() => { rgb = toRgb(color()); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  /* ---- toolkit → project explorer ---- */
  const techBtn = document.querySelector("[data-tech-projects]");
  const techList = document.querySelector("[data-tech-list]");
  if (techBtn && techList && window.__countProjects) {
    let current = "RAG";
    const paint = () => {
      const n = window.__countProjects(current);
      techBtn.hidden = !n;
      techBtn.textContent = lang() === "pt" ? `Ver ${n} projeto${n === 1 ? "" : "s"} com ${current} →` : `See ${n} project${n === 1 ? "" : "s"} using ${current} →`;
    };
    techList.addEventListener("click", (e) => { const c = e.target.closest(".tech-chip"); if (c) { current = c.textContent; paint(); } });
    techBtn.addEventListener("click", () => window.__searchProjects(current));
    addEventListener("langchange", paint);
    paint();
  }
})();
