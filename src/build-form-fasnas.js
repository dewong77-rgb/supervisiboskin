/**
 * BUILD FORM — KUESIONER RESPONDEN FASILITATOR NASIONAL (FASNAS)
 * Supervisi Pemanfaatan BOSP Kinerja Terbaik Jenjang SMA Tahun 2026
 * Sumber: Kuesioner_Responden_Fasnas_Revisi.docx
 * Dipakai sebagai wawancara individual di sesi FGD, terpisah dari notulensi kelompok.
 *
 * Pola sama dengan build-form-satuan-pendidikan.js dan build-form-fasda.js.
 */

var TIM_DATA_FOLDER_ID = '10vC-nbNQZlcNvCpUMcf54xKfNReB41o1';
var FORM_ID_FASNAS = '1hmPFyDxftN3RKVIaIYuSxEXDp_8cWBZ9LT-WvJvjSwc';

// ------------------------------------------------------------------
// KONFIGURASI PERTANYAAN
// ------------------------------------------------------------------

var SECTIONS_FASNAS = [
  {
    judul: 'Koordinasi Internal UPT sebagai Tindak Lanjut Bimtek Fasnas',
    pertanyaan: [
      {
        no: 1, aktif: true,
        title: 'Bagaimana tindak lanjut yang dilakukan UPT melalui koordinasi internal setelah mengikuti Bimbingan Teknis Fasilitator Nasional yang diselenggarakan oleh Direktorat SMA?',
        help: 'Kalau "Sudah": dalami waktu pelaksanaan, tujuan, bentuk koordinasi, hasil yang diharapkan.',
        groups: [
          { label: 'Status', opsi: ['Sudah dilaksanakan', 'Sedang dipersiapkan', 'Belum dilaksanakan'] },
          { label: 'Tujuan Koordinasi', opsi: ['Menyampaikan hasil Bimtek Fasnas kepada tim UPT', 'Menyusun rencana tindak lanjut', 'Menyusun jadwal implementasi program', 'Menyiapkan Rakortek dengan Dinas Pendidikan', 'Menyiapkan pelaksanaan Bimtek Fasda', 'Menyiapkan pembentukan Gugus Belajar'] }
        ]
      },
      {
        no: 2, aktif: true,
        title: 'Siapa saja unsur internal UPT yang dilibatkan dalam koordinasi internal sebagai tindak lanjut hasil Bimbingan Teknis Fasilitator Nasional?',
        help: '',
        opsi: ['Kepala BBPMP/BPMP', 'Koordinator Program BOSKIN', 'Fasilitator Nasional', 'Widyaprada', 'Tim Program BOSKIN', 'Tim Administrasi', 'Tim Perencanaan', 'Tim Penjaminan Mutu']
      },
      {
        no: 3, aktif: true,
        title: 'Bagaimana mekanisme koordinasi internal yang dilakukan UPT untuk menindaklanjuti hasil Bimbingan Teknis Fasilitator Nasional?',
        help: '',
        groups: [
          { label: 'Bentuk Kegiatan', opsi: ['Paparan hasil Bimtek Fasnas', 'Diskusi internal', 'Pembahasan rencana implementasi', 'Pembagian tugas', 'Penyusunan jadwal', 'Penyusunan RTL', 'Penyepakatan tindak lanjut'] },
          { label: 'Mekanisme', opsi: ['Tatap muka', 'Daring', 'Hybrid'] }
        ]
      },
      {
        no: 4, aktif: true,
        title: 'Apa saja pokok-pokok pembahasan dalam koordinasi internal UPT sebagai tindak lanjut hasil Bimbingan Teknis Fasilitator Nasional?',
        help: '',
        opsi: ['Diseminasi hasil Bimtek Fasnas', 'Pemahaman kebijakan Program BOSKIN', 'Penyusunan timeline kegiatan di daerah', 'Persiapan Rakortek dengan Dinas Pendidikan', 'Pemetaan Gugus Belajar', 'Pemetaan kebutuhan Fasda', 'Mekanisme penetapan Fasda', 'Rencana Bimtek Fasda', 'Rencana pendampingan penyusunan RKAS', 'Pembagian tugas antar-Fasnas', 'Identifikasi potensi kendala']
      },
      {
        no: 5, aktif: true,
        title: 'Apa saja hasil yang dicapai melalui koordinasi internal UPT sebagai tindak lanjut hasil Bimbingan Teknis Fasilitator Nasional?',
        help: '',
        opsi: ['Kesepakatan jadwal implementasi', 'Pembagian tugas antar-Fasnas', 'Rencana pelaksanaan Rakortek', 'Rencana pembentukan Gugus Belajar', 'Rencana pemetaan Fasda', 'Rencana pelaksanaan Bimtek Fasda', 'Rencana sosialisasi kepada sekolah', 'Rencana pendampingan penyusunan RKAS', 'Penyusunan Rencana Tindak Lanjut (RTL)', 'Belum menghasilkan kesepakatan']
      },
      {
        no: 6, aktif: true,
        title: 'Bagaimana proses penetapan calon peserta Bimbingan Teknis Fasilitator Daerah (Fasda) dilakukan oleh UPT?',
        help: '',
        groups: [
          { label: 'Unsur', opsi: ['Pengawas Sekolah', 'Widyaprada', 'Kepala Sekolah', 'Guru', 'Pejuang Digital', 'Praktisi Pendidikan'] },
          { label: 'Kriteria', opsi: ['Memiliki pengalaman sebagai fasilitator', 'Memiliki kompetensi pada bidang penguatan (SPMI, Litnum, atau Digitalisasi)', 'Mewakili kabupaten/kota', 'Mempertimbangkan jumlah Gugus Belajar', 'Mempertimbangkan kondisi geografis wilayah', 'Berdasarkan rekomendasi Dinas Pendidikan', 'Berdasarkan hasil koordinasi UPT'] }
        ]
      }
    ]
  },
  {
    judul: 'Rapat Koordinasi Teknis dengan Pemerintah Daerah (Rakortek)',
    pertanyaan: [
      {
        no: 7, aktif: true,
        title: 'Bagaimana pelaksanaan Rapat Koordinasi Teknis (Rakortek) antara UPT dengan Pemerintah Daerah sebagai tindak lanjut hasil Bimbingan Teknis Fasilitator Nasional?',
        help: 'Kalau "Sudah": dalami waktu pelaksanaan, kesesuaian timeline, tempat, alasan perubahan jadwal/lokasi.',
        groups: [
          { label: 'Status Pelaksanaan', opsi: ['Sudah dilaksanakan', 'Sedang dipersiapkan', 'Belum dilaksanakan'] },
          { label: 'Jadwal', opsi: ['Sesuai timeline', 'Dimajukan dari jadwal', 'Diundur dari jadwal', 'Masih tentatif'] },
          { label: 'Tempat Pelaksanaan', opsi: ['Kantor BBPMP/BPMP', 'Kantor Dinas Pendidikan Provinsi', 'Hotel/Tempat Pertemuan', 'Daring', 'Hybrid'] }
        ]
      },
      {
        no: 8, aktif: true,
        title: 'Siapa saja unsur yang dilibatkan dalam Rapat Koordinasi Teknis (Rakortek) sebagai persiapan implementasi Program BOSP Kinerja Terbaik di daerah?',
        help: 'Dalami: jumlah peserta, keterwakilan instansi, narasumber, peserta dari Pemerintah Daerah.',
        groups: [
          { label: 'Unsur UPT', opsi: ['Kepala BBPMP/BPMP', 'Fasilitator Nasional', 'Widyaprada', 'Tim Program BOSKIN', 'Tim Administrasi'] },
          { label: 'Dinas Pendidikan Provinsi', opsi: ['Kepala Dinas Pendidikan', 'Kabid SMA', 'Penanggung Jawab BOSP', 'Operator MARKAS', 'Pengelola Program BOSKIN'] },
          { label: 'Dinas Pendidikan Kab/Kota', opsi: ['Kabid Dikdas', 'Kabid PAUD', 'Kabid PNFI', 'Operator/Admin MARKAS', 'Penanggung Jawab BOS'] },
          { label: 'Unsur Lain', opsi: ['Pengawas Sekolah', 'Kepala Sekolah', 'Mitra Program'] }
        ]
      },
      {
        no: 9, aktif: true,
        title: 'Bagaimana mekanisme pelaksanaan Rakortek yang dilakukan UPT bersama Pemerintah Daerah dalam rangka persiapan implementasi Program BOSP Kinerja Terbaik?',
        help: 'Dalami: bentuk koordinasi, metode pelaksanaan, pola pengambilan keputusan.',
        groups: [
          { label: 'Bentuk Pelaksanaan', opsi: ['Melibatkan unsur internal UPT', 'Melibatkan Pemerintah Daerah', 'Melibatkan unsur lainnya'] },
          { label: 'Moda Pelaksanaan', opsi: ['Luring', 'Daring', 'Hybrid'] },
          { label: 'Mekanisme Pembahasan', opsi: ['Paparan kebijakan', 'Diskusi pleno', 'Diskusi kelompok', 'Presentasi hasil diskusi', 'Penyepakatan bersama', 'Penyusunan rencana tindak lanjut'] }
        ]
      },
      {
        no: 10, aktif: true,
        title: 'Apa saja pokok-pokok pembahasan yang dibahas dalam Rakortek antara UPT dengan Pemerintah Daerah?',
        help: '',
        opsi: ['Sosialisasi kebijakan penggunaan Dana BOSP Kinerja Terbaik kepada Dinas Pendidikan', 'Mekanisme pelaksanaan Bimtek kepada satuan pendidikan penerima BOSP Kinerja Terbaik', 'Menyusun pemetaan Gugus Belajar', 'Finalisasi pemetaan Gugus Belajar berdasarkan kondisi geografis', 'Finalisasi pemetaan calon Fasilitator Daerah pada setiap Gugus Belajar', 'Penetapan sekolah/lokus pelaksanaan masing-masing Bimtek', 'Pembagian peran dan tanggung jawab antar pemangku kepentingan', 'Mekanisme pelaksanaan pengawasan', 'Mekanisme monitoring, supervisi, dan evaluasi', 'Dukungan Pemerintah Daerah terhadap implementasi Program', 'Identifikasi potensi kendala dan alternatif penyelesaiannya']
      },
      {
        no: 11, aktif: true,
        title: 'Apa saja hasil atau kesepakatan yang dihasilkan dari pelaksanaan Rakortek sebagai dasar implementasi Program BOSP Kinerja Terbaik di daerah?',
        help: '',
        opsi: ['Mekanisme pelaksanaan Bimtek kepada satuan pendidikan telah disepakati', 'Peta Gugus Belajar telah difinalisasi', 'Daftar dan peta Fasilitator Daerah pada setiap Gugus Belajar telah disusun', 'Daftar satuan pendidikan pada setiap Gugus Belajar telah disusun', 'SK Kepala Dinas Pendidikan tentang penetapan Gugus Belajar telah diterbitkan', 'Mekanisme pelaksanaan pengawasan telah disepakati', 'Mekanisme monitoring, supervisi, dan evaluasi telah disepakati', 'Dukungan Pemerintah Daerah telah disepakati', 'Rencana tindak lanjut pelaksanaan Bimtek Gugus Belajar telah disusun', 'Belum terdapat hasil/kesepakatan yang ditetapkan']
      }
    ]
  },
  {
    judul: 'Pelaksanaan Bimbingan Teknis Fasilitator Daerah (Fasda)',
    pertanyaan: [
      {
        no: 12, aktif: true,
        title: 'Bagaimana pelaksanaan Bimbingan Teknis Fasilitator Daerah (Fasda) yang diselenggarakan oleh UPT sebagai tindak lanjut hasil Bimbingan Teknis Fasilitator Nasional?',
        help: 'Kalau "Sudah": dalami jadwal, jumlah hari, kesesuaian timeline, lokasi.',
        groups: [
          { label: 'Status Pelaksanaan', opsi: ['Sudah dilaksanakan', 'Sedang dipersiapkan', 'Belum dilaksanakan'] },
          { label: 'Jadwal Pelaksanaan', opsi: ['Sesuai timeline', 'Dimajukan', 'Diundur', 'Masih tentatif'] },
          { label: 'Lama Pelaksanaan', opsi: ['2 Hari', '3 Hari', '4 Hari', 'Lebih dari 4 Hari'] },
          { label: 'Tempat Pelaksanaan', opsi: ['BBPMP/BPMP', 'Dinas Pendidikan', 'Hotel/Pusat Pelatihan', 'Luring di UPT', 'Daring', 'Hybrid'] }
        ]
      },
      {
        no: 13, aktif: true,
        title: 'Bagaimana perencanaan dan pelaksanaan peserta serta narasumber pada Bimbingan Teknis Fasilitator Daerah?',
        help: 'Dalami: jumlah peserta, jumlah angkatan/region, unsur peserta, mekanisme pembagian narasumber.',
        groups: [
          { label: 'Peserta', opsi: ['Seluruh calon Fasda hadir', 'Sebagian calon Fasda hadir', 'Peserta berasal dari seluruh kabupaten/kota', 'Peserta berasal dari sebagian kabupaten/kota'] },
          { label: 'Unsur Peserta', opsi: ['Pengawas Sekolah', 'Widyaprada', 'Kepala Sekolah', 'Guru', 'Pejuang Digital', 'Praktisi Pendidikan'] },
          { label: 'Pelaksanaan Kelas', opsi: ['1 Angkatan', '2 Angkatan', '3 Angkatan', 'Lebih dari 3 Angkatan'] },
          { label: 'Mekanisme Pembagian Fasnas', opsi: ['Berdasarkan region', 'Berdasarkan substansi', 'Berdasarkan kelas', 'Bergantian', 'Paralel'] }
        ]
      },
      {
        no: 14, aktif: true,
        title: 'Bagaimana mekanisme pelaksanaan Bimbingan Teknis Fasilitator Daerah yang dilakukan oleh UPT?',
        help: 'Dalami: bentuk pelaksanaan, pola pembelajaran, pembagian sesi, keterlibatan narasumber.',
        groups: [
          { label: 'Bentuk Pelaksanaan', opsi: ['Internal UPT', 'Melibatkan eksternal'] },
          { label: 'Moda Pelaksanaan', opsi: ['Luring', 'Daring', 'Hybrid'] },
          { label: 'Metode Pembelajaran', opsi: ['Pleno', 'Kelompok', 'Gabungan pleno dan kelompok', 'Diskusi', 'Praktik', 'Simulasi'] },
          { label: 'Mekanisme Fasilitasi', opsi: ['Seluruh Fasnas mengajar bersama', 'Fasnas dibagi berdasarkan materi', 'Fasnas dibagi berdasarkan kelas', 'Fasnas bergantian'] }
        ]
      },
      {
        no: 15, aktif: true,
        title: 'Bagaimana proses pelaksanaan Bimbingan Teknis Fasilitator Daerah mulai dari pembukaan hingga penyusunan Rencana Tindak Lanjut (RTL)?',
        help: '',
        groups: [
          { label: 'Pembukaan', opsi: ['Dibuka oleh Kepala BBPMP/BPMP', 'Dibuka oleh Kepala Dinas Pendidikan', 'Dibuka oleh pejabat lainnya'] },
          { label: 'Penutupan', opsi: ['Ditutup oleh Kepala BBPMP/BPMP', 'Ditutup oleh Kepala Dinas Pendidikan', 'Ditutup oleh pejabat lainnya'] },
          { label: 'Asesmen', opsi: ['Pre-test dilaksanakan', 'Post-test dilaksanakan', 'Tidak dilaksanakan pre-test', 'Tidak dilaksanakan post-test'] },
          { label: 'Materi Pleno', opsi: ['Kebijakan Program BOSKIN', 'Skema dan Mekanisme Implementasi BOSP Kinerja Terbaik'] },
          { label: 'Materi Kelompok', opsi: ['Tata Kelola melalui SPMI', 'Literasi dan Numerasi', 'Digitalisasi Pembelajaran'] },
          { label: 'Penilaian Peserta', opsi: ['Penilaian pengetahuan', 'Penilaian praktik', 'Penilaian presentasi', 'Penilaian keaktifan', 'Penilaian penyusunan RTL', 'Tidak dilakukan penilaian'] },
          { label: 'Evaluasi', opsi: ['Evaluasi penyelenggaraan dilakukan', 'Refleksi peserta dilakukan', 'Kuesioner kepuasan peserta dilakukan'] },
          { label: 'Rencana Tindak Lanjut', opsi: ['Seluruh peserta menyusun RTL', 'Sebagian peserta menyusun RTL', 'RTL direviu oleh Fasnas', 'RTL diperbaiki sesuai masukan', 'RTL belum direviu fasnas'] }
        ]
      },
      {
        no: 16, aktif: true,
        title: 'Apa saja hasil yang diperoleh dari pelaksanaan Bimbingan Teknis Fasilitator Daerah sebagai dasar pelaksanaan pendampingan kepada sekolah penerima Program BOSP Kinerja Terbaik?',
        help: '',
        groups: [
          { label: 'Hasil Pembelajaran', opsi: ['Rekapitulasi hasil pre-test', 'Rekapitulasi hasil post-test', 'Terjadi peningkatan hasil belajar peserta', 'Hasil pre-test dan post-test telah dianalisis'] },
          { label: 'Hasil Penilaian Peserta', opsi: ['Penilaian praktik', 'Penilaian presentasi', 'Penilaian keaktifan', 'Penilaian RTL', 'Rekapitulasi nilai peserta'] },
          { label: 'Hasil Rencana Tindak Lanjut', opsi: ['Seluruh peserta menyusun RTL', 'RTL telah direviu oleh Fasnas', 'RTL dinyatakan siap diimplementasikan', 'RTL masih memerlukan penyempurnaan'] },
          { label: 'Hasil Evaluasi Kegiatan', opsi: ['Evaluasi penyelenggaraan telah dilakukan', 'Hasil evaluasi telah dianalisis', 'Rekomendasi perbaikan telah disusun'] }
        ]
      }
    ]
  },
  {
    judul: 'Sosialisasi Program dan Pendampingan Penyusunan RKAS/ARKAS',
    pertanyaan: [
      {
        no: 17, aktif: true,
        title: 'Bagaimana pelaksanaan kegiatan sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS/ARKAS kepada satuan pendidikan penerima BOSP Kinerja Terbaik?',
        help: 'Kalau "Sudah": dalami jadwal, kesesuaian timeline, tempat, alasan perubahan.',
        groups: [
          { label: 'Status Pelaksanaan', opsi: ['Sudah dilaksanakan', 'Sedang dipersiapkan', 'Belum dilaksanakan'] },
          { label: 'Jadwal', opsi: ['Sesuai timeline Direktorat SMA', 'Dimajukan', 'Diundur', 'Masih tentatif'] },
          { label: 'Tempat', opsi: ['Kantor Dinas Pendidikan', 'BBPMP/BPMP', 'Sekolah penerima BOSKIN', 'Hotel/Tempat Pertemuan', 'Daring', 'Hybrid'] }
        ]
      },
      {
        no: 18, aktif: true,
        title: 'Siapa saja unsur yang terlibat dalam pelaksanaan sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS/ARKAS?',
        help: 'Dalami: jumlah peserta, narasumber, peserta sekolah, keterwakilan daerah.',
        groups: [
          { label: 'Narasumber', opsi: ['UPT', 'Fasilitator Nasional', 'Fasilitator Daerah', 'Dinas Pendidikan Provinsi', 'Dinas Pendidikan Kabupaten/Kota'] },
          { label: 'Peserta', opsi: ['Kepala Sekolah', 'Wakil Kepala Sekolah', 'Bendahara BOS', 'Tim BOS Sekolah', 'Operator ARKAS/MARKAS', 'Guru', 'Pengawas Sekolah'] },
          { label: 'Keterwakilan', opsi: ['Seluruh sekolah penerima BOSKIN hadir', 'Sebagian besar sekolah hadir', 'Sebagian sekolah belum hadir'] }
        ]
      },
      {
        no: 19, aktif: true,
        title: 'Bagaimana mekanisme pelaksanaan sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS/ARKAS kepada satuan pendidikan?',
        help: 'Dalami: penyelenggara, moda pelaksanaan, teknis pendampingan.',
        groups: [
          { label: 'Penyelenggara', opsi: ['UPT', 'Dinas Pendidikan', 'Kolaborasi UPT dan Dinas Pendidikan'] },
          { label: 'Moda Pelaksanaan', opsi: ['Luring', 'Daring', 'Hybrid'] },
          { label: 'Teknis Pelaksanaan', opsi: ['Sosialisasi pleno', 'Pendampingan kelompok', 'Pendampingan per Gugus Belajar', 'Pendampingan individual per sekolah', 'Klinik konsultasi RKAS', 'Praktik langsung penyusunan RKAS', 'Praktik input ARKAS'] }
        ]
      },
      {
        no: 20, aktif: true,
        title: 'Apa saja substansi yang disampaikan dalam kegiatan sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS/ARKAS?',
        help: '',
        groups: [
          { label: 'Materi Sosialisasi', opsi: ['Kebijakan penggunaan Dana BOSP Kinerja Terbaik', 'Skema pelaksanaan Program BOSP Kinerja Terbaik', 'Jadwal pelaksanaan Bimtek dan pendampingan', 'Gambaran kegiatan pendukung lainnya'] },
          { label: 'Pendampingan Perencanaan', opsi: ['Analisis Rapor Pendidikan', 'Identifikasi indikator Kualitas Pembelajaran', 'Identifikasi indikator Hasil Belajar', 'Penentuan prioritas penguatan Literasi dan Numerasi'] },
          { label: 'Pendampingan Penyusunan RKAS', opsi: ['Penyusunan RKAS untuk penguatan SPMI', 'Penyusunan RKAS untuk penguatan Literasi dan Numerasi', 'Penyusunan RKAS untuk Digitalisasi Pembelajaran', 'Verifikasi kesesuaian RKAS dengan juknis', 'Pendampingan input RKAS ke ARKAS'] },
          { label: 'Informasi Implementasi', opsi: ['Penyampaian peta Gugus Belajar', 'Penyampaian daftar Fasilitator Daerah', 'Penyampaian jadwal pendampingan Gugus Belajar', 'Penyampaian mekanisme Bimtek Gugus Belajar'] }
        ]
      },
      {
        no: 21, aktif: true,
        title: 'Apa saja hasil yang diperoleh dari pelaksanaan sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS/ARKAS?',
        help: '',
        groups: [
          { label: 'Hasil Kegiatan', opsi: ['Skema pelaksanaan Bimtek telah dipahami oleh sekolah', 'Jadwal pelaksanaan Bimtek telah disampaikan kepada sekolah', 'Jadwal pendampingan telah disepakati', 'RKAS sekolah telah disusun', 'RKAS telah direviu', 'RKAS telah disetujui oleh Dinas Pendidikan', 'RKAS telah diinput ke dalam ARKAS', 'Seluruh sekolah telah menyelesaikan input ARKAS', 'Sebagian sekolah telah menyelesaikan input ARKAS'] },
          { label: 'Hasil Kesiapan Sekolah', opsi: ['Sekolah telah memahami peran masing-masing dalam implementasi BOSKIN', 'Sekolah telah mengetahui jadwal Bimtek Gugus Belajar', 'Sekolah telah mengetahui Fasda yang akan mendampingi', 'Sekolah telah menyiapkan tim pelaksana BOSKIN'] },
          { label: 'Kendala yang Ditemukan', opsi: ['Terdapat kendala dalam penyaluran dana', 'Analisis Rapor Pendidikan masih memerlukan pendampingan', 'Penyusunan RKAS masih memerlukan perbaikan', 'Input ARKAS mengalami kendala teknis', 'Koordinasi dengan Dinas Pendidikan masih perlu diperkuat', 'Tidak terdapat kendala'] }
        ]
      },
      {
        no: 22, aktif: true,
        title: 'Bagaimana rencana pelaksanaan Bimbingan Teknis di Gugus Belajar sebagai tindak lanjut hasil sosialisasi Program BOSP Kinerja Terbaik dan pendampingan penyusunan RKAS?',
        help: 'Kalau "Sudah Direncanakan": dalami jadwal, sekolah/lokus pelaksanaan, mekanisme, pembagian materi, peserta.',
        groups: [
          { label: 'Status Perencanaan', opsi: ['Rencana pelaksanaan telah disusun', 'Sebagian telah disusun', 'Masih dalam proses penyusunan', 'Belum disusun'] },
          { label: 'Jadwal', opsi: ['Jadwal telah ditetapkan', 'Jadwal telah disampaikan kepada sekolah', 'Jadwal masih tentatif'] },
          { label: 'Lokasi Pelaksanaan', opsi: ['Sekolah pelaksana telah ditetapkan', 'Lokasi disesuaikan dengan sebaran Gugus Belajar', 'Lokasi mempertimbangkan aksesibilitas', 'Masih dalam proses penetapan'] },
          { label: 'Mekanisme Pelaksanaan', opsi: ['Dilaksanakan berdasarkan Gugus Belajar', 'Setiap bidang penguatan dilaksanakan di sekolah berbeda (rotasi)', 'Seluruh bidang penguatan dilaksanakan di satu sekolah pelaksana', 'Pelaksanaan disesuaikan dengan kondisi geografis daerah', 'Mekanisme telah disepakati bersama'] },
          { label: 'Materi yang Direncanakan', opsi: ['Tata Kelola melalui SPMI', 'Literasi dan Numerasi', 'Digitalisasi Pembelajaran', 'Seluruh materi akan dilaksanakan sesuai jadwal yang telah disusun'] }
        ]
      },
      {
        no: 23, aktif: true,
        title: 'Bagaimana kesiapan Fasilitator Daerah untuk melaksanakan Bimbingan Teknis dan pendampingan kepada satuan pendidikan pada masing-masing Gugus Belajar?',
        help: 'Kalau "Siap": dalami penugasan Fasda, pembagian Gugus Belajar, pembagian materi, koordinasi, kesiapan perangkat.',
        groups: [
          { label: 'Penugasan Fasda', opsi: ['Surat penugasan telah diterbitkan', 'Gugus Belajar dampingan telah ditetapkan', 'Materi yang akan difasilitasi telah ditetapkan', 'Pembagian tugas antar-Fasda telah disepakati'] },
          { label: 'Kesiapan Pelaksanaan', opsi: ['Materi telah disiapkan', 'Modul dan bahan tayang telah disiapkan', 'Perangkat praktik telah disiapkan', 'RTL telah disusun', 'Siap melaksanakan Bimtek'] },
          { label: 'Koordinasi', opsi: ['Berkoordinasi dengan Dinas Pendidikan', 'Berkoordinasi dengan Kepala Sekolah', 'Berkoordinasi dengan sekolah pelaksana', 'Berkoordinasi dengan Fasda lainnya'] },
          { label: 'Kendala yang Diperkirakan', opsi: ['Penyesuaian jadwal sekolah', 'Kesiapan sekolah pelaksana', 'Ketersediaan sarana prasarana', 'Jarak antar sekolah', 'Tidak terdapat kendala'] }
        ]
      },
      {
        no: 24, aktif: true,
        title: 'Bagaimana komitmen dan kesiapan satuan pendidikan penerima Program BOSP Kinerja Terbaik untuk mengikuti pelaksanaan Bimbingan Teknis dan pendampingan di Gugus Belajar?',
        help: 'Kalau "Siap": dalami kesiapan kepala sekolah, tim pelaksana, kesiapan mengikuti rangkaian Bimtek, sarana prasarana, RTL.',
        groups: [
          { label: 'Komitmen Sekolah', opsi: ['Kepala sekolah mendukung pelaksanaan Program', 'Tim pelaksana BOSKIN telah dibentuk', 'Sekolah berkomitmen mengikuti seluruh rangkaian kegiatan', 'Sekolah bersedia mengikuti pendampingan oleh Fasda', 'Sekolah bersedia melaksanakan RTL hasil Bimtek'] },
          { label: 'Kesiapan Sekolah', opsi: ['Jadwal telah diketahui oleh sekolah', 'Peserta Bimtek dari sekolah telah ditetapkan', 'RKAS telah disusun', 'RKAS telah diinput ke ARKAS', 'Sarana dan prasarana pendukung telah disiapkan', 'Sekolah siap menjadi lokasi pelaksanaan Bimtek Gugus Belajar'] },
          { label: 'Potensi Kendala', opsi: ['Penyesuaian jadwal sekolah', 'Keterbatasan sarana dan prasarana', 'Keterbatasan SDM', 'Tidak terdapat kendala'] }
        ]
      }
    ]
  }
];

// ------------------------------------------------------------------
// BUILD
// ------------------------------------------------------------------
function buildFormFasnas() {
  var form = FormApp.create('Wawancara Fasilitator Nasional (Fasnas) - BOSP Kinerja Terbaik 2026');
  form.setDescription(
    'PANDUAN WAWANCARA FASILITATOR NASIONAL. Instrumen ini TIDAK diisi langsung oleh ' +
    'responden — diisi petugas berdasarkan wawancara. Bangun suasana dialog nyaman, ' +
    'tegaskan wawancara untuk pemetaan dan perbaikan kebijakan, bukan mencari kesalahan. ' +
    'Hindari pertanyaan Ya/Tidak yang menggiring. Kalau Fasnas tidak hadir di sesi ini, ' +
    'isi keterangan "tidak ada" pada bagian akhir tanpa perlu mengisi pertanyaan lain.'
  );
  form.setCollectEmail(false);

  addIdentitySectionFasnas_(form);

  var tidakHadirGate = form.addMultipleChoiceItem();
  tidakHadirGate.setTitle('Apakah Fasilitator Nasional hadir dan bersedia diwawancarai di sesi ini?').setRequired(true);

  var isiPage = form.addPageBreakItem().setTitle(SECTIONS_FASNAS[0].judul);
  var lastSectionPage = isiPage;
  SECTIONS_FASNAS.forEach(function(section, idx) {
    if (idx > 0) lastSectionPage = form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemFasnas_(form, q);
    });
  });
  form.addParagraphTextItem().setTitle('Saran Perbaikan');
  lastSectionPage.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  var tidakAdaPage = form.addPageBreakItem().setTitle('Keterangan Tidak Ada');
  form.addParagraphTextItem().setTitle('Keterangan (alasan Fasnas tidak hadir/tidak bisa diwawancarai)');

  tidakHadirGate.setChoices([
    tidakHadirGate.createChoice('Ya, hadir', isiPage),
    tidakHadirGate.createChoice('Tidak ada Fasnas di sesi ini', tidakAdaPage)
  ]);

  var ss = SpreadsheetApp.create('Respons - Wawancara Fasnas BOSP 2026');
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
  moveToTimDataFolderFasnas_(ss.getId());

  Logger.log('FORM_ID_FASNAS: ' + form.getId());
  Logger.log('Link isi: ' + form.getPublishedUrl());
  Logger.log('Link edit: ' + form.getEditUrl());
  Logger.log('Spreadsheet respons: ' + ss.getUrl());
}

function updateFormFasnas() {
  if (!FORM_ID_FASNAS) { Logger.log('FORM_ID_FASNAS belum diisi.'); return; }
  var form = FormApp.openById(FORM_ID_FASNAS);
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) form.deleteItem(items[i]);

  addIdentitySectionFasnas_(form);

  var tidakHadirGate = form.addMultipleChoiceItem();
  tidakHadirGate.setTitle('Apakah Fasilitator Nasional hadir dan bersedia diwawancarai di sesi ini?').setRequired(true);

  var isiPage = form.addPageBreakItem().setTitle(SECTIONS_FASNAS[0].judul);
  var lastSectionPage = isiPage;
  SECTIONS_FASNAS.forEach(function(section, idx) {
    if (idx > 0) lastSectionPage = form.addPageBreakItem().setTitle(section.judul);
    section.pertanyaan.forEach(function(q) {
      if (q.aktif) addQuestionItemFasnas_(form, q);
    });
  });
  form.addParagraphTextItem().setTitle('Saran Perbaikan');
  lastSectionPage.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  var tidakAdaPage = form.addPageBreakItem().setTitle('Keterangan Tidak Ada');
  form.addParagraphTextItem().setTitle('Keterangan (alasan Fasnas tidak hadir/tidak bisa diwawancarai)');

  tidakHadirGate.setChoices([
    tidakHadirGate.createChoice('Ya, hadir', isiPage),
    tidakHadirGate.createChoice('Tidak ada Fasnas di sesi ini', tidakAdaPage)
  ]);

  Logger.log('Form diperbarui: ' + form.getEditUrl());
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------
function addIdentitySectionFasnas_(form) {
  form.addSectionHeaderItem().setTitle('Identitas Petugas dan Responden');
  form.addTextItem().setTitle('Nama Petugas').setRequired(true);
  form.addDateItem().setTitle('Tanggal Wawancara').setRequired(true);
  form.addTextItem().setTitle('Nama Responden').setRequired(true);
  form.addTextItem().setTitle('Jabatan Responden').setRequired(true);
  form.addTextItem().setTitle('Kabupaten/Kota').setRequired(true);
}

function addQuestionItemFasnas_(form, q) {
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

function moveToTimDataFolderFasnas_(fileId) {
  var file = DriveApp.getFileById(fileId);
  var timData = DriveApp.getFolderById(TIM_DATA_FOLDER_ID);
  var bulan = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  var subfolders = timData.getFoldersByName(bulan);
  var target = subfolders.hasNext() ? subfolders.next() : timData.createFolder(bulan);
  target.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
}
