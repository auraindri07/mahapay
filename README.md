# Mahapay 💳

> **Bayar kebutuhan, lebih mudah dalam satu tempat.**

## Tentang Mahapay 💡

**Mahapay** adalah singkatan dari **Mahasiswa + Pay**. Aplikasi web ini dibuat sebagai tugas mata kuliah Pemrograman Web untuk mensimulasikan pembayaran tagihan, biaya kuliah, pulsa, paket data, dan pengisian saldo.

Mahapay berjalan sepenuhnya di browser menggunakan data simulasi. Aplikasi ini **tidak memakai backend dan tidak memproses uang sungguhan**. Saldo serta transaksi disimpan secara lokal di browser melalui `localStorage`.

## Demo 🚀

- **GitHub Pages:** [https://auraindri07.github.io/mahapay/](https://auraindri07.github.io/mahapay/)
- **Video demo YouTube:** [https://youtu.be/VIDEO_ID](https://youtu.be/VIDEO_ID) *(ganti dengan tautan video setelah diunggah)*

## Screenshot 🖼️

Tambahkan gambar ke folder `screenshots/` dengan nama file berikut.

### Desktop

![Beranda Desktop](screenshots/desktop-beranda.png)

![Riwayat Desktop](screenshots/desktop-riwayat.png)

### Mobile

![Beranda Mobile](screenshots/mobile-beranda.png)

![Pembayaran Mobile](screenshots/mobile-pembayaran.png)

## Cara Menjalankan

1. Unduh atau clone repository.
2. Buka `index.html` langsung di browser, atau buka folder proyek di Visual Studio Code dan jalankan menggunakan ekstensi **Live Server**.
3. Koneksi internet diperlukan untuk memuat Google Fonts dan pustaka Chart.js, qrcode.js, serta jsPDF dari CDN.

Tidak ada proses build atau instalasi package. Semua pembayaran dan data hanya simulasi lokal.

## Fitur ✨

### Beranda

- Menampilkan saldo simulasi, akses cepat layanan, dan banner promo.
- Menampilkan transaksi terbaru serta ringkasan dan grafik pengeluaran tujuh hari terakhir.
- Tombol **Isi saldo** membuka modal top up dengan nominal cepat dan nominal custom.

### Bayar Tagihan

- Memeriksa tagihan simulasi **PLN, PDAM, Internet, dan Seminar/Event** berdasarkan nomor pelanggan atau kode seminar.
- Menampilkan nama, alamat/periode, rincian tagihan, denda, total, dan jatuh tempo.
- Menyediakan tiga metode pembayaran simulasi: **Virtual Account**, **QRIS**, dan **Bayar di Kasir**.

### Biaya Kuliah / SPP

- Mencari cicilan berdasarkan NIM 12 digit dan menampilkan status setiap cicilan.
- Memungkinkan pemilihan beberapa cicilan yang belum lunas sekaligus.
- Menyediakan pencarian detail melalui kode tagihan akademik.
- Status cicilan yang berhasil dibayar disimpan di browser.

### Isi Pulsa & Paket Data

- Menyediakan pulsa dan paket data untuk Telkomsel, XL Axiata, Indosat Ooredoo, Tri, Smartfren, dan Axis.
- Mendeteksi provider dari prefix nomor HP.
- Mendukung pilihan nominal pulsa dan nominal custom, serta menampilkan ringkasan sebelum pembayaran.

### Riwayat Transaksi

- Menampilkan transaksi tersimpan dengan filter kategori, tanggal, status, dan pencarian.
- Menyediakan struk, cetak struk, unduh PDF, grafik pengeluaran per kategori dan per hari, serta konfirmasi sebelum riwayat dihapus.
- Transaksi **Top Up Saldo** ditampilkan sebagai pemasukan bertanda `+` dan tidak dijumlahkan sebagai pengeluaran.

### Top Up Saldo

- Menyediakan pilihan cepat Rp50.000, Rp100.000, Rp250.000, Rp500.000, dan Rp1.000.000.
- Menerima nominal custom Rp10.000–Rp10.000.000 melalui Transfer Bank, E-Wallet, atau Kartu Debit.
- Menambah saldo simulasi, menyimpan transaksi pemasukan, dan memperbarui saldo setelah proses selesai.

### Fitur Pendukung

- Tiga metode pembayaran tagihan: **Virtual Account** (instruksi BCA, BNI, dan Mandiri), **QRIS** dengan batas waktu lima menit, dan **Bayar di Kasir**.
- Struk transaksi dapat dicetak atau diunduh sebagai PDF.
- Toast sukses, error, dan info; mode terang/gelap; state loading; serta validasi form.
- Saldo, transaksi, dan status cicilan disimpan di `localStorage`.
- Grafik menggunakan Chart.js; antarmuka menggunakan HTML semantik, ARIA, dan dukungan navigasi keyboard.
- Layout responsif untuk desktop, tablet, dan mobile.

## Data Simulasi untuk Tes 🧪

Semua nomor dan identitas pada tabel berikut adalah data dummy dari [`js/data.js`](js/data.js).

### Nomor Tagihan PLN

| Nomor pelanggan | Status |
| --- | --- |
| `123456789012` | Belum Lunas |
| `234567890123` | Belum Lunas |
| `345678901234` | Belum Lunas |
| `456789012345` | Belum Lunas |
| `567890123456` | Lunas |

### Nomor Tagihan PDAM

| Nomor pelanggan | Status |
| --- | --- |
| `7201003456` | Belum Lunas |
| `7202007891` | Belum Lunas |
| `7203012468` | Lunas |

### Nomor Tagihan Internet

| Nomor pelanggan | Provider | Status |
| --- | --- | --- |
| `880012345678` | NusaFiber | Belum Lunas |
| `880023456789` | LintasNet | Belum Lunas |
| `880034567890` | CepatOnline | Lunas |

### NIM dan Status Cicilan

| NIM | Jumlah cicilan | Lunas | Belum lunas |
| --- | ---: | ---: | ---: |
| `202310000001` | 8 | 2 | 6 |
| `202310000002` | 8 | 4 | 4 |
| `202310000003` | 8 | 3 | 5 |
| `202310000004` | 8 | 8 | 0 |

### Kode Tagihan Akademik

| Kode tagihan | NIM | Jenis | Semester | Jumlah | Status |
| --- | --- | --- | --- | ---: | --- |
| `202520000123456` | `202310000001` | Tagihan UTS | `20252` | Rp750.000 | Belum Lunas |
| `202520000123457` | `202310000001` | Tagihan UAS | `20252` | Rp850.000 | Lunas |
| `202520000123458` | `202310000002` | Tagihan SPP | `20252` | Rp2.500.000 | Belum Lunas |
| `202520000123459` | `202310000003` | Tagihan praktikum | `20252` | Rp475.000 | Belum Lunas |
| `202520000123460` | `202310000004` | Tagihan UTS | `20261` | Rp800.000 | Lunas |

### Kode Seminar/Event

| Kode | Nama peserta | Acara | Tanggal | Lokasi | Biaya | Status |
| --- | --- | --- | --- | --- | ---: | --- |
| `SEM2026A01` | Dimas Prakoso | Seminar Teknologi Finansial 2026 | 18 Desember 2026 | Auditorium Cendekia, Bandung | Rp175.000 | Belum Lunas |
| `WEB-2026-017` | Alya Maharani | Workshop UI/UX untuk Pemula | 20 Desember 2026 | Gedung Kreativa, Jakarta | Rp225.000 | Belum Lunas |
| `EVT7K2M9` | Reza Firmansyah | Festival Inovasi Kampus | 22 Desember 2026 | Pusat Konvensi Nusantara, Yogyakarta | Rp125.000 | Belum Lunas |

### Contoh Nomor HP dan Provider

| Nomor contoh | Provider terdeteksi |
| --- | --- |
| `081234567890` | Telkomsel |
| `081712345678` | XL Axiata |
| `085612345678` | Indosat Ooredoo |
| `089512345678` | Tri |
| `088112345678` | Smartfren |
| `083812345678` | Axis |

## Edge Case yang Ditangani 🧭

- Nomor pelanggan atau kode seminar yang tidak valid, tidak ditemukan, atau tagihannya sudah lunas.
- NIM yang formatnya tidak sesuai atau tidak terdaftar; cicilan yang sudah lunas tidak dapat dipilih; NIM dengan seluruh cicilan lunas tidak memiliki tagihan untuk dibayar.
- Kode tagihan akademik yang tidak ditemukan atau sudah lunas.
- Nomor HP yang formatnya salah atau prefix provider tidak dikenal; nominal pulsa custom di bawah minimum atau bukan kelipatan Rp1.000.
- Nominal top up kosong, bukan angka bulat, di bawah Rp10.000, atau di atas Rp10.000.000.
- Pembayaran tanpa memilih metode, saldo yang tidak cukup, serta QRIS yang belum siap atau kedaluwarsa.
- Rentang tanggal riwayat yang tidak valid, hasil filter kosong, dan konfirmasi sebelum menghapus riwayat.
- Kegagalan membaca atau menyimpan data lokal ditangani dengan pesan yang sesuai.

## Teknologi 🛠️

- **HTML5** — struktur dan elemen semantik.
- **CSS3** — layout responsif, Grid/Flexbox, custom properties, dan tema terang/gelap.
- **Vanilla JavaScript (ES6+)** — interaksi SPA, validasi, dan pengelolaan state tanpa framework.
- **Chart.js 4.4.7** — grafik pengeluaran.
- **qrcode.js 1.0.0** — QRIS simulasi.
- **jsPDF 2.5.1** — unduh struk PDF.
- **Plus Jakarta Sans** — font dari Google Fonts.

## Struktur Folder

```text
Mahapay/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── data.js
│   └── utils.js
└── screenshots/
    └── .gitkeep
```

## Identitas Pembuat 👤

- **Nama:** Aura Indri Aprilia
- **NIM:** 231011403707
- **Kelas:** 07 TPLE 016