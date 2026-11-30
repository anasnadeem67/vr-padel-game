/* =====================================================================
   Padel Game - script.js
   CONFIG: edit ONLY this block. Every place on the site that shows these
   values is filled from here (single source of truth).
   ===================================================================== */
const GITHUB_RELEASE_ASSET_URL = "https://github.com/anasnadeem67/vr-padel-game/releases/download/v1.0.0/VR-Padel-Game.apk";
const RELEASES_PAGE_URL = "https://github.com/anasnadeem67/vr-padel-game/releases";
// Example: https://github.com/<user>/<repo>/releases/download/<tag>/PadelGameApk.apk
const VERSION = "1.0.0";
const FILE_NAME = "VR-Padel-Game.apk"; // must match the file name you attached to the GitHub release
const FILE_SIZE = "84.6 MB";
const SHA256 = "0209f53f3cc026c4768acccee7e89dded7d87f2d918257a9a087a07bc105769a";
const RELEASE_DATE = "2026-11-24";
const HEADSETS = "Meta Quest 2, Meta Quest 3 and Meta Quest 3S";
const MIN_STORAGE = "500 MB free space";
const CONTACT_PHONE = "03142285926";  // shown on the site and used for call + WhatsApp links
const PRICE_PKR = 60000;               // game price in Pakistani Rupees
const CURRENCY = "PKR";
// Coupons are stored as SHA-256 hashes of the UPPERCASE code (see README to add more).
// A valid coupon makes the price 0 and unlocks the download.
const COUPON_HASHES = [
  "28d25cc732330e53a7f8ca9dbc42505350c767f7b9dc33894819ccb5f7d82d71"
];
const RELEASE_NOTES = [
  "First public release.",
  "Practice mode and Play Match mode.",
  "Three AI difficulty levels: Easy, Medium, Hard.",
  "Matches of 2, 4 or 8 rounds.",
  "Settings for graphics quality and music."
];
// All releases shown on releases.html (newest first). To add a new release, put a new
// entry at the top with its own url, version, date, size, file and notes.
const RELEASES = [
  { version: VERSION, date: RELEASE_DATE, size: FILE_SIZE, file: FILE_NAME, url: GITHUB_RELEASE_ASSET_URL, notes: RELEASE_NOTES }
];
/* ===================================================================== */

(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const isRealUrl = (u) => /^https:\/\/[^\s]+$/i.test(u) && !/PASTE_|<|>/.test(u);

  /* ---- Fill config values ---- */
  const values = {
    version: VERSION, filename: FILE_NAME, filesize: FILE_SIZE,
    date: RELEASE_DATE || null, sha: SHA256 || null, headsets: HEADSETS, minstorage: MIN_STORAGE
  };
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const v = values[el.dataset.cfg];
    if (v) el.textContent = v;
    else { const row = el.closest("tr"); if (row) row.remove(); else el.remove(); }
  });
  document.querySelectorAll("[data-notes]").forEach((ul) => {
    RELEASE_NOTES.forEach((n) => { const li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
  });

  /* ---- Price + unlock state ---- */
  const fmt = (n) => CURRENCY + " " + Number(n).toLocaleString("en-US");
  document.querySelectorAll("[data-price-text]").forEach((el) => { el.textContent = fmt(PRICE_PKR); });

  const STORE_KEY = "padel_unlock_v1";
  const readUnlock = () => { try { return JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { return null; } };
  const saveUnlock = (o) => { try { localStorage.setItem(STORE_KEY, JSON.stringify(o)); } catch (e) {} };
  let unlocked = readUnlock();

  function disable(btn, text) {
    btn.removeAttribute("href");
    btn.removeAttribute("download");
    btn.setAttribute("aria-disabled", "true");
    btn.setAttribute("role", "link");
    btn.textContent = text;
    if (!btn.dataset.noDl) { btn.dataset.noDl = "1"; btn.addEventListener("click", (e) => e.preventDefault()); }
  }
  function enable(btn, url, text) {
    btn.removeAttribute("aria-disabled"); btn.removeAttribute("role");
    btn.href = url; btn.rel = "noopener"; btn.setAttribute("download", "");
    btn.textContent = text;
  }

  const dlBtn = document.getElementById("dl-btn");
  const status = document.getElementById("dl-status");
  const priceBox = document.getElementById("price-box");
  const priceHint = document.querySelector("[data-price-hint]");
  function refreshDownloadUI() {
    if (priceBox) priceBox.classList.toggle("is-unlocked", !!unlocked);
    if (priceHint) priceHint.textContent = unlocked ? "Unlocked on this device. Thank you!" : "Tap the price to buy or use a coupon";
    if (!dlBtn) return;
    if (unlocked) {
      dlBtn.removeAttribute("data-open-buy");
      if (isRealUrl(GITHUB_RELEASE_ASSET_URL)) { enable(dlBtn, GITHUB_RELEASE_ASSET_URL, "DOWNLOAD APK"); if (status) status.textContent = ""; }
      else { disable(dlBtn, "Download coming soon"); if (status) status.textContent = "The download link has not been configured yet."; }
    } else {
      dlBtn.setAttribute("data-open-buy", "");
      dlBtn.setAttribute("href", "#download");
      dlBtn.removeAttribute("download"); dlBtn.removeAttribute("aria-disabled"); dlBtn.removeAttribute("role");
      dlBtn.textContent = "GET THE GAME";
      if (status) status.textContent = "";
    }
  }
  refreshDownloadUI();
  document.querySelectorAll("[data-releases]").forEach((a) => {
    if (isRealUrl(RELEASES_PAGE_URL)) { a.href = RELEASES_PAGE_URL; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });

  /* ---- Releases list (releases.html) ---- */
  const list = document.getElementById("release-list");
  if (list) {
    RELEASES.forEach((r, i) => {
      const card = document.createElement("article");
      card.className = "card release";
      const h = document.createElement("h2");
      h.textContent = "Version " + r.version;
      if (i === 0) { const b = document.createElement("span"); b.className = "pill"; b.textContent = "Latest"; h.appendChild(b); }
      card.appendChild(h);
      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = [r.date, r.size, r.file].filter(Boolean).join("  |  ");
      card.appendChild(meta);
      const ul = document.createElement("ul");
      ul.className = "notes-list";
      (r.notes || []).forEach((n) => { const li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
      card.appendChild(ul);
      const a = document.createElement("a");
      a.className = "btn btn-primary";
      a.style.marginTop = "18px";
      if (!unlocked) { a.href = "index.html#download"; a.textContent = "GET THE GAME - " + fmt(PRICE_PKR); }
      else if (isRealUrl(r.url)) { a.href = r.url; a.rel = "noopener"; a.textContent = "DOWNLOAD APK"; }
      else { a.textContent = "Download coming soon"; a.setAttribute("aria-disabled", "true"); a.addEventListener("click", (e) => e.preventDefault()); }
      card.appendChild(a);
      list.appendChild(card);
    });
  }

  /* ---- Contact (phone + WhatsApp) ---- */
  const intl = CONTACT_PHONE.replace(/\D/g, "").replace(/^0/, "92");
  const pretty = CONTACT_PHONE.slice(0, 4) + " " + CONTACT_PHONE.slice(4);
  document.querySelectorAll("[data-phone]").forEach((el) => { el.href = "tel:+" + intl; el.textContent = pretty; });
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = "https://wa.me/" + intl; el.target = "_blank"; el.rel = "noopener noreferrer";
  });

  /* ---- SHA-256 copy ---- */
  const copyBtn = document.getElementById("copy-sha");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(SHA256); copyBtn.textContent = "Copied"; }
      catch (e) {
        const t = document.createElement("textarea"); t.value = SHA256; document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); copyBtn.textContent = "Copied"; } catch (_) { copyBtn.textContent = "Copy failed"; }
        t.remove();
      }
      setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
    });
  }

  /* ---- Year ---- */
  const y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  /* ---- Mobile menu ---- */
  const mb = document.getElementById("menu-btn");
  const menu = document.getElementById("menu");
  if (mb && menu) {
    const close = () => { menu.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); };
    mb.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      mb.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  /* ---- Active nav link on scroll ---- */
  const links = [...document.querySelectorAll("#menu a[href^='#']")];
  if ("IntersectionObserver" in window && links.length) {
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.removeAttribute("aria-current"));
          const a = map.get(en.target.id); if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---- Scroll reveal ---- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) items.forEach((i) => i.classList.add("in"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    items.forEach((i) => io.observe(i));
  }

  /* ---- Lightbox (Esc, arrows, focus trap) ---- */
  const lb = document.getElementById("lightbox");
  if (lb) {
    const thumbs = [...document.querySelectorAll(".gal button")];
    const img = lb.querySelector("img");
    const cap = lb.querySelector("p");
    const btnClose = lb.querySelector(".close");
    const btnPrev = lb.querySelector(".prev");
    const btnNext = lb.querySelector(".next");
    let idx = 0, opener = null;

    const show = (i) => {
      idx = (i + thumbs.length) % thumbs.length;
      const t = thumbs[idx];
      img.src = t.dataset.full; img.alt = t.dataset.alt || "";
      cap.textContent = t.dataset.cap || "";
    };
    const open = (i, from) => {
      opener = from; show(i); lb.classList.add("open");
      document.body.style.overflow = "hidden"; btnClose.focus();
    };
    const close = () => {
      lb.classList.remove("open"); document.body.style.overflow = "";
      if (opener) opener.focus();
    };
    thumbs.forEach((t, i) => t.addEventListener("click", () => open(i, t)));
    btnClose.addEventListener("click", close);
    btnPrev.addEventListener("click", () => show(idx - 1));
    btnNext.addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
      else if (e.key === "Tab") {
        const f = [btnClose, btnPrev, btnNext];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!f.includes(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---- SHA-256 (so coupon codes are not readable in this file) ---- */
  function sha256(ascii) {
    const rr = (v, a) => (v >>> a) | (v << (32 - a));
    const mp = Math.pow, mw = mp(2, 32);
    let result = "", words = [], hash = [], k = [], pc = 0, comp = {};
    const bits = ascii.length * 8;
    for (let c = 2; pc < 64; c++) {
      if (!comp[c]) {
        for (let i = 0; i < 313; i += c) comp[i] = c;
        hash[pc] = (mp(c, 0.5) * mw) | 0;
        k[pc++] = (mp(c, 1 / 3) * mw) | 0;
      }
    }
    ascii += "\x80";
    while (ascii.length % 64 - 56) ascii += "\x00";
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return "";
      words[i >> 2] |= j << ((3 - i) % 4) * 8;
    }
    words[words.length] = (bits / mw) | 0;
    words[words.length] = bits;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, j += 16), old = hash;
      hash = hash.slice(0, 8);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
        const t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        const t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash);
        hash[4] = (hash[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    for (let i = 0; i < 8; i++) for (let j = 3; j + 1; j--) { const b = (hash[i] >> (j * 8)) & 255; result += (b < 16 ? "0" : "") + b.toString(16); }
    return result;
  }
  const couponValid = (code) => !!code && COUPON_HASHES.indexOf(sha256(code)) !== -1;

  /* ---- Pop-ups (video + purchase): stay on the same page, Back button just closes them ---- */
  const root = document.documentElement;
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
  const shown = (el) => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  let current = null, lastFocus = null, pushed = false, afterClose = null;

  function pauseVideo() { const v = document.querySelector("#video-modal video"); if (v) v.pause(); }
  function finish() {
    if (!current) return;
    current.classList.remove("open"); current = null; pushed = false;
    root.classList.remove("modal-open");
    pauseVideo();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    try { history.scrollRestoration = "auto"; } catch (e) {}
    const cb = afterClose; afterClose = null; if (cb) setTimeout(cb, 30);
  }
  function openModal(id, from) {
    const m = document.getElementById(id); if (!m) return null;
    const switching = !!current;
    if (switching) { pauseVideo(); current.classList.remove("open"); } else lastFocus = from || document.activeElement;
    current = m; m.classList.add("open"); root.classList.add("modal-open"); m.scrollTop = 0;
    try { history.scrollRestoration = "manual"; } catch (e) {} // closing must not jump the page back to the top
    try {
      if (pushed || switching) history.replaceState({ padelModal: id }, "");
      else history.pushState({ padelModal: id }, "");
      pushed = true;
    } catch (e) { pushed = false; }
    const f = m.querySelector("[data-autofocus]:not([hidden])") || m.querySelector(".modal-x");
    if (f && shown(f)) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    return m;
  }
  function closeModal(cb) {
    if (!current) { if (cb) cb(); return; }
    afterClose = cb || null;
    if (pushed && history.state && history.state.padelModal) {
      history.back();
      setTimeout(() => { if (current) finish(); }, 500);
    } else finish();
  }
  window.addEventListener("popstate", () => { if (current) finish(); });

  const goto = (id) => {
    const t = document.getElementById(id);
    if (t) t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  /* ---- Purchase form ---- */
  const buy = document.getElementById("buy-modal");
  const B = buy ? {
    form: buy.querySelector("#buy-form"), formView: buy.querySelector("#buy-form-view"), doneView: buy.querySelector("#buy-done-view"),
    name: buy.querySelector("#f-name"), email: buy.querySelector("#f-email"), card: buy.querySelector("#f-card"),
    exp: buy.querySelector("#f-exp"), cvc: buy.querySelector("#f-cvc"), coupon: buy.querySelector("#f-coupon"),
    apply: buy.querySelector("#coupon-apply"), msg: buy.querySelector("#coupon-msg"), fields: buy.querySelector("#card-fields"),
    note: buy.querySelector("#card-note"), old: buy.querySelector("#total-old"), now: buy.querySelector("#total-now"),
    submit: buy.querySelector("#buy-submit"), err: buy.querySelector("#form-err")
  } : null;
  let applied = null; // the coupon code currently applied

  function fieldErr(input, text) {
    input.setAttribute("aria-invalid", text ? "true" : "false");
    const sp = input.closest(".field").querySelector(".err");
    if (sp) sp.textContent = text || "";
  }
  function updateTotals() {
    if (!B) return;
    const free = !!applied;
    B.now.textContent = free ? fmt(0) + " (FREE)" : fmt(PRICE_PKR);
    B.old.textContent = fmt(PRICE_PKR); B.old.hidden = !free;
    B.submit.textContent = free ? "GET FREE DOWNLOAD" : "PAY " + fmt(PRICE_PKR);
    B.fields.disabled = free;
    B.fields.classList.toggle("is-off", free);
    B.note.textContent = free ? "No card needed. Your coupon makes the total " + fmt(0) + "." : "Card payments are not switched on yet. Right now the download is unlocked with a coupon code.";
  }
  function setCoupon(text, ok) {
    B.msg.textContent = text || ""; B.msg.className = "coupon-msg" + (text ? (ok ? " ok" : " bad") : "");
  }
  function applyCoupon() {
    const code = B.coupon.value.trim().toUpperCase();
    B.err.textContent = "";
    if (!code) { applied = null; setCoupon("Enter a coupon code first.", false); updateTotals(); return false; }
    if (couponValid(code)) { applied = code; setCoupon("Coupon applied. Your price is now " + fmt(0) + ".", true); updateTotals(); return true; }
    applied = null; setCoupon("That coupon code is not valid.", false); updateTotals(); return false;
  }
  function showDone() {
    B.formView.hidden = true; B.doneView.hidden = false;
    buy.querySelector("#done-name").textContent = (unlocked && unlocked.name) || "";
    const code = unlocked && unlocked.coupon;
    buy.querySelector("#done-coupon-wrap").hidden = !code;
    if (code) buy.querySelector("#done-coupon").textContent = code;
    buy.querySelector("#done-total").textContent = fmt(0);
    const dl = buy.querySelector("#done-dl"), st = buy.querySelector("#done-status");
    if (isRealUrl(GITHUB_RELEASE_ASSET_URL)) { enable(dl, GITHUB_RELEASE_ASSET_URL, "DOWNLOAD APK"); st.textContent = ""; }
    else { disable(dl, "Download coming soon"); st.textContent = "The download link has not been added yet."; }
    const h = buy.querySelector("#done-title"); if (h) { try { h.focus({ preventScroll: true }); } catch (e) {} }
    buy.scrollTop = 0;
  }
  function showForm() {
    B.formView.hidden = false; B.doneView.hidden = true;
    B.err.textContent = ""; B.card.value = ""; B.exp.value = ""; B.cvc.value = "";
    [B.name, B.email, B.card, B.exp, B.cvc].forEach((i) => fieldErr(i, ""));
    updateTotals();
  }
  function openBuy(from) {
    if (!B) return;
    if (unlocked) showDone(); else showForm();
    openModal("buy-modal", from);
    if (!unlocked) { try { B.name.focus({ preventScroll: true }); } catch (e) {} }
  }

  if (B) {
    B.card.addEventListener("input", () => {
      const d = B.card.value.replace(/\D/g, "").slice(0, 19);
      B.card.value = d.replace(/(.{4})/g, "$1 ").trim();
    });
    B.exp.addEventListener("input", () => {
      let d = B.exp.value.replace(/\D/g, "").slice(0, 4);
      if (d.length > 2) d = d.slice(0, 2) + "/" + d.slice(2);
      B.exp.value = d;
    });
    B.cvc.addEventListener("input", () => { B.cvc.value = B.cvc.value.replace(/\D/g, "").slice(0, 4); });
    B.coupon.addEventListener("input", () => { if (applied && B.coupon.value.trim().toUpperCase() !== applied) { applied = null; setCoupon("", false); updateTotals(); } });
    B.coupon.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); applyCoupon(); } });
    B.apply.addEventListener("click", applyCoupon);

    B.form.addEventListener("submit", (e) => {
      e.preventDefault();
      B.err.textContent = "";
      let ok = true;
      const name = B.name.value.trim(), email = B.email.value.trim();
      if (name.length < 2) { fieldErr(B.name, "Please enter your full name."); ok = false; } else fieldErr(B.name, "");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { fieldErr(B.email, "Please enter a valid email address."); ok = false; } else fieldErr(B.email, "");
      if (!applied && B.coupon.value.trim()) applyCoupon(); // coupon typed but "Apply" not pressed
      if (!applied) {
        const digits = B.card.value.replace(/\D/g, "");
        if (digits.length < 13 || digits.length > 19) { fieldErr(B.card, "Enter your card number."); ok = false; } else fieldErr(B.card, "");
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(B.exp.value)) { fieldErr(B.exp, "Use MM/YY."); ok = false; } else fieldErr(B.exp, "");
        if (!/^\d{3,4}$/.test(B.cvc.value)) { fieldErr(B.cvc, "3 or 4 digits."); ok = false; } else fieldErr(B.cvc, "");
      } else [B.card, B.exp, B.cvc].forEach((i) => fieldErr(i, ""));
      if (!ok) { const bad = B.form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; }

      if (applied) {
        unlocked = { name: name, coupon: applied, at: Date.now() };
        saveUnlock(unlocked);
        refreshDownloadUI();
        B.card.value = ""; B.exp.value = ""; B.cvc.value = "";
        showDone();
      } else {
        // Card form is filled in correctly, but card payments are not live: nothing is charged, nothing unlocks.
        B.err.textContent = "Card payments are not available yet, so nothing was charged. Please enter a valid coupon code to unlock the download, or message us on WhatsApp to buy.";
        B.coupon.focus();
      }
    });
  }

  /* ---- Click routing for all pop-up triggers ---- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-open-buy],[data-open-video],[data-close-modal],[data-goto]");
    if (e.target.classList && e.target.classList.contains("modal")) { closeModal(); return; }
    if (!t) return;
    if (t.hasAttribute("data-close-modal")) { e.preventDefault(); closeModal(); return; }
    if (t.hasAttribute("data-goto")) { e.preventDefault(); const id = t.dataset.goto; closeModal(() => goto(id)); return; }
    if (t.hasAttribute("data-open-buy")) { if (!B) return; e.preventDefault(); openBuy(t); return; }
    if (t.hasAttribute("data-open-video")) {
      const m = document.getElementById("video-modal"); if (!m) return;
      e.preventDefault();
      openModal("video-modal", t);
      const v = m.querySelector("video");
      if (v) { if (!v.getAttribute("src")) v.src = v.dataset.src; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (!current) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key === "Tab") {
      const f = [...current.querySelectorAll(FOCUSABLE)].filter((el) => shown(el) && !el.closest("[hidden]"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !current.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();

/* Hero 3D parallax (mouse on desktop, tilt on phones that allow it) */
(function () {
  const stage = document.getElementById("hero-stage");
  if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const set = (x, y) => {
    stage.style.setProperty("--mx", Math.max(-1, Math.min(1, x)).toFixed(3));
    stage.style.setProperty("--my", Math.max(-1, Math.min(1, y)).toFixed(3));
  };
  if (window.matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width - 0.5) * 2, ((e.clientY - r.top) / r.height - 0.5) * 2);
    });
    stage.addEventListener("pointerleave", () => set(0, 0));
  } else if ("DeviceOrientationEvent" in window && typeof DeviceOrientationEvent.requestPermission !== "function") {
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma == null || e.beta == null) return;
      set(e.gamma / 25, (e.beta - 50) / 30);
    }, { passive: true });
  }
})();
