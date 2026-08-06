/**
 * BUILD FORM — NOTULENSI FGD UPT DAN DINAS PENDIDIKAN
 * Supervisi Pemanfaatan BOSP Kinerja Terbaik Jenjang SMA Tahun 2026
 * Sumber: Instrumen_FGD_UPT_dan_Dinas_Pendidikan.xlsx (sheet "Pemda" + "Identitas Responden")
 *
 * BEDA dari tiga instrumen lain: ini notulensi kelompok, bukan wawancara
 * satu-lawan-satu. Jawaban semua berupa teks bebas (paragraph), bukan
 * checkbox — mengikuti bentuk aslinya di kolom "Jawaban" pada file sumber.
 * Satu entri form ini mewakili satu sesi FGD (bukan per orang).
 *
 * Identitas Responden dan Identitas Petugas di file sumber berbentuk tabel
 * sampai 15 dan 5 baris. Google Form tidak punya baris berulang yang
 * fleksibel, jadi ditangani sebagai satu kolom teks — notulen menulis
 * "Nama - Jabatan - Instansi - No HP" satu baris per orang.
 *
 * Pola cara pakai, cara update, dan aturan aman revisi — sama seperti
 * build-form-satuan-pendidikan.js.
 */

var TIM_DATA_FOLDER_ID = '10vC-nbNQZlcNvCpUMcf54xKfNReB41o1';
var FORM_ID_FGD = '1MP8G1O_A1Klzsgnx68STb_AjhHCfQjlB5hsl4ltHWcE';

// ------------------------------------------------------------------
// KONFIGURASI — Bagian I: Tindak Lanjut RTL
// ------------------------------------------------------------------
var KOMPONEN_FGD = [
  {
    judul: 'I.1 Perencanaan Persiapan (Rapat Koordinasi) di UPT',
    items: [
      { kode: 'A1.1', title: 'Apakah rapat koordinasi persiapan di UPT sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal penetapan, kalau belum apa kendalanya.', dokumen: 'jadwal, undangan' },
      { kode: 'A1.2', title: 'Di manakah rapat koordinasi persiapan dilaksanakan?', help: 'Apa pertimbangan dalam menentukan lokasi pelaksanaan.', dokumen: 'notulen, foto' },
      { kode: 'A1.3', title: 'Siapa saja yang terlibat dalam rapat koordinasi dan berasal dari unsur mana saja?', help: 'Jumlah peserta, unsur, dan jabatannya.', dokumen: 'daftar hadir' },
      { kode: 'A1.4', title: 'Bagaimana mekanisme pelaksanaan rapat koordinasi persiapan dilaksanakan?', help: 'Internal atau melibatkan eksternal; daring/luring/hybrid.', dokumen: 'laporan' },
      { kode: 'A1.5', title: 'Apa saja pokok pembahasan dalam rapat koordinasi persiapan tersebut?', help: 'Penyesuaian materi Bimtek Fasnas, linimasa implementasi, pemetaan satdik penerima, pemetaan kebutuhan Fasda, pembahasan lain.', dokumen: 'notulen, materi ppt' },
      { kode: 'A1.6', title: 'Bagaimana proses review materi, penentuan linimasa, dan pemetaan satdik/Fasda dilakukan?', help: 'Siapa yang terlibat dan jadi dasar review materi; pertimbangan penyusunan linimasa dan siapa yang menetapkan; sumber data dan kriteria pemetaan satdik penerima; kompetensi syarat calon Fasda dan cara memastikan tiap Gugus Belajar dapat Fasda yang sesuai.', dokumen: '' },
      { kode: 'A1.7', title: 'Apa hasil yang diperoleh dari rapat koordinasi persiapan tersebut?', help: 'Review materi, linimasa kegiatan, usulan gugus belajar, draft kebutuhan dan calon Fasda, hasil lain.', dokumen: 'draft laporan, draft reviu materi, linimasa kegiatan, draft gugus belajar, draft kebutuhan fasda, draft calon fasda' }
    ]
  },
  {
    judul: 'I.2 Rapat Koordinasi Teknis UPT dengan Pemerintah Daerah (Rakortek)',
    items: [
      { kode: 'A2.1', title: 'Apakah Rakortek sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal penetapan, apa kendalanya.', dokumen: 'jadwal, undangan' },
      { kode: 'A2.2', title: 'Di manakah Rakortek dilaksanakan?', help: 'Pertimbangan penentuan lokasi.', dokumen: 'notulen, foto' },
      { kode: 'A2.3', title: 'Siapa saja yang terlibat dalam Rakortek dan berasal dari unsur mana saja?', help: 'Jumlah narasumber dan unsurnya; jumlah dan unsur peserta (UPT, Disdik Prov: Kabid/PJ BOSP/Operator MARKAS, Disdik Kab/Kota: Kabid Dikdas/PAUD/PNFI/Admin MARKAS, lainnya).', dokumen: 'daftar hadir' },
      { kode: 'A2.4', title: 'Bagaimana mekanisme pelaksanaan Rakortek?', help: 'Internal atau melibatkan eksternal; daring/luring/hybrid.', dokumen: 'laporan' },
      { kode: 'A2.5', title: 'Materi apa saja yang digunakan dalam Rakortek?', help: 'Materi mencakup apa saja; siapa yang menyusun.', dokumen: 'materi ppt' },
      { kode: 'A2.6', title: 'Apa saja pokok pembahasan dalam Rakortek?', help: 'Sosialisasi kebijakan dana BOSKIN terbaik, mekanisme bimtek ke satdik, finalisasi pemetaan gugus belajar, pemetaan calon Fasda, pemetaan lokus bimtek, mekanisme pengawasan, mekanisme monitoring-supervisi-evaluasi, dukungan pemda.', dokumen: 'notulen, laporan' },
      { kode: 'A2.7', title: 'Apa saja hasil yang dicapai dari Rakortek tersebut?', help: 'Mekanisme bimtek ke satdik, peta gugus belajar, daftar dan peta fasilitator per gugus, mekanisme pengawasan, mekanisme monev, daftar satdik per gugus (SK Kadis), hasil lain.', dokumen: 'Mekanisme bimtek fasda, peta gugus belajar, daftar dan peta fasda tiap gugus, mekanisme pengawasan, SK daftar satdik tiap gugus' }
    ]
  },
  {
    judul: 'I.3 Bimtek Fasilitator Daerah',
    items: [
      { kode: 'A3.1', title: 'Apakah Bimtek Fasilitator Daerah sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwal dan berapa hari pelaksanaannya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: 'jadwal, undangan' },
      { kode: 'A3.2', title: 'Di mana Bimtek Fasilitator Daerah dilaksanakan?', help: 'Pertimbangan penentuan lokasi.', dokumen: 'laporan, foto' },
      { kode: 'A3.3', title: 'Siapa saja yang terlibat dalam Bimtek Fasilitator Daerah dan berasal dari unsur mana saja?', help: 'Jumlah dan unsur peserta (UPT, Pengawas Disdik, Pejuang Digital, Praktisi, lainnya); jumlah dan asal fasilitator (fasnas/fasda/lainnya); jumlah dan unsur narasumber; pembagian angkatan/region dan teknis pembagian fasnas antar region.', dokumen: 'daftar hadir' },
      { kode: 'A3.4', title: 'Bagaimana mekanisme pelaksanaan Bimtek Fasilitator Daerah?', help: 'Internal atau melibatkan eksternal; daring/luring/hybrid; pleno/kelompok/gabungan.', dokumen: 'laporan' },
      { kode: 'A3.5', title: 'Bagaimana rencana penyusunan bahan/materi yang digunakan dalam Bimtek?', help: 'Seluruhnya dari Kementerian, ada penyesuaian oleh UPT, atau ada materi yang disusun mandiri oleh UPT.', dokumen: 'materi ppt' },
      { kode: 'A3.6', title: 'Bagaimana proses pelaksanaan Bimtek Fasilitator Daerah?', help: 'Siapa yang membuka/menutup; ada pre-test dan post-test; cakupan materi pleno (kebijakan, skema, mekanisme BOSKIN) dan materi kelompok (litnum, digitalisasi, SPMI); ada penilaian fasnas; ada evaluasi penyelenggaraan; peserta menyusun RTL.', dokumen: 'laporan, notulen' },
      { kode: 'A3.7', title: 'Apa saja hasil yang dicapai dari pelaksanaan Bimtek Fasilitator Daerah?', help: 'Nilai pre-test dan post-test, RTL tiap peserta, evaluasi penyelenggaraan oleh peserta, penilaian Fasda, hasil lain.', dokumen: 'Nilai pre dan post, RTL, evaluasi penyelenggaraan, penilaian Fasda' }
    ]
  },
  {
    judul: 'I.4 Sosialisasi dan Penyusunan ARKAS',
    items: [
      { kode: 'A4.1', title: 'Apakah sosialisasi dan penyusunan ARKAS sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: 'jadwal, undangan' },
      { kode: 'A4.2', title: 'Di mana sosialisasi dan penyusunan ARKAS dilaksanakan?', help: 'Pertimbangan penentuan lokasi.', dokumen: 'notulen, foto' },
      { kode: 'A4.3', title: 'Siapa saja yang terlibat dalam sosialisasi dan penyusunan ARKAS dan berasal dari unsur mana saja?', help: 'Jumlah dan unsur narasumber; jumlah dan asal fasilitator (fasnas/fasda/lainnya); jumlah dan unsur peserta (Kepsek, Bendahara, Guru, Operator).', dokumen: 'daftar hadir' },
      { kode: 'A4.4', title: 'Bagaimana mekanisme pelaksanaan sosialisasi dan penyusunan ARKAS?', help: 'Dilaksanakan oleh UPT/Disdik/keduanya; daring/luring/hybrid; bentuk workshop/advokasi ke sekolah/konsultasi/lainnya; teknis pelaksanaannya.', dokumen: 'laporan' },
      { kode: 'A4.5', title: 'Bagaimana pembiayaan pelaksanaan sosialisasi dan penyusunan RKAS?', help: 'Teknis pembiayaan dan komponen yang dialokasikan (ATK, honorarium narasumber, transportasi, akomodasi, konsumsi, lainnya).', dokumen: 'RAB' },
      { kode: 'A4.6', title: 'Materi apakah yang digunakan dalam sosialisasi dan penyusunan RKAS?', help: 'Seluruhnya dari Kementerian, ada penyesuaian oleh UPT/Disdik, ada materi mandiri, ada SK/SE terkait BOSP Kinerja dari Disdik.', dokumen: 'materi ppt, Juknis, SE/SK jika ada' },
      { kode: 'A4.7', title: 'Apa saja pokok pembahasan pada kegiatan sosialisasi dan penyusunan ARKAS?', help: 'Sosialisasi kebijakan, rencana bimtek dan pendampingan, skema dan jadwal, penyusunan RKAS pada kegiatan ini, verifikasi dan pengesahan RKAS, data pemetaan gugus belajar, data Fasda per gugus.', dokumen: 'notulen, laporan' },
      { kode: 'A4.8', title: 'Bagaimana proses penyusunan RKAS dilakukan oleh satdik?', help: 'Ada pendampingan oleh disdik/UPT; tahapan penyusunan (analisis rapor pendidikan/EDS/evaluasi lain, analisis prioritas); pemanfaatan dana sesuai juknis/kebijakan provinsi/kebutuhan sekolah.', dokumen: 'laporan penyusunan RKAS' },
      { kode: 'A4.9', title: 'Bagaimana proses verifikasi dan pengesahan RKAS dilakukan?', help: 'Siapa yang verifikasi dan kapan; mekanisme verifikasi dan apakah dilakukan pada kegiatan ini; siapa yang mengesahkan dan kapan; mekanisme pengesahan dan apakah dilakukan pada kegiatan ini.', dokumen: '' },
      { kode: 'A4.10', title: 'Bagaimana mekanisme penyaluran BOSP Kinerja?', help: 'Persyaratan yang wajib dipenuhi satuan pendidikan maupun penyalur; pihak berwenang menyalurkan; status penyaluran dan jumlah sekolah yang sudah menerima di provinsi ini.', dokumen: '' },
      { kode: 'A4.11', title: 'Apa saja hasil yang dicapai dari kegiatan sosialisasi dan penyusunan ARKAS?', help: 'Skema pelaksanaan bimtek/pendampingan/kegiatan pendukung per satdik, jadwal pelaksanaan kegiatan yang dianggarkan, RKAS per satdik, status input ke ARKAS.', dokumen: 'draft RKAS masing-masing satdik' }
    ]
  },
  {
    judul: 'I.5.A Implementasi di Satuan Pendidikan — Bimtek Penguatan SPMI, Digitalisasi, Litnum',
    items: [
      { kode: 'A5.1.1', title: 'Apakah kegiatan Bimtek penguatan SPMI, Digitalisasi, dan Litnum masuk dalam anggaran BOSP Kinerja?', help: 'Kalau ada anggaran, jelaskan.', dokumen: '' },
      { kode: 'A5.1.2', title: 'Apakah kegiatan Bimtek penguatan SPMI, Digitalisasi, dan Litnum akan/sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya, meliputi bimtek apa saja. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A5.1.3', title: 'Di mana Bimtek penguatan SPMI, Digitalisasi, dan Litnum dilaksanakan?', help: 'Pertimbangan lokasi; dilaksanakan di satdik yang sama atau bergantian; berapa satdik jadi lokasi dalam satu gugus.', dokumen: '' },
      { kode: 'A5.1.4', title: 'Bagaimana pembentukan gugus belajar pada wilayah ini?', help: 'Jumlah gugus belajar dalam satu provinsi; jumlah satdik per gugus; pertimbangan pemilihan satdik dalam satu gugus.', dokumen: '' },
      { kode: 'A5.1.5', title: 'Berapa jumlah peserta pada setiap kegiatan bimtek gugus?', help: 'Jumlah peserta per gugus belajar dan unsurnya (Kepsek, Bendahara, Guru, Operator).', dokumen: '' },
      { kode: 'A5.1.6', title: 'Berapa jumlah Fasda pada setiap gugus?', help: 'Jumlah fasilitator yang terlibat per gugus; siapa yang menentukan peta penugasan Fasda.', dokumen: '' },
      { kode: 'A5.1.7', title: 'Bagaimana pembiayaan pelaksanaan bimtek pada setiap gugus?', help: 'Komponen pembiayaan yang dialokasikan (ATK, honorarium narasumber, transportasi, akomodasi, konsumsi, lainnya).', dokumen: '' },
      { kode: 'A5.1.8', title: 'Apa saja hasil yang diperoleh dari pelaksanaan bimtek?', help: 'Apakah mencakup penguatan SPMI, litnum, digitalisasi beserta RTL implementasinya; hasil masing-masing materi.', dokumen: '' }
    ]
  },
  {
    judul: 'I.5.B Implementasi di Satuan Pendidikan — Penguatan Digitalisasi Pembelajaran',
    items: [
      { kode: 'A5.2.1', title: 'Apakah kegiatan penguatan digitalisasi pembelajaran masuk dalam anggaran BOSP Kinerja?', help: 'Kalau ada anggaran, jelaskan.', dokumen: '' },
      { kode: 'A5.2.2', title: 'Apakah penguatan digitalisasi pembelajaran sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A5.2.3', title: 'Di mana penguatan digitalisasi pembelajaran dilaksanakan?', help: 'Pertimbangan lokasi; berapa satdik jadi lokasi; sama atau bergantian antar satdik.', dokumen: '' },
      { kode: 'A5.2.4', title: 'Berapa jumlah peserta pada setiap kegiatan penguatan digitalisasi pembelajaran?', help: 'Jumlah dan unsur peserta (Kepsek, Bendahara, Guru, Operator).', dokumen: '' },
      { kode: 'A5.2.5', title: 'Bagaimana mekanisme pelaksanaan penguatan digitalisasi pembelajaran?', help: 'Internal atau seperti pola gugus.', dokumen: '' },
      { kode: 'A5.2.6', title: 'Bagaimana pembiayaan pelaksanaan kegiatan penguatan digitalisasi pembelajaran ini?', help: 'Komponen pembiayaan yang dialokasikan.', dokumen: '' },
      { kode: 'A5.2.7', title: 'Apa hasil yang diharapkan dari penguatan digitalisasi pembelajaran di satuan pendidikan?', help: 'Perubahan yang diharapkan; tindak lanjut satdik mengimplementasikannya.', dokumen: '' }
    ]
  },
  {
    judul: 'I.5.C Implementasi di Satuan Pendidikan — Pengimbasan Praktik Baik',
    items: [
      { kode: 'A5.3.1', title: 'Apakah kegiatan pengimbasan praktik baik masuk dalam anggaran BOSP Kinerja?', help: 'Kalau ada anggaran, jelaskan.', dokumen: '' },
      { kode: 'A5.3.2', title: 'Apakah pengimbasan praktik baik sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A5.3.3', title: 'Di mana pengimbasan praktik baik dilaksanakan?', help: 'Pertimbangan lokasi; berapa satdik jadi lokasi; sama atau bergantian.', dokumen: '' },
      { kode: 'A5.3.4', title: 'Berapa jumlah peserta pada setiap kegiatan pengimbasan praktik baik?', help: 'Jumlah dan unsur peserta; melibatkan pihak eksternal atau tidak; siapa yang menentukan peserta (Satdik/UPT/Disdik).', dokumen: '' },
      { kode: 'A5.3.5', title: 'Berasal dari unsur mana sajakah fasilitator yang terlibat pada kegiatan ini?', help: 'Fasnas/Fasda/sekolah yang mengimbaskan; siapa yang menentukan.', dokumen: '' },
      { kode: 'A5.3.6', title: 'Pada kegiatan pengimbasan ini, mencakup kegiatan apa saja?', help: 'Publikasi/sosialisasi/pelatihan/lainnya; siapa yang menentukan cakupan kegiatan.', dokumen: '' },
      { kode: 'A5.3.7', title: 'Bagaimana pembiayaan pelaksanaan kegiatan pengimbasan ini?', help: 'Komponen pembiayaan yang dialokasikan.', dokumen: '' },
      { kode: 'A5.3.8', title: 'Apa saja hasil yang diperoleh dari pengimbasan praktik baik?', help: 'Hasil terkait materi SPMI, Litnum, dan Pembelajaran Digital; lainnya.', dokumen: '' }
    ]
  },
  {
    judul: 'I.5.D Implementasi di Satuan Pendidikan — Kegiatan Lain yang Relevan',
    items: [
      { kode: 'A5.4.1', title: 'Apakah kegiatan lain yang relevan masuk dalam anggaran BOSP Kinerja?', help: 'Kalau ada anggaran, sebutkan meliputi kegiatan apa saja.', dokumen: '' },
      { kode: 'A5.4.2', title: 'Apakah kegiatan lain yang relevan akan/sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A5.4.3', title: 'Di mana kegiatan lain yang relevan dilaksanakan?', help: 'Pertimbangan lokasi; berapa satdik jadi lokasi; sama atau bergantian.', dokumen: '' },
      { kode: 'A5.4.4', title: 'Berapa jumlah peserta pada setiap kegiatan lain yang relevan?', help: 'Jumlah dan unsur peserta; melibatkan pihak eksternal; siapa yang menentukan peserta.', dokumen: '' },
      { kode: 'A5.4.5', title: 'Berasal dari unsur mana fasilitator?', help: 'Fasnas/Fasda/sekolah yang mengimbaskan; siapa yang menentukan.', dokumen: '' },
      { kode: 'A5.4.6', title: 'Pada kegiatan yang relevan, pelaksanaan mencakup kegiatan apa saja?', help: 'Siapa yang menentukan cakupan; apakah mencakup IHT, bahan ajar penunjang, lomba/kompetisi litnum, pembelian buku, platform pembelajaran digital, kemitraan pihak lain.', dokumen: '' },
      { kode: 'A5.4.7', title: 'Bagaimana pembiayaan pelaksanaan kegiatan yang relevan ini?', help: 'Komponen pembiayaan yang dialokasikan.', dokumen: '' },
      { kode: 'A5.4.8', title: 'Hasil kegiatan disesuaikan dengan kegiatan yang dilaksanakan?', help: '', dokumen: '' }
    ]
  },
  {
    judul: 'I.6 Monitoring dan Evaluasi',
    items: [
      { kode: 'A6.1', title: 'Apakah kegiatan Monitoring dan Evaluasi sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A6.2', title: 'Berapa lokasi yang akan dijadikan sasaran Monitoring dan Evaluasi?', help: 'Pertimbangan lokasi; sebagian atau seluruh sekolah; pembagian wilayah atau acak.', dokumen: '' },
      { kode: 'A6.3', title: 'Siapa sajakah unsur yang terlibat dalam Monitoring dan Evaluasi?', help: 'Jumlah petugas per wilayah dan unsurnya.', dokumen: '' },
      { kode: 'A6.4', title: 'Bagaimana mekanisme monitoring akan dilakukan?', help: 'Berbasis platform, uji petik lapangan, atau mekanisme lain.', dokumen: '' },
      { kode: 'A6.5', title: 'Bagaimana mekanisme supervisi akan dilakukan?', help: 'Melalui pendampingan/bimtek, pengawas/penilik sekolah, atau mekanisme lain.', dokumen: '' },
      { kode: 'A6.6', title: 'Bagaimana evaluasi akan dilakukan?', help: 'Evaluasi proses, evaluasi dampak, atau evaluasi lain.', dokumen: '' }
    ]
  },
  {
    judul: 'I.7 Penyusunan Laporan',
    items: [
      { kode: 'A7.1', title: 'Apakah kegiatan penyusunan laporan sudah dilaksanakan?', help: 'Kalau sudah: kapan jadwalnya. Kalau belum: apakah sudah ada jadwal, apa kendalanya.', dokumen: '' },
      { kode: 'A7.2', title: 'Di manakah kegiatan penyusunan laporan dilaksanakan?', help: 'Pertimbangan lokasi.', dokumen: '' },
      { kode: 'A7.3', title: 'Siapa saja yang akan terlibat dalam penyusunan laporan dan berasal dari unsur mana saja?', help: 'Jumlah peserta dan unsurnya.', dokumen: '' },
      { kode: 'A7.4', title: 'Bagaimana mekanisme pelaksanaan penyusunan laporan dilaksanakan?', help: 'Internal atau melibatkan eksternal; daring/luring/hybrid.', dokumen: '' },
      { kode: 'A7.5', title: 'Apa hasil yang diperoleh dari penyusunan laporan?', help: 'Kegiatan pengolahan/analisis/penyusunan laporan; data apa yang diolah; laporan apa saja dan berapa jumlahnya.', dokumen: '' }
    ]
  },
  {
    judul: 'II. Permasalahan dan Kendala',
    items: [
      { kode: 'B1', title: 'Apa permasalahan/kendala secara umum dalam mengimplementasikan seluruh rangkaian tindak lanjut BOSP Kinerja di wilayah ini?', help: 'Mana yang paling krusial dan berdampak ke keterlambatan, mengapa; kendala regulasi/juknis yang multitafsir, contohnya; kecukupan SDM di UPT/Disdik, kekurangan di bagian apa; kecukupan anggaran untuk pendampingan dan Monev; kecukupan dukungan kebijakan/SK dari Pemda. Kendala teknis substansi: materi mana dari 4 materi inti (BOSP, Litnum, Digital, SPMI) yang paling sulit dipahami Fasda/Sekolah dan mengapa; kendala pemanfaatan data PRISMA dan ARKAS; penolakan/kurangnya komitmen Kepala Sekolah dan penyebabnya.', dokumen: '' },
      { kode: 'B2.1', title: 'Apa kendala terbesar saat menyusun linimasa dan pemetaan gugus?', help: 'Probing: data, SDM.', dokumen: '' },
      { kode: 'B2.2', title: 'Apa kendala dalam mencari dan menetapkan calon Fasda yang kompeten?', help: 'Probing: tidak mau, tidak lolos, tidak tersedia.', dokumen: '' },
      { kode: 'B2.3', title: 'Apa kendala yang dihadapi sekolah saat mengikuti Bimtek di Gugus?', help: 'Probing: waktu, tempat, pemahaman materi, biaya transport.', dokumen: '' },
      { kode: 'B2.4', title: 'Apa kendala sekolah yang paling sering muncul saat input ARKAS BOSP Kinerja?', help: 'Probing: juknis, aplikasi, pemahaman.', dokumen: '' },
      { kode: 'B2.5', title: 'Apa kendala dalam melaksanakan Monev ke seluruh sekolah penerima?', help: 'Probing: jarak, petugas, biaya, waktu.', dokumen: '' },
      { kode: 'B2.6', title: 'Apa kendala dalam mengumpulkan dan menyusun laporan dari sekolah ke Pusat?', help: '', dokumen: '' }
    ]
  },
  {
    judul: 'III. Upaya Penyelesaian Permasalahan/Kendala',
    items: [
      { kode: 'B3.4', title: 'Upaya apa yang dilakukan oleh BPMP, Disdik, PIC Teknis dalam memberikan solusi dari permasalahan?', help: 'Dalam bentuk apa upaya yang dilakukan BPMP; solusi apa yang diberikan; ada tindak lanjut dari solusi tersebut.', dokumen: '' }
    ]
  },
  {
    judul: 'IV. Saran dan Masukan',
    items: [
      { kode: 'B4.1', title: 'Apakah ada saran untuk perbaikan teknis di Daerah?', help: 'Kendala utama yang dialami; inovasi yang sudah/akan dilakukan UPT/Disdik agar implementasi tahun depan lebih efektif; dukungan spesifik yang dibutuhkan dari BBPMP/BPMP dan Fasnas dalam 3 bulan ke depan.', dokumen: '' },
      { kode: 'B4.2', title: 'Apakah ada saran untuk Fasnas dan Kemendikdasmen?', help: 'Materi yang perlu ditambah/dikurangi/diperdalam di Bimtek Fasnas dan Fasda tahun depan; saran penyempurnaan Juknis BOSP Kinerja (komponen pembiayaan, waktu, pelaporan); mekanisme penyaluran dan pelaporan yang ideal; kebutuhan aplikasi/platform khusus Monev dan Pelaporan beserta fiturnya.', dokumen: '' },
      { kode: 'B4.3', title: 'Apakah ada saran untuk Pemda dan Kebijakan?', help: 'Kebijakan/SK yang perlu dikeluarkan Pemda untuk mendukung implementasi; cara Pemda bisa mengalokasikan anggaran pendamping; pesan/rekomendasi utama kepada Kemendikdasmen terkait keberlanjutan program.', dokumen: '' }
    ]
  }
];

// ------------------------------------------------------------------
// BUILD
// ------------------------------------------------------------------
function buildFormFgd() {
  var form = FormApp.create('Notulensi FGD UPT dan Dinas Pendidikan - BOSP Kinerja Terbaik 2026');
  form.setDescription(
    'Notulensi kelompok untuk sesi FGD dengan UPT dan Dinas Pendidikan. Satu entri ' +
    'mewakili satu sesi FGD, diisi oleh notulen berdasarkan diskusi bersama peserta ' +
    '(bukan per-orang). Kolom "Dokumen Pendukung" pada file sumber jadi catatan di ' +
    'bawah tiap pertanyaan sebagai pengingat bukti yang perlu diminta, bukan field ' +
    'terpisah.'
  );
  form.setCollectEmail(false);

  addIdentitySectionFgd_(form);

  KOMPONEN_FGD.forEach(function(komponen) {
    form.addPageBreakItem().setTitle(komponen.judul);
    komponen.items.forEach(function(item) {
      addItemFgd_(form, item);
    });
  });

  var ss = SpreadsheetApp.create('Respons - Notulensi FGD BOSP 2026');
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
  moveToTimDataFolderFgd_(ss.getId());

  Logger.log('FORM_ID_FGD: ' + form.getId());
  Logger.log('Link isi: ' + form.getPublishedUrl());
  Logger.log('Link edit: ' + form.getEditUrl());
  Logger.log('Spreadsheet respons: ' + ss.getUrl());
}

function updateFormFgd() {
  if (!FORM_ID_FGD) { Logger.log('FORM_ID_FGD belum diisi.'); return; }
  var form = FormApp.openById(FORM_ID_FGD);
  var items = form.getItems();
  for (var i = items.length - 1; i >= 0; i--) form.deleteItem(items[i]);

  addIdentitySectionFgd_(form);
  KOMPONEN_FGD.forEach(function(komponen) {
    form.addPageBreakItem().setTitle(komponen.judul);
    komponen.items.forEach(function(item) {
      addItemFgd_(form, item);
    });
  });

  Logger.log('Form diperbarui: ' + form.getEditUrl());
}

// ------------------------------------------------------------------
// HELPERS
// ------------------------------------------------------------------
function addIdentitySectionFgd_(form) {
  form.addSectionHeaderItem().setTitle('Identitas Sesi FGD');
  form.addTextItem().setTitle('Nama Notulen/Petugas').setRequired(true);
  form.addDateItem().setTitle('Tanggal Pelaksanaan').setRequired(true);
  form.addTextItem().setTitle('Provinsi').setRequired(true);
  form.addTextItem().setTitle('Kabupaten/Kota Lokus FGD').setRequired(true);

  form.addParagraphTextItem().setTitle('Identitas Responden FGD')
    .setHelpText('Satu baris per orang: Nama - Jabatan - Nama Instansi - No HP. Sampai 15 orang.')
    .setRequired(true);
  form.addParagraphTextItem().setTitle('Identitas Petugas FGD')
    .setHelpText('Satu baris per orang: Nama - Jabatan - Nama Instansi - No HP. Sampai 5 orang.')
    .setRequired(true);
}

function addItemFgd_(form, item) {
  var help = item.help || '';
  if (item.dokumen) {
    help = (help ? help + ' ' : '') + 'Dokumen pendukung: ' + item.dokumen + '.';
  }
  var field = form.addParagraphTextItem();
  field.setTitle(item.kode + '. ' + item.title).setRequired(false);
  if (help) field.setHelpText(help);
}

function moveToTimDataFolderFgd_(fileId) {
  var file = DriveApp.getFileById(fileId);
  var timData = DriveApp.getFolderById(TIM_DATA_FOLDER_ID);
  var bulan = Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM');
  var subfolders = timData.getFoldersByName(bulan);
  var target = subfolders.hasNext() ? subfolders.next() : timData.createFolder(bulan);
  target.addFile(file);
  DriveApp.getRootFolder().removeFile(file);
}
