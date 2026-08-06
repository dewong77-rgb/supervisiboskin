# Instrumen Supervisi BOSP Kinerja Terbaik 2026

Project Apps Script (via `clasp`) untuk generate keempat Google Form instrumen
supervisi, supaya revisi tercatat riwayatnya di git — bukan cuma "versi
terakhir menang" seperti kalau diedit langsung di editor Apps Script browser.

## Struktur

```
src/
  build-form-satuan-pendidikan.js   -> Kuesioner Satuan Pendidikan (29 pertanyaan, 2 entri/lokus)
  build-form-fasda.js               -> Wawancara Fasilitator Daerah (15 pertanyaan)
  build-form-fasnas.js              -> Wawancara Fasilitator Nasional (24 pertanyaan)
  build-form-fgd.js                 -> Notulensi FGD UPT & Dinas Pendidikan (85 item)
  build-rekap.js                    -> Konsolidasi 4 sheet respons jadi satu file (Output 1)
  appsscript.json                   -> manifest Apps Script
.clasp.json.example                 -> template, salin jadi .clasp.json
```

Keempatnya di-push ke **satu** project Apps Script yang sama (satu
`scriptId`), supaya Dewong buka satu tempat untuk kelola semuanya. Karena
Apps Script menggabungkan semua file jadi satu namespace global, tiap fungsi
dan variabel di keempat file diberi akhiran unik — `buildFormSatdik()`,
`buildFormFasda()`, `buildFormFasnas()`, `buildFormFgd()`, dan seterusnya —
supaya tidak saling timpa. Jangan hapus akhiran ini kalau menambah fungsi
baru.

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
   clasp create --type standalone --title "Build Form - Instrumen Supervisi BOSP 2026" --rootDir ./src
   ```
   Ini otomatis membuat `.clasp.json` berisi `scriptId` punya sendiri.

4. Push kode ke project Apps Script:
   ```
   clasp push
   ```

5. Buka di browser untuk menjalankan fungsi `buildForm...()` satu-satu:
   ```
   clasp open
   ```
   Pilih fungsi dari dropdown (`buildFormSatdik`, `buildFormFasda`,
   `buildFormFasnas`, atau `buildFormFgd`) di toolbar editor, jalankan satu
   per satu. Izinkan otorisasi (Forms, Drive, Sheets) saat diminta. Cek
   Logs — salin `FORM_ID` yang muncul, tempel ke variabel `FORM_ID_...` yang
   sesuai di file terkait, lalu `clasp push` sekali lagi supaya fungsi
   `updateForm...()` bisa dipakai untuk revisi berikutnya.

## Setup GitHub (sekali saja)

```
cd bosp-instrumen-satdik
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

`.clasp.json` sengaja tidak ikut ke git (ada di `.gitignore`) karena isinya
`scriptId` spesifik akun. Yang di-track cuma logika dan isi pertanyaan.

## Alur kerja kalau instrumen direvisi

1. Edit file instrumen yang relevan di `src/`. Ikuti aturan aman/tidak aman
   yang sudah ada di komentar atas tiap file (jangan ubah title pertanyaan
   yang sudah pernah dijawab, jangan hapus item — nonaktifkan dengan
   `aktif: false`).
2. `clasp push` — kirim perubahan ke Apps Script.
3. Jalankan `updateForm...()` yang sesuai (bukan `buildForm...()`) dari
   editor Apps Script.
4. `git add . && git commit -m "Ver X <instrumen>: <ringkas apa yang berubah dan kenapa>"`
5. `git push`

Commit message jadi log revisi instrumen yang sebenarnya — bisa dilihat
kapan pertanyaan mana berubah, dari versi apa ke versi apa, tanpa perlu buka
file lama satu-satu.

## Output 1 — rekap keseluruhan

`build-rekap.js` menggabungkan data mentah dari keempat sheet respons jadi
satu file, setelah keempat form live dan mulai terisi. Isi
`SOURCE_SHEETS_REKAP` dengan ID spreadsheet respons masing-masing (ambil
dari URL, bagian antara `/d/` dan `/edit`), lalu jalankan `buildRekap()`.
Bisa dijalankan ulang kapan saja untuk snapshot terbaru — tiap jalan bikin
file baru, bukan menimpa, supaya snapshot lama tetap tersimpan.

## Catatan per instrumen

- **Satuan Pendidikan**: percabangan otomatis untuk blok Evaluasi 2025 —
  hanya muncul kalau dijawab "Ya" pada gate di awal blok tersebut.
- **Fasda & Fasnas**: percabangan "hadir / tidak ada" di awal — kalau
  narasumbernya tidak hadir di sesi FGD, form langsung ke kolom keterangan
  singkat tanpa memaksa isi seluruh pertanyaan.
- **FGD**: satu entri mewakili satu sesi (notulensi kelompok), bukan per
  orang. Identitas Responden dan Identitas Petugas jadi kolom teks bebas
  (satu baris per orang: Nama - Jabatan - Instansi - No HP) karena Google
  Form tidak punya tabel baris berulang yang fleksibel. Semua 85 item
  jawaban bebas dibuat tidak wajib (`setRequired(false)`) — beberapa
  sub-komponen mungkin tidak relevan di sesi tertentu.

