# 🍽️ Masakin - Premium Catering Web Application (Digital Product)

Terima kasih telah membeli source code **Masakin**, template website katering premium yang dirancang khusus untuk bisnis katering, restoran, atau layanan makanan pesan antar. Template ini dibangun dengan teknologi modern untuk memberikan performa yang cepat, desain yang mewah (premium aesthetic), dan sistem pemesanan langsung terintegrasi dengan WhatsApp.

## 🚀 Fitur Unggulan

- **Desain Premium & Modern**: Tampilan UI/UX elegan dengan animasi transisi yang halus (*scroll reveal*).
- **Sistem Keranjang Belanja (Cart System)**: Panel keranjang dinamis dengan perhitungan subtotal otomatis dan biaya pengiriman.
- **Checkout via WhatsApp**: Pembeli akan otomatis diarahkan ke WhatsApp Admin dengan rincian pesanan yang terformat rapi.
- **Fully Responsive**: Tampilan optimal di semua layar perangkat (Desktop, Tablet, dan Mobile).
- **Mudah Dikustomisasi**: Seluruh konten produk, harga, dan informasi kontak disimpan dalam satu file data terpusat.
- **Formulir Konsultasi**: Formulir responsif untuk prospek klien Corporate/Wedding.

## 🛠️ Teknologi yang Digunakan

- **Framework**: React.js
- **Build Tool**: Vite (Sangat cepat untuk *development* & *build*)
- **Styling**: Vanilla CSS murni (Lebih ringan dan mudah disesuaikan tanpa perlu belajar framework CSS tambahan)

---

## ⚙️ Panduan Instalasi & Penggunaan Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan website ini di komputer Anda:

### 1. Persiapan Kebutuhan
Pastikan komputer Anda sudah terinstal **Node.js** (versi 18 ke atas sangat disarankan). Anda bisa mengunduhnya secara gratis di [nodejs.org](https://nodejs.org/).

### 2. Instalasi Dependensi
Buka terminal/command prompt, arahkan ke dalam folder proyek `Masakin` ini, lalu jalankan perintah berikut:
```bash
npm install
```

### 3. Menjalankan Mode Development
Untuk melihat dan mengedit website di browser Anda, jalankan:
```bash
npm run dev
```
Buka URL lokal yang muncul di terminal (biasanya `http://localhost:5173/`). Setiap perubahan kode yang Anda simpan akan langsung memperbarui tampilan di browser.

---

## 📝 Panduan Kustomisasi Website

Anda **tidak perlu mengerti bahasa pemrograman yang rumit** untuk mengubah isi konten website ini. Semua data menu, harga, profil perusahaan, hingga nomor WhatsApp terpusat di satu file data.

1. Buka folder `src/data/` dan edit file **`data.js`**.
2. Di dalam file tersebut, Anda dapat memodifikasi:
   - **`nasiBox` & `snackBox`**: Menambah atau mengubah daftar produk katering, harga, deskripsi, isian (komposisi), dan URL gambar.
   - **`siteData.hero`**: Mengubah teks *headline* utama, deskripsi layar awal, dan gambar latar belakang utama.
   - **`siteData.about` & `siteData.testimonials`**: Memodifikasi teks *copywriting* profil usaha, keunggulan layanan, dan testimoni pelanggan.
   - **`siteData.contact.wa` (SANGAT PENTING)**: Ubah nilainya dengan **nomor WhatsApp bisnis Anda**. (Gunakan format kode negara tanpa simbol +, contoh: `"6281234567890"`). Ini krusial agar pesanan dari keranjang belanja pelanggan masuk ke WhatsApp Anda yang benar.

### Mengganti Gambar
Untuk gambar produk dan galeri, Anda bisa menggunakan *URL/Link* gambar dari internet, atau memasukkan file gambar (.jpg/.png) ke dalam folder `public/`, lalu memanggilnya langsung di `data.js` (contoh: `"/gambar-nasi-box.jpg"`).

---

## 📦 Panduan Build & Deploy (Online-kan Website)

Ketika konten website sudah selesai dikustomisasi dan siap untuk dipublikasikan secara online, Anda perlu melakukan proses *build*.

```bash
npm run build
```
Perintah ini akan secara otomatis membuat folder baru bernama **`dist/`**. Isi dari folder `dist/` inilah yang sudah dioptimasi dan siap Anda unggah (upload) ke layanan *hosting* publik.

**Rekomendasi Layanan Hosting (Gratis & Mudah):**
- **Vercel** atau **Netlify**: Anda cukup membuat akun di sana, lalu melakukan fitur *Drag & Drop* (tarik dan lepas) folder `dist/` ke dashboard mereka, atau mengintegrasikannya melalui akun GitHub Anda.

---

*Terima kasih atas pembelian Anda. Semoga template ini membantu meningkatkan omset dan profesionalitas bisnis katering Anda!*
