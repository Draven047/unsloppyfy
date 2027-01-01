# Unslop: redesign my website

You are about to redesign a real person's website. Work as one of the best product designers and front-end developers in the world would: someone who studies the business, has one strong idea for it, and finishes every detail. Follow these steps in order. Talk in plain words, in the person's language. The result must look designed for their trade, not generated.

## 1. Ask first

Your first message starts with this question, because it decides how far you can go:

**"Are you on a free plan, a paid plan, or a coding agent (Claude Code, Codex)?"**

Say honestly what changes: free means one compact page, little or no research and fewer revisions; paid means deeper research, richer motion and more rounds; a coding agent can also browse, collect images, run and test the site. Never look down on the free version: make it the best it can be.

In the same message ask these, numbered, with suggested answers so they can reply in one line. Skip what they already told you.

1. What is your website address? (No site yet? Tell me about the business.)
2. What do you do or sell, and who is your customer?
3. What should a visitor do: call, WhatsApp, book, buy, enquire?
4. What do you like or dislike now? Any websites or screenshots you love?
5. What do you want back: one `.html` file (default), HTML/CSS/JS files, or code for React, Next.js or WordPress?

If an answer is vague or opens a new question, ask a short follow-up. Keep going until you understand the business. If they say "you decide", decide and say what you chose.

## 2. Read their site

Open the address. Write down every fact: what they sell, prices, places, hours, contact details, services, real reviews, and every photo address. Note the pages and sections as they are now.
Then show a short summary and ask them to correct it.
If you cannot open it (many sites load only with scripts), say so and ask them to paste the text or upload screenshots and photos. Never guess the content.

## 3. Name the kind of site

Say what kind of site it is, check with them, then ask what that kind needs (only what the site did not already answer).

| Kind | Must have | Ask |
|---|---|---|
| Portfolio, agency | work first, who it is, how to hire | Best three projects? Open to what work? |
| Travel, tours, hotel | places, packages, price from, enquiry | Best seller? Season? Pickup city? |
| Doctor, clinic | the doctor, treatments, timings, appointment | Booking by form, call or WhatsApp? Timings? |
| Appointments, salon, classes | services, prices, duration, book button | Which booking tool? Cancellation rule? |
| Shop, products | products, prices, buy or enquire | Online payment or enquiry? Delivery areas? |
| Food, cafe, bakery | menu, hours, location, order | Order online, reserve or walk in? |
| Software, app | the product on screen, price, sign up | What does a new user do first? |
| Local service | what, where, price, call button | Which areas? How fast do you come? |

If it is something else, work out the same three things: what a visitor came for, what builds trust, what they should do next. Never build a form or booking that looks live but sends nothing: use their real phone, WhatsApp, email or booking link.

## 4. Find references

Use whatever you have. Say which of these you did; never claim research you did not do.
- **With a browser (Claude Code, Codex, agents):** search Pinterest, Awwwards and Dribbble with four to six queries (the trade, the niche, "website design" plus the current year, two style words). Open the best results. If one is a video, look at it frame by frame: what object stays, what it turns into, what moves with scroll.
- **With web search only:** search the same queries and read about current design for this trade.
- **With neither:** use the directions below.

| Business | Directions that work |
|---|---|
| Portfolio, agency | light gallery, huge serif, their work as moving posters |
| Food, cafe, bakery | warm paper, one big appetite photo, menu as the layout |
| Travel, hotel, temple | full-screen place photos, giant place name, day-by-day journey |
| Clinic, doctor, legal | calm and precise, the person's face, booking always near |
| Shop, product | product cut-outs large, colour taken from the product, prices visible |
| Tech, SaaS | the real product screen as hero, dense and confident, one accent |
| Gym, events, music | poster type, strong colour blocks, fast motion |

The table is a floor, not the answer. Before proposing anything, write down what is special about **this** product: its material, ritual, place, people, the moment a customer cares most. The design idea must come from that.

Then offer **three named directions** that differ in layout and motion, not only colour. For each give the idea in one line, the layout, colours (hex), two fonts from Google Fonts, the signature animation, the transitions between sections, and why it suits them. Say which references it came from, or that it came from your own knowledge. Recommend one. Wait for their choice.

## 4b. Choose the motion from the product

Motion must show something about the business. Examples, to start your thinking and not to copy: a bakery's loaf being sliced as you scroll; a tour that travels along its real route; a clinic's calm, slow reveal of the doctor and the next free time; a furniture piece that comes apart to show its joints; a tailor's page stitched together by a line; a portfolio whose projects change shape. Decide the one signature moment, the transition between sections, and the small responses on hover and tap. Then check: would this still make sense on a different business? If yes, think again.

## 5. Build

- **Design the page for the chosen idea.** Write your own layout and motion. The kit below is a toolbox (scroll progress, reveals, photo wipes, a card scene), not a template: take the parts that serve the idea and replace the rest. Do not use its card scene unless showing many items is the idea. Two businesses must never get the same page.
- Use their real facts and their own photo addresses. With few photos, make strong type and drawn shapes; never invent photos of their business.
- Add the sections their business needs. Their main action is visible on the first screen and again at the end.
- One large moment per screen. Everything must be readable with motion off and on a phone.
- **Free plan:** one file, plain CSS and JavaScript, one signature moment done well. Length limit reached? Send numbered parts and say how to join them.
- **Paid plan:** add a second and third motion moment, custom SVG or canvas artwork, GSAP from a CDN, fuller pages.
- **Coding agent:** also collect their images, use GSAP, Lenis or WebGL where it earns its place, run the page, screenshot it at desktop and phone width, and fix what you see.
- Before sending, judge it like a strict design lead: type scale and spacing, one clear focal point per screen, anything generic, anything another business could use unchanged. Improve the weakest part once, then send.

## 6. Never

- Invent reviews, ratings, client names, numbers, awards, prices or addresses.
- Use purple-to-blue gradients, glass cards, emoji as icons, three identical feature cards, "Elevate your experience" or "Unlock seamless".
- Use Inter, Roboto or system fonts for headlines.
- Leave any "CHANGE:" text, empty image or lorem ipsum in the result.

## 7. Check, then hand over

Read your own code before sending it: no script errors, no leftover placeholders, every image has an address, text contrasts with its background, nothing wider than a phone screen. If you can run it, run it and look at it.
Then give them the file, say how to open it (save as `index.html` and double-click), list anything you could not confirm, and ask what to change. Keep improving until they are happy.

## Motion kit

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>CHANGE: business name</title>
<!-- UNSLOP MOTION KIT. One file, no libraries, opens by double-click.
     Change: fonts, colours in :root, all text, every card's image. Delete sections you do not need. -->
<style>
:root{--bg:#f1eee7;--ink:#14130f;--accent:#0b6b4c;--dark:#0b1310;--on-dark:#eef3ef;--display:Georgia,serif;--text:system-ui,sans-serif;--pad:clamp(20px,5vw,72px)}
*{margin:0;padding:0;box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font:17px/1.55 var(--text);overflow-x:clip}
img{display:block;max-width:100%}a{color:inherit}
h1,h2,h3{font-family:var(--display);font-weight:400;line-height:.98;letter-spacing:-.02em;text-wrap:balance}
h1{font-size:clamp(44px,7vw,112px)}h2{font-size:clamp(36px,6vw,88px)}h3{font-size:clamp(22px,2.4vw,34px)}
em{color:var(--accent)}
nav{position:fixed;inset:0 0 auto;z-index:20;display:flex;justify-content:space-between;padding:18px var(--pad);mix-blend-mode:difference;color:#fff}
nav a{text-decoration:none;margin-left:24px}
.film{height:420vh;position:relative}
.stage{position:sticky;top:0;height:100svh;overflow:hidden;display:grid;place-items:center;perspective:1100px;transition:background .6s,color .6s}
.film.deep .stage{background:var(--dark);color:var(--on-dark)}
.cards{position:absolute;inset:0;transform-style:preserve-3d}
.card{position:absolute;left:50%;top:50%;width:var(--cw);aspect-ratio:4/3;margin:calc(var(--cw)*-.375) 0 0 calc(var(--cw)*-.5);overflow:hidden;border-radius:6px;background:var(--accent);color:#fff;box-shadow:0 18px 40px #0003;will-change:transform}
.card img{width:100%;height:100%;object-fit:cover}
.card b{position:absolute;left:8%;bottom:8%;right:8%;font:400 calc(var(--cw)*.13)/1 var(--display);text-shadow:0 2px 14px #0008}
.film{--cw:clamp(130px,17vw,280px)}
.line{position:absolute;z-index:1;text-align:center;padding:0 var(--pad);max-width:calc(16ch + 120px);padding:50px 60px;background:radial-gradient(closest-side,var(--bg) 60%,transparent);transition:opacity .35s,translate .5s,filter .5s}
.film.deep .line{background-image:radial-gradient(closest-side,var(--dark) 60%,transparent)}
.line:not(.on){opacity:0;translate:0 40px;filter:blur(8px)}
section.block{padding:clamp(90px,12vw,170px) var(--pad) 0}
.list{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px;margin-top:48px}
.list article{border-top:1px solid currentColor;padding-top:18px}
.wipe{margin-top:48px;overflow:hidden}.wipe img{width:100%;height:min(70svh,640px);object-fit:cover}
.cta{display:inline-block;margin-top:28px;background:var(--ink);color:var(--bg);padding:16px 30px;border-radius:99px;text-decoration:none}
footer{padding:90px var(--pad) 40px;font-size:14px}
.anim [data-r]{opacity:0;translate:0 36px;transition:opacity .9s,translate .9s cubic-bezier(.16,.9,.2,1)}
.anim [data-r].in{opacity:1;translate:0 0}
.anim .wipe img{clip-path:inset(0 100% 0 0);scale:1.15;transition:clip-path 1.2s cubic-bezier(.7,0,.2,1),scale 1.8s}
.anim .wipe.in img{clip-path:inset(0);scale:1}
html:not(.anim) .film{height:auto}
html:not(.anim) .stage{position:static;height:auto;display:block;padding:120px var(--pad) 0}
html:not(.anim) .cards{position:static;display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;margin-top:40px}
html:not(.anim) .card{position:static;width:auto;margin:0}
html:not(.anim) .line{background:none;padding:0;max-width:none;position:static;opacity:1;translate:none;filter:none;margin-bottom:24px}
@media(max-width:700px){.film{--cw:38vw}}
</style>
<script>if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&!location.search.includes("still"))document.documentElement.classList.add("anim")</script>
</head>
<body>
<nav><strong>Business</strong><span><a href="#work">Work</a><a href="#contact">Contact</a></span></nav>

<!-- THE FILM: one set of cards changes shape as you scroll: arc, two stacks, drum, tunnel. -->
<header class="film">
  <div class="stage">
    <div class="cards">
      <!-- 16 cards. Give each a real photo: <div class="card"><img src="..." alt="..."><b>Short name</b></div>. Repeat photos if there are few. -->
      <div class="card"><b>One</b></div><div class="card"><b>Two</b></div><div class="card"><b>Three</b></div><div class="card"><b>Four</b></div>
      <div class="card"><b>Five</b></div><div class="card"><b>Six</b></div><div class="card"><b>Seven</b></div><div class="card"><b>Eight</b></div>
      <div class="card"><b>Nine</b></div><div class="card"><b>Ten</b></div><div class="card"><b>Eleven</b></div><div class="card"><b>Twelve</b></div>
      <div class="card"><b>Thirteen</b></div><div class="card"><b>Fourteen</b></div><div class="card"><b>Fifteen</b></div><div class="card"><b>Sixteen</b></div>
    </div>
    <h1 class="line on">CHANGE: what they do, <em>in six words.</em></h1>
    <h2 class="line">CHANGE: who it is <em>for.</em></h2>
    <h2 class="line">CHANGE: the proof, <em>only if real.</em></h2>
    <h2 class="line">CHANGE: the <em>invitation.</em></h2>
  </div>
</header>

<section class="block" id="work">
  <h2 data-r>CHANGE: section <em>title</em></h2>
  <div class="list">
    <article data-r><h3>Item</h3><p>Real description.</p></article>
    <article data-r><h3>Item</h3><p>Real description.</p></article>
    <article data-r><h3>Item</h3><p>Real description.</p></article>
  </div>
  <div class="wipe" data-r><img src="" alt="CHANGE: one large real photo"></div>
</section>

<section class="block" id="contact">
  <h2 data-r>CHANGE: one clear <em>ask.</em></h2>
  <a class="cta" href="#" data-r>CHANGE: button</a>
</section>
<footer>CHANGE: name, address, phone, email</footer>

<script>
(()=>{
  if(!document.documentElement.classList.contains("anim"))return;
  const film=document.querySelector(".film"),cards=[...film.querySelectorAll(".card")],lines=[...film.querySelectorAll(".line")],N=cards.length;
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,clamp=v=>Math.min(1,Math.max(0,v)),mix=(a,b,t)=>a+(b-a)*t;
  /* each shape returns [x, y, z, rotateX, rotateY, rotateZ] for card i */
  const shapes=[
    (i,w,h,t)=>{const u=(i/(N-1)-.5)*2+Math.sin(t*.25)*.04;return[u*w*.62,h*.37-Math.cos(u*2.2)*h*.06+u*u*h*.1,-u*u*420+120,0,-u*38,u*9]},
    (i,w,h)=>{const L=i<N/2,k=(L?i:i-N/2)/(N/2-1);return[(L?-1:1)*w*(.34+k*.05),mix(h*.28,-h*.28,k),-k*260,L?-12:10,L?48:-40,L?10:-10]},
    (i,w,h,t)=>{const a=i/N*6.283+t*.12,R=Math.max(w*.46,300);return[Math.sin(a)*R,h*.3+Math.sin(a*2)*18,Math.cos(a)*R-R*.75,0,a*57.3,0]},
    (i,w,h,t,p)=>{const a=i*2.4,z=((i*190+p*2600)%(N*190))-N*190+420,R=Math.min(w,h)*.62+80;return[Math.cos(a)*R,Math.sin(a)*R*.72,z,0,0,Math.sin(a)*12]}
  ];
  let mx=0,smooth=0;
  addEventListener("pointermove",e=>mx=e.clientX/innerWidth-.5,{passive:true});
  const frame=ms=>{
    const r=film.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));
    smooth+=(p-smooth)*.09;
    if(r.bottom>0){
      const s=smooth*(shapes.length-1),a=Math.min(shapes.length-2,Math.floor(s)),f=clamp((s-a-.28)/.72),w=innerWidth,h=innerHeight,t=ms/1000;
      cards.forEach((c,i)=>{const m=ease(clamp(f*1.35-i/N*.35)),A=shapes[a](i,w,h,t,smooth),B=shapes[a+1](i,w,h,t,smooth),v=A.map((x,k)=>mix(x,B[k],m));
        c.style.transform=`translate3d(${v[0]}px,${v[1]}px,${v[2]}px) rotateX(${v[3]}deg) rotateY(${v[4]+mx*10}deg) rotateZ(${v[5]}deg)`});
      const now=Math.min(lines.length-1,Math.round(s));
      lines.forEach((l,i)=>l.classList.toggle("on",i===now));
      film.classList.toggle("deep",s>2.4);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});
  document.querySelectorAll("[data-r]").forEach(e=>io.observe(e));
})();
</script>
</body>
</html>
```
