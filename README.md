# Royal Javanese Heritage — The Enchanted Joglo (React + Vite)

Undangan pernikahan adat Jawa, scroll vertikal, dibangun di atas project undangan hijau sage (sistem scroll, navigasi, RSVP, Wishes, kalender, galeri, gift, musik dipakai ulang).

## Jalankan
```
npm install
npm run dev
npm run build
```
## Ganti data
Semua nama, tanggal, acara, foto, rekening, musik, link ada di **src/config/wedding.js** (nilai saat ini CONTOH).
- Link per tamu: `https://domain.vercel.app/?to=Nama+Tamu`
- Foto: taruh di `public/images/gallery/`. Musik: ganti `public/music/lagu.mp3`.
- Live streaming: isi `live.url` lalu `live.enabled: true`. QRIS: taruh gambar di `public/images/` dan isi `qris`.

## RSVP & Wishes online (Supabase)
Jalankan `supabase/schema.sql`, salin `.env.example` ke `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`. Tanpa itu form berjalan mode demo (localStorage, bukan produksi).

## Deploy
Push ke GitHub (dari dalam folder project ini), import di Vercel (Framework Vite, output `dist`), isi 2 env variable. Ganti `og:image` di `index.html` ke URL absolut domain Anda.

## Aset (`public/images`)
gate (gebyok-frame berlubang, gebyok-door-left/right terpisah, courtyard-joglo) · architecture (joglo-house, pendopo, arch-gate) · wayang (pria, wanita) · ornaments (gunungan, melati-garland, oil-lamp, carved-crest, curtain-left/right) · florals (hibiscus, corner ornament, banana leaf) · birds · frames · backgrounds · gallery.

## Opening
Frame gebyok dan dua daun pintu adalah elemen terpisah. Pintu berputar 3D pada engsel masing-masing (CSS perspective + rotateY), lalu kamera masuk (scale) ke halaman Joglo, lalu cover memudar dan hero mulai reveal. Mendukung `prefers-reduced-motion`.

## Animasi (konsep sama dengan undangan sage)
- Semua kartu, foto, dan judul muncul dari kecil ke besar dengan efek pegas (`Reveal`, `Title`, `PhotoArch` di `src/components/ui.jsx`). Blur otomatis dimatikan di Android.
- Ornamen pojok tiap halaman (`Flora`) tumbuh dari sudutnya lalu bergoyang pelan: ukiran, hibiscus, daun pisang, rangkaian melati, lampu kuningan, dan wayang kecil di sudut bawah.
- Hero: dekorasi tumbuh satu per satu (daun, bunga, gunungan, wayang, burung), nama muncul huruf demi huruf, lalu tanda "Scroll ke bawah".
- Bingkai mempelai: lengkung emas ganda, mahkota ukiran di atas, melati di sisi, bunga di sudut bawah; semua di luar foto.
- Gulir otomatis pelan setelah hero selesai; berhenti jika tamu menyentuh layar, bisa dinyalakan lagi lewat tombol panah di kanan bawah.
- Data contoh: Andika Pratama & Putri Anindya, 23 Januari 2027, Surakarta. Ganti di `src/config/wedding.js`.

## Catatan v3
- Latar utama semua halaman: `public/images/backgrounds/bg-main.webp` (tetap di belakang saat scroll; section transparan).
- RSVP dan Ucapan digabung dalam satu formulir (`src/sections/RSVP.jsx`). Isi `.env` Supabase agar tersimpan online.
- Ornamen sudut memakai parallax scroll (`Flora` di `src/components/ui.jsx`, atur `par`).
- Bingkai mempelai: cermin kayu jati berukir (CSS `.mirror` di `src/styles.css`).

## Catatan v4
- Ornamen sudut (public/images/frames/corner-*.webp) dipakai lewat komponen `Corners` di src/components/ui.jsx; selalu menempel di pojok halaman.
- Pigura mempelai: public/images/frames/frame-carved.webp (foto berada di dalam bingkai, lihat `.pframe` di styles.css).
- Latar tambahan transparan per halaman: `.sec::before` di styles.css.
