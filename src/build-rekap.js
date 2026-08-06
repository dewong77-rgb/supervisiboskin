/**
 * BUILD REKAP — KONSOLIDASI KESELURUHAN HASIL ISIAN
 * Supervisi Pemanfaatan BOSP Kinerja Terbaik Jenjang SMA Tahun 2026
 *
 * Menggabungkan data mentah dari keempat sheet respons (Satuan Pendidikan,
 * Fasda, Fasnas, FGD) jadi satu spreadsheet — Output 1 yang diminta:
 * "rekap secara keseluruhan hasil isian, ngumpul satu file".
 *
 * SENGAJA GENERIK: script ini menyalin apa pun yang ada di sheet respons
 * apa adanya (header + seluruh baris), tidak hardcode nama pertanyaan.
 * Kalau instrumen direvisi (kolom bertambah/berubah urutan), rekap ini
 * otomatis ikut tanpa perlu disentuh — cukup jalankan ulang buildRekap().
 *
 * Bukan analisis/ringkasan (itu bagian Output 2, dashboard, didesain
 * terpisah). Ini murni konsolidasi data mentah.
 *
 * CARA PAKAI
 * 1. Setelah keempat form di src/ dijalankan dan masing-masing punya
 *    spreadsheet respons, salin ID spreadsheet-nya (bagian di URL antara
 *    /d/ dan /edit) ke SOURCE_SHEETS di bawah.
 * 2. clasp push, lalu jalankan buildRekap() dari editor Apps Script.
 * 3. Hasilnya: satu Google Sheet baru "Rekap Keseluruhan...", 4 tab,
 *    otomatis masuk folder Tim Data bulan aktif. Bisa didownload sebagai
 *    .xlsx kapan saja lewat File > Download > Microsoft Excel di Sheets.
 * 4. Jalankan ulang buildRekap() kapan saja untuk snapshot terbaru —
 *    setiap kali dijalankan, dia bikin file rekap baru (bukan menimpa),
 *    supaya snapshot lama tetap ada sebagai jejak.
 */

var TIM_DATA_FOLDER_ID = '10vC-nbNQZlcNvCpUMcf54xKfNReB41o1';

// ISI DENGAN SPREADSHEET ID RESPONS SETELAH KEEMPAT FORM DIBUAT DAN DIJALANKAN
var SOURCE_SHEETS_REKAP = [
  { label: 'Satuan Pendidikan', spreadsheetId: '1mWi6Wd2VPujwyn5HyOopGJr3gl4lxYz0KSr9zkbrjwk' },
  { label: 'Fasda', spreadsheetId: '1BXXfBYd81obWfwm3Hns8scZuUX4cf7xuxDTjeR6T94Q' },
  { label: 'Fasnas', spreadsheetId: '1krrdt0XtYkVNHI4PINewpel5VEKl6w9jmG8dmHLXHHU' },
  { label: 'FGD', spreadsheetId: '1_kRsA0keal7mX5TerV8sp9wvtuU8IrX12Xc4tDSc-eE' }
];

function buildRekap() {
  var belum = SOURCE_SHEETS_REKAP.filter(function(s) { return !s.spreadsheetId; });
  if (belum.length) {
    Logger.log('Spreadsheet ID belum lengkap untuk: ' + belum.map(function(s) { return s.label; }).join(', ') +
      '. Isi dulu SOURCE_SHEETS_REKAP di atas setelah form terkait dibuat dan dijalankan.');
    return;
  }

  var namaFile = 'Rekap Keseluruhan - Supervisi BOSP Kinerja Terbaik 2026 (' +
    Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH.mm') + ')';
  var rekap = SpreadsheetApp.create(namaFile);
  var sheetDefault = rekap.getSheets()[0];

  SOURCE_SHEETS_REKAP.forEach(function(src) {
    var sumberSs = SpreadsheetApp.openById(src.spreadsheetId);
    var sumberSheet = sumberSs.getSheets()[0]; // aman: sheet default kosong sudah dihapus di build-form-*.js
    var data = sumberSheet.getDataRange().getValues();

    var target = rekap.insertSheet(src.label);
    if (data.length > 0 && data[0].length > 0) {
      target.getRange(1, 1, data.length, data[0].length).setValues(data);
      formatRekapSheet_(target, data.length, data[0].length);
    } else {
      target.getRange(1, 1).setValue('Belum ada respons masuk.');
    }
  });

  rekap.deleteSheet(sheetDefault);
  moveToTimDataFolderRekap_(rekap.getId());

  Logger.log('Rekap dibuat: ' + rekap.getUrl());
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------
function formatRekapSheet_(sheet, numRows, numCols) {
  var header = sheet.getRange(1, 1, 1, numCols);
  header.setBackground('#4A4A4A').setFontColor('#FFFFFF').setFontWeight('bold');
  sheet.setFrozenRows(1);

  var seluruh = sheet.getRange(1, 1, numRows, numCols);
  seluruh.setFontFamily('Calibri').setFontSize(10);
  // horizontal-only: garis antar baris tipis, tanpa garis vertikal antar kolom
  seluruh.setBorder(true, false, true, false, false, true, '#CCCCCC', SpreadsheetApp.BorderStyle.SOLID);

  if (numRows > 1) {
    sheet.getRange(2, 1, numRows - 1, numCols).setBackground('#FFFFFF');
  }
  sheet.autoResizeColumns(1, numCols);
}

function moveToTimDataFolderRekap_(fileId) {
  var file = DriveApp.getFileById(fileId);
  var timData = DriveApp.getFolderById(TIM_DATA_FOLDER_ID);
  var bulan = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  var subfolders = timData.getFoldersByName(bulan);
  var target = subfolders.hasNext() ? subfolders.next() : timData.createFolder(bulan);
  target.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
}
