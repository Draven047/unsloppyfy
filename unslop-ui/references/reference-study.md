# Studying references

References decide whether a redesign feels designed or improvised. A client rejected two versions of the same site before this method existed. The first took one idea from two quick searches and improvised the rest. The second copied a reference's first screen and missed that its *motion* was the point. The third studied the reference properly and was approved.

## Contents
1. Search and let the user choose
2. Study the chosen reference
3. Study its motion
4. Write the beat sheet
5. Match the craft, not the property
6. Compare before showing

---

## 1. Search and let the user choose

Run four to six searches, not one: the business type, the niche, the year ("… website design 2026"), and two or three style words the first results suggest. Look past the first screen of results, and open the strong pins. A thumbnail hides type detail, spacing and everything that moves.

Then group what you saw into **three to five named styles** and show the user before building:

| Style | What it looks like | Example pins | Fit for this business | What it needs |
|---|---|---|---|---|

Give a recommendation with reasons from the business (what it sells, what photos exist, what its current site looks like). Say what each style depends on: dark portrait-led styles need a strong photo of the person, for example. If a browser is available, open the searches in the user's browser so they can look too.

Waiting for a choice costs one message. Guessing wrong costs a whole build. Skip the question only when the user supplied references, named a style, or told you to decide; then say in one line which style you chose and why.

Be exact about where ideas came from. If the palette was yours and only the layout came from a pin, say so.

## 2. Study the chosen reference

Open it at full size and write down concrete values, not adjectives:
- **Type:** the families (or closest available match), width, weight, letter-spacing, line-height, where italics fall, size relative to the viewport.
- **Colour:** the background and how it changes through the page, the accent and how rarely it appears.
- **Layout:** what is centred, what hangs on the margins, how much is left empty.
- **Artwork:** often half the effect. Are the cards bold posters or shrunken screenshots? See `covers.md`.
- **Components:** header, buttons, lists, forms, captions.

If the user's reference uses something this skill lists as a tell (a popular serif, a pill nav), the reference wins. Adapt it where the user has already objected to a detail.

## 3. Study its motion

Many strong pins are videos. Sample them densely: about every 0.3 s, and every 0.1 s across transitions. Sixteen frames from a 26-second video missed the whole idea; eighty showed it. In the browser tool, pause the pin's `<video>` and draw frames onto a contact sheet:

```js
const v=document.querySelector("video");v.pause();
const W=740,H=Math.round(W*v.videoHeight/v.videoWidth),c=document.createElement("canvas"),n=12,cols=4;
c.width=W*cols;c.height=H*Math.ceil(n/cols);const x=c.getContext("2d");
for(let i=0;i<n;i++){v.currentTime=START+i*0.3;await new Promise(r=>{v.onseeked=r;setTimeout(r,1500)});await new Promise(r=>setTimeout(r,90));
  x.drawImage(v,(i%cols)*W,Math.floor(i/cols)*H,W,H);x.fillText(v.currentTime.toFixed(1),(i%cols)*W+8,Math.floor(i/cols)*H+20)}
c.style.cssText="position:fixed;inset:0 auto auto 0;width:1440px;z-index:2147483647";document.body.append(c);
```

Use `videoWidth`/`videoHeight` for the source size: streams switch resolution partway through, and fixed crop numbers then cut frames off. Look for a sharper copy on the creator's public page. For a live site, scroll it slowly and capture as you go.

Questions to answer from the frames:
- What is the **one object** that persists, and what does it turn into?
- Which movements follow scroll, and which follow time or the pointer?
- What enters and leaves, in which direction, with what easing? Is there motion blur, overlap, depth?
- Where does the background change, and what causes it?
- Where does it rest so people can read?

## 4. Write the beat sheet

Turn the study into a table before coding. It keeps the build honest and gives you something to compare against.

| Scroll (screens) | The object | Type | Background | Interaction |
|---|---|---|---|---|
| 0–2.6 | ribbon loops through the headline, passes the lens | lines slide apart, blur out | pale paper | none |
| 2.9–3.9 | posters peel into two stacks | statement fades up | same | list pulls posters out |

`film.md` covers building one.

## 5. Match the craft, not the property

Match type style, pacing, depth, transitions and level of finish. Don't rebuild someone's product: write your own layout, words, artwork and code, choose a colour for this business, and change the sequence where the content asks for it. Many pins are paid templates. Study what is publicly shown; don't sign in, buy, or use a seller's build prompt or source. Tell the user when a reference is a paid template and what you did and didn't take from it.

## 6. Compare before showing

Put your frames beside the reference's at matching beats and answer honestly: is the artwork as strong, is the type as refined, does anything feel empty, cheap or abrupt? Fix the largest gap first. "It has the same effects" is not the bar; "it holds up next to it" is.
