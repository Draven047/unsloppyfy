const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const anim = root.classList.contains("anim");

/* red mode (stored as "dark") and light mode, opening as a circle from the switch */
const th = $("#th"), label = () => { const l = root.dataset.theme === "light"; th.textContent = l ? "Red" : "Light"; th.setAttribute("aria-label", `Switch to ${l ? "red" : "light"} mode`); };
label();
th.addEventListener("click", () => {
  const flip = () => { root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light"; try { localStorage.setItem("unsloppyfy-spread", root.dataset.theme); } catch { } label(); };
  if (!anim || !document.startViewTransition) return flip();
  const r = th.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  document.startViewTransition(flip).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)`] }, { duration: 800, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" }));
});

$$(".copy").forEach(b => b.addEventListener("click", async () => { const i = $("i", b); try { await navigator.clipboard.writeText($("span", b).textContent); i.textContent = "Copied"; } catch { i.textContent = "Select it to copy"; } setTimeout(() => i.textContent = "Copy", 1800); }));

/* six signs: the picture follows the sign in view */
const items = $$(".signs li"), img = $("#stage img"), sc = $("#sc"), SCORES = [39, 28, 24, 22, 9, 8, 0];
for (let i = 1; i < 7; i++) new Image().src = `assets/shots/slop-${i}.webp`;
let cur = -1;
const pick = () => {
  let n = 0; items.forEach((l, i) => { if (l.getBoundingClientRect().top < innerHeight * .8) n = i + 1; });
  if (n === cur) return; const first = cur < 0; cur = n;
  items.forEach((l, i) => l.classList.toggle("on", i === n - 1));
  const src = `assets/shots/slop-${n}.webp`; sc.textContent = SCORES[n];
  img.alt = n ? `The bakery page after ${n} of six fixes` : "The bakery page as an AI made it";
  if (!anim || first) { img.src = src; return; }
  const nx = img.cloneNode(); nx.src = src; nx.className = "wipe"; img.parentNode.append(nx); nx.addEventListener("animationend", () => { img.src = src; nx.remove(); });
};
addEventListener("scroll", pick, { passive: true }); pick();

if (anim) {
  $$("[data-words]").forEach(h => {
    h.setAttribute("aria-label", h.textContent); let i = 0;
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType !== 3) return walk(c);
      const f = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (!t.trim()) return f.append(" "); const w = document.createElement("span"), x = document.createElement("span"); w.className = "w"; w.setAttribute("aria-hidden", "true"); x.textContent = t; x.style.setProperty("--i", i++); w.append(x); f.append(w); });
      c.replaceWith(f);
    });
    walk(h);
  });
  const count = (el, from, to) => { const t0 = performance.now(); const step = now => { const p = clamp((now - t0) / 1700); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  $$("b[data-from]").forEach(b => { const to = +b.textContent; b.textContent = b.dataset.from; new IntersectionObserver((l, o) => { if (l[0].isIntersecting) { o.disconnect(); setTimeout(() => count(b, +b.dataset.from, to), 300); } }, { threshold: .6 }).observe(b); });
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  requestAnimationFrame(() => $$("[data-words],[data-r]").forEach(e => io.observe(e)));
  // the opening screen never waits for a scroll
  setTimeout(() => $$(".cover [data-r]").forEach(e => e.classList.add("in")), 900);

  const lenis = window.Lenis ? new Lenis({ duration: 1.15, smoothWheel: true, anchors: true }) : null;
  // the painting moves as one piece, so the figure never drifts off itself
  const arts = $$(".art");
  let mx = 0, x = 0;
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") mx = e.clientX / innerWidth - .5; }, { passive: true });
  const frame = now => {
    lenis?.raf(now);
    x += (mx - x) * .06;
    arts.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.style.translate = `${(x * 18).toFixed(1)}px ${((r.top + r.height / 2 - innerHeight / 2) * -.04).toFixed(1)}px`; });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
