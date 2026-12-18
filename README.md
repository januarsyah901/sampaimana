<p align="center">
  <a href="https://sampaimana.hallojanu.me"><img src="docs/assets/banner-situs.svg" alt="Sampai Mana, ikuti perkembangan kasus publik tahap demi tahap. Kunjungi sampaimana.hallojanu.me" width="100%"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Techcomfest_2027-Web_Application-ff5a00" alt="Techcomfest 2027 Web Application">
  <img src="https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&amp;logoColor=white" alt="Node.js 22 atau lebih baru">
  <img src="https://img.shields.io/badge/pnpm-10.18-F69220?logo=pnpm&amp;logoColor=white" alt="pnpm 10.18">
  <img src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&amp;logoColor=white" alt="React Router 7">
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&amp;logoColor=white" alt="PostgreSQL 16">
</p>

**Sampai Mana membantu publik mengikuti perkembangan kasus hukum di Indonesia melalui linimasa yang mudah dibaca, dilengkapi sumber dan status verifikasi.** Dari berita pertama hingga putusan, pembaca bisa melihat tahap kasus dan memeriksa informasi yang tersedia di satu tempat.

<p align="center">
  <a href="https://demo-sampaimana.hallojanu.me"><strong>Coba Demo</strong></a> ·
  <a href="https://sampaimana.hallojanu.me">Situs utama</a> ·
  <a href="https://sampaimana.hallojanu.me/kasus">Jelajahi kasus</a> ·
  <a href="https://sampaimana.hallojanu.me/data">Data dan API</a>
</p>

<p align="center">
  <img src="docs/assets/alur-kasus.svg" alt="Ilustrasi alur kasus hukum dari pelaporan hingga putusan" width="860">
</p>

## Akses demo untuk juri

Buka **[demo Sampai Mana](https://demo-sampaimana.hallojanu.me)** untuk mencoba fitur publik dan fitur yang memerlukan login. Demo menyediakan akses langsung melalui pilihan peran, sehingga **juri tidak perlu memasukkan email atau kata sandi**.

1. Klik tombol **Mode Demo** di kanan bawah halaman.
2. Pilih tab **Ganti Peran**, lalu pilih salah satu akun demo.
3. Gunakan tab **Preview Fitur** untuk membuka contoh alur yang tersedia. Pilih peran lain kapan saja melalui panel yang sama.

| Peran demo | Fitur yang dapat dicoba |
| --- | --- |
| **Redaksi Utama** | Akses meja redaksi, pengelolaan pengguna, kategori, moderasi, koreksi, dan log audit. |
| **Editor Perkara** | Menambah dan menyunting kasus, memverifikasi sumber, serta memoderasi kontribusi dan koreksi. |
| **Peninjau Independen** | Meninjau informasi di meja redaksi dengan akses baca saja. |
| **Kontributor Publik** | Mengikuti kasus, melihat notifikasi, dan mengirim kontribusi. |

Panel demo juga menyediakan opsi **Reset data**. Data pada lingkungan demo dapat berubah atau direset saat digunakan bersama; jangan masukkan data pribadi atau informasi sensitif. Situs utama tersedia terpisah di [sampaimana.hallojanu.me](https://sampaimana.hallojanu.me).

## Kenapa Sampai Mana?

Kasus publik sering ramai saat pertama diberitakan, tetapi perkembangannya tersebar di berbagai sumber. Pembaca perlu mencari ulang untuk memahami apa yang sudah terjadi dan apa yang masih berjalan.

Sampai Mana menyusun informasi tersebut dalam satu linimasa. Setiap tahap dapat dilengkapi sumber, sementara riwayat perubahan dan mekanisme koreksi membantu pembaca menelusuri kembali informasi yang ditampilkan.

## Yang bisa dilakukan

- **Menelusuri kasus.** Cari dan saring kasus, lalu lihat tahap, linimasa, pihak terkait, dan sumbernya.
- **Memeriksa perkembangan.** Lihat status verifikasi sumber dan riwayat perubahan kasus.
- **Berpartisipasi.** Ikuti kasus untuk mendapat notifikasi, kirim informasi pendukung, atau ajukan koreksi dan hak jawab.
- **Memahami pola.** Lihat statistik durasi dan unduh data publik dalam format CSV atau JSON.
- **Mengelola informasi.** Meja redaksi mendukung moderasi kontribusi, pengelolaan sumber, dan pembaruan tahapan.

## Cara kerjanya

```mermaid
flowchart LR
    A["Pembaca dan kontributor"] --> B["Web<br/>React Router"]
    C["Redaksi"] --> B
    B --> D["API<br/>Express + Prisma"]
    D --> E[("PostgreSQL")]
    D --> F["Sumber, revisi,<br/>dan notifikasi"]
```

| Bagian | Teknologi | Peran |
| --- | --- | --- |
| [`web/`](web/) | React 19, React Router 7, TypeScript, Tailwind CSS 4 | Situs publik dan meja redaksi |
| [`api/`](api/) | Node.js, Express 5, Prisma 6 | API, autentikasi, dan pengelolaan kasus |
| Database | PostgreSQL 16 | Penyimpanan kasus, sumber, akun, dan riwayat |

## Menjalankan di lokal

Siapkan **Node.js 22 atau lebih baru**, **pnpm 10.18**, dan PostgreSQL. Contoh berikut memakai Docker untuk database lokal.

```bash
git clone https://github.com/januarsyah901/sampaimana.git
cd sampaimana

docker run -d --name sampaimana-devdb \
  -e POSTGRES_USER=sm -e POSTGRES_PASSWORD=sm \
  -e POSTGRES_DB=sampaimana -p 127.0.0.1:55432:5432 postgres:16-alpine
```

Jalankan API di terminal pertama:

```bash
cd api
cp .env.example .env
# Isi JWT_SECRET di .env dengan string acak minimal 32 karakter.
# Gunakan: openssl rand -hex 32
pnpm install
pnpm migrate:deploy
pnpm seed
pnpm dev
```

Jalankan web di terminal kedua:

```bash
cd web
pnpm install
pnpm dev
```

Buka `http://localhost:5173`. Dokumentasi API tersedia di `http://localhost:5000/api/docs`. Seed bawaan menyiapkan kategori dasar. Untuk mengisi kasus demo dan membuat akun redaksi lokal, ikuti petunjuk di [README API](api/README.md).

## Pengujian

```bash
# Dari folder api/
pnpm test:unit

# Dari folder web/
pnpm typecheck
pnpm lint
pnpm build
```

Tes integrasi API memerlukan database PostgreSQL terpisah. Lihat [README API](api/README.md) dan [README web](web/README.md) untuk konfigurasi dan perintah lainnya.

## Catatan data

Data kasus yang tampil pada versi live saat ini masih berupa **data demo atau draf** untuk pengembangan dan lomba. Data tersebut bukan data resmi dan bukan data real-time. Sampai Mana tidak terintegrasi dengan SPPT-TI atau lembaga penegak hukum mana pun. Periksa sumber yang tersedia dan kanal resmi sebelum mengambil keputusan berdasarkan informasi kasus.

## Tim

Dibuat oleh **Kurakuraninja**, Universitas Gadjah Mada, untuk **Techcomfest 2027**, kategori Web Application, subtema Smart Governance & Public Service.

- Januarsyah Akbar
- Naila Zidna Ilma
- Muhammad Abel Abhinaya Riananto

Riwayat `web/` dan `api/` berasal dari [repo web](https://github.com/mrfroglab/sampaimana) dan [repo API](https://github.com/mrfroglab/api-sampaimana).
