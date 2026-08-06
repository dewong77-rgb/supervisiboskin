# Instrumen Satuan Pendidikan — BOSP Kinerja Terbaik 2026

Project Apps Script (via `clasp`) untuk generate Google Form Kuesioner Satuan
Pendidikan, supaya revisi instrumen tercatat riwayatnya di git — bukan cuma
"versi terakhir menang" seperti kalau diedit langsung di editor Apps Script
browser.

## Struktur

```
src/
  build-form-satuan-pendidikan.js   -> logika + config pertanyaan (QUESTIONS)
  appsscript.json                   -> manifest Apps Script
.clasp.json.example                 -> template, salin jadi .clasp.json
```

## Setup awal (sekali saja)

1. Install clasp (butuh Node.js sudah terpasang):
   ```
   npm install -g @google/clasp
   ```

2. Login pakai akun Google yang sama dengan yang dipakai untuk Tim Data Drive:
   ```
   clasp login
   ```

3. Buat project Apps Script baru dari folder ini:
   ```
   clasp create --type standalone --title "Build Form - Kuesioner Satuan Pendidikan BOSP 2026" --rootDir ./src
   ```
   Ini otomatis membuat `.clasp.json` berisi `scriptId` punya sendiri.
   Kalau sudah pernah buat project sebelumnya lewat script.google.com manual,
   pakai `clasp clone <scriptId> --rootDir ./src` sebagai gantinya.

4. Push kode ke project Apps Script:
   ```
   clasp push
   ```

5. Buka di browser untuk menjalankan `buildForm()` pertama kali:
   ```
   clasp open
   ```
   Jalankan `buildForm()`, izinkan otorisasi (Forms, Drive, Sheets). Cek
   Logs — salin `FORM_ID` yang muncul, tempel ke variabel `FORM_ID` di
   `src/build-form-satuan-pendidikan.js`, lalu `clasp push` sekali lagi
   supaya `updateForm()` bisa dipakai untuk revisi berikutnya.

## Setup GitHub (sekali saja)

```
cd bosp-instrumen-satdik
git init
git add .
git commit -m "Setup awal: instrumen satuan pendidikan v1 (29 pertanyaan)"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

`.clasp.json` sengaja tidak ikut ke git (ada di `.gitignore`) karena isinya
`scriptId` spesifik akun. Yang di-track cuma logika dan isi pertanyaan.

## Alur kerja kalau instrumen direvisi

1. Edit array `SECTIONS` / `SECTION_2025` di
   `src/build-form-satuan-pendidikan.js`. Ikuti aturan aman/tidak aman yang
   sudah ada di komentar atas file (jangan ubah title pertanyaan yang sudah
   pernah dijawab, jangan hapus — nonaktifkan dengan `aktif: false`).
2. `clasp push` — kirim perubahan ke Apps Script.
3. Jalankan `updateForm()` (bukan `buildForm()`) dari editor Apps Script atau
   lewat `clasp run updateForm` kalau sudah setup API executable.
4. `git add . && git commit -m "Ver 3: <ringkas apa yang berubah dan kenapa>"`
5. `git push`

Commit message jadi log revisi instrumen yang sebenarnya — bisa dilihat
kapan pertanyaan mana berubah, dari versi apa ke versi apa, tanpa perlu buka
file lama satu-satu.

## Rencana lanjutan

Tiga instrumen lain (FGD, Fasda, Fasnas) akan menyusul dengan pola project
yang sama — kemungkinan besar sebagai file terpisah di `src/` dalam repo
yang sama, supaya semua instrumen event ini punya satu riwayat versi.
