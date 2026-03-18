# Teknos Tracking Pesanan (Resi)

Aplikasi *front-end* berbasis web ringan yang dirancang untuk memfasilitasi pelanggan dalam melacak status pesanan mereka secara mandiri. Aplikasi ini dibuat dengan antarmuka yang bersih (UI/UX) dan responsif.

## 🚀 Fitur Utama

* **Pencarian Nomor Resi/Pesanan:** Form input utama untuk mengecek status paket atau layanan.
* **Timeline Status Pesanan:** Menampilkan histori perjalanan pesanan secara visual (menunggu konfirmasi, diproses, dikirim, selesai).
* **Integrasi Data Ringan:** Menggunakan konfigurasi JSON (`sheets-config.json`) yang dipersiapkan untuk menarik data status pesanan secara dinamis (misal: dari Google Sheets API atau layanan *backend* pihak ketiga).
* **Desain Responsif:** Tampilan yang menyesuaikan dengan berbagai ukuran layar (Desktop, Tablet, Mobile).

## 🛠️ Tech Stack

* **HTML5:** Struktur utama halaman (`index.html`).
* **CSS3:** *Styling* dan animasi antarmuka (`style.css`).
* **Vanilla JavaScript:** Logika pencarian, interaksi DOM, dan pemrosesan data JSON (`script.js`).
* **Asset:** Logo vektor format SVG (`LOGO TEKNOS.svg`).

## 📂 Struktur Direktori

```text
├── assets/                 # (Opsional - Jika logo dipindah ke folder ini)
├── index.html              # Halaman utama antarmuka pelacakan
├── style.css               # Aturan gaya visual (UI)
├── script.js               # Logika fungsionalitas pencarian & rendering data
├── sheets-config.json      # Konfigurasi endpoint/kredensial untuk integrasi data
└── LOGO TEKNOS.svg         # Logo identitas aplikasi
⚙️ Panduan Penggunaan (Development)
Proyek ini adalah aplikasi front-end statis, sehingga sangat mudah untuk dijalankan.

Kloning Repositori:

Bash
git clone <url-repositori>
cd <nama-folder-proyek>
Jalankan Aplikasi:
Karena tidak memerlukan server-side rendering (seperti PHP/Node.js), Anda bisa langsung membuka file index.html menggunakan browser web apa saja.
Direkomendasikan: Gunakan ekstensi seperti Live Server di VS Code untuk pengalaman development yang lebih baik (auto-reload).

Konfigurasi Data:
Buka file sheets-config.json dan script.js untuk menyesuaikan URL endpoint atau API Key jika Anda menghubungkannya ke Google Sheets atau sistem logistik Anda.

🛡️ Catatan Keamanan (Mandatory)
Pastikan file sheets-config.json TIDAK mengekspos API Key atau kredensial yang sensitif secara publik jika endpoint tersebut memiliki akses tulis (write access) ke database Anda. Jika menggunakan Google Sheets API, batasi API Key hanya untuk akses baca (read-only) dan batasi berdasarkan HTTP Referrer.


***

### Langkah `git commit` untuk MVP Ini

Karena ini adalah proyek *front-end*, pesan *commit*-nya juga harus fokus ke tampilan dan fungsi tersebut. Gunakan perintah ini di terminal Anda:

```bash
# 1. Inisialisasi git (jika belum)
git init

# 2. Amankan file konfigurasi jika berisi API Key asli (Opsional, buat .gitignore)
# echo "sheets-config.json" > .gitignore 

# 3. Tambahkan semua file
git add .

# 4. Commit pesan dengan standar Agile/Conventional Commits
git commit -m "feat: build order tracking interface and Google Sheets integration logic"

# 5. Ganti branch ke main
git branch -M main

# 6. Tambahkan remote repository
git remote add origin https://github.com/username-lu/nama-repo-lu.git

# 7. Push kode ke GitHub
git push -u origin main