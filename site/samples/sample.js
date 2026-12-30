const stage = document.getElementById("stage"), views = [...document.querySelectorAll("[data-v]:not(main)")], devices = [...document.querySelectorAll("[data-d]:not(main)")];
const phone = matchMedia("(max-width:800px)");
// each site is laid out at its real screen width, then scaled to the window it sits in
const fit = () => document.querySelectorAll(".screen").forEach(s => {
  const f = s.firstElementChild, W = s.clientWidth, H = s.clientHeight;
  if (!W) return;
  const mobile = stage.dataset.d === "mobile" && !phone.matches;
  const w = mobile ? 390 : phone.matches ? W : Math.max(1280, W);
  const k = mobile ? Math.min(1, (H - 16) / 844, (W - 16) / 390) : W / w;
  const h = mobile ? 844 : H / k;
  f.style.width = w + "px"; f.style.height = h + "px"; f.style.transform = `scale(${k})`;
  f.style.left = mobile ? `${(W - w * k) / 2}px` : "0"; f.style.top = mobile ? `${(H - h * k) / 2}px` : "0";
});
const mark = (list, key) => list.forEach(b => b.setAttribute("aria-pressed", b.dataset[key] === stage.dataset[key]));
const show = (key, value) => { stage.dataset[key] = value; mark(views, "v"); mark(devices, "d"); fit(); };
views.forEach(b => b.addEventListener("click", () => show("v", b.dataset.v)));
devices.forEach(b => b.addEventListener("click", () => show("d", b.dataset.d)));
new ResizeObserver(fit).observe(stage);
stage.dataset.d = "desktop";
show("v", phone.matches ? "new" : "both");
