/* ============================================================
   ITS KENNY MOSS: booking page (/book)
   Services, prices and questionnaires live here.
   ============================================================ */

// Requests are posted to FormSubmit (formsubmit.co), which emails each one to
// BOOKING_EMAIL. The very first request triggers a one-time "Activate form" email
// from FormSubmit: click it once and every request after that arrives normally.
// After activating, FormSubmit gives you a random alias you can paste in place of
// the address below so it isn't in the page source.
const BOOKING_EMAIL = "campbellkennedy09@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BOOKING_EMAIL}`;

// price: a number in dollars, or null for "Request a quote". Keep these accurate.
// flow: which questionnaire opens. platform: pre-picked platform for music promo.
const SERVICES = [
  // 01 Promote something
  { key: "promote-song", group: "promo", name: "Song promotion", blurb: "Your track built into original videos on my pages.", price: null, flow: "music", icon: "♫" },
  { key: "tiktok", group: "promo", name: "TikTok promotion", blurb: "Your song in content made for my TikTok.", price: null, flow: "music", platform: "TikTok", icon: "tiktok" },
  { key: "instagram", group: "promo", name: "Instagram promotion", blurb: "Your song in a Reel on my Instagram.", price: null, flow: "music", platform: "Instagram", icon: "instagram" },
  { key: "cross-platform", group: "promo", name: "Cross-platform campaign", blurb: "One campaign running on TikTok and Instagram.", price: null, flow: "music", platform: "TikTok + Instagram", icon: "⇄" },
  { key: "brand", group: "promo", name: "Brand and product promotion", blurb: "Your brand or product in content made in my voice.", price: null, flow: "brand", icon: "★" },
  { key: "custom-campaign", group: "promo", name: "Custom promotional campaign", blurb: "A bigger plan built around your goals.", price: null, flow: "brand", icon: "✸" },
  // 02 Book my talent: features
  { key: "song-feature", group: "talent", name: "Song feature", blurb: "A verse or hook from me on your record.", price: 100, flow: "feature", icon: "🎤" },
  { key: "feature-social", group: "talent", name: "Song feature + social promotion", blurb: "The feature, plus content promoting the song on my socials.", price: 250, flow: "feature", icon: "🔥" },
  // 02 Book my talent: Book me to perform
  { key: "live-performance", group: "perform", num: "01", name: "Live music performance", blurb: "Book me to perform my original music at events, concerts, showcases and other live entertainment.",
    includes: ["Live music performances", "Concert appearances", "Music showcases", "Private events", "Special performances"], price: null, flow: "performance", icon: "🎤" },
  { key: "appearance", group: "perform", num: "02", name: "Appearances", blurb: "Book me to make an appearance at your event or be part of an entertainment opportunity.",
    includes: ["Guest appearances", "Event appearances", "Hosted events, where applicable", "Special appearances", "Creative and entertainment events"], price: null, flow: "appearance", icon: "✨" },
  { key: "promo-appearance", group: "perform", num: "03", name: "Promotional appearances & campaigns", blurb: "Book me for promotional work for brands, artists, events and businesses.",
    includes: ["Brand appearances", "Promotional campaigns", "Event promotions", "Sponsored appearances", "Artist and music promotions"], price: null, flow: "promoAppearance", icon: "📣" },
];
// Old links still land somewhere sensible.
const ALIASES = { "song-content": "promote-song", dj: "live-performance", collab: "song-feature", "brand-partnership": "promo-appearance" };

const FORMATS = ["Soundtrack to a TikTok", "Comedy / skit", "Concept built around the song", "Mashup", "Instagram Reel", "Dance / lip-sync", "Something custom"];
const DELIVERABLES = ["TikTok video", "Instagram Reel", "Story or post", "A series of videos", "Event appearance", "Something custom"];
const EVENT_TYPES = ["Concert or show", "Festival", "Private event", "Brand event", "Launch or pop-up", "Club or party", "Other"];
const APPEARANCE_TYPES = ["Guest appearance", "Event appearance", "Hosting", "Special appearance", "Meet and greet", "Something else"];
const PROMO_DELIVERABLES = ["In-person appearance", "TikTok video", "Instagram Reel", "Story or post", "Live performance", "Something custom"];
const PLATFORMS = ["TikTok", "Instagram", "In person", "Other"];

// Each flow is a list of steps; each step is a list of fields. A final Review step is added automatically.
const FLOWS = {
  music: [
    { title: "You", fields: [
      { n: "artist", l: "Artist name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
    ] },
    { title: "The song", fields: [
      { n: "song", l: "Song title", req: true },
      { n: "release", l: "Release date", t: "date" },
      { n: "link", l: "Spotify or streaming link", t: "url", req: true, ph: "https://open.spotify.com/...", full: true },
      { n: "demo", l: "Song demo (link, if it isn't out yet)", t: "url", ph: "Google Drive, Dropbox, SoundCloud...", full: true },
    ] },
    { title: "The campaign", fields: [
      { n: "platform", l: "Preferred platform", t: "radio", opts: ["TikTok", "Instagram", "TikTok + Instagram"], req: true, full: true },
      { n: "format", l: "Content format (pick any)", t: "checks", opts: FORMATS, full: true },
      { n: "goals", l: "Campaign goals", t: "textarea", ph: "New single push, grow monthly listeners, build a TikTok sound...", full: true },
      { n: "details", l: "Anything else I should know?", t: "textarea", ph: "The vibe, the part of the song that should hit, your budget...", full: true },
    ] },
  ],
  brand: [
    { title: "You", fields: [
      { n: "brand", l: "Brand name", req: true, ac: "organization" },
      { n: "contact", l: "Your name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
      { n: "phone", l: "Phone (optional)", t: "tel", ac: "tel" },
    ] },
    { title: "The product", fields: [
      { n: "product", l: "Product or service", req: true, full: true, ph: "What are we putting in front of people?" },
      { n: "brandlink", l: "Website or link", t: "url", ph: "https://", full: true },
      { n: "objectives", l: "Campaign objectives", t: "textarea", req: true, full: true, ph: "Launch awareness, drive sales, grow your page..." },
    ] },
    { title: "The plan", fields: [
      { n: "deliverables", l: "Desired deliverables (pick any)", t: "checks", opts: DELIVERABLES, full: true },
      { n: "budget", l: "Budget", ph: "e.g. $500" },
      { n: "timeline", l: "Campaign timeline", ph: "e.g. live by March 3, runs 2 weeks" },
      { n: "details", l: "Anything else?", t: "textarea", full: true },
    ] },
  ],
  performance: [
    { title: "You", fields: [
      { n: "name", l: "Your name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
    ] },
    { title: "The event", fields: [
      { n: "event", l: "Event name", req: true },
      { n: "date", l: "Event date", t: "date", req: true },
      { n: "venue", l: "Venue and location", req: true, ph: "Venue, city", full: true },
      { n: "duration", l: "Performance duration", req: true, ph: "e.g. 30-minute set" },
      { n: "audience", l: "Expected audience", t: "number", ph: "e.g. 300" },
    ] },
    { title: "The show", fields: [
      { n: "music", l: "Music requirements", t: "textarea", full: true, ph: "Songs you'd like, sound system, live band or backing tracks, soundcheck time..." },
      { n: "budget", l: "Budget", req: true, ph: "e.g. $800" },
      { n: "details", l: "Additional details", t: "textarea", full: true },
    ] },
  ],
  appearance: [
    { title: "You", fields: [
      { n: "name", l: "Your name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
    ] },
    { title: "The event", fields: [
      { n: "eventtype", l: "Event type", t: "select", opts: EVENT_TYPES, req: true },
      { n: "date", l: "Event date", t: "date", req: true },
      { n: "location", l: "Location", req: true, ph: "Venue, city" },
      { n: "audience", l: "Expected audience", t: "number", ph: "e.g. 150" },
    ] },
    { title: "The appearance", fields: [
      { n: "kind", l: "What type of appearance is requested?", t: "radio", opts: APPEARANCE_TYPES, req: true, full: true },
      { n: "time", l: "Expected time commitment", req: true, ph: "e.g. 2 hours" },
      { n: "budget", l: "Budget", req: true, ph: "e.g. $500" },
      { n: "details", l: "Additional details", t: "textarea", full: true },
    ] },
  ],
  promoAppearance: [
    { title: "You", fields: [
      { n: "brand", l: "Brand or organization name", req: true, ac: "organization" },
      { n: "contact", l: "Contact name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
    ] },
    { title: "The campaign", fields: [
      { n: "campaign", l: "Campaign description", t: "textarea", req: true, full: true, ph: "What you're promoting and what you want people to do..." },
      { n: "deliverables", l: "Requested deliverables (pick any)", t: "checks", opts: PROMO_DELIVERABLES, full: true },
      { n: "platforms", l: "Platforms involved (pick any)", t: "checks", opts: PLATFORMS, full: true },
    ] },
    { title: "Timing and budget", fields: [
      { n: "dates", l: "Campaign dates", req: true, ph: "e.g. March 3 to March 17" },
      { n: "budget", l: "Budget", req: true, ph: "e.g. $1,000" },
      { n: "details", l: "Additional details", t: "textarea", full: true },
    ] },
  ],
  feature: [
    { title: "You", fields: [
      { n: "artist", l: "Artist name", req: true, ac: "name" },
      { n: "email", l: "Email", t: "email", req: true, ac: "email" },
    ] },
    { title: "The song", fields: [
      { n: "song", l: "Song title", req: true },
      { n: "genre", l: "Genre", ph: "R&B, rap, house..." },
      { n: "demo", l: "Instrumental or demo link", t: "url", req: true, ph: "Google Drive, Dropbox, SoundCloud...", full: true },
    ] },
    { title: "Direction", fields: [
      { n: "direction", l: "Creative direction", t: "textarea", req: true, full: true, ph: "What the song is about, where my part goes, references..." },
      { n: "package", l: "Requested package", t: "select", opts: ["Song feature ($100)", "Song feature + social promotion ($250)"], req: true, full: true },
    ] },
  ],
};
const PACKAGE_FOR = { "song-feature": "Song feature ($100)", "feature-social": "Song feature + social promotion ($250)" };

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;
const priceLabel = (p) => (p == null ? "Request a quote" : `$${p}`);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const byKey = Object.fromEntries(SERVICES.map((s) => [s.key, s]));

/* ---------------- tile headline ---------------- */
document.querySelectorAll("[data-tiles]").forEach((line, w) => {
  line.innerHTML = line.dataset.tiles.split(" ").map((word, wi) => `<span class="tw">${[...word].map((c, i) => {
    const r = (((c.charCodeAt(0) * 13 + i * 29 + w * 7) % 11) - 5) * 0.9;
    return `<span class="tile${(i + w + wi) % 5 === 3 ? " tile--pink" : ""}" style="--r:${r}deg;--i:${w * 4 + i}">${esc(c)}</span>`;
  }).join("")}</span>`).join(" ");
});

/* ---------------- service cards ---------------- */
document.querySelectorAll(".svc-list").forEach((list) => {
  list.innerHTML = SERVICES.filter((s) => s.group === list.dataset.group).map((s, i) => `
    <button class="svc-btn" type="button" data-service="${s.key}" style="--tilt:${[-1.2, .8, -.6, 1.1, -.9, .6, -1][i % 7]}deg">
      <span class="svc-btn__icon" aria-hidden="true">${s.icon.length > 2 ? icon(s.icon) : s.icon}</span>
      <span class="svc-btn__text"><b>${esc(s.name)}</b><small>${esc(s.blurb)}</small></span>
      <span class="price-sticker${s.price == null ? " price-sticker--quote" : ""}">${priceLabel(s.price)}</span>
      <svg class="svc-btn__arrow" aria-hidden="true"><use href="#i-arrow"/></svg>
    </button>`).join("");
});

document.querySelectorAll(".perform-grid").forEach((grid) => {
  grid.innerHTML = SERVICES.filter((s) => s.group === "perform").map((s, i) => `
    <article class="pf" style="--tilt:${[-1, .8, -.6][i % 3]}deg">
      <p class="pf__num">${s.num}</p>
      <h4 class="pf__title">${esc(s.name)}</h4>
      <p class="pf__blurb">${esc(s.blurb)}</p>
      <ul class="pf__list">${s.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <span class="price-sticker price-sticker--quote">${priceLabel(s.price)}</span>
      <button class="btn btn--pink btn--block pf__go" type="button" data-service="${s.key}">Book this ${icon("arrow")}</button>
    </article>`).join("");
});

/* ---------------- questionnaire ---------------- */
const flowEl = $("#request"), form = $("#flow-form"), stage = $("#flow-stage");
let svc = null, steps = [], step = 0;

function fieldHTML(f) {
  const id = `f-${f.n}`, req = f.req ? " required" : "", star = f.req ? ' <em aria-hidden="true">*</em>' : "";
  const cls = `fld${f.full ? " full" : ""}`;
  if (f.t === "radio" || f.t === "checks") {
    const type = f.t === "radio" ? "radio" : "checkbox";
    return `<fieldset class="${cls} fld--chips"><legend>${esc(f.l)}${star}</legend><div class="chips-in">${f.opts.map((o, i) =>
      `<label class="ci"><input type="${type}" name="${f.n}" value="${esc(o)}"${type === "radio" && i === 0 ? req : ""}> ${esc(o)}</label>`).join("")}</div></fieldset>`;
  }
  let input;
  if (f.t === "textarea") input = `<textarea id="${id}" name="${f.n}" rows="3"${req} placeholder="${esc(f.ph || "")}"></textarea>`;
  else if (f.t === "select") input = `<select id="${id}" name="${f.n}"${req}><option value="">Choose one</option>${f.opts.map((o) => `<option>${esc(o)}</option>`).join("")}</select>`;
  else input = `<input id="${id}" name="${f.n}" type="${f.t || "text"}"${req}${f.ac ? ` autocomplete="${f.ac}"` : ""}${f.ph ? ` placeholder="${esc(f.ph)}"` : ""}${f.t === "number" ? ' min="0" inputmode="numeric"' : ""}>`;
  return `<label class="${cls}" for="${id}">${esc(f.l)}${star}${input}</label>`;
}

function openService(key, { scroll = true } = {}) {
  svc = byKey[key];
  if (!svc) return;
  steps = [...FLOWS[svc.flow], { title: "Review", review: true }];
  $("#flow-title").textContent = svc.name;
  $("#flow-price").textContent = priceLabel(svc.price);
  $("#flow-price").classList.toggle("price-sticker--quote", svc.price == null);
  $("#flow-steps").innerHTML = steps.map((s, i) => `<li><span>${i + 1}</span> ${esc(s.title)}</li>`).join("");
  stage.innerHTML = steps.map((s, i) => `<fieldset class="flow__step" data-step="${i}" hidden><legend>${esc(s.title)}</legend>${s.review ? '<div class="review full" id="review"></div>' : s.fields.map(fieldHTML).join("")}</fieldset>`).join("");
  // pre-fill from the chosen service
  if (svc.platform) { const r = form.querySelector(`input[name="platform"][value="${svc.platform}"]`); if (r) r.checked = true; }
  else { const r = form.querySelector('input[name="platform"][value="TikTok + Instagram"]'); if (r) r.checked = true; }
  if (PACKAGE_FOR[svc.key] && form.elements.package) form.elements.package.value = PACKAGE_FOR[svc.key];
  $("#flow-done").hidden = true; form.hidden = false;
  document.querySelectorAll(".svc-btn, .pf").forEach((b) => b.classList.toggle("is-picked", (b.dataset.service || b.querySelector("[data-service]")?.dataset.service) === key));
  flowEl.hidden = false;
  showStep(0, 1);
  const url = new URL(location.href); url.searchParams.set("service", key); url.hash = "request";
  history.replaceState(null, "", url);
  if (scroll) {
    flowEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    setTimeout(() => { const first = stage.querySelector('.flow__step:not([hidden]) input, .flow__step:not([hidden]) textarea'); if (first) first.focus({ preventScroll: true }); }, reduceMotion ? 0 : 550);
  }
}

function setMsg(t, kind) { const m = $("#flow-msg"); m.textContent = t; m.className = `form-msg${kind ? " " + kind : ""}`; }
function showStep(n, dir) {
  step = n;
  stage.querySelectorAll(".flow__step").forEach((s, i) => {
    s.hidden = i !== n;
    if (i === n && !reduceMotion) { s.classList.remove("in-fwd", "in-back"); void s.offsetWidth; s.classList.add(dir < 0 ? "in-back" : "in-fwd"); }
  });
  $("#flow-steps").querySelectorAll("li").forEach((li, i) => { li.classList.toggle("on", i <= n); li.toggleAttribute("aria-current", i === n); });
  $("#flow-bar").style.width = `${((n + 1) / steps.length) * 100}%`;
  $("#flow-back").style.visibility = n ? "visible" : "hidden";
  $("#flow-next").hidden = n === steps.length - 1;
  $("#flow-send").hidden = n !== steps.length - 1;
  setMsg("");
  if (steps[n].review) buildReview();
}

function collect() {
  const fd = new FormData(form), out = [["Service", svc.name], ["Price", priceLabel(svc.price)]];
  steps.forEach((s) => (s.fields || []).forEach((f) => {
    const v = f.t === "checks" ? fd.getAll(f.n).join(", ") : String(fd.get(f.n) || "").trim();
    if (v) out.push([f.l.replace(/ \(.*\)$/, ""), v]);
  }));
  return out;
}
const emailOf = () => String(new FormData(form).get("email") || "").trim();
function buildReview() {
  $("#review").innerHTML = `<dl>${collect().map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    <p class="hint">Look it over, then send. Prices are estimates until Kenny confirms. No set number of views or engagement is promised, and sponsored content is disclosed as an ad.</p>`;
}
function stepValid() {
  const cur = stage.querySelector(`.flow__step[data-step="${step}"]`);
  const bad = [...cur.querySelectorAll("input,select,textarea")].find((el) => !el.checkValidity());
  if (!bad) return true;
  setMsg("Fill in the highlighted field first.", "err");
  bad.reportValidity();
  return false;
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-service]");
  if (b) openService(b.dataset.service);
});
$("#flow-next").addEventListener("click", () => { if (stepValid()) showStep(step + 1, 1); });
$("#flow-back").addEventListener("click", () => showStep(Math.max(0, step - 1), -1));
$("#flow-change").addEventListener("click", () => {
  const grp = svc ? svc.group : "promo";
  flowEl.hidden = true;
  document.querySelectorAll(".svc-btn, .pf").forEach((b) => b.classList.remove("is-picked"));
  history.replaceState(null, "", location.pathname);
  $(grp === "promo" ? "#promo" : grp === "perform" ? "#perform" : "#talent").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
});
$("#done-again").addEventListener("click", () => $("#flow-change").click());

function mailtoFor(rows) {
  const body = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`${svc.name} request`)}&body=${encodeURIComponent(body)}`;
}
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rows = collect(), email = emailOf(), send = $("#flow-send");
  const done = () => {
    $("#done-email").textContent = email || "your email";
    form.hidden = true; $("#flow-done").hidden = false;
    $("#flow-steps").querySelectorAll("li").forEach((li) => li.classList.add("on"));
    $("#flow-bar").style.width = "100%";
    $("#flow-done").focus();
  };
  if (form.elements._honey.value) return done(); // bots fill hidden fields
  send.disabled = true; setMsg("Sending...");
  try {
    const who = new FormData(form).get("artist") || new FormData(form).get("brand") || new FormData(form).get("name") || new FormData(form).get("contact") || "";
    const payload = { _subject: `${svc.name} request${who ? ` from ${who}` : ""}`, _template: "table", _captcha: "false", _replyto: email };
    rows.forEach(([k, v]) => (payload[k] = v));
    const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message || `HTTP ${r.status}`);
    done();
  } catch (err) {
    const m = $("#flow-msg");
    m.className = "form-msg err";
    m.innerHTML = `That didn't go through. <a href="${mailtoFor(rows)}">Email it instead</a> or <button class="link-btn" type="button" id="copy-email">copy Kenny's email</button>.`;
    $("#copy-email").addEventListener("click", async (ev) => {
      try { await navigator.clipboard.writeText(BOOKING_EMAIL); ev.target.textContent = "copied!"; } catch (_) { ev.target.textContent = BOOKING_EMAIL; }
    });
  } finally { send.disabled = false; }
});

/* ---------------- deep links: ?service=key, #talent, #perform ---------------- */
const asked = new URLSearchParams(location.search).get("service");
const wanted = ALIASES[asked] || asked;
if (wanted && byKey[wanted]) openService(wanted, { scroll: false }), requestAnimationFrame(() => flowEl.scrollIntoView({ block: "start" }));

/* ---------------- mobile menu ---------------- */
const burger = $(".nav__burger"), menu = $("#mobile-menu");
function setMenu(open) { burger.setAttribute("aria-expanded", String(open)); menu.hidden = !open; document.body.classList.toggle("menu-open", open); }
burger.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

$("#year").textContent = new Date().getFullYear();
