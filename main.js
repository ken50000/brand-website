/* ============================================================
   ITS KENNY MOSS: site config
   Edit these lists to add new releases. Everything is pulled
   from Kenny's Spotify artist profile:
   https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz
   ============================================================ */

// Where requests are delivered. The form posts to FormSubmit (formsubmit.co),
// which emails each request to BOOKING_EMAIL. The very first request triggers a
// one-time "Activate form" email from FormSubmit: click it once and every request
// after that arrives normally. After activating, FormSubmit also gives you a random
// alias you can paste in place of the address below so it isn't in the page source.
const BOOKING_EMAIL = "campbellkennedy09@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${BOOKING_EMAIL}`;

const SPOTIFY_ARTIST = "https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz";
const cover = (hash) => `https://i.scdn.co/image/ab67616d0000b273${hash}`;

// Newest first. type: "Single" | "EP" | "Album"
const RELEASES = [
  { title: "EATAH", id: "2y06dtrwUxd6G9PGmNswZj", type: "Single", year: 2026, img: cover("75d8bdf548b91e92bbd27136"), latest: true },
  { title: "Mi amour", id: "1Agy12O8A5NWHb1aukYTzO", type: "Single", year: 2026, img: cover("a48e4066a53b75eaa0e7c632") },
  { title: "2:22 A.M", id: "6RZbnat6juf5fuHXOUKXUI", type: "EP", year: 2026, img: cover("2131136e123e23d707da6f53") },
  { title: "HURL", id: "0t1QcZE8s1hxCMlqGto8Q0", type: "Single", year: 2026, img: cover("e20005e76672b714a49eb9ee") },
  { title: "MEET ME IN DA CLUB", id: "2L46O7tJsLEtMtTA4dsmDV", type: "EP", year: 2025, img: cover("5967acc524a0e2916a1f9e01") },
];

const TRACKS = [
  { title: "will u be?", id: "0kS2nZtfCtQ0NLiZzR6ZSn", from: "Mi amour", len: "2:38" },
  { title: "EATAH", id: "6bxffmU78tBufHqYpRSQtm", from: "EATAH", len: "2:56" },
  { title: "I choose you (with GVN)", id: "1bfQHqYJVKk9oGDmVtNUTT", from: "Mi amour", len: "3:04" },
  { title: "Stay awhile", id: "6nzFaDooCuDRD8TmP3LuJp", from: "2:22 A.M", len: "2:58" },
  { title: "Coulda been", id: "1PW43L1dM3CBzPyrQ5pL1S", from: "2:22 A.M", len: "3:40", explicit: true },
  { title: "HURL", id: "0JCQ42WgE0L6kvz1BZo2JB", from: "HURL", len: "1:37", explicit: true },
];

/* ---------------- helpers ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;

/* ---------------- Spotify player ---------------- */
const player = $("#spotify-player");
function play(kind, id, title, meta, img) {
  player.src = `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`;
  player.title = `Spotify player: ${title} by Kenny Moss`;
  $("#now-title").textContent = title;
  $("#now-meta").textContent = meta;
  if (img) { $("#now-cover").src = img; $("#now-cover").alt = `${title} cover art`; }
  document.querySelectorAll("[data-playing]").forEach((el) => el.removeAttribute("data-playing"));
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) card.setAttribute("data-playing", "");
  $(".music__player").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("#disco").innerHTML = RELEASES.map((r, i) => `
  <article class="rel" data-id="${r.id}" style="--tilt:${[-3, 2, -1.5, 3, -2][i % 5]}deg" ${r.latest ? "data-playing" : ""}>
    <button class="rel__art" type="button" aria-label="Play ${esc(r.title)}">
      <img src="${r.img}" alt="${esc(r.title)} cover art" loading="lazy">
      <span class="rel__play" aria-hidden="true">▶</span>
      ${r.latest ? '<span class="rel__new">NEW</span>' : ""}
    </button>
    <div class="rel__info">
      <h4>${esc(r.title)}</h4>
      <p>${r.type} · ${r.year}</p>
      <a href="https://open.spotify.com/album/${r.id}" target="_blank" rel="noopener">Stream ${icon("arrow")}</a>
    </div>
  </article>`).join("");

$("#disco").addEventListener("click", (e) => {
  const btn = e.target.closest(".rel__art");
  if (!btn) return;
  const r = RELEASES.find((x) => x.id === btn.closest(".rel").dataset.id);
  play("album", r.id, r.title, `${r.type} · ${r.year}`, r.img);
});

$("#tracks").innerHTML = TRACKS.map((t, i) => `
  <li class="trk" data-id="${t.id}">
    <span class="trk__n">${String(i + 1).padStart(2, "0")}</span>
    <button class="trk__play" type="button" aria-label="Play ${esc(t.title)}">▶</button>
    <span class="trk__t">${esc(t.title)}${t.explicit ? ' <b class="e" title="Explicit">E</b>' : ""}<small>${esc(t.from)}</small></span>
    <span class="trk__len">${t.len}</span>
    <a class="trk__link" href="https://open.spotify.com/track/${t.id}" target="_blank" rel="noopener" aria-label="Open ${esc(t.title)} on Spotify">${icon("spotify")}</a>
  </li>`).join("");

$("#tracks").addEventListener("click", (e) => {
  const btn = e.target.closest(".trk__play");
  if (!btn) return;
  const t = TRACKS.find((x) => x.id === btn.closest(".trk").dataset.id);
  const rel = RELEASES.find((r) => r.title === t.from);
  play("track", t.id, t.title, `from ${t.from}`, rel && rel.img);
});

/* ---------------- Instagram live feed (load on open) ---------------- */
const igDetails = $(".ig-live");
igDetails.addEventListener("toggle", () => {
  const f = igDetails.querySelector("iframe");
  if (igDetails.open && !f.src) f.src = f.dataset.src;
});

/* ---------------- mobile menu ---------------- */
const burger = $(".nav__burger");
const menu = $("#mobile-menu");
function setMenu(open) {
  burger.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
}
burger.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

/* ================================================================
   VIRAL REACH: real public numbers, copied from TikTok on STATS_AS_OF.
   Update these by hand. Don't estimate: only use numbers shown on the platform.
   ================================================================ */
const STATS_AS_OF = "December 17, 2026";

// Profile-level numbers (followers are people, likes/views are interactions)
const PROFILE_STATS = [
  { n: 5.7, suffix: "M", label: "TikTok likes", note: "all-time, whole profile" },
  { n: 18.9, suffix: "K", label: "TikTok followers" },
  { n: 11.2, suffix: "K", label: "Instagram followers" },
];

// Top TikToks. views/likes/comments/saves/shares exactly as TikTok displays them.
// Leave shares as null when it isn't shown publicly.
// Each video's still lives at assets/img/tt-<id>.jpg (a frame grabbed from the public video).
const TT_HITS = [
  { id: "7143041625780997419", views: 3.9, vs: "M", likes: "940.3K", comments: "5,034", saves: "44.4K", shares: null, caption: "#fyp", type: "Viral clip", date: "Sep 2022" },
  { id: "7249503579554303275", views: 2.8, vs: "M", likes: "692.3K", comments: "4,549", saves: "58.7K", shares: null, caption: "Mans on the drums not playin wit yall #radioheadcreep", type: "Music moment", date: "Jun 2023" },
  { id: "7354414764136631594", views: 2.3, vs: "M", likes: "510.3K", comments: "1,222", saves: "34.2K", shares: null, caption: "Like damn yall was cool ash this whole time? Sick bout it", type: "Relatable skit", date: "Apr 2024" },
  { id: "7332912440952311086", views: 920.9, vs: "K", likes: "227.2K", comments: "1,628", saves: "23.3K", shares: null, caption: "Thats why its live, love, skilla baby! 🌟", type: "Lip-sync / dance", date: "Feb 2024" },
  { id: "7547076344090316046", views: 314.3, vs: "K", likes: "58.7K", comments: "376", saves: "3,962", shares: "2,471", caption: "Burn so bad 😭😭😭 #locs", type: "Loc content", date: "Sep 2025" },
];

// Top Instagram Reels. Add entries like:
// { url: "https://www.instagram.com/reel/XXXX/", views: 1.2, vs: "M", likes: "50K", comments: "300", shares: null, caption: "...", type: "..." }
const IG_HITS = [];

// Music promotion packages. price: number, or null to show "Request a quote".
const PACKAGES = [
  { key: "feature", name: "Song Feature", price: 100, items: ["A musical feature on your song", "Creative collaboration", "Feature delivered as agreed"] },
  { key: "feature-social", name: "Song Feature + Social Promotion", price: 250, hot: true, items: ["A musical feature on your song", "A promo video or content featuring your song", "Promotion through my social media", "Exposure to my audience"] },
  { key: "placement", name: "Viral Music Placement", price: null, items: ["TikTok content featuring your song", "Instagram Reel featuring your song", "Creative video concepts built around your music", "Music content or a mashup using your track", "Cross-platform campaigns"], note: "You choose the platforms and deliverables." },
];

const CONTENT_TYPES = ["Soundtrack to a TikTok", "Comedy / skit", "Concept built around the song", "Mashup", "Instagram Reel", "Dance / lip-sync", "Something custom"];

// "Imagine your song here": real organic videos and how a song could fit.
const IMAGINE = [
  { id: "7249503579554303275", how: "Music-first moments like this one are made for a new track. Your song could be the groove the whole video rides on." },
  { id: "7354414764136631594", how: "Short relatable skits live on their audio. Your hook could be the punchline sound people remember and reuse." },
  { id: "7332912440952311086", how: "Lip-sync and dance clips put the song front and center. Your chorus could be the part everyone mouths along to." },
  { id: "7547076344090316046", how: "Lifestyle and loc content pairs with a vibe track. Your song could set the mood in the background of a day-in-the-life." },
];

/* ---------------- render: reach ---------------- */
const fmtCount = (n, s) => n + s;
$("#stats-asof").textContent = `Numbers are public counts shown on TikTok and Instagram as of ${STATS_AS_OF}. Views count plays, not unique people.`;
$("#reach-stats").innerHTML = PROFILE_STATS.map((s) => `
  <li><span class="count" data-to="${s.n}" data-suffix="${s.suffix}">${s.n}${s.suffix}</span><b>${esc(s.label)}</b>${s.note ? `<small>${esc(s.note)}</small>` : ""}</li>`).join("");

const ttUrl = (id) => `https://www.tiktok.com/@itskennymoss/video/${id}`;
const ttThumb = (id) => `<img class="thumb" src="assets/img/tt-${id}.jpg" alt="" loading="lazy" decoding="async" onerror="this.remove()">`;
const tilt = (i) => [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][i % 6];
$("#tt-hits").innerHTML = TT_HITS.map((v, i) => `
  <article class="poster" style="--tilt:${tilt(i)}deg">
    <button class="poster__play" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
      ${ttThumb(v.id)}
      <span class="poster__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span><em>views</em></span>
      <span class="poster__btn" aria-hidden="true">▶</span>
      <span class="poster__type">${esc(v.type)}</span>
    </button>
    <p class="poster__cap">“${esc(v.caption)}”</p>
    <ul class="poster__meta">
      <li><b>${v.likes}</b> likes</li><li><b>${v.comments}</b> comments</li>
      <li><b>${v.saves}</b> saves</li>${v.shares ? `<li><b>${v.shares}</b> shares</li>` : ""}
    </ul>
    <a class="poster__link" href="${ttUrl(v.id)}" target="_blank" rel="noopener">Original on TikTok · ${esc(v.date)} ${icon("arrow")}</a>
  </article>`).join("");

if (IG_HITS.length) {
  $("#ig-hits").innerHTML = IG_HITS.map((v, i) => `
    <article class="poster poster--ig" style="--tilt:${tilt(i + 1)}deg">
      <a class="poster__play" href="${v.url}" target="_blank" rel="noopener" aria-label="Watch on Instagram: ${esc(v.caption)}">
        <span class="poster__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span><em>plays</em></span>
        <span class="poster__btn" aria-hidden="true">▶</span>
        <span class="poster__type">${esc(v.type || "Reel")}</span>
      </a>
      <p class="poster__cap">“${esc(v.caption)}”</p>
      <ul class="poster__meta"><li><b>${v.likes}</b> likes</li><li><b>${v.comments}</b> comments</li>${v.shares ? `<li><b>${v.shares}</b> shares</li>` : ""}</ul>
      <a class="poster__link" href="${v.url}" target="_blank" rel="noopener">Original Reel ${icon("arrow")}</a>
    </article>`).join("");
} else {
  $("#ig-hits").innerHTML = `
    <a class="poster poster--ig poster--wide" href="https://www.instagram.com/itskennymoss" target="_blank" rel="noopener">
      <span class="poster__views"><span class="count" data-to="11.2" data-suffix="K">11.2K</span><em>followers</em></span>
      <span class="poster__cap">Reels, fits and photos on Instagram. Tap to see the latest.</span>
    </a>`;
}

/* count-up animation */
function countUp(el) {
  const to = parseFloat(el.dataset.to), suf = el.dataset.suffix || "";
  const dec = to % 1 ? 1 : 0;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const t0 = performance.now(), dur = 1400;
  const tick = (t) => {
    const p = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
    el.textContent = (to * e).toFixed(dec) + suf;
    if (p < 1) requestAnimationFrame(tick); else el.textContent = (dec ? to.toFixed(1) : Math.round(to)) + suf;
  };
  requestAnimationFrame(tick);
}
const countIO = "IntersectionObserver" in window && new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) { countUp(en.target); countIO.unobserve(en.target); } });
}, { threshold: 0.6 });
if (countIO) document.querySelectorAll(".count").forEach((el) => countIO.observe(el));

/* video modal */
const vm = $("#vm");
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-video]");
  if (!b) return;
  const id = b.dataset.video;
  $("#vm-frame").src = `https://www.tiktok.com/player/v1/${id}?autoplay=1&description=1&music_info=1&rel=0`;
  $("#vm-link").href = ttUrl(id);
  vm.showModal ? vm.showModal() : vm.setAttribute("open", "");
});
vm.addEventListener("close", () => { $("#vm-frame").src = "about:blank"; });

/* ---------------- render: promo ---------------- */
$(".wave").innerHTML = Array.from({ length: 64 }, (_, i) => `<i style="--d:${(i * 0.07) % 1.3}s;--h:${30 + ((i * 37) % 70)}%"></i>`).join("");

const priceLabel = (p) => (p == null ? "Request a quote" : `$${p}`);
$("#packages").innerHTML = PACKAGES.map((p, i) => `
  <article class="pk ${p.hot ? "pk--hot" : ""}">
    ${p.hot ? '<span class="pk__flag">feature + promo</span>' : ""}
    <span class="pk__num">Package 0${i + 1}</span>
    <h4>${esc(p.name)}</h4>
    <p class="pk__price">${priceLabel(p.price)}</p>
    <ul>${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    ${p.note ? `<p class="pk__note">${esc(p.note)}</p>` : ""}
    <button class="btn ${p.hot ? "btn--black" : "btn--pink"} btn--block" type="button" data-need="${p.key}">${p.price == null ? "Request a quote" : "Promote my music"} ${icon("arrow")}</button>
  </article>`).join("");

const byId = Object.fromEntries(TT_HITS.map((v) => [v.id, v]));
$("#imagine").innerHTML = IMAGINE.map((x, i) => {
  const v = byId[x.id];
  return `
  <article class="im" style="--tilt:${tilt(i + 2)}deg">
    <button class="im__vid" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
      ${ttThumb(v.id)}
      <span class="im__slot">YOUR SONG HERE</span>
      <span class="poster__btn" aria-hidden="true">▶</span>
    </button>
    <div class="im__body">
      <p class="im__tags"><span>TikTok</span><span>${esc(v.type)}</span><span class="org">Organic, not sponsored</span></p>
      <p class="im__views"><span class="count" data-to="${v.views}" data-suffix="${v.vs}">${fmtCount(v.views, v.vs)}</span> views</p>
      <p>${esc(x.how)}</p>
    </div>
  </article>`;
}).join("");
if (countIO) document.querySelectorAll("#imagine .count").forEach((el) => countIO.observe(el));

/* ---------------- request form: one intake for every offer ---------------- */
// groups decide which detail fields show for each choice
const NEEDS = [
  ...PACKAGES.map((p) => ({ key: p.key, label: p.name, price: priceLabel(p.price), groups: p.key === "feature" ? ["music"] : ["music", "promo", "music-promo"] })),
  { key: "brand", label: "Brand or product promo", price: "Request a quote", groups: ["brand", "promo"] },
  { key: "other", label: "Something else", price: "", groups: ["other"] },
];
const intake = $("#intake");
$("#needs").innerHTML = NEEDS.map((n, i) => `
  <label class="need"><input type="radio" name="need" value="${n.key}" ${i ? "" : "required"}>
    <span><b>${esc(n.label)}</b>${n.price ? `<small>${esc(n.price)}</small>` : ""}</span></label>`).join("");
$("#types").innerHTML = CONTENT_TYPES.map((t) => `<label class="ci"><input type="checkbox" name="types" value="${esc(t)}"> ${esc(t)}</label>`).join("");

const iSteps = [...intake.querySelectorAll(".intake__step")];
let iStep = 0;
const currentNeed = () => NEEDS.find((n) => n.key === (intake.elements.need.value || ""));
function applyNeed() {
  const n = currentNeed(), groups = n ? n.groups : [];
  intake.querySelectorAll("[data-need]").forEach((el) => {
    const on = el.dataset.need.split(" ").some((g) => groups.includes(g));
    el.hidden = !on;
    el.querySelectorAll("input,select,textarea").forEach((f) => (f.disabled = !on));
  });
}
intake.addEventListener("change", (e) => { if (e.target.name === "need") applyNeed(); });

function setMsg(text, kind) { const m = $("#intake-msg"); m.textContent = text; m.className = `form-msg ${kind || ""}`; }
function showStep(n) {
  iStep = n;
  iSteps.forEach((s, i) => (s.hidden = i !== n));
  intake.querySelectorAll(".intake__steps li").forEach((li, i) => li.classList.toggle("on", i <= n));
  $("#intake-back").style.visibility = n ? "visible" : "hidden";
  $("#intake-next").hidden = n === iSteps.length - 1;
  $("#intake-send").hidden = n !== iSteps.length - 1;
  setMsg("");
  if (n === iSteps.length - 1) buildReview();
}
const LABELS = { need: "Request", estimate: "Estimated price", name: "Name", email: "Email", song: "Song", artist: "Artist", link: "Streaming link", genre: "Genre", release: "Release date", platform: "Platform", types: "Content type", brand: "Brand / product", brandlink: "Brand link", topic: "About", when: "Target date", budget: "Budget", vision: "Vision", assets: "Files / assets", extra: "Other info" };
function intakeData() {
  const fd = new FormData(intake), d = {};
  for (const k of Object.keys(LABELS)) {
    const v = k === "types" ? fd.getAll("types").join(", ") : (fd.get(k) || "");
    if (String(v).trim()) d[k] = String(v).trim();
  }
  const n = currentNeed();
  if (n) { d.need = n.label; if (n.price) d.estimate = n.price; }
  return d;
}
function buildReview() {
  const d = intakeData();
  $("#review").innerHTML = `<dl>${Object.entries(d).map(([k, v]) => `<dt>${LABELS[k]}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
    <p class="hint">Prices are estimates until Kenny confirms. No set number of views or engagement is promised. Sponsored content is disclosed as an ad.</p>`;
}
function stepValid() {
  const bad = [...iSteps[iStep].querySelectorAll("input,select,textarea")].find((el) => !el.disabled && !el.checkValidity());
  if (!bad) return true;
  setMsg(bad.name === "need" ? "Pick what you need first." : "Fill in the highlighted field first.", "err");
  bad.reportValidity();
  return false;
}
$("#intake-next").addEventListener("click", () => { if (stepValid()) showStep(iStep + 1); });
$("#intake-back").addEventListener("click", () => showStep(Math.max(0, iStep - 1)));

// any [data-need] button on the page jumps to the form with that choice made
function startRequest(key) {
  const r = key && intake.querySelector(`input[name="need"][value="${key}"]`);
  if (r) r.checked = true;
  applyNeed();
  $("#sent").hidden = true; intake.hidden = false;
  showStep(0);
  $("#book").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  setTimeout(() => (r ? intake.elements.name : intake.querySelector('input[name="need"]')).focus({ preventScroll: true }), 500);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-need]");
  if (b) { e.preventDefault(); startRequest(b.dataset.need); }
  const c = e.target.closest("[data-close]");
  if (c) c.closest("dialog").close();
});
vm.addEventListener("click", (e) => { if (e.target === vm) vm.close(); });

function mailtoFor(d) {
  const body = Object.entries(d).map(([k, v]) => `${LABELS[k]}: ${v}`).join("\n");
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(`${d.need || "Request"} from ${d.name || ""}`)}&body=${encodeURIComponent(body)}`;
}
intake.addEventListener("submit", async (e) => {
  e.preventDefault();
  const d = intakeData(), send = $("#intake-send");
  const done = () => {
    $("#sent-email").textContent = d.email || "your email";
    intake.hidden = true; $("#sent").hidden = false; $("#sent").focus();
  };
  if (intake.elements._honey.value) return done(); // bots fill hidden fields
  send.disabled = true; setMsg("Sending...");
  try {
    const payload = { _subject: `${d.need} request from ${d.name}`, _template: "table", _captcha: "false", _replyto: d.email };
    for (const [k, v] of Object.entries(d)) payload[LABELS[k]] = v;
    const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) !== "true") throw new Error(j.message || `HTTP ${r.status}`);
    done();
  } catch (err) {
    const m = $("#intake-msg");
    m.className = "form-msg err";
    m.innerHTML = `That didn't go through. <a href="${mailtoFor(d)}">Email it instead</a> or <button class="link-btn" type="button" id="copy-email">copy Kenny's email</button>.`;
    $("#copy-email").addEventListener("click", async (ev) => {
      try { await navigator.clipboard.writeText(BOOKING_EMAIL); ev.target.textContent = "copied!"; } catch (_) { ev.target.textContent = BOOKING_EMAIL; }
    });
  } finally { send.disabled = false; }
});
$("#sent-again").addEventListener("click", () => { intake.reset(); applyNeed(); $("#sent").hidden = true; intake.hidden = false; showStep(0); });
applyNeed();
showStep(0);
if (location.hash === "#promote-my-music") startRequest("feature-social");

/* ---------------- mobile "Work with Kenny" bar ---------------- */
const mbar = $("#mbar");
if ("IntersectionObserver" in window) {
  const seen = new Set();
  const barIO = new IntersectionObserver((ents) => {
    ents.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
    mbar.classList.toggle("show", seen.size === 0);
  });
  [$(".hero__ctas"), $("#book"), $(".footer")].forEach((el) => barIO.observe(el));
}

/* ---------------- ransom-note headlines ---------------- */
document.querySelectorAll(".ransom[data-ransom]").forEach((h) => {
  const words = h.dataset.ransom.split(" ");
  h.setAttribute("aria-label", h.dataset.ransom);
  h.innerHTML = words.map((w) => `<span class="rw" aria-hidden="true">${[...w].map((c, i) => `<span class="rl" style="--r:${((c.charCodeAt(0) * 7 + i * 13) % 11) - 5}deg">${esc(c)}</span>`).join("")}</span>`).join(" ");
});

/* ---------------- reveal on scroll ---------------- */
const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".section__head, .card, .rel, .tt, .ig, .trk, .fs, .poster, .pk, .im, .formats li").forEach((el) => {
  el.classList.add("reveal");
  io ? io.observe(el) : el.classList.add("in");
});

$("#year").textContent = new Date().getFullYear();
