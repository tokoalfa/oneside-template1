
/* ==========================================================================
   CONFIG.JS — Untuk Hari Spesial
   Ubah konten di file ini untuk menyesuaikan setiap pesanan.
   ========================================================================== */

const config = {

  /* ---------- IDENTITAS BRAND ---------- */
  brand: {
    name: "Untuk Hari Spesial",
    volume: "happy bday",
    edition: "Hari Ini Tentang Kamu",
    tagline: "A little page made just for you",
  },

  /* ---------- OPENING ---------- */
  opening: {
    kicker: "ada sesuatu yang ingin aku tunjukkan",
    prompt: "Buka halaman ini",
    skipLabel: "Lewati",
  },

  /* ---------- HERO / HALAMAN 01 ---------- */
  hero: {
    pageNumber: "01",
    pageLabel: "Pembuka",
    title: "Happy Birthday",
    titleAccent: "🌷",
    receiver: "Alfaiz Pramana",
    subtitle: "Semoga di umur yang baru ini, lebih banyak hal baik datang menghampirimu. Jangan lupa bahagia, ya.",
    ctaLabel: "Ada surat untukmu",
  },

  /* ---------- GALLERY / HALAMAN 02 ---------- */
  gallery: {
    pageNumber: "02",
    pageLabel: "Galeri",
    title: "Foto-foto kamu nihh",
    subtitle: "Foto-foto yang punya cerita masing-masing.",
    photos: [
      { src: "assets/images/gambar1.jpeg", specimen: "01 — hari yang menyenangkan" },
      { src: "assets/images/gambar2.jpeg", specimen: "02 — jangan lupa tersenyum" },
      { src: "assets/images/gambar3.jpeg", specimen: "03 — satu lagi untuk dikenang" },
      { src: "assets/images/gambar4.jpeg", specimen: "04 — favoritku sejauh ini" },
    ],
  },

  /* ---------- LOVE LETTER / HALAMAN 03 ---------- */
  letter: {
    pageNumber: "03",
    pageLabel: "Surat Kecil",
    title: "Ada yang Ingin Kusampaikan",
    greeting: "Hai, Alfa.",
    body: `Selamat ulang tahun, ya.

Aku harap kamu selalu diberi kesehatan, dikelilingi orang-orang baik, dan punya cukup alasan untuk menikmati hari-harimu.

Terima kasih sudah menjadi bagian dari banyak cerita. Semoga ke depannya masih ada banyak hal menyenangkan yang bisa kita lalui bersama.

Nikmati hari ini. Kamu pantas mendapatkan hal-hal baik.`,
    signature: "dari seseorang yang menyayangimu",
  },

  /* ---------- COUNTDOWN / HALAMAN 04 ---------- */
  countdown: {
    pageNumber: "04",
    pageLabel: "Sampai Nanti",
    title: "Menuju Hari Spesial Berikutnya",
    subtitle: "Sampai kita merayakannya lagi.",
    target: "2027-07-21T00:00:00",
    doneMessage: "Hari yang ditunggu akhirnya tiba. Selamat ulang tahun! 🎂",
  },

  /* ---------- ENDING / HALAMAN 05 ---------- */
  ending: {
    pageNumber: "05",
    pageLabel: "Sampai Jumpa",
    quote: "Semoga tahun ini menjadi salah satu tahun terbaik dalam hidupmu.",
    replayLabel: "Lihat Lagi dari Awal",
  },

  /* ---------- MUSIK LATAR ---------- */
  music: {
    enabled: false,
    src: "./assets/music/LANY - ILYSB.mp3",
    volume: 0.5,
    autoplay: false,
    loop: true,
  },

};