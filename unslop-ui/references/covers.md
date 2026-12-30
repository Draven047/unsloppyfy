# Project covers and card artwork

Any page that shows work, products or places as cards lives or dies on the card artwork. Full-page screenshots shrink to grey mush at card size. Covers are small posters that stay readable at 200 px wide.

## Gather
- `node scripts/harvest_images.mjs <out-dir> <url> [url…]` collects the large images from the business's or clients' own sites and makes a contact sheet per site.
- Prefer real photos, product cutouts on transparency, logos and one striking number ("₹11 per km", "16+ years"). Skip images with text baked in, watermarks and collages.
- Check each client site is live and matches what the portfolio says about it. Old portfolios describe sites that have since changed or gone.

## Design
Make two to four covers per project, at 16:10 (render 1280×800, export around 1120×700 webp at quality 82). Vary them so a row never looks uniform:
1. **Full-bleed photo** with one or two words, or none.
2. **Type poster:** flat brand colour and one enormous word or number running off an edge.
3. **Cutout:** product on a flat colour with the name behind it.
4. **Tight detail:** a crop so close it becomes texture.

Use each client's own colours and a typeface in the spirit of their brand. One idea per cover; small text will not survive. Order them so neighbours contrast in colour, scale and subject.

Build them as one HTML file of 1280×800 blocks and screenshot each block, so changing one takes seconds. Look at the contact sheet at real card size before using them.

## Be straight about what they are
Covers are artwork made from the client's material, not pictures of the site. Show the real site when a card is opened. Use only facts the client publishes. Remind the user to get the clients' permission before publishing their photos.

## Showing the real thing
- Hover a card: swap the cover for the full-page screenshot and scroll it inside the frame.
- Click: grow the cover from its position into a viewer with the scrollable screenshot, what it does, what it's built with, and a visit link. Previous, next, close, Escape and arrow keys all work, and focus returns to the card.
- `node scripts/capture.mjs <url> out.png 1440 full desktop --clean` captures sites without their pop-ups, ads and floating buttons.
