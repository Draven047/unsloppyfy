/* Facts checked against the live sites on 12 Dec 2026. Covers are art-directed from each client's own photos. */
export const P={
 ridu:{n:"Dr. Ridu Kumar Sharma",t:"Oncologist, Patna",d:"Patients see his face and qualifications first, then request an appointment, call or WhatsApp.",s:"WordPress, custom PHP",u:"drridusharma.com",c:0},
 android:{n:"AndroidGreek",t:"Tech magazine",d:"Android news, how-to guides and app downloads, with caching and a tuned database behind a site that reports 7M+ readers a year.",s:"WordPress, PHP, Redis",u:"androidgreek.com",c:4},
 thrifts:{n:"50Thrifts",t:"Vintage shop",d:"Vintage leather and denim from ₹699. Every piece is a one-off, so stock is tracked item by item.",s:"WordPress, WooCommerce",u:"50thrifts.com",c:6},
 harjus:{n:"Harjus",t:"Car-wash parts",d:"Pressure-washer guns, foam cannons and fittings for car washes and dealers, with Buy now on every product.",s:"WordPress, WooCommerce",u:"harjus.org",c:10},
 vmt:{n:"Vrindavan Mathura Tourism",t:"Temple tours",d:"Private temple tours from ₹1,399, with an enquiry and a WhatsApp button on every package.",s:"PHP, Laravel",u:"vrindavanmathuratourism.com",c:13},
 guide:{n:"Mathura Vrindavan Guide",t:"City guide",d:"Yatra packages that visitors filter by how many days they have.",s:"React, Next.js",u:"mathuravrindavanguide.com",c:16},
 bharat:{n:"Trip My Bharat",t:"India holidays",d:"Custom tours across India, planned around the traveller's city, dates and group size.",s:"PHP, Laravel",u:"tripmybharat.com",c:18},
 taxi:{n:"Vrindavan Taxi Go",t:"Taxi service",d:"Cabs from ₹11 a km, with a fare calculator so nobody has to ring for a price.",s:"React, Next.js",u:"vrindavantaxigo.com",c:22}};
export const KEYS=Object.keys(P);
const RANGE={ridu:[0,3],android:[3,6],thrifts:[6,10],harjus:[10,13],vmt:[13,16],guide:[16,18],bharat:[18,21],taxi:[21,24]};
export const ownerOf=c=>KEYS.find(k=>c>=RANGE[k][0]&&c<RANGE[k][1]);
/* running order on the ribbon: neighbours contrast in colour and scale */
export const ORDER=[10,4,22,0,18,6,3,13,11,1,20,5,8,19,21,2,9,17,12,15,7,23,14,16];
export const pad=i=>String(i).padStart(2,"0");
export const WA="917060299120";
