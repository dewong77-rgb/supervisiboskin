/**
 * BUILD FORM — KUESIONER SATUAN PENDIDIKAN
 * Supervisi Pemanfaatan BOSP Kinerja Terbaik Jenjang SMA Tahun 2026
 * Sumber: Ver_2_Satuan_Pendidikan_Kuesioner_Identifikasi_Pemanfaatan_BOS_Kinerja_Terbaik_Jenjang_SMA_Tahun_2026.docx
 *
 * CARA PAKAI
 * 1. Buka script.google.com -> New project -> hapus isi default -> tempel seluruh file ini.
 * 2. Jalankan fungsi buildFormSatdik() (pilih dari dropdown function di toolbar, lalu Run).
 * 3. Pertama kali jalan, Google minta otorisasi akses Forms + Drive. Izinkan.
 * 4. Setelah selesai, cek Log (View > Logs) — di situ ada Form URL (untuk isi)
 *    dan Edit URL (untuk buka di Google Forms kalau mau cek manual).
 * 5. Spreadsheet respons otomatis dibuat dan dipindah ke folder Tim Data,
 *    subfolder bulan aktif (format YYYY-MM), sama seperti konvensi Drive yang berjalan.
 *
 * KALAU INSTRUMEN BERUBAH NANTI
 * - Tambah pertanyaan baru: tambah objek baru di array QUESTIONS pada bagian yang sesuai.
 * - Ubah pilihan checkbox suatu pertanyaan: edit array `opsi` pada objek pertanyaan itu,
 *   lalu jalankan updateFormSatdik() (bukan buildFormSatdik() lagi) dengan FORM_ID_SATDIK yang sudah ada.
 * - JANGAN ubah teks judul pertanyaan (title) untuk pertanyaan yang sudah pernah dijawab —
 *   Google Sheets mengunci kolom respons berdasarkan teks judul persis. Ubah judul = kolom baru,
 *   data lama seperti hilang. Kalau pertanyaan memang harus diganti total, matikan yang lama
 *   (beri prefix "[nonaktif] " di title, jangan dihapus) dan tambah yang baru.
 * - JANGAN hapus pertanyaan yang sudah pernah dijawab dari QUESTIONS. Matikan saja
 *   (set aktif: false), updateFormSatdik() akan melewatinya tanpa menghapus item di form.
 */

// ID folder Tim Data di Drive (sudah dikonfirmasi sebelumnya)
var TIM_DATA_FOLDER_ID = '10vC-nbNQZlcNvCpUMcf54xKfNReB41o1';

// ISI DENGAN FORM ID SETELAH buildFormSatdik() PERTAMA KALI DIJALANKAN,
// supaya updateFormSatdik() tahu form mana yang mau diedit.
var FORM_ID_SATDIK = '1WbLHCvKNdu6xjtSJ7KYr5vm0Pto1MPh0psMqqap-aRQ';

// ------------------------------------------------------------------
// KONFIGURASI PERTANYAAN
// ------------------------------------------------------------------

var SECTIONS_SATDIK = [
  {
    judul: 'Pemahaman Kebijakan BOS Kinerja Terbaik 2026',
    pertanyaan: [
      {
        no: 1, aktif: true,
        title: 'Bagaimana pemahaman satuan pendidikan mengenai dasar penetapan sekolah penerima dana BOS Kinerja Terbaik Tahun 2026?',
        help: 'Pendalaman: apakah sekolah tahu status penerima dari Keputusan Mendikdasmen? Tahu kriteria 10% sekolah berkinerja terbaik? Tahu dasar Rapor Pendidikan dan status ekonomi-sosial?',
        opsi: [
          'Sekolah mengetahui status sebagai penerima BOS Kinerja Terbaik',
          'Sekolah mengetahui bahwa penerima adalah 10% sekolah berkinerja terbaik di daerahnya',
          'Sekolah mengetahui bahwa dasar penilaian kinerja adalah peningkatan Rapor Pendidikan',
          'Sekolah mengetahui penetapan berdasarkan SK Mendikdasmen',
          'Sekolah mengetahui bahwa indeks status ekonomi-sosial sebagai salah satu dasar penilaian kinerja'
        ]
      },
      {
        no: 2, aktif: true,
        title: 'Apakah pengelola BOS Kinerja sekolah mengetahui besaran dana alokasi yang diterima oleh jenjang SMA dan status penyalurannya?',
        help: 'Pendalaman: apakah bendahara/kepala sekolah tahu besaran alokasi? Apakah dana sudah masuk rekening?',
        opsi: [
          'Kepala sekolah mengetahui besaran alokasi dana BOSP Kinerja Terbaik jenjang SMA',
          'Bendahara sekolah mengetahui besaran alokasi dana BOSP Kinerja Terbaik jenjang SMA',
          'Sekolah mengkonfirmasi bahwa dana telah masuk ke rekening resmi sekolah',
          'Sekolah tidak tahu besaran alokasi dana secara pasti'
        ]
      },
      {
        no: 3, aktif: true,
        title: 'Bagaimana pemahaman sekolah mengenai komponen utama pemanfaatan dana BOS Kinerja Terbaik Tahun 2026?',
        help: 'Pendalaman: dapatkah pengelola menjelaskan ketiga komponen (Litnum, Digitalisasi, Tata Kelola)?',
        opsi: [
          'Sekolah dapat menjelaskan seluruh komponen dengan benar',
          'Sekolah dapat menjelaskan sebagian komponen: Penguatan literasi dan numerasi',
          'Sekolah dapat menjelaskan sebagian komponen: Penguatan digitalisasi pembelajaran',
          'Sekolah dapat menjelaskan sebagian komponen: Penguatan tata kelola',
          'Sekolah mengetahui tentang komponen BOS tetapi tidak dapat menjelaskannya',
          'Sekolah tidak mengetahui komponen pemanfaatan BOS Kinerja'
        ]
      },
      {
        no: 4, aktif: true, tipe: 'PILIHAN',
        title: 'Apakah sekolah mengetahui bahwa seluruh komponen utama pemanfaatan BOS Kinerja tersebut harus dianggarkan?',
        help: '',
        opsi: ['Ya', 'Tidak']
      },
      {
        no: 5, aktif: true,
        title: 'Bagaimana pemahaman sekolah mengenai indikator keberhasilan pemanfaatan BOS Kinerja dalam aspek Penguatan Literasi dan Numerasi (Litnum)?',
        help: 'Pendalaman: apakah sekolah paham indikator keberhasilan dilihat dari peningkatan nilai literasi-numerasi tahun berikutnya?',
        opsi: [
          'Paham indikator keberhasilan dari peningkatan nilai literasi',
          'Paham indikator keberhasilan dari peningkatan nilai numerasi',
          'Sekolah belum mengetahui indikator keberhasilan aspek Penguatan Literasi dan Numerasi'
        ]
      },
      {
        no: 6, aktif: true,
        title: 'Bagaimana pemahaman sekolah mengenai indikator keberhasilan pemanfaatan BOS Kinerja dalam aspek Penguatan Digitalisasi Pembelajaran?',
        help: 'Pendalaman: kewajiban memanfaatkan PID, pemanfaatan platform Rumah Pendidikan.',
        opsi: [
          'Paham bahwa sekolah penerima PID wajib memanfaatkan PID untuk mendukung proses pembelajaran',
          'Paham bahwa platform Rumah Pendidikan perlu dimanfaatkan dalam proses pembelajaran',
          'Sekolah tidak menerima PID tetapi mengoptimalkan sarana TIK lain',
          'Sekolah belum mengetahui indikator keberhasilan aspek Penguatan Digitalisasi Pembelajaran'
        ]
      },
      {
        no: 7, aktif: true,
        title: 'Bagaimana pemahaman sekolah mengenai indikator keberhasilan pemanfaatan BOS Kinerja dalam aspek Penguatan Tata Kelola Satuan Pendidikan?',
        help: 'Pendalaman: kewajiban memanfaatkan Rapor Pendidikan untuk perencanaan, peningkatan indeks SNP dalam SPMI.',
        opsi: [
          'Paham bahwa sekolah penerima perlu memanfaatkan Rapor Pendidikan dalam perencanaan',
          'Paham sekolah penerima perlu mengupayakan peningkatan indeks SNP dalam proses SPMI',
          'Sekolah belum mengetahui indikator keberhasilan aspek Penguatan Tata Kelola'
        ]
      },
      {
        no: 8, aktif: true,
        title: 'Bagaimana pemahaman sekolah mengenai pembentukan dan fungsi \'Gugus Belajar\' dalam pelaksanaan program?',
        help: 'Pendalaman: konsep penggabungan sekolah dalam satu Gugus Belajar, dasar akses/jarak, legalitas SK Kepala Dinas.',
        opsi: [
          'Memahami bahwa sekolah tergabung dalam satu Gugus Belajar',
          'Mengetahui pembentukan berdasarkan faktor aksesibilitas dan jarak',
          'Mengetahui bahwa Gugus Belajar ditetapkan melalui SK Kepala Dinas',
          'Belum mengetahui identitas sekolah lain dalam satu Gugus Belajar'
        ]
      },
      {
        no: 9, aktif: true,
        title: 'Apakah sekolah memahami regulasi pembentukan Tim BOSP Sekolah dan keterlibatannya?',
        help: 'Pendalaman: apakah Tim BOSP sudah dibentuk sesuai Permendikdasmen, keterlibatan tim, sosialisasi internal.',
        opsi: [
          'Tim BOSP Sekolah dibentuk berdasarkan Permendikdasmen',
          'Tim melibatkan Kepala Sekolah, Bendahara, Operator, dan Guru',
          'Ada keputusan resmi (SK) pembentukan Tim BOSP Sekolah',
          'Telah dilakukan sosialisasi internal kepada seluruh warga sekolah'
        ]
      }
    ]
  },
  {
    judul: 'Perencanaan dan Penyusunan RKAS BOS Kinerja',
    pertanyaan: [
      {
        no: 10, aktif: true,
        title: 'Apakah sekolah melakukan analisis Rapor Pendidikan sebagai rujukan utama dalam menentukan kegiatan prioritas dalam RKAS?',
        help: 'Pendalaman: mekanisme analisis, siapa yang terlibat, indikator paling mendesak.',
        opsi: [
          'Sekolah melakukan analisis Rapor Pendidikan secara mandiri',
          'Analisis Rapor Pendidikan melibatkan guru mata pelajaran/guru kelas',
          'Analisis Rapor Pendidikan melibatkan Komite Sekolah dan Pengawas Pembina dalam penetapan RKAS',
          'Sekolah melakukan analisis untuk menemukan akar masalah dari indikator yang lemah',
          'Penyusunan kegiatan disamakan saja dengan program tahun lalu'
        ]
      },
      {
        no: 11, aktif: true,
        title: 'Bagaimana sekolah merancang draf Rencana Kegiatan dan Anggaran Sekolah (RKAS) khusus untuk pemanfaatan BOS Kinerja Terbaik?',
        help: 'Pendalaman: dokumen dasar (RKT, RKJM), pembagian anggaran tiga komponen, pihak yang dilibatkan.',
        opsi: [
          'Sekolah menyusun RKT dan RKAS khusus BOS Kinerja Terbaik',
          'Draf RKAS didasarkan pada draf RKJM dan RKT yang berlaku',
          'Pembagian anggaran mencakup ketiga komponen secara proporsional (Litnum, Digitalisasi, SPMI)',
          'Penyusunan draf melibatkan Kepala Sekolah, Bendahara, dan Guru',
          'Penyusunan draf melibatkan Komite Sekolah secara aktif'
        ]
      },
      {
        no: 12, aktif: true,
        title: 'Bagaimana rincian penganggaran yang direncanakan untuk komponen Penguatan Literasi dan Numerasi (Litnum) dalam draf RKAS?',
        help: 'Pendalaman: persentase/nominal anggaran, fokus buku/alat peraga vs pelatihan guru, rasionalisasi terhadap PBD.',
        opsi: [
          'Tidak ada anggaran yang dialokasikan untuk Litnum',
          '<20% anggaran dialokasikan untuk Litnum',
          '>20% anggaran dialokasikan untuk Litnum',
          'Anggaran Litnum dialokasikan untuk pengadaan buku/bahan bacaan/alat peraga',
          'Anggaran dialokasikan untuk peningkatan kapasitas/pelatihan guru terkait Litnum',
          'Anggaran dialokasikan untuk kegiatan pembiasaan dan asesmen siswa',
          'Proporsi anggaran Litnum signifikan menyesuaikan rekomendasi Rapor Pendidikan'
        ]
      },
      {
        no: 13, aktif: true,
        title: 'Bagaimana rincian penganggaran yang direncanakan untuk komponen Penguatan Digitalisasi Pembelajaran dalam draf RKAS?',
        help: 'Pendalaman: persentase anggaran, fokus perangkat keras vs perangkat lunak, sinkronisasi infrastruktur listrik/internet.',
        opsi: [
          'Tidak ada anggaran yang dialokasikan untuk Digitalisasi',
          '<20% anggaran dialokasikan untuk Digitalisasi',
          '>20% anggaran dialokasikan untuk Digitalisasi',
          'Anggaran difokuskan pada pengadaan perangkat keras (PID, PC, proyektor, dll)',
          'Anggaran difokuskan pada langganan/pengembangan platform pembelajaran digital (LMS/e-modul)',
          'Anggaran dialokasikan untuk kegiatan pelatihan/peningkatan kompetensi TIK guru',
          'Penganggaran telah disinkronkan dengan pembiayaan infrastruktur penunjang dari BOS Reguler'
        ]
      },
      {
        no: 14, aktif: true,
        title: 'Bagaimana rincian penganggaran yang direncanakan untuk komponen Penguatan Tata Kelola (SPMI) dalam draf RKAS?',
        help: 'Pendalaman: persentase anggaran, cakupan EDS/dokumen mutu/Gugus Belajar, mitigasi double funding dengan BOS Reguler.',
        opsi: [
          'Tidak ada anggaran yang dialokasikan untuk SPMI',
          '<20% anggaran dialokasikan untuk SPMI',
          '>20% anggaran dialokasikan untuk SPMI',
          'Anggaran dialokasikan untuk kegiatan Evaluasi Diri Sekolah (EDS) / Rapat Mutu',
          'Anggaran dialokasikan untuk operasional Gugus Belajar dan koordinasi bersama Fasilitator Daerah',
          'Anggaran dialokasikan untuk penyusunan/reviu dokumen perencanaan (RKT/RKJM)',
          'Telah ada mitigasi yang jelas untuk menghindari double funding dengan BOS Reguler'
        ]
      },
      {
        no: 15, aktif: true,
        title: 'Bagaimana strategi sekolah dalam memitigasi kebutuhan program prioritas yang tidak dapat dibiayai sepenuhnya oleh BOS Kinerja Terbaik?',
        help: 'Pendalaman: dana SMA Rp45 juta, apakah ada pengalihan dari BOS Reguler, dana komite/sumbangan eksternal.',
        opsi: [
          'Menyelaraskan dengan pembiayaan program dari BOS Reguler',
          'Mengupayakan tambahan dana dari Komite Sekolah/Sumbangan orang tua',
          'Mengajukan usulan bantuan dana kepada Pemerintah Daerah',
          'Mengurangi volume atau spesifikasi kegiatan sesuai dana tersedia',
          'Kebutuhan yang tidak terbiayai ditunda/tidak diakomodasi'
        ]
      },
      {
        no: 16, aktif: true,
        title: 'Apakah sekolah melaksanakan rapat koordinasi internal khusus untuk memfinalisasi rancangan RKAS BOS Kinerja Terbaik?',
        help: 'Pendalaman: berita acara rapat, siapa yang hadir, kesepakatan alokasi kegiatan.',
        opsi: [
          'Rapat koordinasi khusus diselenggarakan secara formal',
          'Rapat dihadiri oleh Kepala Sekolah dan pengelola BOSP Kinerja Terbaik',
          'Rapat dihadiri oleh Guru',
          'Rapat dihadiri oleh Tendik',
          'Rapat dihadiri oleh Komite Sekolah',
          'Rapat terdokumentasi lengkap (Daftar Hadir, Notulen, Berita Acara)',
          'Rancangan RKAS disepakati secara aklamasi oleh seluruh peserta'
        ]
      },
      {
        no: 17, aktif: true,
        title: 'Bagaimana proses penginputan dokumen RKAS BOS Kinerja Terbaik ke dalam aplikasi ARKAS?',
        help: 'Pendalaman: siapa petugas input, kapan mulai, kendala teknis/error sistem.',
        opsi: [
          'Penginputan dilakukan oleh bendahara/operator sekolah',
          'Proses input dilakukan segera setelah draf disepakati bersama',
          'ARKAS berfungsi dengan baik tanpa kendala teknis yang berarti',
          'Mengalami kendala sinkronisasi data/koneksi saat proses input'
        ]
      },
      {
        no: 18, aktif: true,
        title: 'Bagaimana proses reviu dan pengesahan draf RKAS BOS Kinerja sekolah oleh Dinas Pendidikan melalui sistem MARKAS?',
        help: 'Pendalaman: apakah Dinas mereviu kesesuaian dengan juknis, ada revisi, kapan resmi disahkan.',
        opsi: [
          'Dinas Pendidikan mereviu draf RKAS sekolah di MARKAS',
          'Dinas memverifikasi kesesuaian draf dengan kebijakan BOSP Kinerja',
          'Ada catatan perbaikan dari Dinas dan sekolah langsung menyesuaikannya',
          'Dokumen RKAS telah disahkan secara penuh di sistem MARKAS'
        ]
      },
      {
        no: 19, aktif: true,
        title: 'Apakah sekolah mengalokasikan dana BOS Kinerja Terbaik untuk Kegiatan Lain yang Relevan (kegiatan tambahan) pendukung?',
        help: 'Pendalaman: IHT internal, pengadaan e-modul/video/LKPD/e-book, platform LMS, kemitraan eksternal.',
        opsi: [
          'Mengalokasikan anggaran untuk In House Training (IHT) guru',
          'Menganggarkan pengadaan perangkat/bahan ajar (e-modul, video, LKPD)',
          'Menganggarkan pembelian e-book modern (sains, teknologi, koding, AI)',
          'Menganggarkan pengadaan platform LMS penunjang kelas digital',
          'Merancang kemitraan dengan pihak eksternal/industri/perguruan tinggi'
        ]
      },
      {
        no: 20, aktif: true,
        title: 'Apa saja kendala atau hambatan utama yang masih dihadapi oleh sekolah dalam fase persiapan dan perencanaan RKAS?',
        help: 'Pendalaman: keterbatasan SDM, pemahaman regulasi, waktu pengisian.',
        opsi: [
          'Keterbatasan kompetensi SDM dalam menganalisis Rapor Pendidikan',
          'Kurangnya pemahaman terhadap menu aplikasi penginputan (ARKAS)',
          'Jadwal pengisian dan koordinasi dirasa terlalu mepet/singkat',
          'Perbedaan persepsi antara juknis pusat dengan regulasi daerah',
          'Tidak ada kendala berarti dalam fase persiapan dan perencanaan'
        ]
      }
    ]
  },
  {
    judul: 'Peran Pendampingan UPT dan Dinas Pendidikan',
    pertanyaan: [
      {
        no: 21, aktif: true,
        title: 'Apakah sekolah mengikuti kegiatan sosialisasi kebijakan BOS Kinerja Terbaik Tahun 2026 yang diselenggarakan oleh UPT (BBPMP/BPMP) dan Dinas Pendidikan?',
        help: 'Pendalaman: kapan diikuti, siapa perwakilan sekolah, metode (tatap muka/daring/hybrid), kelengkapan materi.',
        opsi: [
          'Sekolah menghadiri sosialisasi resmi pada bulan Juli',
          'Dihadiri langsung oleh Kepala Sekolah dan Bendahara/Operator',
          'Sosialisasi diikuti secara tatap muka / luring',
          'Sosialisasi diikuti secara daring / online',
          'Materi sosialisasi dinilai lengkap dan mencakup juknis pemanfaatan'
        ]
      },
      {
        no: 22, aktif: true,
        title: 'Sejauh mana peran pendampingan teknis yang diberikan oleh UPT Kemendikdasmen (BBPMP/BPMP) dalam membimbing sekolah melakukan analisis Rapor Pendidikan?',
        help: 'Pendalaman: bentuk pendampingan, contoh strategi perencanaan berbasis data, kanal konsultasi khusus.',
        opsi: [
          'UPT memberikan pendampingan analisis Rapor Pendidikan secara klinis',
          'UPT mendampingi perancangan kegiatan berbasis prioritas data',
          'UPT menyediakan kanal tanya-jawab/konsultasi khusus',
          'Sekolah tidak menerima bimbingan analisis Rapor Pendidikan dari UPT'
        ]
      },
      {
        no: 23, aktif: true,
        title: 'Bagaimana peran Dinas Pendidikan Provinsi/Kabupaten/Kota dalam membimbing sekolah menyusun draf RKAS dan menginputnya ke ARKAS?',
        help: 'Pendalaman: bimtek/asistensi khusus, keaktifan petugas Dinas membantu kendala input.',
        opsi: [
          'Dinas memfasilitasi forum pendampingan khusus penyusunan RKAS',
          'Dinas memberikan pendampingan langsung untuk proses input ARKAS',
          'Dinas membantu verifikasi kelengkapan dokumen pendukung',
          'Sekolah melakukan input mandiri tanpa pendampingan teknis dari Dinas'
        ]
      },
      {
        no: 24, aktif: true,
        title: 'Apakah Pengawas Sekolah berperan aktif memberikan bimbingan kepada sekolah selama tahap perencanaan?',
        help: 'Pendalaman: reviu draf RKAS, arahan rencana aksi digitalisasi/litnum, bantuan kendala administratif.',
        opsi: [
          'Pengawas Sekolah aktif membimbing sekolah menganalisis rapor pendidikan untuk perencanaan',
          'Pengawas Sekolah aktif membimbing penyusunan draf RKAS',
          'Pengawas memberikan masukan untuk rencana program atau kegiatan',
          'Pengawas memverifikasi keselarasan draf dengan kebutuhan sekolah',
          'Pengawas Sekolah tidak terlibat dalam tahap perencanaan RKAS'
        ]
      },
      {
        no: 25, aktif: true,
        title: 'Bagaimana keaktifan dan pemetaan peran Fasilitator Daerah di dalam struktur Gugus Belajar sekolah?',
        help: 'Pendalaman: apakah sekolah tahu siapa Fasda-nya, komunikasi aktif, bidang penguatan yang dibimbing.',
        opsi: [
          'Sekolah mengetahui data Fasilitator Daerah pendamping Gugus Belajar',
          'Fasilitator Daerah berkomunikasi aktif memberikan arahan awal',
          'Pendampingan mencakup aspek materi Literasi dan Numerasi',
          'Pendampingan mencakup aspek Digitalisasi dan pemanfaatan TIK',
          'Pendampingan mencakup tata kelola SPMI sekolah'
        ]
      },
      {
        no: 26, aktif: true,
        title: 'Bagaimana dukungan teknis yang disediakan Dinas Pendidikan dalam penanganan kendala sistem aplikasi (MARKAS-ARKAS)?',
        help: 'Pendalaman: respons administrator MARKAS, grup koordinasi/helpdesk, penyelesaian data ganda/rekening.',
        opsi: [
          'Administrator MARKAS merespons cepat keluhan kendala teknis',
          'Dinas menyediakan helpdesk / grup koordinasi khusus yang aktif',
          'Masalah ketidaksesuaian data rekening/aplikasi dapat diatasi segera',
          'Dukungan teknis helpdesk dirasa lambat dalam merespons kendala'
        ]
      }
    ]
  }
];

// Bagian kondisional — hanya untuk sekolah penerima BOSP Kinerja Terbaik 2025 juga
var SECTION_2025_SATDIK = {
  judul: 'Evaluasi dan Tata Kelola BOS Kinerja Tahun 2025',
  gateTitle: 'Apakah satuan pendidikan ini juga menerima BOSP Kinerja Terbaik Tahun 2025?',
  pertanyaan: [
    {
      no: 27, aktif: true,
      title: 'Bagaimana evaluasi realisasi dan tingkat penyerapan anggaran dana BOS Kinerja Terbaik Tahun 2025 di sekolah?',
      help: 'Pendalaman: persentase penyerapan, ada Silpa atau tidak dan penyebabnya, seluruh kegiatan 2025 terlaksana atau tidak.',
      opsi: [
        'Dana BOS Kinerja 2025 terserap 100% tanpa sisa',
        'Terdapat sisa dana (Silpa) BOS Kinerja 2025 karena kendala teknis/waktu belanja',
        'Seluruh program kegiatan 2025 terlaksana sesuai perencanaan',
        'Beberapa kegiatan 2025 tertunda atau tidak terlaksana karena keterbatasan waktu'
      ]
    },
    {
      no: 28, aktif: true,
      title: 'Bagaimana tindak lanjut sekolah apabila masih terdapat sisa dana (Silpa) BOS Kinerja Terbaik Tahun 2025?',
      help: 'Pendalaman: apakah sekolah memeriksa kesesuaian nilai Silpa di ARKAS, koordinasi dengan Dinas untuk penyelesaian.',
      opsi: [
        'Sekolah telah memeriksa kesesuaian nilai sisa dana (Silpa) 2025 di ARKAS',
        'Sekolah mengusulkan pemanfaatan Silpa pada RKAS BOS Kinerja 2026 setelah berkoordinasi dengan Dinas Pendidikan',
        'Sekolah belum menindaklanjuti Silpa'
      ]
    },
    {
      no: 29, aktif: true,
      title: 'Apa saja kendala dan tantangan utama yang dihadapi pengelola sekolah dalam memanfaatkan dana BOS Kinerja Tahun 2025?',
      help: 'Pendalaman: kendala teknis ARKAS/MARKAS, keterlambatan pencairan, spesifikasi barang di pasar, LPJ.',
      opsi: [
        'Penyaluran dana BOS Kinerja tahun lalu mengalami keterlambatan dari kas negara',
        'Kendala teknis pada platform SIPLah atau minimnya penyedia barang lokal yang sesuai',
        'Kesulitan administrasi dalam penyusunan laporan pertanggungjawaban (LPJ) tepat waktu',
        'Kurangnya bimbingan teknis / sosialisasi awal dari Dinas Pendidikan maupun UPT'
      ]
    }
  ]
};

// ------------------------------------------------------------------
// BUILD — dipanggil sekali di awal untuk membuat form baru
// ------------------------------------------------------------------
function buildFormSatdik() {
  var form = FormApp.create('Instrumen Supervisi BOSP Kinerja Terbaik 2026 - Satuan Pendidikan');
  form.setDescription(
    'PANDUAN WAWANCARA BAGI PETUGAS. Instrumen ini TIDAK diisi langsung oleh responden — ' +
    'diisi petugas berdasarkan wawancara dan verifikasi bukti fisik (RKAS, ARKAS, dokumentasi). ' +
    'Rekam suara wawancara (dengan izin), foto dokumentasi, dan video testimoni Kepala Sekolah ' +
    'tetap diunggah terpisah ke sistem pelaporan digital, tidak lewat form ini.'
  );
  form.setCollectEmail(false);

  addIdentitySectionSatdik_(form);

  SECTIONS_SATDIK.forEach(function(section) {
    form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemSatdik_(form, q);
    });
  });

  addSection2025AndClosingSatdik_(form);

  var ss = SpreadsheetApp.create('Respons - Kuesioner Satuan Pendidikan BOSP 2026');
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
  moveToTimDataFolderSatdik_(ss.getId());

  Logger.log('FORM_ID_SATDIK (simpan ke variabel FORM_ID_SATDIK di atas untuk updateFormSatdik nanti): ' + form.getId());
  Logger.log('Link isi (bagikan ke petugas): ' + form.getPublishedUrl());
  Logger.log('Link edit (buka di Google Forms): ' + form.getEditUrl());
  Logger.log('Spreadsheet respons: ' + ss.getUrl());
}

// ------------------------------------------------------------------
// UPDATE — dipanggil setelah instrumen direvisi, FORM_ID_SATDIK sudah diisi
// Catatan: ini REBUILD isi form dari QUESTIONS setiap dipanggil.
// Aman untuk tambah pertanyaan baru atau ubah opsi checkbox.
// TIDAK aman kalau title pertanyaan lama diubah (lihat catatan di atas).
// ------------------------------------------------------------------
function updateFormSatdik() {
  if (!FORM_ID_SATDIK) {
    Logger.log('FORM_ID_SATDIK belum diisi. Jalankan buildFormSatdik() dulu, lalu salin ID-nya ke variabel FORM_ID_SATDIK.');
    return;
  }
  var form = FormApp.openById(FORM_ID_SATDIK);
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) {
    form.deleteItem(items[i]);
  }

  addIdentitySectionSatdik_(form);
  SECTIONS_SATDIK.forEach(function(section) {
    form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemSatdik_(form, q);
    });
  });
  addSection2025AndClosingSatdik_(form);

  Logger.log('Form diperbarui: ' + form.getEditUrl());
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------
function addIdentitySectionSatdik_(form) {
  form.addSectionHeaderItem().setTitle('Identitas Petugas dan Responden');
  form.addTextItem().setTitle('Nama Petugas').setRequired(true);
  form.addDateItem().setTitle('Tanggal Wawancara').setRequired(true);
  form.addTextItem().setTitle('Nama Responden').setRequired(true);
  form.addMultipleChoiceItem().setTitle('Jabatan Responden')
    .setChoiceValues(['Kepala Sekolah', 'Bendahara', 'Tim BOSP']).setRequired(true);
  form.addTextItem().setTitle('Nama Sekolah').setRequired(true);
  form.addTextItem().setTitle('NPSN').setRequired(true);
  form.addTextItem().setTitle('Kabupaten/Kota').setRequired(true);
  form.addTextItem().setTitle('Provinsi').setRequired(true);
}

function addQuestionItemSatdik_(form, q) {
  var title = q.no + '. ' + q.title;
  if (q.tipe === 'PILIHAN') {
    var item = form.addMultipleChoiceItem();
    item.setTitle(title).setChoiceValues(q.opsi).setRequired(true);
    if (q.help) item.setHelpText(q.help);
  } else {
    var item = form.addCheckboxItem();
    item.setTitle(title).setChoiceValues(q.opsi).showOtherOption(true).setRequired(true);
    if (q.help) item.setHelpText(q.help);
  }
}

// Catatan urutan (penting kalau mau mengedit): item gate dibuat lebih dulu
// supaya posisinya ada di halaman SEBELUM section 2025 dimulai. Pilihan
// jawabannya (setChoices) baru dipasang setelah kedua PageBreakItem tujuan
// selesai dibuat — referensi objeknya tetap valid meski dipasang belakangan,
// posisi gate di form tidak berubah.
function addSection2025AndClosingSatdik_(form) {
  var gate = form.addMultipleChoiceItem();
  gate.setTitle(SECTION_2025_SATDIK.gateTitle).setRequired(true);

  var page2025 = form.addPageBreakItem().setTitle(SECTION_2025_SATDIK.judul);
  SECTION_2025_SATDIK.pertanyaan.forEach(function(q) {
    if (q.aktif) addQuestionItemSatdik_(form, q);
  });

  var pageSaran = form.addPageBreakItem().setTitle('Saran, Rekomendasi, dan Tindak Lanjut');
  form.addParagraphTextItem().setTitle('Saran Tindak Lanjut untuk Dinas Pendidikan/Pemda');
  form.addParagraphTextItem().setTitle('Catatan/Rekomendasi untuk Kemendikdasmen');

  gate.setChoices([
    gate.createChoice('Ya', page2025),
    gate.createChoice('Tidak', pageSaran)
  ]);
}

function moveToTimDataFolderSatdik_(fileId) {
  var file = DriveApp.getFileById(fileId);
  var timData = DriveApp.getFolderById(TIM_DATA_FOLDER_ID);
  var bulan = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  var subfolders = timData.getFoldersByName(bulan);
  var target = subfolders.hasNext() ? subfolders.next() : timData.createFolder(bulan);
  target.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
}
