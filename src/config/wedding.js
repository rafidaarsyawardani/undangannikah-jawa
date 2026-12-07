// ===== SEMUA DATA UNDANGAN DIEDIT DI SINI =====
// Nama, rekening, alamat, dan link di bawah masih CONTOH (Andika & Putri). Ganti dengan data asli.
const I = (n) => (/\.(jpe?g|png|webp|avif|gif|svg)$/i.test(n) ? `/images/${n}` : `/images/${n}.webp`);
export const wedding = {
  groom: { nick: "Andika", full: "Andika Pratama, S.T.", parents: "Putra dari Bapak Hendra Wijaya & Ibu Sari Wulandari", photo: I("gallery/groom.jpeg"), instagram: "andikapratama" }, // instagram: username tanpa @
  bride: { nick: "Putri", full: "Putri Anindya, S.Pd.", parents: "Putri dari Bapak Budi Santoso & Ibu Ratna Dewi", photo: I("gallery/bride.jpeg"), instagram: "putrianindya" },
  date: "2027-01-23T08:00:00+07:00",
  dateText: "23 . 01 . 2027",
  hashtag: "#AndikaPutri",
  quote: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
  quoteSrc: "QS. Ar-Rum: 21",
  // date: YYYY-MM-DD, start/end: HH:mm (zona Asia/Jakarta)
  events: [
    { id: "akad", title: "Akad Nikah", dayText: "Sabtu, 23 Januari 2027", date: "2027-01-23", start: "08:00", end: "10:00", timeText: "08.00 - 10.00 WIB", place: "Masjid Agung Al-Ikhlas", address: "Jl. Slamet Riyadi No. 10, Kota Surakarta, Jawa Tengah", maps: "https://maps.google.com/?q=Masjid+Agung+Surakarta" },
    { id: "resepsi", title: "Resepsi", dayText: "Sabtu, 23 Januari 2027", date: "2027-01-23", start: "11:00", end: "14:00", timeText: "11.00 - 14.00 WIB", place: "Pendopo Joglo Ageng", address: "Jl. Kemuning No. 5, Kota Surakarta, Jawa Tengah", maps: "https://maps.google.com/?q=Pendopo+Surakarta" },
  ],
  story: [
    { date: "Agustus 2021", title: "Pertama Bertemu", text: "Kami dipertemukan lewat sebuah acara kampus. Dari obrolan singkat, tumbuh rasa nyaman yang sulit dijelaskan.", photo: I("gallery/prewed-pillar") },
    { date: "Juni 2023", title: "Perjalanan Kami", text: "Bersama melewati suka dan duka, kami belajar saling menguatkan dan mendoakan.", photo: I("gallery/prewed-bouquet") },
    { date: "Maret 2026", title: "Lamaran", text: "Dengan restu kedua keluarga, Andika meminang Putri dalam acara sederhana yang penuh haru.", photo: I("gallery/prewed-sea") },
    { date: "Januari 2027", title: "Pernikahan", text: "Insya Allah kami melangkah ke jenjang pernikahan dan memohon doa restu Anda.", photo: I("gallery/prewed-sunset") },
  ],
  coverPhoto: I("gallery/prewed-white-camera"),
  gallery: ["prewed-white-camera", "prewed-park", "prewed-sunset", "prewed-bouquet", "prewed-pillar", "prewed-sea"].map((n) => I("gallery/" + n)),
  closingPhoto: I("gallery/prewed-sea"),
  live: { enabled: false, label: "Live Streaming", note: "Bagi keluarga dan sahabat yang berhalangan hadir, silakan menyaksikan acara kami secara virtual.", url: "" }, // isi url YouTube/Instagram lalu enabled: true
  gifts: [{ bank: "BCA", number: "1234567890", name: "Andika Pratama" }, { bank: "BRI", number: "0987654321", name: "Putri Anindya" }], // CONTOH
  qris: "", // contoh: "/images/qris.png"
  shipping: { name: "Putri Anindya", address: "Jl. Kemuning No. 5, Kota Surakarta, Jawa Tengah 57141", phone: "0812-3456-7890" },
  music: "/music/lagu.mp3",
  features: { live: true, rsvp: true, wishes: true, gift: true },
};
