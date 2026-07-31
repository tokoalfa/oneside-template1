<<<<<<< HEAD
# 🌸 Bloom — Kertas & Kenangan, Vol. 02

Template kedua dari brand **Kertas & Kenangan**. Jika Vol. 01 "The First Letter"
berkonsep amplop & buku tempel klasik, **Bloom** membawa konsep yang sepenuhnya
berbeda: **floral journal** — jurnal bunga, herbarium, dan spring diary — namun
tetap terasa satu keluarga lewat sistem "halaman perjalanan" dan stempel seri
di navbar/footer.

Dibangun murni dengan HTML5, CSS3, dan JavaScript — tanpa framework apa pun.

## 🌿 Apa yang Membuat Bloom Berbeda dari Vol. 01

| | Vol. 01 — The First Letter | Vol. 02 — Bloom |
|---|---|---|
| Opening | Amplop bersegel lilin | Jurnal bunga yang terbuka seperti buku, disusul hujan kelopak |
| Palet | Kraft, rose, terracotta | Sage, blush, lavender, butter yellow |
| Font display | Fraunces | Cormorant (italic) |
| Font tulisan tangan | Caveat | Dancing Script |
| Divider antar bagian | Sobekan kertas (zig-zag) | Garis daun organik (gelombang lembut) |
| Galeri | Polaroid + washi tape | Kartu spesimen herbarium (tepi bertakik) |
| Surat | Kartu surat bergaris | Halaman diary dengan ilustrasi rambatan bunga di margin |
| Reveal scroll | Fade + geser vertikal | Fade + rotasi mikro (terasa lebih organik) |

Kedua template tetap berbagi struktur "halaman perjalanan" (Bab/Halaman 01–05),
stempel volume di navbar & footer, dan filosofi "cerita, bukan sekadar info" —
inilah yang membuat keduanya terasa satu brand meski tampilannya jauh berbeda.

## 📁 Struktur Folder

```
project/
│
├── index.html            # Struktur halaman (HTML5 semantik)
├── css/
│   └── style.css          # Seluruh styling (mobile-first, responsive)
├── js/
│   ├── config.js            # SATU-SATUNYA file yang perlu diedit per pesanan
│   └── script.js             # Logika interaksi (tidak perlu diubah)
├── assets/
│   ├── images/                 # Foto spesimen (photo1.jpg – photo6.jpg, placeholder)
│   ├── music/                    # File musik latar (music.mp3)
│   └── icons/                      # (opsional) ikon tambahan
└── README.md
```

## 🚀 Cara Menjalankan

1. Buka folder ini di Visual Studio Code.
2. Install ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.
4. Sentuh sampul jurnal bunga di layar untuk membuka halaman pertama.

## 🎨 Cara Mengganti Isi (untuk pesanan baru)

Semua konten ada di **`js/config.js`** — tidak perlu menyentuh `index.html`
atau `script.js`.

```javascript
const config = {
  brand: { name: "...", volume: "Vol. 02", edition: "Bloom", tagline: "..." },
  opening: { kicker: "...", prompt: "...", skipLabel: "..." },
  hero: { title: "...", receiver: "...", subtitle: "...", ctaLabel: "..." },
  gallery: { title: "...", photos: [ { src, caption, specimen }, ... ] },
  letter: { greeting: "...", body: `...`, signature: "..." },
  countdown: { target: "2027-01-01T00:00:00", doneMessage: "..." },
  ending: { quote: "...", replayLabel: "..." },
  music: "assets/music/music.mp3",
  footer: { text: "...", subtext: "..." },
};
```

### Mengganti Foto
Ganti file di `assets/images/` atau path pada `config.gallery.photos`. Field
`specimen` adalah label kecil ala katalog herbarium (mis. "Fig. 01 — Awal
Cerita") yang tampil di bawah setiap foto — boleh dikosongkan.

### Membuat Vol. 03 dan Seterusnya
Ubah `config.brand.volume` dan `config.brand.edition` untuk nama template baru.
Jika ingin identitas visual baru lagi, duplikasi folder ini sebagai titik awal,
lalu ubah token warna di `:root` pada `css/style.css` dan ganti signature
opening animation-nya — supaya tetap "satu brand, banyak wajah".

## 🎨 Palet Warna

| Nama          | Hex       | Peran                         |
|---------------|-----------|--------------------------------|
| Paper         | `#FBF8F1` | latar utama                    |
| Paper Deep    | `#F3EFE2` | latar section selang-seling    |
| Linen         | `#EEE7D6` | latar countdown, jurnal        |
| Sage          | `#A9BE9A` | aksen alami                     |
| Sage Deep     | `#7C9370` | tombol, ikon utama              |
| Forest        | `#3E5641` | judul, latar ending             |
| Blush         | `#E8B4BC` | aksen bunga lembut              |
| Blush Deep    | `#D98FA0` | tanda tangan, aksen hangat       |
| Lavender      | `#C9A8C0` | variasi bunga lapangan           |
| Butter        | `#E8C468` | sparkle, aksen ceria              |

## 🔤 Tipografi

- **Display:** [Cormorant](https://fonts.google.com/specimen/Cormorant) (italic) — serif taman yang elegan
- **Handwritten:** [Dancing Script](https://fonts.google.com/specimen/Dancing+Script) — nama, tanda tangan, label halaman
- **Body:** [Nunito](https://fonts.google.com/specimen/Nunito) — sans-serif hangat

## 🧩 Teknologi

- HTML5 semantik
- CSS3 murni (custom properties, grid, flexbox, clip-path, keyframes)
- JavaScript (Vanilla ES6+) — tanpa dependensi eksternal
- Google Fonts (CDN)

## 📌 Catatan

- Tidak ada framework (Bootstrap/Tailwind/React/Vue) yang digunakan.
- Mobile-first, diuji pada breakpoint mobile → tablet (640px) → desktop (900px, 1024px).
- Semua animasi menghormati `prefers-reduced-motion`.
- Struktur kode dikomentari per bagian agar konsisten dengan pola Vol. 01,
  memudahkan pembuatan Vol. 03 dan seterusnya.
=======
# oneside-template1
Interactive Gift Website Template by TokoAlfa
>>>>>>> 3211cc11a9f303c668765357da73438c1891ddd5
