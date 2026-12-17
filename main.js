/* ============================================================
   ITS KENNY MOSS: site config
   Edit these lists to add new releases. Everything is pulled
   from Kenny's Spotify artist profile:
   https://open.spotify.com/artist/19pX79hvvGg3JTFmDEccfz
   ============================================================ */

// Where booking requests are emailed. Set to "" and the form
// will copy the request and open Instagram so people can DM it instead.
const BOOKING_EMAIL = "campbellkennedy09@gmail.com";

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

/* ---------------- service buttons preselect booking type ---------------- */
document.querySelectorAll("[data-type]").forEach((a) =>
  a.addEventListener("click", () => { $("#book-type").value = a.dataset.type; })
);

/* ---------------- booking form ---------------- */
$("#book-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = e.target;
  const msg = $("#form-msg");
  if (!f.checkValidity()) {
    msg.textContent = "Add your name, a valid email and a few details first.";
    msg.className = "form-msg full err";
    f.reportValidity();
    return;
  }
  const d = Object.fromEntries(new FormData(f));
  const subject = `${d.type} request from ${d.name}`;
  const body = [
    `Name: ${d.name}`, `Email: ${d.email}`, `Type: ${d.type}`,
    d.date ? `Date: ${d.date}` : "", d.budget ? `Budget: ${d.budget}` : "",
    "", d.details,
  ].filter((l, i) => l !== "" || i === 5).join("\n");

  if (BOOKING_EMAIL) {
    window.location.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent = "Your email app should open with the request ready. Hit send!";
    msg.className = "form-msg full ok";
  } else {
    try { await navigator.clipboard.writeText(`${subject}\n\n${body}`); } catch (_) {}
    msg.textContent = "Request copied! Paste it into a DM to @itskennymoss on Instagram (opening now).";
    msg.className = "form-msg full ok";
    window.open("https://ig.me/m/itskennymoss", "_blank", "noopener");
  }
});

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
  { key: "placement", name: "Viral Music Placement", price: null, items: ["TikTok content featuring your song", "Instagram Reel featuring your song", "Creative video concepts built around your music", "DJ or music content using your track", "Cross-platform campaigns"], note: "You choose the platforms and deliverables." },
];

const CONTENT_TYPES = ["Soundtrack to a TikTok", "Comedy / skit", "Concept built around the song", "DJ mashup", "Instagram Reel", "Dance / lip-sync", "Something custom"];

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
const tilt = (i) => [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2][i % 6];
$("#tt-hits").innerHTML = TT_HITS.map((v, i) => `
  <article class="poster" style="--tilt:${tilt(i)}deg">
    <button class="poster__play" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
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
    const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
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
    <button class="btn ${p.hot ? "btn--black" : "btn--pink"} btn--block" type="button" data-promote="${p.key}">${p.price == null ? "Request a quote" : "Promote my music"} ${icon("arrow")}</button>
  </article>`).join("");

const byId = Object.fromEntries(TT_HITS.map((v) => [v.id, v]));
$("#imagine").innerHTML = IMAGINE.map((x, i) => {
  const v = byId[x.id];
  return `
  <article class="im" style="--tilt:${tilt(i + 2)}deg">
    <button class="im__vid" type="button" data-video="${v.id}" aria-label="Watch: ${esc(v.caption)}">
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

/* ---------------- promote-my-music questionnaire ---------------- */
const pm = $("#pm"), pmForm = $("#pm-form");
$("#pm-package").innerHTML = PACKAGES.map((p, i) => `<option value="${p.key}">Package 0${i + 1}: ${esc(p.name)} (${priceLabel(p.price)})</option>`).join("") + '<option value="unsure">Not sure yet, help me choose</option>';
$("#pm-types").innerHTML = CONTENT_TYPES.map((t) => `<label class="ci"><input type="checkbox" name="types" value="${esc(t)}"> ${esc(t)}</label>`).join("");
let step = 0;
const steps = [...pmForm.querySelectorAll(".pm__step")];
function showStep(n) {
  step = n;
  steps.forEach((s, i) => (s.hidden = i !== n));
  pmForm.querySelectorAll(".pm__steps li").forEach((li, i) => li.classList.toggle("on", i <= n));
  $("#pm-back").style.visibility = n ? "visible" : "hidden";
  $("#pm-next").hidden = n === steps.length - 1;
  $("#pm-send").hidden = n !== steps.length - 1;
  $("#pm-msg").textContent = "";
  if (n === steps.length - 1) buildReview();
  pmForm.scrollTop = 0;
}
function pmData() {
  const fd = new FormData(pmForm), d = Object.fromEntries(fd);
  d.types = fd.getAll("types").join(", ");
  const pk = PACKAGES.find((p) => p.key === d.package);
  d.packageName = pk ? pk.name : "Not sure yet";
  d.estimate = pk ? priceLabel(pk.price) : "To be discussed";
  return d;
}
const REVIEW = [["packageName", "Service"], ["estimate", "Estimated price"], ["artist", "Artist"], ["email", "Email"], ["song", "Song"], ["link", "Streaming link"], ["genre", "Genre"], ["release", "Release date"], ["platform", "Platform"], ["types", "Content type"], ["goals", "Goals"], ["audience", "Target audience"], ["when", "Campaign date"], ["budget", "Budget"], ["vision", "Video vision"], ["assets", "Files / assets"], ["extra", "Other info"]];
function buildReview() {
  const d = pmData();
  $("#pm-review").innerHTML = `<dl>${REVIEW.filter(([k]) => d[k]).map(([k, l]) => `<dt>${l}</dt><dd>${esc(d[k])}</dd>`).join("")}</dl>
    <p class="hint">Prices are estimates until Kenny confirms. No set number of views or engagement is promised. Sponsored content is disclosed as an ad.</p>`;
}
function stepValid() {
  const bad = [...steps[step].querySelectorAll("input,select,textarea")].find((el) => !el.checkValidity());
  if (bad) { $("#pm-msg").textContent = "Fill in the required fields first."; $("#pm-msg").className = "form-msg err"; bad.reportValidity(); return false; }
  return true;
}
function openPM(key) {
  if (key) $("#pm-package").value = key;
  showStep(0);
  pm.showModal ? pm.showModal() : pm.setAttribute("open", "");
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-promote]");
  if (b) { e.preventDefault(); openPM(b.dataset.promote); }
  const c = e.target.closest("[data-close]");
  if (c) c.closest("dialog").close();
});
[pm, vm].forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
$("#pm-next").addEventListener("click", () => { if (stepValid()) showStep(step + 1); });
$("#pm-back").addEventListener("click", () => showStep(Math.max(0, step - 1)));
pmForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = pmData();
  const body = REVIEW.filter(([k]) => d[k]).map(([k, l]) => `${l}: ${d[k]}`).join("\n");
  const subject = `Music promo request: ${d.song} by ${d.artist}`;
  window.location.href = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + "\n\n(Attach your song, cover art or promo kit to this email if you have them.)")}`;
  $("#pm-msg").textContent = `Your email app should open with everything filled in. Hit send! If nothing opens, email ${BOOKING_EMAIL}.`;
  $("#pm-msg").className = "form-msg ok";
});
if (location.hash === "#promote-my-music") openPM();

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
