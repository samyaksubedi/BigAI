/* =====================================================================
   BOOKING CONFIG: the only thing to change when BigAI's Cal.com is ready.
   Format: "<cal-username>/<event-slug>", e.g. "bigai/discovery-call".
   The values below are Cal.com's public demo event, used for the preview.
   ===================================================================== */
const BOOKING = {
  discovery: "rick/get-rick-rolled", // 30-min discovery call
  demo:      "rick/get-rick-rolled"  // product demo (Videoho / Pteho / BigScore)
};
const BRAND = "#121A24";

/* ---------- Cal.com embed loader (official snippet) ---------- */
(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");

/* ---------- Inline booking panel (no popup) ---------- */
const MEETINGS = {
  discovery: { title: "Discovery call with BigAI", hint: "A new project, a pilot or an AI question." },
  demo:      { title: "Product demo",              hint: "See Videoho, Pteho or BigScore AI with your own use case." }
};
const booker = document.getElementById("booker");
const calBox = document.getElementById("cal-inline");
let calSeq = 0, rendered = { type: null, notes: null };

function renderCal(type, notes) {
  if (!calBox || (rendered.type === type && rendered.notes === notes)) return;
  rendered = { type, notes };
  const ns = "book" + (++calSeq);               // fresh namespace = clean re-render
  calBox.innerHTML = '<p class="cal-loading">Loading calendar…</p>';
  Cal("init", ns, { origin: "https://cal.com" });
  Cal.ns[ns]("ui", { theme: "light", hideEventTypeDetails: true, layout: "month_view", cssVarsPerTheme: { light: { "cal-brand": BRAND } } });
  Cal.ns[ns]("inline", { elementOrSelector: "#cal-inline", calLink: BOOKING[type], config: { layout: "month_view", theme: "light", notes: notes || "" } });
  Cal.ns[ns]("on", { action: "linkReady", callback: () => calBox.querySelector(".cal-loading")?.remove() });
}

function setMeeting(type) {
  if (!booker || !MEETINGS[type]) return;
  booker.querySelector(`input[name="meeting"][value="${type}"]`).checked = true;
  booker.querySelector("[data-meeting-title]").textContent = MEETINGS[type].title;
  booker.querySelector("[data-meeting-hint]").textContent = MEETINGS[type].hint;
  renderCal(type, notesEl ? notesEl.value.trim() : "");
}

const notesEl = document.getElementById("book-notes");
if (booker) {
  booker.querySelectorAll('input[name="meeting"]').forEach(r => r.addEventListener("change", () => setMeeting(r.value)));
  const count = booker.querySelector("[data-count]");
  notesEl.addEventListener("input", () => { count.textContent = notesEl.value.length; });
  // Pass the notes into Cal's booking form when the visitor finishes typing (on blur).
  notesEl.addEventListener("change", () => renderCal(booker.querySelector('input[name="meeting"]:checked').value, notesEl.value.trim()));

  const initial = new URLSearchParams(location.search).get("meeting");
  setMeeting(MEETINGS[initial] ? initial : "discovery");
}

// Every "Book" button scrolls to the booking panel and pre-selects the meeting type.
document.querySelectorAll("[data-book]").forEach(el => el.addEventListener("click", e => {
  if (!booker) return;                           // other pages: follow the link to home#book
  e.preventDefault();
  setMeeting(el.dataset.book);
  booker.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  booker.classList.remove("flash"); void booker.offsetWidth; booker.classList.add("flash");
  history.replaceState(null, "", "#book");
}));

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Mobile menu ---------- */
const hdr = document.querySelector("header"), mb = document.querySelector(".menu-btn");
if (mb) {
  mb.addEventListener("click", () => { const o = hdr.classList.toggle("menu-open"); mb.setAttribute("aria-expanded", o); mb.setAttribute("aria-label", o ? "Close menu" : "Open menu"); });
  document.querySelectorAll(".mobile-menu a").forEach(a => a.addEventListener("click", () => { hdr.classList.remove("menu-open"); mb.setAttribute("aria-expanded", false); }));
}

/* ---------- Highlight current section in nav (same-page links only) ---------- */
const links = [...document.querySelectorAll(".nav ul a")].filter(l => l.hash && l.pathname === location.pathname);
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
links.forEach(l => { const s = document.querySelector(l.hash); if (s) so.observe(s); });
