/**
 * data.js — CampusNeed
 * ============================================================
 * File ini berisi SEMUA DATA KONTEN website.
 * Kalau mau ganti teks, ikon, harga, nama anggota, dll —
 * cukup edit file ini saja, tidak perlu buka index.html.
 * ============================================================
 */

// -------------------------------------------------------
// DATA: Listing contoh di Hero Card (sisi kanan hero)
// -------------------------------------------------------
const heroListings = [
  {
    icon: "📷",
    type: "rent",          // "rent" = oranye, "sell" = biru
    name: "Kamera DSLR Canon",
    sub: "Jarak 200m • Terverifikasi KTM",
    price: "Rp45rb/hari",
    tag: "SEWA",
    tagClass: "tag-rent",
  },
  {
    icon: "🛋️",
    type: "sell",
    name: "Meja Belajar Portable",
    sub: "Kondisi Good • Jarak 300m",
    price: "Rp85rb",
    tag: "JUAL",
    tagClass: "tag-sell",
  },
  {
    icon: "💻",
    type: "rent",
    name: "Laptop Asus VivoBook",
    sub: "Jarak 500m • Deposit Aman",
    price: "Rp80rb/hari",
    tag: "SEWA",
    tagClass: "tag-rent",
  },
];

// -------------------------------------------------------
// DATA: Mini statistik di bawah hero card
// -------------------------------------------------------
const heroStats = [
  { num: "2x",  label: "Transaksi/tahun per mahasiswa" },
  { num: "0%",  label: "Ongkir, COD di kampus" },
];

// -------------------------------------------------------
// DATA: Section Masalah
// -------------------------------------------------------
const problems = [
  {
    icon: "💸",
    iconClass: "p1",   // p1=kuning, p2=pink, p3=biru muda — lihat style.css
    title: "Perangkat Mahal, Dipakai Sekali",
    desc: "Kamera DSLR, tripod, jas sidang, kebaya wisuda — harga beli mahal tapi frekuensi pakai sangat rendah. Belanja barang untuk sekali pakai jelas pemborosan.",
  },
  {
    icon: "📦",
    iconClass: "p2",
    title: "Barang Kos Numpuk Saat Lulus",
    desc: "Dispenser, kasur lipat, meja belajar — susah dibawa pulang, dijual murah ke pengepul. Padahal mahasiswa baru sangat butuh barang-barang ini!",
  },
  {
    icon: "⚠️",
    iconClass: "p3",
    title: "Transaksi Informal Rawan Tipu",
    desc: "Jual-beli di grup WhatsApp dan menfess Twitter tidak ada jaminan keamanan. Uang sudah transfer, barang tidak datang — tidak ada pihak yang bisa diminta pertanggungjawaban.",
  },
];

// -------------------------------------------------------
// DATA: Section Fitur — Modul Rent
// -------------------------------------------------------
const rentFeatures = [
  "Katalog berbasis radius lokasi kampus",
  "Kalkulator tarif per jam/hari/minggu otomatis",
  "Sistem deposit jaminan via Escrow",
  "Kalender reservasi untuk cegah double booking",
  "OTP konfirmasi saat serah terima barang",
];

// -------------------------------------------------------
// DATA: Section Fitur — Modul Sell (Preloved)
// -------------------------------------------------------
const sellFeatures = [
  "Katalog barang kos bekas layak pakai",
  "Label kondisi transparan (Like New/Good/Fair)",
  "Tombol \"Amankan Barang\" cegah double buyer",
  "Dana escrow — aman sebelum barang diterima",
  "COD di kampus atau kurir instan lokal",
];

// -------------------------------------------------------
// DATA: Section Keamanan
// -------------------------------------------------------
const securityFeatures = [
  {
    icon: "🪪",
    title: "Double KYC — KTM + KTP",
    desc: "Setiap pengguna wajib verifikasi Kartu Tanda Mahasiswa aktif dan KTP. Identitas ganda ini menciptakan akuntabilitas nyata — pelanggar menghadapi sanksi akademik langsung.",
  },
  {
    icon: "🏦",
    title: "Rekening Bersama (Escrow)",
    desc: "Dana sewa, deposit jaminan, dan harga jual ditahan platform selama transaksi berlangsung. Dana hanya cair ke pemilik setelah barang dikonfirmasi diterima dengan kondisi baik.",
  },
  {
    icon: "🔐",
    title: "Validasi OTP Serah Terima",
    desc: "Kode OTP diberikan penyewa ke pemilik saat COD sebagai bukti digital bahwa barang sudah diterima dalam kondisi sesuai. Ini memicu pencairan dana secara otomatis.",
  },
  {
    icon: "⚖️",
    title: "Mediasi Sengketa Komunitas",
    desc: "Jika terjadi kerusakan atau ketidaksesuaian, platform memfasilitasi klaim deposit secara adil. Pelanggaran terbukti berujung sanksi administratif di tingkat akademik kampus.",
  },
];

// -------------------------------------------------------
// DATA: Section USP (Keunggulan Kompetitif)
// -------------------------------------------------------
const uspItems = [
  {
    num: "01",
    icon: "📍",
    title: "Hyperlocal Discovery — Zero Ongkir",
    desc: "Pencarian berbasis radius kampus. Semua transaksi COD langsung di area kampus — tidak ada ongkos kirim, tidak ada menunggu 2 hari pengiriman. Butuh kamera besok? Dapat hari ini.",
  },
  {
    num: "02",
    icon: "🛡️",
    title: "Double KYC — Trust Berbasis Komunitas",
    desc: "Satu-satunya platform yang mempertaruhkan status akademis sebagai jaminan. Ketika identitas kampus dipakai, akuntabilitas menjadi nyata — bukan sekadar username anonim.",
  },
  {
    num: "03",
    icon: "🔄",
    title: "Ekosistem Sirkular Terintegrasi",
    desc: "Satu dasbor untuk Rent dan Preloved. Barang yang dibeli maba bisa disewakan saat menganggur, lalu dijual saat lulus — perputaran nilai guna maksimal, limbah minimum.",
  },
];

// -------------------------------------------------------
// DATA: Section Alur / Cara Kerja
// -------------------------------------------------------
const flowSteps = [
  {
    icon: "🪪",
    title: "Daftar & Verifikasi",
    desc: "Upload KTM aktif dan KTP untuk mendapatkan akses penuh platform",
  },
  {
    icon: "🔍",
    title: "Cari atau Listing",
    desc: "Cari barang di sekitar kampus atau pasang listing aset yang ingin disewakan/dijual",
  },
  {
    icon: "🏦",
    title: "Bayar via Escrow",
    desc: "Pembayaran aman ditahan platform hingga kedua pihak konfirmasi transaksi",
  },
  {
    icon: "🤝",
    title: "COD & OTP Selesai",
    desc: "Ketemu di kampus, cek barang, input OTP — dana otomatis cair ke pemilik",
  },
];

// -------------------------------------------------------
// DATA: Section Tim
// -------------------------------------------------------
const teamMembers = [
  {
    initials: "AA",
    avatarColor: "",    // kosong = pakai warna default navy dari CSS
    name: "Aprillia Anung Anindhita",
    nim: "11230910000057",
    prodi: "Teknik Informatika",
    fakultas: "Fakultas Sains dan Teknologi",
    univ: "UIN Syarif Hidayatullah Jakarta",
  },
  {
    initials: "RA",
    avatarColor: "var(--orange)",   // warna avatar berbeda
    name: "Revany Angel Pursan Septriariel",
    nim: "11230910000066",
    prodi: "Teknik Informatika",
    fakultas: "Fakultas Sains dan Teknologi",
    univ: "UIN Syarif Hidayatullah Jakarta",
  },
];

// -------------------------------------------------------
// DATA: Footer & Info Akademik
// -------------------------------------------------------
const footerInfo = {
  brandName: "CampusNeed",
  year: "2026",
  tagline: "Platform Sewa & Jual Barang Mahasiswa Indonesia",
  dosen: "Nurul Faizah Rozy",
  institusi: "UIN Syarif Hidayatullah Jakarta 2026 M / 1447 H",
  mataKuliah: "Laporan UAS Technopreneurship",
  kontakEmail: "campusneed@example.com",
};
