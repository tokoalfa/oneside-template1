/* ==========================================================================
   SCRIPT.JS — BLOOM (Kertas & Kenangan, Vol. 02)
   Konten diambil dari js/config.js (global `config`).
   Struktur file:
   1. Utilitas
   2. Render konten dari config ke setiap halaman
   3. Loading screen
   4. Opening — jurnal bunga + hujan kelopak + replay
   5. Navbar scroll state
   6. Journey nav — highlight halaman aktif
   7. Scroll reveal (organik)
   8. Countdown otomatis
   9. Kontrol musik
   10. Background sparkle (canvas)
   11. Falling petals (latar) + parallax lembut hero
   12. Init
   ========================================================================== */

/* ============================================================
   1. UTILITAS
   ============================================================ */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const pad2 = (num) => String(Math.max(num, 0)).padStart(2, "0");

const SPECIMEN_ICONS = ["doodle-leaf", "doodle-flower5", "doodle-sprig"];
const ACCENT_ICON_MAP = { blossom: "doodle-flower5", leaf: "doodle-leaf", sprig: "doodle-sprig" };

/* ============================================================
   2. RENDER KONTEN DARI CONFIG
   ============================================================ */
function renderBrand() {
  $("#navbar-brand").textContent = config.brand.name;
  $("#navbar-stamp-text").textContent = config.brand.volume;
  $("#journal-cover-title").textContent = config.brand.edition;
  $("#journal-cover-sub").textContent = config.brand.tagline;
  $("#footer-brand-name").textContent = config.brand.name;
  $("#footer-brand-volume").textContent = `${config.brand.volume} — ${config.brand.edition}`;
  document.title = `${config.brand.name} — ${config.brand.edition}`;
}

function renderOpening() {
  $("#opening-kicker").textContent = config.opening.kicker;
  $("#opening-prompt").textContent = config.opening.prompt;
  $("#opening-skip").textContent = config.opening.skipLabel;
}

function renderHero() {
  const h = config.hero;
  $("#hero-page-num").textContent = `Halaman ${h.pageNumber}`;
  $("#hero-page-label").textContent = h.pageLabel;
  $("#hero-title").textContent = h.title;
  $("#hero-title-accent").textContent = h.titleAccent;
  $("#hero-receiver").textContent = h.receiver;
  $("#hero-subtitle").textContent = h.subtitle;
  $("#hero-cta-label").textContent = h.ctaLabel;
}

function renderGallery() {
  const g = config.gallery;
  $("#gallery-page-num").textContent = `Halaman ${g.pageNumber}`;
  $("#gallery-page-label").textContent = g.pageLabel;
  $("#gallery-title").textContent = g.title;
  $("#gallery-subtitle").textContent = g.subtitle;

  const grid = $("#gallery-grid");
  grid.innerHTML = "";

  g.photos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "specimen";
    card.setAttribute("data-anim", "fade-up");
    card.style.transitionDelay = `${(index % 4) * 0.1}s`;

    const iconId = ACCENT_ICON_MAP[photo.accent] || SPECIMEN_ICONS[index % SPECIMEN_ICONS.length];
    const corner = ["top:-8px;right:-8px;", "top:-8px;left:-8px;", "bottom:36px;right:-10px;", "bottom:36px;left:-10px;"][index % 4];
    const colors = ["var(--blush-deep)", "var(--sage-deep)", "var(--lavender)", "var(--butter)"];

    card.innerHTML = `
      <span class="doodle specimen__sticker" style="${corner} color:${colors[index % colors.length]};" aria-hidden="true">
        <svg viewBox="0 0 40 40"><use href="#${iconId}"/></svg>
      </span>
      <div class="specimen__img-wrap">
        <img class="specimen__img" src="${photo.src}" alt="${photo.caption || "kenangan"}" loading="lazy"
             onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27400%27 height=%27500%27><rect width=%27100%25%27 height=%27100%25%27 fill=%27%23eee7d6%27/></svg>'" />
      </div>
      <figcaption class="specimen__label">
        <span class="specimen__caption">${photo.caption || ""}</span>
        <span class="specimen__tag">${photo.specimen || ""}</span>
      </figcaption>
    `;
    grid.appendChild(card);
  });
}

function renderLetter() {
  const l = config.letter;
  $("#letter-page-num").textContent = `Halaman ${l.pageNumber}`;
  $("#letter-page-label").textContent = l.pageLabel;
  $("#letter-title").textContent = l.title;
  $("#letter-greeting").textContent = l.greeting;
  $("#letter-signature").textContent = l.signature;

  const body = $("#letter-body");
  const paragraphs = l.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  body.innerHTML = paragraphs.map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
}

function renderCountdownLabels() {
  const c = config.countdown;
  $("#countdown-page-num").textContent = `Halaman ${c.pageNumber}`;
  $("#countdown-page-label").textContent = c.pageLabel;
  $("#countdown-title").textContent = c.title;
  $("#countdown-subtitle").textContent = c.subtitle;
}

function renderEnding() {
  const e = config.ending;
  $("#ending-page-num").textContent = `Halaman ${e.pageNumber}`;
  $("#ending-page-label").textContent = e.pageLabel;
  $("#ending-quote").textContent = `“${e.quote}”`;
  $("#replay-label").textContent = e.replayLabel;
}

function renderFooter() {
  $("#footer-text").textContent = config.footer.text;
  $("#footer-subtext").textContent = config.footer.subtext;
}

/* ============================================================
   3. LOADING SCREEN
   ============================================================ */
function initLoadingScreen() {
  const screen = $("#loading-screen");
  window.addEventListener("load", () => {
    setTimeout(() => screen.classList.add("is-hidden"), 500);
  });
}

/* ============================================================
   4. OPENING — JURNAL BUNGA
   ============================================================ */
function spawnPetalShower() {
  const shower = $("#petal-shower");
  const icons = ["doodle-flower5", "doodle-leaf"];
  const colors = ["var(--blush)", "var(--blush-deep)", "var(--sage-deep)", "var(--lavender)", "var(--butter)"];
  const total = 22;

  for (let i = 0; i < total; i++) {
    const item = document.createElement("span");
    item.className = "petal-shower__item";
    const size = Math.random() * 10 + 8;
    item.style.left = `${Math.random() * 100}%`;
    item.style.width = `${size}px`;
    item.style.height = `${size}px`;
    item.style.color = colors[Math.floor(Math.random() * colors.length)];
    item.style.setProperty("--drift", `${Math.random() * 80 - 40}px`);
    item.style.animationDuration = `${Math.random() * 0.8 + 1.1}s`;
    item.style.animationDelay = `${Math.random() * 0.4}s`;
    item.innerHTML = `<svg viewBox="0 0 40 40"><use href="#${icons[Math.floor(Math.random() * icons.length)]}"/></svg>`;
    shower.appendChild(item);
  }

  setTimeout(() => { shower.innerHTML = ""; }, 2400);
}

function openJournalSequence() {
  const opening = $("#opening");
  const journal = $("#journal");

  document.body.classList.add("is-locked");
  opening.classList.remove("is-closing", "is-hidden");
  journal.classList.remove("is-open");

  function finishOpening() {
    spawnPetalShower();
    setTimeout(() => {
      opening.classList.add("is-closing");
      document.body.classList.remove("is-locked");
      setTimeout(() => {
        opening.classList.add("is-hidden");
        revealHero();
      }, 750);
    }, 1000);
  }

  function handleClick() {
    journal.classList.add("is-open");
    journal.removeEventListener("click", handleClick);
    finishOpening();
  }

  journal.addEventListener("click", handleClick);

  $("#opening-skip").onclick = () => {
    journal.classList.add("is-open");
    journal.removeEventListener("click", handleClick);
    opening.classList.add("is-closing");
    document.body.classList.remove("is-locked");
    setTimeout(() => {
      opening.classList.add("is-hidden");
      revealHero();
    }, 500);
  };
}

/** Memicu animasi fade-in elemen hero secara manual begitu jurnal selesai terbuka */
function revealHero() {
  $$("#hero [data-anim]").forEach((el, i) => {
    setTimeout(() => el.classList.add("is-visible"), i * 90);
  });
}

function initReplayButton() {
  $("#replay-btn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      $$("#hero [data-anim]").forEach((el) => el.classList.remove("is-visible"));
      openJournalSequence();
    }, 550);
  });
}

/* ============================================================
   5. NAVBAR SCROLL STATE
   ============================================================ */
function initNavbarScroll() {
  const navbar = $("#navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  }, { passive: true });
}

/* ============================================================
   6. JOURNEY NAV — highlight halaman aktif
   ============================================================ */
function initJourneyNav() {
  const dots = $$(".journey-nav__dot");
  if (!dots.length || !("IntersectionObserver" in window)) return;

  const sections = ["hero", "gallery", "letter", "countdown", "ending"]
    .map((id) => $(`#${id}`))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          dots.forEach((dot) => dot.classList.toggle("is-active", dot.dataset.chapter === id));
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ============================================================
   7. SCROLL REVEAL (organik — sedikit rotasi, lihat style.css)
   ============================================================ */
function initScrollReveal() {
  const targets = $$("[data-anim]").filter((el) => !el.closest("#hero"));
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initLetterReveal() {
  const diary = $("#letter-card");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          diary.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(diary);
}

function initOpenLetterButton() {
  $("#open-letter-btn").addEventListener("click", () => {
    $("#letter").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* ============================================================
   8. COUNTDOWN OTOMATIS
   ============================================================ */
function initCountdown() {
  const target = new Date(config.countdown.target).getTime();
  const elDays = $("#cd-days"), elHours = $("#cd-hours"), elMinutes = $("#cd-minutes"), elSeconds = $("#cd-seconds");
  const elDone = $("#countdown-done"), grid = $("#countdown-grid");
  elDone.textContent = config.countdown.doneMessage;

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      grid.hidden = true;
      elDone.hidden = false;
      clearInterval(timer);
      return;
    }
    elDays.textContent = pad2(Math.floor(diff / 86400000));
    elHours.textContent = pad2(Math.floor((diff / 3600000) % 24));
    elMinutes.textContent = pad2(Math.floor((diff / 60000) % 60));
    elSeconds.textContent = pad2(Math.floor((diff / 1000) % 60));
  }

  tick();
  const timer = setInterval(tick, 1000);
}

/* ============================================================
   9. KONTROL MUSIK
============================================================ */
function initMusicControl() {
  const audio = $("#bg-music");
  const toggleBtn = $("#music-toggle");
  const icon = $("#music-icon");

  // Musik dimatikan dari config
  if (!config.music.enabled) {
    toggleBtn.style.display = "none";
    return;
  }

  audio.src = config.music.src;
  audio.volume = config.music.volume ?? 0.5;
  audio.loop = config.music.loop ?? true;

  // Autoplay (opsional)
  if (config.music.autoplay) {
    audio.play()
      .then(() => {
        toggleBtn.classList.add("is-playing");
        toggleBtn.setAttribute("aria-pressed", "true");
        icon.textContent = "♫";
      })
      .catch(() => {
        console.warn("Browser menolak autoplay.");
      });
  }

  toggleBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()
        .then(() => {
          toggleBtn.classList.add("is-playing");
          toggleBtn.setAttribute("aria-pressed", "true");
          icon.textContent = "♫";
        })
        .catch(() => {
          console.warn(
            "Musik tidak dapat diputar. Pastikan file tersedia di:",
            config.music.src
          );
        });
    } else {
      audio.pause();
      toggleBtn.classList.remove("is-playing");
      toggleBtn.setAttribute("aria-pressed", "false");
      icon.textContent = "♪";
    }
  });
}
/* ============================================================
   10. BACKGROUND SPARKLE (canvas ringan — serbuk bunga)
   ============================================================ */
function initSparkleCanvas() {
  const canvas = $("#sparkle-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [], width, height, rafId;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
  const isMobile = window.innerWidth <= 768;

  width = canvas.width = window.innerWidth;
  height = canvas.height = isMobile
    ? window.innerHeight
    : window.innerHeight * 2.4;
  }

  function createParticles() {
  const isMobile = window.innerWidth <= 768;
  const maxParticles = isMobile ? 18 : 50;

  const count = Math.min(
    maxParticles,
    Math.floor((width * height) / 55000)
  );

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.3 + 0.4,
    opacity: Math.random() * 0.6 + 0.2,
    speed: Math.random() * 0.25 + 0.05,
    twinkleSpeed: Math.random() * 0.02 + 0.005,
    twinklePhase: Math.random() * Math.PI * 2,
  }));
}

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.twinklePhase += p.twinkleSpeed;
      const twinkle = (Math.sin(p.twinklePhase) + 1) / 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 196, 104, ${p.opacity * twinkle})`;
      ctx.fill();
      p.y -= p.speed;
      if (p.y < -5) { p.y = height + 5; p.x = Math.random() * width; }
    });
    rafId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();
  if (prefersReducedMotion) cancelAnimationFrame(rafId);

  window.addEventListener("resize", () => { resize(); createParticles(); }, { passive: true });
}

/* ============================================================
   11. FALLING PETALS (latar) + PARALLAX LEMBUT HERO
   ============================================================ */
function initFallingPetals() {
  const container = $("#falling-petals");

  if (!container) {
    console.warn('Elemen dengan id "falling-petals" tidak ditemukan.');
    return;
  }

  const symbols = ["doodle-flower5", "doodle-leaf"];
  const colors = [
    "var(--blush)",
    "var(--sage-deep)",
    "var(--lavender)",
    "var(--butter)"
  ];

  const isMobile = window.innerWidth <= 768;
  const total = isMobile ? 7 : 10;

  container.innerHTML = "";

  for (let i = 0; i < total; i++) {
    const size = Math.random() * 12 + 12;
    const duration = Math.random() * 8 + 12;

    const wrap = document.createElement("span");
    wrap.className = "falling-petal";

    wrap.style.left = `${Math.random() * 100}%`;
    wrap.style.width = `${size}px`;
    wrap.style.height = `${size}px`;
    wrap.style.color =
      colors[Math.floor(Math.random() * colors.length)];

    wrap.style.animationDuration = `${duration}s`;
    wrap.style.animationDelay = `${Math.random() * -duration}s`;

    wrap.innerHTML = `
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        style="width:100%; height:100%; fill:currentColor;"
      >
        <use href="#${symbols[Math.floor(Math.random() * symbols.length)]}"></use>
      </svg>
    `;

    container.appendChild(wrap);
  }
}

/** Parallax halus pada bunga di dasar hero — memberi kesan taman yang hidup saat discroll */
function initHeroParallax() {
  const flowers = $$(".hero__field-flower");

  if (!flowers.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const isMobile = window.innerWidth <= 768;

  // Mobile cukup memakai animasi sway dari CSS
  // agar scroll lebih ringan dan tidak patah-patah.
  if (prefersReducedMotion || isMobile) return;

  let ticking = false;

  function updateParallax() {
    const offset = window.scrollY * 0.06;

    flowers.forEach((flower, index) => {
      flower.style.marginBottom =
        `${offset * (0.4 + (index % 3) * 0.3)}px`;
    });

    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      ticking = true;
      requestAnimationFrame(updateParallax);
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      ticking = true;
      requestAnimationFrame(updateParallax);
    },
    { passive: true }
  );

  updateParallax();
}

function initPdfDownload() {
  const button = $("#download-pdf-btn");
  const label = $("#download-pdf-label");

  if (!button || !label) return;

  button.addEventListener("click", async () => {
    const originalLabel = label.textContent;

    button.disabled = true;
    button.classList.add("is-loading");
    label.textContent = "Sedang merangkai PDF...";

    try {
      const response = await fetch("/api/pdf");

      if (!response.ok) {
      const rawResponse = await response.text();

      let result = null;

    try {
      result = JSON.parse(rawResponse);
      } catch {
      console.error("Respons mentah API PDF:", rawResponse);
    }

  console.error("PDF API error:", {
    status: response.status,
    statusText: response.statusText,
    result,
    rawResponse,
  });

  throw new Error(
    result?.error ||
    result?.message ||
    rawResponse ||
    `PDF gagal dibuat. Status ${response.status}`
  );
}

      const pdfBlob = await response.blob();
      const downloadUrl = URL.createObjectURL(pdfBlob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = "bloom-birthday.pdf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(downloadUrl);
      label.textContent = "PDF berhasil disimpan";

      setTimeout(() => {
        label.textContent = originalLabel;
      }, 2000);
    } catch (error) {
      console.error(error);
      label.textContent = "Gagal membuat PDF";

      setTimeout(() => {
        label.textContent = originalLabel;
      }, 2500);
    } finally {
      button.disabled = false;
      button.classList.remove("is-loading");
    }
  });
}

/* ============================================================
   12. INIT
   ============================================================ */
function init() {
  renderBrand();
  renderOpening();
  renderHero();
  renderGallery();
  renderLetter();
  renderCountdownLabels();
  renderEnding();
  renderFooter();

  initLoadingScreen();
  openJournalSequence();
  initReplayButton();
  initNavbarScroll();
  initJourneyNav();
  initScrollReveal();
  initLetterReveal();
  initOpenLetterButton();
  initCountdown();
  initMusicControl();
  initSparkleCanvas();
  initFallingPetals();
  initHeroParallax();
  initPdfDownload();
}

document.addEventListener("DOMContentLoaded", init);
