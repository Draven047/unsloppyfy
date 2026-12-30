import {P,KEYS,ORDER,ownerOf,pad,WA} from "./data.js";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],root=document.documentElement,body=document.body;
const clamp=(a,b,v)=>Math.min(b,Math.max(a,v)),ss=(a,b,v)=>{const t=clamp(0,1,(v-a)/(b-a));return t*t*(3-2*t)};
const ANIM=root.classList.contains("anim")&&!!window.gsap;if(!ANIM)root.classList.remove("anim");
const small=()=>innerWidth<=760,fine=matchMedia("(pointer:fine)").matches;
let lenis=null,F=null,vh=innerHeight,wv=innerWidth;
const setVh=()=>{vh=innerHeight;root.style.setProperty("--vh",vh/100+"px")};setVh();

/* ---------- content built from data ---------- */
const say=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
$("#gr").innerHTML=KEYS.map(k=>{const p=P[k];return`<li><button class="ti" type="button" data-k="${k}"><span class="im"><img class="lg" src="assets/${k}-long.webp" alt="" loading="lazy"><img class="cv" src="assets/c/${pad(p.c)}.webp" alt="${p.n} cover" width="1120" height="700" loading="lazy"></span><span class="lb"><span>${p.n}</span><span>${p.t}</span></span></button></li>`}).join("");
$("#sc").innerHTML=KEYS.map((k,i)=>`<img src="assets/${k}-phone.webp" alt="${P[k].n} on a phone" ${i?'loading="lazy"':""}>`).join("");
const row=a=>a.concat(a).map(c=>`<img src="assets/c/${pad(c)}.webp" alt="" loading="lazy">`).join("");$("#m1").innerHTML=row(ORDER.slice(0,12));$("#m2").innerHTML=row(ORDER.slice(12));
$("#pe").innerHTML=$$("#sl li").map(l=>`<img src="assets/c/${l.dataset.c}.webp" alt="" loading="lazy">`).join("");

$("#hint").textContent=fine?"Hover to scroll a site. Click to open it.":"Tap a site to open it.";

/* ---------- navigation ---------- */
const film=$("#film"),top=e=>e.getBoundingClientRect().top+scrollY;
const yOf=id=>id==="top"?0:id==="trades"&&root.classList.contains("reel")?vh*4.25:top(document.getElementById(id))+(id==="work"?vh*.08:id==="contact"||id==="services"?vh*.06:0);
const go=y=>lenis?lenis.scrollTo(y,{duration:clamp(1.2,3.2,Math.abs(y-scrollY)/vh*.35),easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}):scrollTo(0,y);
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute("href").slice(1);go(yOf(id));history.replaceState(null,"","#"+id)});
const nav=$$(".nv a"),pill=$(".nv i");let act=null;
function mark(id){if(id===act)return;act=id;let on=null;nav.forEach(a=>{const y=a.getAttribute("href")==="#"+id;a.classList.toggle("on",y);y?(a.setAttribute("aria-current","true"),on=a):a.removeAttribute("aria-current")});
  pill.style.opacity=on?1:0;if(on){pill.style.left=on.offsetLeft+"px";pill.style.width=on.offsetWidth+"px"}}
function tone(){const y=scrollY/vh,r=root.classList.contains("reel"),w=top($("#work"));
  body.dataset.tone=r?(y>10?"deep":y>7.6?"dark":"light"):scrollY>w-60?"deep":"light";
  const s=["contact","services","work"].find(id=>scrollY+vh*.45>=top(document.getElementById(id)));mark(s||(r&&y>3.4&&y<5.4?"trades":null));
  const d=scrollY-ly;if(Math.abs(d)>6){$("#hd").classList.toggle("up",d>0&&body.dataset.tone==="deep"&&scrollY>w+40);ly=scrollY}}
let ly=0;

/* ---------- project viewer: grows out of the poster that was clicked ---------- */
const vw=$("#vw"),vf=$("#vf"),vi=$("#vi");let cur=null,from=null;
function fill(k){const p=P[k];cur=k;vi.src=`assets/${k}-long.webp`;vi.alt=`${p.n} website, full page`;$("#vn").textContent=p.n;$("#vd").textContent=p.d;$("#vs").textContent=p.s;$("#vl").href="https://"+p.u;$("#vl span").textContent="Visit "+p.u;vf.scrollTop=0}
function open(k,el){fill(k);from=el;vw.showModal();lenis&&lenis.stop();if(!ANIM)return;
  const a=(el&&el.getBoundingClientRect().width?el:document.body).getBoundingClientRect(),b=vf.getBoundingClientRect(),im=el&&$(".im",el)?$(".im",el).getBoundingClientRect():{left:innerWidth*.4,top:innerHeight*.4,width:innerWidth*.2,height:innerWidth*.125};
  const g=document.createElement("img");g.src=`assets/c/${pad(P[k].c)}.webp`;g.alt="";g.style.cssText=`position:fixed;z-index:9;object-fit:cover;border-radius:12px;left:0;top:0;width:${im.width}px;height:${im.height}px`;vw.append(g);
  gsap.set(vf,{opacity:0});gsap.fromTo(".vb",{backgroundColor:"rgba(5,15,11,0)"},{backgroundColor:"rgba(5,15,11,.94)",duration:.5});
  gsap.timeline().fromTo(g,{x:im.left,y:im.top},{x:b.left,y:b.top,width:b.width,height:b.height,duration:.85,ease:"expo.inOut"}).set(vf,{opacity:1}).to(g,{opacity:0,duration:.4,onComplete:()=>g.remove()});
  gsap.fromTo(".vt > *",{y:34,opacity:0},{y:0,opacity:1,duration:.8,stagger:.06,delay:.42,ease:"expo.out"});gsap.fromTo(vi,{y:0},{y:0})}
function close(){const f=()=>{vw.close();lenis&&lenis.start();from&&from.focus({preventScroll:true})};ANIM?gsap.to(".vb",{opacity:0,duration:.28,onComplete:()=>{f();gsap.set(".vb",{opacity:1})}}):f()}
function step(d){const k=KEYS[(KEYS.indexOf(cur)+d+KEYS.length)%KEYS.length];if(!ANIM)return fill(k);
  gsap.timeline().to(vf,{clipPath:d>0?"inset(0% 0% 100% 0% round 12px)":"inset(100% 0% 0% 0% round 12px)",duration:.35,ease:"power3.in"}).to(".vt > *:not(.vc)",{y:-14*d,opacity:0,duration:.22},0).call(()=>fill(k))
    .fromTo(vf,{clipPath:d>0?"inset(100% 0% 0% 0% round 12px)":"inset(0% 0% 100% 0% round 12px)"},{clipPath:"inset(0% 0% 0% 0% round 12px)",duration:.7,ease:"expo.out"}).fromTo(".vt > *:not(.vc)",{y:24*d,opacity:0},{y:0,opacity:1,duration:.6,stagger:.04,ease:"expo.out"},"<.05")}
vw.addEventListener("cancel",e=>{e.preventDefault();close()});$("#vq").onclick=close;$("#vx").onclick=()=>step(1);$("#vp").onclick=()=>step(-1);
vw.addEventListener("keydown",e=>{if(e.key==="ArrowRight")step(1);if(e.key==="ArrowLeft")step(-1)});
$$(".ti").forEach(b=>b.addEventListener("click",()=>open(b.dataset.k,b)));$$("#tr button").forEach(b=>b.addEventListener("click",()=>open(b.dataset.k,b)));

/* ---------- forms: both open a WhatsApp message, nothing is stored ---------- */
$("#ask").addEventListener("submit",e=>{e.preventDefault();const v=$("#q").value.trim();if(!v){$("#q").focus();return}window.open(say(`Hi Sandeep, I run ${v.replace(/^(a|an|the)\s/i,m=>m.toLowerCase())}. I need a website.`),"_blank","noopener")});
const f=$("#f"),n=$("#n"),m=$("#m"),chk=el=>{const bad=!el.value.trim();el.parentNode.classList.toggle("bad",bad);el.setAttribute("aria-invalid",bad);bad?el.setAttribute("aria-describedby",el.id+"e"):el.removeAttribute("aria-describedby");return!bad};
[n,m].forEach(el=>el.addEventListener("input",()=>el.parentNode.classList.contains("bad")&&chk(el)));
f.addEventListener("submit",e=>{e.preventDefault();const a=chk(n),b=chk(m);if(!a||!b){(a?m:n).focus();return}const d=new FormData(f);
  window.open(say(`Hi Sandeep, I'm ${n.value.trim()}. I need ${d.get("s")}. Budget: ${d.get("b")}.\n\n${m.value.trim()}`),"_blank","noopener");$("#ok").textContent="Your message is ready in WhatsApp. Press send there."});

/* ---------- hover a site to scroll it ---------- */
$$(".ti").forEach(b=>{const l=$(".lg",b),im=$(".im",b);let tw;const on=()=>{if(!ANIM)return;tw&&tw.kill();const d=Math.max(0,l.offsetHeight-im.offsetHeight);tw=gsap.fromTo(l,{y:0},{y:-d,duration:clamp(3,11,d/95),ease:"none",delay:.35})},off=()=>{tw&&tw.kill();gsap.to(l,{y:0,duration:.4})};
  b.addEventListener("pointerenter",e=>e.pointerType!=="touch"&&on());b.addEventListener("focus",()=>b.matches(":focus-visible")&&on());b.addEventListener("pointerleave",off);b.addEventListener("blur",off)});

/* ---------- motion ---------- */
if(ANIM){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){lenis=new Lenis({lerp:.085,wheelMultiplier:1});lenis.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
  vf.setAttribute("data-lenis-prevent","");
  if(!/[?&]gl=off/.test(location.search))try{const{film:make,BEATS}=await import("./film.js");root.classList.add("gl","reel");F=await make($("#gl"),{small:small()});window.__F=F;run(F,BEATS)}catch(err){console.info("Film off, plain layout on:",err.message);root.classList.remove("gl","reel")}
  rest();
}
addEventListener("scroll",tone,{passive:true});tone();
addEventListener("resize",()=>{if(innerWidth===wv&&Math.abs(innerHeight-vh)<140)return;const was=wv<=760;wv=innerWidth;setVh();if(was!==small()){location.reload();return}F&&F.size();window.ScrollTrigger&&ScrollTrigger.refresh();act=null;tone()});

function run(F,B){
  const S=F.S,pn=Object.fromEntries($$(".pn").map(e=>[e.dataset.pn,e])),bt=$$("#tr button"),who=$("#who"),cue=$(".cue"),st=$(".st"),mk=$(".st mark");
  const rd=$("#rd");rd.innerHTML=rd.textContent.split(/(\s+)/).map(w=>/^\s+$/.test(w)?w:`<span class="w">${w}</span>`).join("");const ws=$$(".w",rd),nu=$$(".nu div"),dd=$$(".nu dd");
  const vis=(e,o)=>{e.style.visibility=o>.01?"visible":"hidden";e.style.opacity=o;e.style.pointerEvents=o>.6?"auto":"none"};
  let auto=0,touched=false,ai=0,p=0,fr=0,ms=0,off=false;
  const choose=k=>{if(S.pick===k)return;F.pick(k);bt.forEach(b=>b.classList.toggle("on",b.dataset.k===k));who.textContent=k?P[k].n:""};
  bt.forEach(b=>{b.addEventListener("pointerenter",()=>{touched=true;choose(b.dataset.k)});b.addEventListener("focus",()=>{touched=true;choose(b.dataset.k)})});
  addEventListener("pointermove",e=>{S.tx=e.clientX/innerWidth*2-1;S.ty=e.clientY/innerHeight*2-1},{passive:true});
  gsap.fromTo(S,{intro:0},{intro:1,duration:2.1,ease:"power2.out",delay:.1});gsap.from("#hd > *",{y:-16,opacity:0,duration:.9,stagger:.07,delay:.9,ease:"expo.out"});
  const forced=/[?&]gl=force/.test(location.search);
  const tick=(t,dms)=>{const raw=scrollY/vh,dt=Math.min(dms,50)/1000;
    /* slow devices: fewer pixels first, then the plain layout */
    if(!forced&&fr<90&&!document.hidden){fr++;if(fr>4)ms+=dms;const a=ms/Math.max(1,fr-4);if(fr>=9&&a>130&&raw<.3){gsap.ticker.remove(tick);F.free();root.classList.remove("gl","reel");$$(".pn,.w").forEach(e=>e.removeAttribute("style"));ScrollTrigger.refresh();return}if(fr===70&&a>26)F.size(1)}
    p+=(raw-p)*(1-Math.exp(-dt*14));if(Math.abs(raw-p)<1e-4)p=raw;
    if(p>B.end+.1&&off)return;off=p>B.end+.1;
    S.mx+=((S.tx||0)-S.mx)*.05;S.my+=((S.ty||0)-S.my)*.05;
    F.frame(dt,Math.min(p,B.end+.1));
    cue.style.opacity=(1-ss(.05,.5,p))*ss(.85,1,S.intro);
    const b=ss(3.3,3.75,p)*(1-ss(5.25,5.5,p));vis(pn.b,b);mk.style.setProperty("--hl",ss(3.75,4.25,p)*100+"%");
    if(b>.5){if(!touched){auto-=dt;if(auto<=0){auto=2.1;choose(KEYS[ai++%8])}}}else if(S.pick&&b<.05){choose(null);touched=false;auto=.5}
    const c=ss(6,6.3,p)*(1-ss(7.1,7.35,p));vis(pn.c,c);
    const d=ss(7.95,8.25,p)*(1-ss(9.75,10.05,p));vis(pn.d,d);
    if(d>.01){const k=ss(0,1,(p-8.1)/1.35)*.0+clamp(0,1,(p-8.1)/1.3)*(ws.length+6);ws.forEach((w,i)=>w.style.opacity=clamp(.2,1,.2+(k-i)/6*.8));nu.forEach((e,i)=>{const q=ss(8.15+i*.16,8.6+i*.16,p);e.style.opacity=q;e.style.transform=`translateY(${(1-q)*36}px)`})}};
  gsap.ticker.add(tick);
}
function rest(){
  const split=h=>{[...h.childNodes].forEach(function w(c){if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.append(t);return}const o=document.createElement("span"),i=document.createElement("span");o.style.cssText="display:inline-block;overflow:hidden;vertical-align:top;padding:.1em .07em .16em;margin:-.1em -.07em -.16em";i.style.display="inline-block";i.className="wi";i.textContent=t;o.append(i);fr.append(o)});c.replaceWith(fr)}else if(c.nodeType===1)[...c.childNodes].forEach(w)});return $$(".wi",h)};
  $$(".hh").forEach(h=>{const w=split(h);gsap.set(w,{yPercent:118});ScrollTrigger.create({trigger:h,start:"top 90%",once:true,onEnter:()=>gsap.to(w,{yPercent:0,duration:1.25,stagger:.07,ease:"expo.out"})})});
  /* tiles swing up out of the light; the grid leans with scroll speed */
  $$(".gr li").forEach((l,i)=>gsap.from(l,{y:150,rotateX:-38,z:-260,opacity:0,transformOrigin:"50% 100%",duration:1.35,delay:(i%4)*.07,ease:"expo.out",scrollTrigger:{trigger:l,start:"top 103%"}}));
  const sv=fine?gsap.quickTo("#gr","skewY",{duration:.6,ease:"power3"}):null;if(sv)ScrollTrigger.create({trigger:"#gr",start:"top bottom",end:"bottom top",onUpdate:s=>sv(clamp(-2.2,2.2,s.getVelocity()/-900)),onToggle:()=>sv(0)});
  if(fine)$$(".ti").forEach(b=>{const rx=gsap.quickTo(b,"rotateX",{duration:.6,ease:"power3"}),ry=gsap.quickTo(b,"rotateY",{duration:.6,ease:"power3"});b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*11);rx(((e.clientY-r.top)/r.height-.5)*-9)});b.addEventListener("pointerleave",()=>{rx(0);ry(0)})});
  /* phone: rises, then scrubs through the eight sites */
  const sc=$$("#sc img");sc.forEach((s,i)=>gsap.set(s,{clipPath:i?"inset(100% 0% 0% 0%)":"inset(0% 0% 0% 0%)",zIndex:i}));
  gsap.fromTo("#ph",{yPercent:46,rotateX:34,rotateZ:-7,transformPerspective:1400},{yPercent:0,rotateX:0,rotateZ:0,ease:"none",scrollTrigger:{trigger:"#pk",start:"top 85%",end:"top top",scrub:.4}});
  const tl=gsap.timeline({scrollTrigger:{trigger:"#pk",start:"top top",end:"bottom bottom",scrub:.5}});
  sc.forEach((s,i)=>{if(!i)return;tl.to(s,{clipPath:"inset(0% 0% 0% 0%)",duration:.55,ease:"power2.inOut"},i-.6).fromTo(s,{scale:1.18},{scale:1,duration:.55,ease:"power2.out"},i-.6).to(sc[i-1],{yPercent:-16,duration:.55,ease:"power2.inOut"},i-.6)});tl.to({},{duration:.4});
  gsap.fromTo("#m1",{xPercent:-4},{xPercent:-34,ease:"none",scrollTrigger:{trigger:"#pk",start:"top bottom",end:"bottom top",scrub:.5}});gsap.fromTo("#m2",{xPercent:-38},{xPercent:-8,ease:"none",scrollTrigger:{trigger:"#pk",start:"top bottom",end:"bottom top",scrub:.5}});
  /* services */
  $$("#sl li").forEach(l=>gsap.from(l,{clipPath:"inset(0% 0% 100% 0%)",y:50,duration:1.1,ease:"expo.out",clearProps:"clipPath",scrollTrigger:{trigger:l,start:"top 94%"}}));
  if(fine&&!small()){const pe=$("#pe"),im=$$("img",pe),x=gsap.quickTo(pe,"x",{duration:.7,ease:"power3"}),y=gsap.quickTo(pe,"y",{duration:.7,ease:"power3"}),ro=gsap.quickTo(pe,"rotate",{duration:.6,ease:"power3"});let lx=0,z=1,now=-1;
    $$("#sl li").forEach((l,i)=>{const h=$("h3",l);l.addEventListener("pointerenter",()=>{if(now!==i){now=i;gsap.killTweensOf(im[i]);gsap.set(im[i],{zIndex:++z});gsap.fromTo(im[i],{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.6,ease:"expo.out"})}h.style.transform="translateX(22px)"});l.addEventListener("pointerleave",()=>h.style.transform="")});
    $("#sl").addEventListener("pointermove",e=>{x(clamp(10,innerWidth-pe.offsetWidth-10,e.clientX-pe.offsetWidth/2));y(e.clientY-pe.offsetHeight-30);ro(clamp(-10,10,(e.clientX-lx)*.6));lx=e.clientX});
    $("#sl").addEventListener("pointerenter",()=>gsap.to(pe,{autoAlpha:1,scale:1,duration:.35}));$("#sl").addEventListener("pointerleave",()=>{gsap.to(pe,{autoAlpha:0,scale:.8,duration:.3})})}
  gsap.from("#f > *",{y:60,opacity:0,duration:1.1,stagger:.08,ease:"expo.out",scrollTrigger:{trigger:"#f",start:"top 88%"}});
  ScrollTrigger.refresh();document.fonts.ready.then(()=>{ScrollTrigger.refresh();act=null;tone()});
}
