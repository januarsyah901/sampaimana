# Sampaimana — Sampai Mana

Sampaimana adalah pelacak perkembangan kasus hukum publik Indonesia. Publik yang baru
mengetahui sebuah kasus dari berita dapat melihat kasus tersebut sudah sampai tahap
mana — pelaporan, penyidikan, penuntutan, persidangan, hingga putusan — dalam satu
linimasa berbahasa awam, lengkap dengan sumber dan status verifikasi di tiap tahap.

- **Live:** https://sampaimana.hallojanu.me
- **Kompetisi:** Techcomfest 2027, kategori Web Application,
  sub-tema Smart Governance & Public Service
- **Tim Kurakuraninja** (Universitas Gadjah Mada): Januarsyah Akbar,
  Naila Zidna Ilma, Muhammad Abel Abhinaya Riananto

## Struktur monorepo

| Folder | Isi |
| --- | --- |
| `web/` | Frontend React Router + Vite + TypeScript |
| `api/` | Backend API + Prisma (PostgreSQL) |

Riwayat commit `web/` dan `api/` dipertahankan dari repo asalnya
([mrfroglab/sampaimana](https://github.com/mrfroglab/sampaimana) dan
[mrfroglab/api-sampaimana](https://github.com/mrfroglab/api-sampaimana)).

## Menjalankan lokal

Prasyarat: Node.js dan pnpm. Salin berkas contoh environment di masing-masing
folder (`api/.env.example`) menjadi `.env` dan isi nilainya, lalu:

```bash
# API
cd api && pnpm install && pnpm dev

# Web (terminal terpisah)
cd web && pnpm install && pnpm dev
```

Detail perintah dan konfigurasi ada di README masing-masing folder.

## Catatan data

Data kasus yang tampil pada versi live saat ini masih berupa data demo/draf untuk
keperluan pengembangan dan lomba, bukan data resmi dan bukan data real-time.
Sampaimana tidak terintegrasi dengan SPPT-TI atau lembaga penegak hukum mana pun;
posisinya melengkapi kanal resmi dengan membantu publik menemukan dan memahami
perkembangan kasus sebelum/selain melacaknya lewat nomor perkara.
