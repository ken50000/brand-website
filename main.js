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

/* ---------------- reveal on scroll ---------------- */
const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".section__head, .card, .rel, .tt, .ig, .trk, .fs").forEach((el) => {
  el.classList.add("reveal");
  io ? io.observe(el) : el.classList.add("in");
});

$("#year").textContent = new Date().getFullYear();
