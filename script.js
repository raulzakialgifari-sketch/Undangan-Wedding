/* =====================================================================
   SUNDA HERITAGE - Modern Love Story
   script.js

   BAGIAN 1 (CONFIG) adalah satu-satunya bagian yang perlu Anda edit.
   Cari tanda  "EDIT DI SINI".
   BAGIAN 2 dan seterusnya adalah mesin undangan. Tidak perlu diubah.

   Aturan menulis: setiap teks harus berada di dalam tanda kutip "..."
   dan setiap baris diakhiri koma (,). Jangan hapus tanda kutip atau koma.
   ===================================================================== */

/* =====================================================================
   BAGIAN 1. CONFIG (DATA UNDANGAN)
   ===================================================================== */
const CONFIG = {

  /* ---- EDIT DI SINI: Mempelai wanita ---- */
  bride: {
    short: "Zaskia",                              // nama panggilan (tampil di cover & hero)
    full: "Zaskia Sabna Andriansyah",             // nama lengkap
    parents: "Bpk. Andri Wahyudin & Ibu Susilawati",
    photo: "assets/images/bride.jpg"
  },

  /* ---- EDIT DI SINI: Mempelai pria ---- */
  groom: {
    short: "Raul",
    full: "Raul Zaki Algifari",
    parents: "Bpk. Mahfud & Ibu Senah",
    photo: "assets/images/groom.jpg"
  },

  /* ---- EDIT DI SINI: Tanggal dan waktu ---- */
  dateShort: "Sabtu, 23 Januari 2027",            // tampil di cover
  dateLong: "Sabtu, 23 Januari 2027",             // tampil di hero

  // Dipakai untuk hitung mundur dan tombol kalender.
  // Format: TAHUN-BULAN-TANGGALTJAM:MENIT:DETIK+07:00  (+07:00 = WIB)
  eventStart: "2027-01-23T10:00:00+07:00",
  eventEnd:   "2027-01-23T15:00:00+07:00",

  // Teks yang tampil di kartu acara. Jam Akad dan Resepsi bisa dibedakan di sini.
  akad:    { date: "Sabtu, 23 Januari 2027", time: "Pukul 10:00 s/d 15:00 WIB" },
  resepsi: { date: "Sabtu, 23 Januari 2027", time: "Pukul 10:00 s/d 15:00 WIB" },

  /* ---- EDIT DI SINI: Lokasi ---- */
  venue: {
    name: "Wisma Sinar Kasih",
    address: "Jl. Raya Pacet No.12-14, Desa Cipendawa, Kec. Pacet, Kabupaten Cianjur, Jawa Barat 43253",
    mapsUrl: "https://maps.app.goo.gl/dZTmAd2sQ6ZgDRjR8"
  },

  /* ---- EDIT DI SINI: Nomor WhatsApp penerima RSVP ----
     Tulis tanpa spasi, tanpa tanda +, diawali 62 (bukan 0).
     Contoh: 0895 0124 0099  ->  "6289501240099"                      */
  whatsappNumber: "6289501240099",

  /* ---- EDIT DI SINI: Hadiah digital ---- */
  gift: {
    bank: "BCA",
    accountNumber: "1971251706",
    accountOwner: "ZASKIA SABNA ANDRIANSYAH",
    address: "Isi alamat lengkap pengiriman hadiah di sini (nama penerima, jalan, kota, kode pos, no. HP)."
  },

  /* ---- EDIT DI SINI: Musik latar ----
     Simpan file MP3 di assets/music/ lalu tulis nama filenya.
     Lagu: Banda Neira - Sampai Jadi Debu (lagu ini berhak cipta).      */
  music: {
    file: "assets/music/lagu.mp3",
    volume: 0.6                                   // 0 (sunyi) sampai 1 (paling keras)
  },

  /* ---- EDIT DI SINI: Foto ---- */
  heroPhoto: "assets/images/hero.jpg",

  // Foto galeri. Mau menambah foto? Salin satu baris { src: ..., alt: ... }, tempel, ubah nama filenya.
  galleryPhotos: [
    { src: "assets/images/gallery-1.jpg", alt: "Foto prewedding di bawah pohon bunga" },
    { src: "assets/images/gallery-2.jpg", alt: "Foto prewedding dekat lampu taman" },
    { src: "assets/images/gallery-3.jpg", alt: "Potret berdua di taman" },
    { src: "assets/images/gallery-4.jpg", alt: "Potret berdua dengan latar hijau" },
    { src: "assets/images/gallery-5.jpg", alt: "Selfie berdua di bawah pohon" },
    { src: "assets/images/gallery-6.jpg", alt: "Berfoto dengan Mini kuning klasik" },
    { src: "assets/images/gallery-7.jpg", alt: "Berfoto dengan VW klasik" },
    { src: "assets/images/gallery-8.jpg", alt: "Momen kebersamaan kami" }
  ],

  /* ---- Nama parameter untuk nama tamu di link ----
     Contoh link: https://NAMAUSER.github.io/undangan/?to=Budi+Santoso   */
  guestParam: "to",
  defaultGuest: "Tamu Undangan"
};


/* =====================================================================
   BAGIAN 2. MESIN UNDANGAN (TIDAK PERLU DIUBAH)
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Pembantu kecil ---------- */
  const $  = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const pad2 = (n) => String(n).padStart(2, "0");

  /* ---------- Notifikasi kecil (toast) ---------- */
  const toastEl = $("#toast");
  let toastTimer;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }

  /* ---------- 1. Isi teks dari CONFIG ---------- */
  function applyConfig() {
    const c = CONFIG;

    const texts = {
      "bride-short": c.bride.short,
      "groom-short": c.groom.short,
      "bride-full": c.bride.full,
      "groom-full": c.groom.full,
      "bride-parents": c.bride.parents,
      "groom-parents": c.groom.parents,
      "date-short": c.dateShort,
      "date-long": c.dateLong,
      "akad-date": c.akad.date,
      "akad-time": c.akad.time,
      "resepsi-date": c.resepsi.date,
      "resepsi-time": c.resepsi.time,
      "venue-name": c.venue.name,
      "venue-address": c.venue.address,
      "bank-name": c.gift.bank,
      "account-number": c.gift.accountNumber,
      "account-owner": c.gift.accountOwner,
      "gift-address": c.gift.address
    };

    Object.keys(texts).forEach((key) => {
      $$('[data-bind="' + key + '"]').forEach((el) => { el.textContent = texts[key]; });
    });

    // Elemen alamat hadiah dipakai tombol "Salin alamat"
    const giftAddr = $('[data-bind="gift-address"]');
    if (giftAddr) giftAddr.id = "giftAddress";

    document.title = "The Wedding of " + c.bride.short + " & " + c.groom.short;

    // Foto
    const heroImg = $(".hero__photo img");
    if (heroImg) heroImg.src = c.heroPhoto;
    const persons = $$(".person img");
    if (persons[0]) persons[0].src = c.bride.photo;
    if (persons[1]) persons[1].src = c.groom.photo;

    // Tombol peta
    const mapsBtn = $("#mapsBtn");
    if (mapsBtn) mapsBtn.href = c.venue.mapsUrl;

    // Tombol kalender (Google Calendar)
    const calBtn = $("#calendarBtn");
    if (calBtn) {
      const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: "Pernikahan " + c.bride.short + " & " + c.groom.short,
        dates: fmt(c.eventStart) + "/" + fmt(c.eventEnd),
        location: c.venue.name + ", " + c.venue.address,
        details: "Undangan pernikahan " + c.bride.full + " & " + c.groom.full
      });
      calBtn.href = "https://calendar.google.com/calendar/render?" + params.toString();
    }

    // Musik
    const audio = $("#bgMusic");
    if (audio) {
      audio.src = c.music.file;
      audio.volume = Math.min(1, Math.max(0, c.music.volume));
    }
  }

  /* ---------- 2. Nama tamu dari URL ---------- */
  function applyGuestName() {
    const params = new URLSearchParams(window.location.search);
    let name = (params.get(CONFIG.guestParam) || "").trim().slice(0, 60);
    if (!name) name = CONFIG.defaultGuest;

    const el = $("#guestName");
    if (el) el.textContent = name;                 // textContent = aman dari kode berbahaya

    // Isi otomatis kolom nama RSVP (hanya jika tamu punya nama di link)
    const rsvpName = $("#rsvpName");
    if (rsvpName && name !== CONFIG.defaultGuest) rsvpName.value = name;
  }

  /* ---------- 3. Galeri: dibuat dari daftar foto di CONFIG ---------- */
  function buildGallery() {
    const grid = $("#galleryGrid");
    if (!grid) return;
    grid.textContent = "";

    CONFIG.galleryPhotos.forEach((photo, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery__item";
      btn.setAttribute("aria-label", "Perbesar foto " + (i + 1));

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt || "Foto galeri " + (i + 1);
      img.loading = "lazy";
      img.decoding = "async";
      // Jika file foto tidak ditemukan, kotak foto disembunyikan agar tidak tampil rusak
      img.addEventListener("error", () => { btn.hidden = true; });

      btn.appendChild(img);
      grid.appendChild(btn);
    });
  }

  /* ---------- 4. Lightbox ---------- */
  const lb = {
    root: $("#lightbox"),
    img: $("#lbImg"),
    closeBtn: $("#lbClose"),
    prevBtn: $("#lbPrev"),
    nextBtn: $("#lbNext"),
    list: [],
    index: 0,
    opener: null
  };

  function lbItems() {
    return $$(".gallery__item", $("#galleryGrid")).filter((b) => !b.hidden);
  }

  function lbShow(i, animate) {
    const n = lb.list.length;
    if (!n) return;
    lb.index = (i + n) % n;
    const source = $("img", lb.list[lb.index]);

    const apply = () => {
      lb.img.src = source.currentSrc || source.src;
      lb.img.alt = source.alt;
      lb.img.classList.remove("is-changing");
    };

    if (animate) {
      lb.img.classList.add("is-changing");
      setTimeout(apply, 250);
    } else {
      apply();
    }
  }

  function lbOpen(button) {
    lb.list = lbItems();
    lb.opener = button;
    lbShow(lb.list.indexOf(button), false);
    lb.root.hidden = false;
    document.body.style.overflow = "hidden";
    lb.closeBtn.focus();
  }

  function lbClose() {
    lb.root.hidden = true;
    lb.img.removeAttribute("src");
    document.body.style.overflow = "";
    if (lb.opener) lb.opener.focus();
  }

  function setupLightbox() {
    if (!lb.root) return;

    $("#galleryGrid").addEventListener("click", (e) => {
      const btn = e.target.closest(".gallery__item");
      if (btn) lbOpen(btn);
    });

    lb.closeBtn.addEventListener("click", lbClose);
    lb.prevBtn.addEventListener("click", () => lbShow(lb.index - 1, true));
    lb.nextBtn.addEventListener("click", () => lbShow(lb.index + 1, true));
    lb.root.addEventListener("click", (e) => { if (e.target === lb.root) lbClose(); });

    document.addEventListener("keydown", (e) => {
      if (lb.root.hidden) return;
      if (e.key === "Escape") lbClose();
      else if (e.key === "ArrowLeft") lbShow(lb.index - 1, true);
      else if (e.key === "ArrowRight") lbShow(lb.index + 1, true);
      else if (e.key === "Tab") {
        // Fokus keyboard tetap berputar di dalam lightbox
        const items = [lb.closeBtn, lb.prevBtn, lb.nextBtn];
        const pos = items.indexOf(document.activeElement);
        e.preventDefault();
        const next = e.shiftKey ? (pos - 1 + items.length) % items.length : (pos + 1) % items.length;
        items[next].focus();
      }
    });

    // Geser jari ke kiri/kanan untuk pindah foto
    let startX = null;
    lb.root.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    lb.root.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const diff = e.changedTouches[0].clientX - startX;
      if (Math.abs(diff) > 50) lbShow(lb.index + (diff < 0 ? 1 : -1), true);
      startX = null;
    }, { passive: true });
  }

  /* ---------- 5. Musik latar (tidak otomatis, harus ada interaksi) ---------- */
  const audio = $("#bgMusic");
  const musicBtn = $("#musicBtn");
  let wasPlaying = false;

  function setMusicState(playing) {
    if (!musicBtn) return;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicBtn.setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik");
  }

  function playMusic() {
    if (!audio) return;
    const attempt = audio.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.then(() => setMusicState(true)).catch(() => setMusicState(false));
    } else {
      setMusicState(!audio.paused);
    }
  }

  function setupMusic() {
    if (!audio || !musicBtn) return;

    musicBtn.addEventListener("click", () => {
      if (audio.paused) playMusic();
      else { audio.pause(); setMusicState(false); }
    });

    audio.addEventListener("error", () => {
      setMusicState(false);
      toast("File musik belum ditemukan.");
    });

    // Jeda saat tab/aplikasi ditinggalkan, lanjut lagi saat kembali
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        wasPlaying = !audio.paused;
        if (wasPlaying) audio.pause();
      } else if (wasPlaying) {
        playMusic();
        wasPlaying = false;
      }
    });
  }

  /* ---------- 6. Animasi muncul saat scroll ---------- */
  let revealObserver = null;
  function startReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 7. Penanda menu aktif di navigasi bawah ---------- */
  function setupNavHighlight() {
    if (!("IntersectionObserver" in window)) return;
    const links = $$("#bottomNav a");
    const map = {};
    links.forEach((a) => { map[a.getAttribute("href").slice(1)] = a; });

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && map[entry.target.id]) {
          links.forEach((a) => a.classList.remove("is-active"));
          map[entry.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    Object.keys(map).forEach((id) => {
      const section = document.getElementById(id);
      if (section) obs.observe(section);
    });
  }

  /* ---------- 8. Hitung mundur ---------- */
  function setupCountdown() {
    const target = new Date(CONFIG.eventStart).getTime();
    const els = {
      d: $("#cdDays"), h: $("#cdHours"), m: $("#cdMinutes"), s: $("#cdSeconds")
    };
    const box = $(".countdown");
    const done = $("#cdDone");
    if (!els.d || isNaN(target)) return;

    function tick() {
      const diff = target - Date.now();
      if (diff <= 0) {
        if (box) box.hidden = true;
        if (done) done.hidden = false;
        clearInterval(timer);
        return;
      }
      const sec = Math.floor(diff / 1000);
      els.d.textContent = pad2(Math.floor(sec / 86400));
      els.h.textContent = pad2(Math.floor((sec % 86400) / 3600));
      els.m.textContent = pad2(Math.floor((sec % 3600) / 60));
      els.s.textContent = pad2(sec % 60);
    }
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- 9. Salin teks (rekening / alamat) ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Cadangan untuk browser lama
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  function setupCopyButtons() {
    $$("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (!target) return;
        const isAccount = btn.dataset.copyTarget === "accountNumber";
        // Nomor rekening disalin tanpa spasi
        const text = isAccount ? target.textContent.replace(/\s+/g, "") : target.textContent.trim();
        copyText(text)
          .then(() => toast(isAccount ? "Nomor rekening disalin." : "Alamat disalin."))
          .catch(() => toast("Gagal menyalin. Salin secara manual."));
      });
    });
  }

  /* ---------- 10. RSVP lewat WhatsApp ---------- */
  function setupRSVP() {
    const form = $("#rsvpForm");
    if (!form) return;

    const nameInput = $("#rsvpName");
    const nameError = $('[data-error-for="rsvpName"]');
    const countField = $("#guestCountField");

    // Jumlah tamu hanya relevan jika hadir
    function syncCountField() {
      const attend = form.elements.attend.value;
      countField.hidden = attend === "Tidak Hadir";
    }
    $$('input[name="attend"]', form).forEach((r) => r.addEventListener("change", syncCountField));
    syncCountField();

    nameInput.addEventListener("input", () => {
      if (nameInput.value.trim()) {
        nameError.hidden = true;
        nameInput.removeAttribute("aria-invalid");
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      if (!name) {
        nameError.hidden = false;
        nameInput.setAttribute("aria-invalid", "true");
        nameInput.focus();
        return;
      }

      const attend = form.elements.attend.value;
      const count = form.elements.count.value;
      const message = form.elements.message.value.trim();

      const lines = [
        "Assalamu'alaikum, saya " + name + ".",
        "",
        "Konfirmasi kehadiran: " + attend
      ];
      if (attend !== "Tidak Hadir") lines.push("Jumlah tamu: " + count + " orang");
      if (message) lines.push("", "Ucapan dan doa:", message);
      lines.push("", "Untuk pernikahan " + CONFIG.bride.short + " & " + CONFIG.groom.short + ", " + CONFIG.dateShort + ".");

      const url = "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(lines.join("\n"));
      const win = window.open(url, "_blank", "noopener");
      if (!win) window.location.href = url;        // jika pop-up diblokir
      toast("Membuka WhatsApp...");
    });
  }

  /* ---------- 11. Buka undangan ---------- */
  function setupOpening() {
    const openBtn = $("#openBtn");
    const cover = $("#cover");
    const invitation = $("#invitation");
    if (!openBtn || !cover || !invitation) return;

    openBtn.addEventListener("click", () => {
      // Pemutaran musik harus dipicu langsung oleh klik pengunjung
      playMusic();

      invitation.hidden = false;
      document.body.classList.remove("locked");
      window.scrollTo(0, 0);
      cover.classList.add("is-open");

      if (musicBtn) musicBtn.hidden = false;
      const nav = $("#bottomNav");
      if (nav) nav.hidden = false;

      startReveal();
      setupNavHighlight();

      // Setelah animasi tirai selesai, cover disembunyikan sepenuhnya
      setTimeout(() => { cover.hidden = true; }, 1400);
    });
  }

  /* ---------- Jalankan semuanya ---------- */
  applyConfig();
  applyGuestName();
  buildGallery();
  setupLightbox();
  setupMusic();
  setupCountdown();
  setupCopyButtons();
  setupRSVP();
  setupOpening();
})();
