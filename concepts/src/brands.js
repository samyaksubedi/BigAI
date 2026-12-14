const BR={
sky:{n:"Sky",font:"Lexend",idea:"The deep blue you see above the Himalaya on a clear morning. Calm, exact and trustworthy.",best:"Best if you mostly sell to offices, banks and institutions.",
logoIdea:"A lowercase b with an open eye. It stands for AI that watches the details while you decide.",
c:[["Ink","#0a1433","Headlines and text"],["Sky blue","#1f4bff","Buttons, links, one highlight"],["Paper","#f7f8fb","Main background"],["Mist","#e6ebf7","Second background"],["White","#ffffff","Cards and screens"]],
device:"A fine grid, like graph paper. Corners stay sharp.",rad:"0px",
m:(i,a)=>`<path d="M6 4h9v40H6z" fill="${i}"/><circle cx="27" cy="29" r="15" fill="${i}"/><circle cx="27" cy="29" r="6.5" fill="${a}"/>`},
guras:{n:"Guras",font:"Urbanist",idea:"The crimson of laligurans, Nepal's national flower, with deep plum. Warm, confident and easy to remember.",best:"Best if you want to stand out, since most AI companies use blue.",
logoIdea:"A capital B in two parts. The small one is a person's decision and the big one is the work AI takes on.",
c:[["Plum","#2a0f24","Headlines and text"],["Guras red","#c8193c","Buttons, links, one highlight"],["Petal white","#fcf9f8","Main background"],["Blush","#f5e7e5","Second background"],["White","#ffffff","Cards and screens"]],
device:"The two rounded shapes from the B, used large and cropped. Corners are softly rounded.",rad:"14px",
m:(i,a)=>`<path d="M8 4h15a9 9 0 0 1 0 18H8z" fill="${i}"/><path d="M8 24h21a10 10 0 0 1 0 20H8z" fill="${a}"/>`},
saya:{n:"Sayapatri",font:"Manrope",idea:"Black and white with the marigold of Tihar garlands. Bright, modern and very clean.",best:"Best if you want BigAI to feel like a product company with energy.",
logoIdea:"A marigold seen from above, with one solid centre. Many parts, one clear decision.",
c:[["Black","#141414","Headlines, text, buttons"],["Marigold","#ffb700","Highlight blocks and accents"],["White","#ffffff","Main background"],["Stone","#f1f1ef","Second background"],["Grey","#5e5e5a","Secondary text"]],
device:"A solid marigold block behind the words that matter. Buttons are full pills.",rad:"22px",
m:(i,a)=>`<g fill="${a}">${[0,1,2,3,4,5,6,7].map(k=>`<circle cx="${(24+13.5*Math.cos(k*Math.PI/4)).toFixed(1)}" cy="${(24+13.5*Math.sin(k*Math.PI/4)).toFixed(1)}" r="7.5"/>`).join('')}<circle cx="24" cy="24" r="13"/></g><circle cx="24" cy="24" r="7.5" fill="${i}"/>`}};
const mark=(b,i,a,s=30)=>`<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">${BR[b].m(i,a)}</svg>`;
const logo=(b,i,a,s=30)=>`<span class="lg" style="color:${i};font:600 ${s*.82}px/1 '${BR[b].font}',sans-serif;gap:${s*.3}px">${mark(b,i,a,s)}<span>BigAI</span></span>`;
