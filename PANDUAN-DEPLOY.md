# Panduan Pasang: I Like Playing Balap Karung

## Struktur folder
```
web-balap-karung/          ← folder inilah yang di-push (git init di sini)
├── index.html
├── css/style.css
├── js/config.js           ← alamat GAS (boleh kosong)
├── js/data.js             ← materi dan soal
├── js/app.js
├── assets/images/         ← logo dan gambar Anda
├── DAFTAR-GAMBAR.md
└── PANDUAN-DEPLOY.md
Kode.gs                    ← terpisah, hanya untuk Apps Script (jangan di-push)
```

## A. Siapkan gambar
1. Simpan logo S.R.L Course sebagai `assets/images/logo-srl.png`.
2. Buat gambar 3D sesuai `DAFTAR-GAMBAR.md`, simpan di folder yang sama.
3. Gambar yang belum ada akan tampil sebagai kotak berisi deskripsi adegan.

## B. Google Apps Script (opsional)
Web sudah berjalan tanpa bagian ini. Lewati jika tidak perlu.
1. Buka https://script.google.com lalu **Proyek baru**.
2. Hapus isi `Code.gs`, tempel seluruh isi `Kode.gs`, simpan.
3. **Deploy > Deployment baru > Aplikasi web**. Jalankan sebagai: **Saya**. Akses: **Siapa saja**.
4. Salin URL yang berakhiran `/exec`.
5. Buka URL itu di browser. Harus tampil teks JSON diawali `{"success":true`.
6. Tempel ke `js/config.js`: `GAS_URL: 'https://script.google.com/macros/s/.../exec',`

Setelah mengubah `Kode.gs`: **Deploy > Kelola deployment > Edit > Versi baru**.
Jika GAS tidak terjangkau, web otomatis memakai `js/data.js`.

## C. GitHub Pages
1. Pasang Git (https://git-scm.com) dan buat akun di https://github.com.
2. Di GitHub: **+ > New repository**, nama `balap-karung`, pilih **Public**, jangan centang README.
3. Ekstrak ZIP. Buka folder yang langsung berisi `index.html`, ketik `powershell` di address bar, Enter.
4. Jalankan satu per satu (ganti USERNAME, nama, dan email):
```
git config --global user.name "Nama Anda"
git config --global user.email "email@anda.com"
git init
git add .
git commit -m "Upload pertama"
git branch -M main
git remote add origin https://github.com/USERNAME/balap-karung.git
git push -u origin main
```
Jika diminta password di terminal, pakai **Personal Access Token** (https://github.com/settings/tokens, classic, centang `repo`). Karakternya memang tidak terlihat saat ditempel.

5. Di repo: **Settings > Pages > Deploy from a branch > main / (root) > Save**.
6. Tunggu 1–2 menit. Alamat web: `https://USERNAME.github.io/balap-karung/`

## D. Memperbarui
```
git add .
git commit -m "Perbarui gambar"
git push
```
Lalu muat ulang dengan Ctrl+Shift+R.

## E. Cek setelah online
- Logo dan gambar tampil (nama file harus sama persis, termasuk huruf kecil).
- Tombol Listen bersuara di HP (bergantung pada suara bahasa Inggris di perangkat).
- Kerjakan satu kuis sampai nilai muncul.
