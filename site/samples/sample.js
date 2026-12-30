const stage = document.getElementById("stage"), buttons = [...document.querySelectorAll(".views button")];
const phone = matchMedia("(max-width:800px)");
// each site is laid out at desktop width, then scaled to the window it sits in
const fit = () => document.querySelectorAll(".screen").forEach(s => { const f = s.firstElementChild; if (!s.clientWidth) return; const w = phone.matches ? s.clientWidth : Math.max(1280, s.clientWidth), k = s.clientWidth / w; f.style.width = w + "px"; f.style.height = s.clientHeight / k + "px"; f.style.transform = `scale(${k})`; });
const show = v => { stage.dataset.v = v; buttons.forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); fit(); };
buttons.forEach(b => b.addEventListener("click", () => show(b.dataset.v)));
new ResizeObserver(fit).observe(stage);
show(phone.matches ? "new" : "both");
