/* ==========================================================================
   CONFIG.JS — Kertas & Kenangan · Vol. 02 "Bloom"
   Satu-satunya file yang perlu diubah untuk membuat pesanan baru.
   Jangan mengubah js/script.js atau index.html untuk kustomisasi konten.
   ========================================================================== */

const config = {

  /* ---------- IDENTITAS BRAND / SERI TEMPLATE ---------- */
  brand: {
    name: "Untuk Hari Spesial",
    volume: "happy bday",
    edition: "Bloom",
    tagline: "jurnal bunga untuk cerita yang terus bertumbuh",
  },

  /* ---------- OPENING (jurnal bunga yang terbuka) ---------- */
  opening: {
    kicker: "sehelai halaman menanti untuk dibuka",
    prompt: "Sentuh untuk membuka jurnal",
    skipLabel: "Lewati animasi",
  },

  /* ---------- HERO / HALAMAN 01 ---------- */
  hero: {
    pageNumber: "01",
    pageLabel: "Taman Pembuka",
    title: "Happy Birthday",
    titleAccent: "🌸",
    receiver: "Alfaiz Pramana",
    subtitle: "Seperti bunga yang mekar perlahan, semoga harimu tumbuh penuh warna dan kehangatan.",
    ctaLabel: "Baca Suratnya",
  },

  /* ---------- GALLERY / HALAMAN 02 ---------- */
  gallery: {
    pageNumber: "02",
    pageLabel: "Koleksi Album",
    title: "Momen yang Disimpan",
    subtitle: "setiap helai foto, seperti bunga yang diawetkan dengan hati-hati",
    photos: [
      { src: "assets/images/gambar1.jpeg", specimen: "01 — selalu bahagia yaa" },
      { src: "assets/images/gambar2.jpeg", specimen: "02 — sehat selalu kesayangan" },
      { src: "assets/images/gambar3.jpeg", specimen: "03 — jangan pernah nyerah yaa" },
      { src: "assets/images/gambar4.jpeg", specimen: "04 — panjang umur yaa sayang" },
    ],
  },

  /* ---------- LOVE LETTER / HALAMAN 03 ---------- */
  letter: {
    pageNumber: "03",
    pageLabel: "Halaman Diary",
    title: "Untuk Kamu",
    greeting: "Untuk kamu,",
    body: `Ada begitu banyak hal yang ingin kutuliskan, tapi semuanya kembali pada satu hal sederhana: aku bersyukur kamu ada.

Seperti bunga yang butuh waktu untuk mekar, cerita kita juga tumbuh pelan-pelan — dan aku menikmati setiap fasenya bersamamu.

Selamat ulang tahun, Alfa. Semoga hari ini seindah kebun bunga di pagi hari.`,
    signature: "dengan sayang",
  },

  /* ---------- COUNTDOWN / HALAMAN 04 ---------- */
  countdown: {
    pageNumber: "04",
    pageLabel: "Hari Spesial Berikutnya",
    title: "Menghitung Hari",
    subtitle: "seperti kuncup menanti waktu terbaiknya untuk mekar",
    target: "2027-07-21T00:00:00",
    doneMessage: "Bunganya telah mekar hari ini 🌷",
  },

  /* ---------- ENDING / HALAMAN 05 ---------- */
  ending: {
    pageNumber: "05",
    pageLabel: "Penutup Jurnal",
    quote: "Setiap bunga punya musimnya, dan aku senang bisa mekar bersamamu di musim ini.",
    replayLabel: "Baca Ulang dari Awal",
  },

  /* ---------- MUSIK LATAR ---------- */
music: {
  enabled: false,
  src: "./assets/music/LANY - ILYSB.mp3",
  volume: 0.5,
  autoplay: false,
  loop: true
},

  /* ---------- FOOTER ---------- */
  footer: {
    text: "Dirangkai dengan",
    subtext: "untuk seseorang yang istimewa",
  },
};
