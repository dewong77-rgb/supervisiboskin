/**
 * BUILD FORM — KUESIONER RESPONDEN FASILITATOR DAERAH (FASDA)
 * Supervisi Pemanfaatan BOSP Kinerja Terbaik Jenjang SMA Tahun 2026
 * Sumber: Kuesioner_Responden_Fasda.docx
 * Dipakai sebagai wawancara individual di sesi FGD, terpisah dari notulensi kelompok.
 *
 * Pola sama dengan build-form-satuan-pendidikan.js — lihat file itu untuk
 * penjelasan lengkap cara pakai dan aturan aman merevisi instrumen.
 * Perbedaan utama: banyak pertanyaan di sini punya beberapa sub-kelompok
 * checkbox (contoh: pertanyaan 1 punya "Status", "Lama Pelaksanaan", "Tempat"
 * sebagai tiga checkbox terpisah) — ditangani lewat field `groups`.
 */

var TIM_DATA_FOLDER_ID = '10vC-nbNQZlcNvCpUMcf54xKfNReB41o1';
var FORM_ID_FASDA = '1NE-a-Wq2gngDR7cQywVwr-_c6YtCIYeOj0lFz6NJV-8';

// ------------------------------------------------------------------
// KONFIGURASI PERTANYAAN
// ------------------------------------------------------------------

var SECTIONS_FASDA = [
  {
    judul: 'Evaluasi Pelaksanaan Bimtek Fasda',
    pertanyaan: [
      {
        no: 1, aktif: true,
        title: 'Bagaimana pelaksanaan Bimbingan Teknis Fasilitator Daerah yang Saudara ikuti dari aspek jadwal dan tempat pelaksanaan?',
        help: 'Kalau "Sudah Dilaksanakan": dalami lama pelaksanaan, kesesuaian jadwal, lokasi pelaksanaan.',
        groups: [
          { label: 'Status', opsi: ['Sudah dilaksanakan', 'Belum dilaksanakan'] },
          { label: 'Lama Pelaksanaan', opsi: ['2 Hari', '3 Hari', '4 Hari'] },
          { label: 'Tempat', opsi: ['BBPMP/BPMP', 'Dinas Pendidikan', 'Hotel', 'Daring', 'Hybrid'] }
        ]
      },
      {
        no: 2, aktif: true,
        title: 'Bagaimana keterlibatan narasumber dan peserta pada pelaksanaan Bimbingan Teknis Fasilitator Daerah yang Saudara ikuti?',
        help: '',
        groups: [
          { label: 'Narasumber', opsi: ['Fasnas', 'UPT', 'Widyaprada', 'Praktisi', 'Pejuang Digital'] },
          { label: 'Peserta', opsi: ['Pengawas', 'Kepala Sekolah', 'Guru', 'Widyaprada', 'Pejuang Digital'] },
          { label: 'Pelaksanaan', opsi: ['Satu angkatan', 'Beberapa angkatan', 'Beberapa region'] },
          { label: 'Pembagian Peran Fasnas', opsi: ['Lebih dari satu Fasnas terlibat', 'Materi dibagi antar Fasnas', 'Fasnas mengajar secara bergantian', 'Fasnas mengajar paralel'] }
        ]
      },
      {
        no: 3, aktif: true,
        title: 'Bagaimana mekanisme pelaksanaan Bimbingan Teknis Fasilitator Daerah yang Saudara ikuti?',
        help: '',
        groups: [
          { label: 'Penyelenggara', opsi: ['Diselenggarakan oleh UPT', 'Diselenggarakan bersama Dinas Pendidikan'] },
          { label: 'Mode Pelaksanaan', opsi: ['Luring', 'Daring', 'Hybrid'] },
          { label: 'Bentuk Kegiatan', opsi: ['Pleno', 'Kelompok', 'Gabungan pleno dan kelompok'] },
          { label: 'Metode Penyampaian', opsi: ['Diskusi', 'Praktik', 'Simulasi'] }
        ]
      },
      {
        no: 4, aktif: true,
        title: 'Materi apa saja yang disampaikan selama pelaksanaan Bimbingan Teknis Fasilitator Daerah?',
        help: '',
        groups: [
          { label: 'Materi Pleno', opsi: ['Kebijakan Program BOSKIN', 'Skema Implementasi Program BOSKIN', 'Mekanisme Program BOSKIN'] },
          { label: 'Materi Kelompok', opsi: ['Tata Kelola melalui SPMI', 'Literasi dan Numerasi', 'Digitalisasi Pembelajaran'] },
          { label: 'Metode Penyampaian', opsi: ['Ceramah interaktif', 'Diskusi', 'Studi kasus', 'Praktik', 'Simulasi', 'Demonstrasi'] }
        ]
      },
      {
        no: 5, aktif: true,
        title: 'Bagaimana pelaksanaan sesi praktik selama Bimbingan Teknis Fasilitator Daerah?',
        help: '',
        opsi: ['Simulasi penggunaan PID', 'Praktik Rumah Pendidikan', 'Praktik AI', 'Praktik penyusunan RKAS', 'Praktik membaca Rapor Pendidikan', 'Praktik ARKAS', 'Praktik microteaching', 'Presentasi kelompok', 'Praktik mendapatkan umpan balik dari Fasnas']
      },
      {
        no: 6, aktif: true,
        title: 'Bagaimana pelaksanaan penilaian terhadap peserta selama Bimbingan Teknis Fasilitator Daerah?',
        help: '',
        opsi: ['Dilaksanakan pre-test', 'Dilaksanakan post-test', 'Dilaksanakan penilaian praktik', 'Dilaksanakan penilaian presentasi', 'Dilaksanakan penilaian microteaching', 'Dilaksanakan penilaian RTL', 'Tidak ada penilaian']
      },
      {
        no: 7, aktif: true,
        title: 'Bagaimana penyampaian hasil penilaian kepada peserta?',
        help: '',
        opsi: ['Hasil pre-test disampaikan', 'Hasil post-test disampaikan', 'Fasnas memberikan umpan balik', 'Fasnas memberikan rekomendasi perbaikan', 'Hasil penilaian didiskusikan bersama peserta', 'Tidak ada umpan balik']
      },
      {
        no: 8, aktif: true,
        title: 'Apakah pada akhir kegiatan dilakukan evaluasi terhadap penyelenggaraan Bimbingan Teknis?',
        help: '',
        opsi: ['Pengisian kuesioner', 'Refleksi bersama', 'Diskusi evaluasi', 'Penyampaian saran peserta', 'Tidak dilakukan evaluasi']
      },
      {
        no: 9, aktif: true,
        title: 'Bagaimana kualitas penyelenggaraan Bimbingan Teknis yang Saudara ikuti?',
        help: '',
        opsi: ['Materi sesuai kebutuhan', 'Waktu cukup', 'Fasnas komunikatif', 'Fasnas responsif', 'Internet memadai', 'Ruangan memadai', 'Modul tersedia', 'Konsumsi memadai', 'Akomodasi memadai', 'Tidak terdapat kendala berarti']
      },
      {
        no: 10, aktif: true,
        title: 'Apa hasil yang Saudara peroleh setelah mengikuti Bimbingan Teknis Fasilitator Daerah?',
        help: '',
        opsi: ['Mengikuti pre-test', 'Mengikuti post-test', 'Menerima hasil penilaian', 'Menyusun RTL', 'RTL direviu Fasnas', 'RTL diperbaiki', 'Ditetapkan menjadi Fasda', 'Menerima surat tugas']
      }
    ]
  },
  {
    judul: 'Kesiapan Skenario Pendampingan Gugus Belajar',
    pertanyaan: [
      {
        no: 11, aktif: true,
        title: 'Bagaimana kesiapan rencana pelaksanaan Bimbingan Teknis dan pendampingan di Gugus Belajar yang akan Saudara laksanakan sebagai Fasilitator Daerah?',
        help: '',
        groups: [
          { label: 'Jadwal', opsi: ['Jadwal telah disusun', 'Jadwal telah disepakati bersama UPT', 'Jadwal telah dikoordinasikan dengan Dinas Pendidikan', 'Jadwal telah disampaikan kepada sekolah', 'Jadwal masih dalam penyusunan'] },
          { label: 'Durasi Pelaksanaan', opsi: ['Dilaksanakan selama ±3 hari kerja', 'Durasi disesuaikan dengan kondisi Gugus Belajar', 'Durasi belum ditetapkan'] }
        ]
      },
      {
        no: 12, aktif: true,
        title: 'Bagaimana kesiapan Saudara dalam menyusun skenario fasilitasi (lesson plan) untuk pelaksanaan Bimbingan Teknis di Gugus Belajar?',
        help: '',
        groups: [
          { label: 'Lesson Plan', opsi: ['Lesson Plan telah disusun', 'Tujuan pembelajaran telah dirumuskan', 'Alur kegiatan telah disusun', 'Pembagian waktu telah ditetapkan'] },
          { label: 'Pendekatan Andragogi', opsi: ['Diskusi kelompok (FGD)', 'Role Play', 'Studi Kasus', 'Project Based Learning', 'Simulasi', 'Praktik langsung', 'Presentasi peserta'] }
        ]
      },
      {
        no: 13, aktif: true,
        title: 'Bagaimana kesiapan Saudara dalam menyiapkan instrumen untuk mengukur pemahaman dan memperoleh umpan balik dari peserta selama pelaksanaan Bimbingan Teknis?',
        help: '',
        groups: [
          { label: 'Instrumen yang Disiapkan', opsi: ['Pre-test', 'Post-test', 'Lembar refleksi harian', 'Evaluasi penyelenggaraan', 'Penilaian praktik', 'Penilaian RTL', 'Kuesioner kepuasan peserta'] },
          { label: 'Pemanfaatan Hasil', opsi: ['Digunakan untuk mengetahui tingkat pemahaman peserta', 'Digunakan sebagai dasar perbaikan pelaksanaan Bimtek', 'Digunakan untuk menyusun tindak lanjut pendampingan'] }
        ]
      },
      {
        no: 14, aktif: true,
        title: 'Bagaimana kesiapan Saudara dalam mengelola proses pembelajaran agar peserta tetap aktif dan terlibat selama pelaksanaan Bimbingan Teknis?',
        help: '',
        groups: [
          { label: 'Strategi Fasilitasi', opsi: ['Ice breaking telah disiapkan', 'Ice breaking mendukung tujuan pembelajaran', 'Diskusi kelompok telah dirancang', 'Simulasi telah dirancang', 'Presentasi peserta telah direncanakan', 'Refleksi peserta telah direncanakan'] },
          { label: 'Pengelolaan Kelas', opsi: ['Pembagian kelompok telah dirancang', 'Alokasi waktu setiap sesi telah ditetapkan', 'Strategi menjaga partisipasi peserta telah disiapkan', 'Strategi mengatasi kejenuhan peserta telah disiapkan'] }
        ]
      },
      {
        no: 15, aktif: true,
        title: 'Bagaimana kesiapan Saudara dalam mengantisipasi kendala yang mungkin terjadi selama pelaksanaan Bimbingan Teknis dan pendampingan di Gugus Belajar?',
        help: '',
        groups: [
          { label: 'Antisipasi Kendala', opsi: ['Gangguan jaringan internet', 'Kendala Papan Interaktif Digital (PID)', 'Keterbatasan perangkat TIK', 'Ketidakhadiran peserta', 'Perubahan jadwal', 'Keterbatasan waktu pelaksanaan'] },
          { label: 'Mitigasi yang Disiapkan', opsi: ['Menyiapkan perangkat cadangan', 'Menyiapkan media pembelajaran alternatif', 'Menyesuaikan metode pembelajaran', 'Berkoordinasi dengan sekolah pelaksana', 'Berkoordinasi dengan UPT', 'Berkoordinasi dengan Dinas Pendidikan', 'Menyusun skenario alternatif pelaksanaan'] }
        ]
      }
    ]
  }
];

// ------------------------------------------------------------------
// BUILD
// ------------------------------------------------------------------
function buildFormFasda() {
  var form = FormApp.create('Wawancara Fasilitator Daerah (Fasda) - BOSP Kinerja Terbaik 2026');
  form.setDescription(
    'PANDUAN WAWANCARA FASILITATOR DAERAH. Instrumen ini TIDAK diisi langsung oleh ' +
    'responden — diisi petugas berdasarkan wawancara. Bangun suasana dialog nyaman, ' +
    'tegaskan wawancara untuk pemetaan dan perbaikan kebijakan, bukan mencari kesalahan. ' +
    'Hindari pertanyaan Ya/Tidak yang menggiring — gunakan "bagaimana prosesnya", ' +
    '"bisa diceritakan contohnya". Kalau Fasda tidak hadir di sesi ini, isi keterangan ' +
    '"tidak ada" pada bagian akhir tanpa perlu mengisi pertanyaan lain.'
  );
  form.setCollectEmail(false);

  addIdentitySectionFasda_(form);

  var hadirPage;
  var isiPage;
  var tidakHadirGate = form.addMultipleChoiceItem();
  tidakHadirGate.setTitle('Apakah Fasilitator Daerah hadir dan bersedia diwawancarai di sesi ini?').setRequired(true);

  isiPage = form.addPageBreakItem().setTitle(SECTIONS_FASDA[0].judul);
  var lastSectionPage = isiPage;
  SECTIONS_FASDA.forEach(function(section, idx) {
    if (idx > 0) lastSectionPage = form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemFasda_(form, q);
    });
  });
  form.addParagraphTextItem().setTitle('Saran Perbaikan');
  lastSectionPage.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  var tidakAdaPage = form.addPageBreakItem().setTitle('Keterangan Tidak Ada');
  form.addParagraphTextItem().setTitle('Keterangan (alasan Fasda tidak hadir/tidak bisa diwawancarai)');

  tidakHadirGate.setChoices([
    tidakHadirGate.createChoice('Ya, hadir', isiPage),
    tidakHadirGate.createChoice('Tidak ada Fasda di sesi ini', tidakAdaPage)
  ]);

  var ss = SpreadsheetApp.create('Respons - Wawancara Fasda BOSP 2026');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  // SpreadsheetApp.create() bikin 'Sheet1' default yang kosong; setDestination
  // menambah sheet baru untuk respons form di sebelahnya, bukan menggantikannya.
  // Hapus sheet yang benar-benar kosong (bukan asumsi index) supaya sheet respons
  // jadi satu-satunya sheet — lebih aman daripada menebak urutan atau nama sheet,
  // yang bisa beda tergantung locale akun Google.
  var semuaSheet = ss.getSheets();
  if (semuaSheet.length > 1) {
    semuaSheet.forEach(function(sh) {
      if (sh.getLastRow() === 0 && sh.getLastColumn() === 0) {
        ss.deleteSheet(sh);
      }
    });
  }
  moveToTimDataFolderFasda_(ss.getId());

  Logger.log('FORM_ID_FASDA: ' + form.getId());
  Logger.log('Link isi: ' + form.getPublishedUrl());
  Logger.log('Link edit: ' + form.getEditUrl());
  Logger.log('Spreadsheet respons: ' + ss.getUrl());
}

function updateFormFasda() {
  if (!FORM_ID_FASDA) { Logger.log('FORM_ID_FASDA belum diisi.'); return; }
  var form = FormApp.openById(FORM_ID_FASDA);
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) form.deleteItem(items[i]);

  addIdentitySectionFasda_(form);
  var isiPage;
  var tidakHadirGate = form.addMultipleChoiceItem();
  tidakHadirGate.setTitle('Apakah Fasilitator Daerah hadir dan bersedia diwawancarai di sesi ini?').setRequired(true);

  isiPage = form.addPageBreakItem().setTitle(SECTIONS_FASDA[0].judul);
  var lastSectionPage = isiPage;
  SECTIONS_FASDA.forEach(function(section, idx) {
    if (idx > 0) lastSectionPage = form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemFasda_(form, q);
    });
  });
  form.addParagraphTextItem().setTitle('Saran Perbaikan');
  lastSectionPage.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  var tidakAdaPage = form.addPageBreakItem().setTitle('Keterangan Tidak Ada');
  form.addParagraphTextItem().setTitle('Keterangan (alasan Fasda tidak hadir/tidak bisa diwawancarai)');

  tidakHadirGate.setChoices([
    tidakHadirGate.createChoice('Ya, hadir', isiPage),
    tidakHadirGate.createChoice('Tidak ada Fasda di sesi ini', tidakAdaPage)
  ]);

  Logger.log('Form diperbarui: ' + form.getEditUrl());
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------
function addIdentitySectionFasda_(form) {
  form.addSectionHeaderItem().setTitle('Identitas Petugas dan Responden');
  form.addTextItem().setTitle('Nama Petugas').setRequired(true);
  form.addDateItem().setTitle('Tanggal Wawancara').setRequired(true);
  form.addTextItem().setTitle('Nama Responden').setRequired(true);
  form.addTextItem().setTitle('Jabatan Responden').setRequired(true);
  form.addTextItem().setTitle('Nama Sekolah / Gugus Belajar').setRequired(false);
  form.addTextItem().setTitle('Kabupaten/Kota').setRequired(true);
}

function addQuestionItemFasda_(form, q) {
  if (q.groups) {
    var header = form.addSectionHeaderItem();
    header.setTitle(q.no + '. ' + q.title);
    if (q.help) header.setHelpText(q.help);
    q.groups.forEach(function(g) {
      var item = form.addCheckboxItem();
      item.setTitle(q.no + ' — ' + g.label).setChoiceValues(g.opsi).showOtherOption(true).setRequired(true);
    });
  } else {
    var item = form.addCheckboxItem();
    item.setTitle(q.no + '. ' + q.title).setChoiceValues(q.opsi).showOtherOption(true).setRequired(true);
    if (q.help) item.setHelpText(q.help);
  }
}

function moveToTimDataFolderFasda_(fileId) {
  var file = DriveApp.getFileById(fileId);
  var timData = DriveApp.getFolderById(TIM_DATA_FOLDER_ID);
  var bulan = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  var subfolders = timData.getFoldersByName(bulan);
  var target = subfolders.hasNext() ? subfolders.next() : timData.createFolder(bulan);
  target.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
}
