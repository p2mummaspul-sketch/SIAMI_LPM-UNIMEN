export type UnitCategory = 'Lembaga' | 'Biro' | 'UPT / Pusat';

export interface AmiAuditItem {
  id: string;
  no: string;
  area: string;
  question: string;
  evidenceGuide: string;
  regulationRef: string;
  internalStandard?: string;
  auditLevel?: string;
  labUnit?: string;
  itemCode?: string;
}

export interface AmiRegulation {
  doc: string;
  substance: string;
}

export interface AmiAuthorityNote {
  aspect: string;
  boundary: string;
}

export interface AmiUnit {
  id: string;
  shortName: string;
  fullName: string;
  sheetTitle: string;
  category: UnitCategory;
  sotkRef: string;
  driveId: string;
  driveUrl: string;
  areas: string[];
  items: AmiAuditItem[];
  guides: string[];
  regulations: AmiRegulation[];
  authorityNotes: AmiAuthorityNote[];
}

export const AMI_DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1XqzAM-B2rOKTLIFHe9aUcciPHXywY1ep?usp=sharing';

export const AMI_UNITS: AmiUnit[] = [
  {
    "id": "LPB-KUI",
    "shortName": "LPB-KUI",
    "fullName": "Lembaga Pengembangan Bahasa & Kantor Urusan Internasional",
    "sheetTitle": "Instrumen AMI LPB-KUI UNIMEN",
    "category": "Lembaga",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 32–33",
    "driveId": "1aWWx8_GwC6lodBbw7ID7tL8cJwN0_l1ih0SFZ7gr9rY",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1aWWx8_GwC6lodBbw7ID7tL8cJwN0_l1ih0SFZ7gr9rY/edit?usp=sharing",
    "areas": [
      "Tata Kelola, Perencanaan, dan Pelaporan",
      "Pengembangan Bahasa dan Language Centre",
      "Kerja Sama Akademik dan Internasionalisasi",
      "Kerja Sama Nonakademik dan Pengembangan Institusi",
      "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra"
    ],
    "items": [
      {
        "id": "LPB-KUI_1",
        "no": "1",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPB-KUI memiliki rencana kerja tahunan yang diturunkan dari Renstra/Renop universitas dan mandat SOTK, serta memuat program pengembangan bahasa dan pengelolaan kerja sama sesuai kewenangannya.",
        "evidenceGuide": "Renstra/Renop; rencana kerja LPB-KUI; matriks program, indikator dan target; dokumen penetapan/persetujuan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32–33; IKU UNIMEN 2024–2028 Sasaran 10"
      },
      {
        "id": "LPB-KUI_2",
        "no": "2",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Rencana kerja LPB-KUI memuat sasaran, indikator, target yang telah ditetapkan, jadwal, penanggung jawab, kebutuhan sumber daya, dan keluaran yang diharapkan.",
        "evidenceGuide": "Rencana kerja; matriks indikator-target; jadwal; penetapan PIC; usulan kebutuhan sumber daya.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 10; dokumen perencanaan universitas yang berlaku"
      },
      {
        "id": "LPB-KUI_3",
        "no": "3",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Program kerja LPB-KUI mencakup pengembangan bahasa/Language Centre serta fasilitasi, koordinasi, pemantauan, dan pelaporan kerja sama akademik, nonakademik, dan internasionalisasi sesuai mandat SOTK.",
        "evidenceGuide": "Program kerja per bidang; uraian tugas; pembagian peran unit pelaksana; dokumen koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32–33"
      },
      {
        "id": "LPB-KUI_4",
        "no": "4",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPB-KUI melaksanakan siklus perencanaan, pelaksanaan, evaluasi, pengendalian, dan peningkatan pada program yang menjadi tanggung jawabnya.",
        "evidenceGuide": "Rencana dan laporan program; hasil evaluasi; keputusan pengendalian; bukti tindak lanjut/perbaikan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (1); siklus PPEPP"
      },
      {
        "id": "LPB-KUI_5",
        "no": "5",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPB-KUI memiliki pembagian tugas internal serta mekanisme koordinasi dan eskalasi dengan pimpinan universitas dan unit pemilik kegiatan yang terdokumentasi.",
        "evidenceGuide": "SK/uraian tugas; matriks kewenangan; surat/notulen koordinasi; disposisi atau keputusan pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (5)–(6); Pasal 33"
      },
      {
        "id": "LPB-KUI_6",
        "no": "6",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPB-KUI menyusun laporan kegiatan dan konsolidasi data kerja sama sesuai bidang tugasnya serta menyampaikannya melalui jalur pertanggungjawaban yang ditetapkan.",
        "evidenceGuide": "Laporan periodik/tahunan; bukti penyampaian; rekap data; catatan pembahasan dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (6); Pasal 33 ayat (1)(d)(8), (2), dan (3)"
      },
      {
        "id": "LPB-KUI_7",
        "no": "7",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Dokumen kerja sama, status perjanjian, data mitra, laporan implementasi, dan bukti kegiatan yang diterima/dikelola LPB-KUI diarsipkan secara tertib dan dapat ditelusuri.",
        "evidenceGuide": "Daftar arsip/database; indeks dokumen; MoU/MoA/IA; laporan implementasi; bukti pembaruan dan akses arsip.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d), (2)(d), (3)(d); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_8",
        "no": "8",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "LPB-KUI memiliki program pengembangan bahasa yang disusun berdasarkan identifikasi kebutuhan sivitas akademika dan/atau pengguna layanan.",
        "evidenceGuide": "Analisis kebutuhan; program pengembangan bahasa; sasaran pengguna; rencana kegiatan dan evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (1)–(2); Pasal 33 ayat (1)(d)(7)"
      },
      {
        "id": "LPB-KUI_9",
        "no": "9",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "Kegiatan Language Centre direncanakan, dilaksanakan, dievaluasi, dan dilaporkan sesuai program serta pedoman layanan yang berlaku.",
        "evidenceGuide": "Rencana dan jadwal layanan; laporan pelaksanaan; data peserta; hasil evaluasi; laporan kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(7)–(8)"
      },
      {
        "id": "LPB-KUI_10",
        "no": "10",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "LPB-KUI mengidentifikasi kebutuhan SDM untuk kegiatan pengembangan bahasa dan mengoordinasikan pemenuhannya dengan unit yang berwenang.",
        "evidenceGuide": "Analisis kebutuhan SDM; daftar pengajar/penguji; usulan; bukti koordinasi; keputusan atau tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (2)"
      },
      {
        "id": "LPB-KUI_11",
        "no": "11",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "Kebutuhan fasilitas dan sarana pendukung pengembangan bahasa diidentifikasi serta dikoordinasikan dengan unit pemilik kewenangan.",
        "evidenceGuide": "Daftar kebutuhan; kondisi sarana; usulan tertulis; bukti koordinasi; tanggapan unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (2)"
      },
      {
        "id": "LPB-KUI_12",
        "no": "12",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "Informasi jenis layanan bahasa, sasaran pengguna, jadwal, persyaratan, biaya jika berlaku, dan mekanisme layanan disediakan secara jelas dan dapat diakses.",
        "evidenceGuide": "SOP/pedoman layanan yang disahkan; pengumuman/media informasi; formulir; bukti sosialisasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (1)–(2); pengembangan butir audit"
      },
      {
        "id": "LPB-KUI_13",
        "no": "13",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "Pelaksanaan kegiatan bahasa didukung bukti peserta, materi, pengajar/narasumber, hasil kegiatan, dan evaluasi.",
        "evidenceGuide": "Daftar hadir/peserta; materi; surat tugas; hasil tes/produk bila ada; laporan dan evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(7)"
      },
      {
        "id": "LPB-KUI_14",
        "no": "14",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "Hasil evaluasi layanan bahasa dianalisis dan digunakan sebagai dasar perbaikan program, metode, materi, atau mekanisme layanan berikutnya.",
        "evidenceGuide": "Instrumen dan hasil evaluasi; analisis; rencana perbaikan; bukti pelaksanaan perbaikan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (1); siklus PPEPP"
      },
      {
        "id": "LPB-KUI_15",
        "no": "15",
        "area": "Pengembangan Bahasa dan Language Centre",
        "question": "LPB-KUI menyusun perencanaan untuk mengakses sumber pendapatan dari kegiatan pengembangan bahasa sesuai mandat dan mekanisme persetujuan universitas.",
        "evidenceGuide": "Rencana pengembangan layanan; identifikasi peluang; proposal; persetujuan pejabat berwenang; laporan realisasi sesuai akses.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (4)"
      },
      {
        "id": "LPB-KUI_16",
        "no": "16",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "LPB-KUI merencanakan, mendesain, mempromosikan, dan mempublikasikan peluang kerja sama akademik berdasarkan kebutuhan universitas dan unit pelaksana.",
        "evidenceGuide": "Peta peluang/mitra; rencana kerja sama; materi promosi; publikasi; bukti komunikasi dengan unit pemilik kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(a)"
      },
      {
        "id": "LPB-KUI_17",
        "no": "17",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "LPB-KUI mengoordinasikan pemantauan dan evaluasi implementasi kerja sama akademik bersama unit pelaksana/pemilik kegiatan.",
        "evidenceGuide": "Matriks implementasi; laporan unit pelaksana; notulen monitoring; hasil evaluasi; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(b); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_18",
        "no": "18",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "LPB-KUI merancang dan memfasilitasi pengembangan kerja sama akademik dengan mitra baru berdasarkan kebutuhan universitas/unit pelaksana serta melakukan penapisan awal kesesuaian dan kelayakan mitra.",
        "evidenceGuide": "Analisis kebutuhan; usulan unit; profil dan legalitas mitra; hasil penapisan kesesuaian; komunikasi/korespondensi; persetujuan awal.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(c); Standar Kerja Sama SPMI bagian definisi/ketentuan mitra"
      },
      {
        "id": "LPB-KUI_19",
        "no": "19",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "Kerja sama akademik terkait program kurikulum atau pembelajaran (termasuk program yang berlaku di universitas) didokumentasikan dan dipantau bersama unit pelaksana.",
        "evidenceGuide": "MoU/MoA/IA; rencana implementasi; dokumen kurikulum/program; laporan kegiatan; evaluasi unit pelaksana.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(1); Standar Kerja Sama SPMI bidang pendidikan"
      },
      {
        "id": "LPB-KUI_20",
        "no": "20",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "Kerja sama universitas/fakultas/program studi dengan perguruan tinggi atau lembaga nonperguruan tinggi memiliki dokumen formal yang relevan dan bukti implementasi sesuai ruang lingkupnya.",
        "evidenceGuide": "MoU/MoA/IA; legalitas/profil mitra; jangka waktu; rencana kerja; laporan/luaran implementasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(2); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_21",
        "no": "21",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "LPB-KUI memfasilitasi administrasi izin belajar dan/atau izin tinggal mahasiswa internasional sesuai kebutuhan serta pembagian kewenangan dan ketentuan yang berlaku.",
        "evidenceGuide": "Daftar mahasiswa internasional; dokumen permohonan/fasilitasi; korespondensi; bukti koordinasi; dokumen sesuai akses.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(3)"
      },
      {
        "id": "LPB-KUI_22",
        "no": "22",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "LPB-KUI memfasilitasi dan mengoordinasikan pengembangan kerja sama internasional bidang pendidikan, penelitian, dan pengabdian kepada masyarakat bersama unit pemilik substansi kegiatan; pelaksanaan substansi tetap menjadi tanggung jawab unit pelaksana sesuai kewenangannya.",
        "evidenceGuide": "Dokumen fasilitasi; MoU/MoA/IA; rencana implementasi; surat koordinasi; bukti kegiatan dan luaran dari unit pelaksana.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(4); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_23",
        "no": "23",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "Kerja sama publikasi dan/atau kekayaan intelektual internasional difasilitasi atau dikoordinasikan LPB-KUI bersama unit terkait dan memiliki keluaran yang dapat diverifikasi.",
        "evidenceGuide": "Bukti koordinasi; daftar publikasi bersama; artikel/tautan publikasi; dokumen pengajuan/sertifikat KI bila ada.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(5)"
      },
      {
        "id": "LPB-KUI_24",
        "no": "24",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "Program internasional seperti summer program, inbound/outbound, magang, transfer kredit, dan KKN internasional direncanakan serta dikoordinasikan; pelaksanaan dan evaluasinya dibuktikan bersama unit pelaksana.",
        "evidenceGuide": "Dokumen program; perjanjian; seleksi/peserta; konversi kredit bila relevan; laporan kegiatan; evaluasi dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (1)(d)(6); Standar Kerja Sama SPMI bidang pendidikan"
      },
      {
        "id": "LPB-KUI_25",
        "no": "25",
        "area": "Kerja Sama Akademik dan Internasionalisasi",
        "question": "Kegiatan internasionalisasi yang difasilitasi LPB-KUI memiliki tujuan dan indikator hasil yang selaras dengan pengembangan akademik dan/atau budaya UNIMEN.",
        "evidenceGuide": "Rencana kegiatan; indikator hasil; bukti pelaksanaan; laporan dan evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (2)–(3)"
      },
      {
        "id": "LPB-KUI_26",
        "no": "26",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "LPB-KUI merencanakan, mendesain, mempromosikan, dan mempublikasikan peluang kerja sama nonakademik sesuai kebutuhan universitas dan unit terkait.",
        "evidenceGuide": "Peta peluang; rencana kerja sama; materi promosi; publikasi; bukti komunikasi dengan unit pemilik kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (2)(a)"
      },
      {
        "id": "LPB-KUI_27",
        "no": "27",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "LPB-KUI mengoordinasikan pemantauan, dokumentasi, dan evaluasi implementasi kerja sama nonakademik bersama unit pelaksana; penilaian substansi kegiatan dibatasi pada bukti yang diterima atau dikoordinasikan LPB-KUI.",
        "evidenceGuide": "Daftar kerja sama; status implementasi; laporan unit pelaksana; bukti kegiatan/luaran; notulen monitoring dan evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (2)(b), (2)(d)(b); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_28",
        "no": "28",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "Kerja sama peningkatan mutu kegiatan kreativitas, soft skills, atau kompetisi mahasiswa difasilitasi/dikoordinasikan dengan unit kemahasiswaan dan mitra terkait.",
        "evidenceGuide": "Dokumen kerja sama; program kegiatan; surat koordinasi; daftar peserta; laporan dan evaluasi dari unit pelaksana.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (2)(d)(a)"
      },
      {
        "id": "LPB-KUI_29",
        "no": "29",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "Tujuan, ruang lingkup, hak dan kewajiban, serta arah implementasi perjanjian kerja sama disampaikan kepada unit pelaksana terkait setelah kesepakatan ditetapkan.",
        "evidenceGuide": "Dokumen perjanjian; ringkasan kewajiban; surat/notulen sosialisasi; konfirmasi unit pelaksana.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (3)(b); Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_30",
        "no": "30",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "Data kerja sama dihimpun, diperbarui, ditata, dan diinventarisasi oleh LPB-KUI dalam basis data/laporan yang dapat ditelusuri, dengan membedakan status dirintis, ditandatangani, aktif, dan terimplementasi.",
        "evidenceGuide": "Database kerja sama; definisi status; daftar MoU/MoA/IA; riwayat pembaruan; rekap laporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (3)(d); IKU UNIMEN 2024–2028 Sasaran 10"
      },
      {
        "id": "LPB-KUI_31",
        "no": "31",
        "area": "Kerja Sama Nonakademik dan Pengembangan Institusi",
        "question": "LPB-KUI berkoordinasi dengan unit terkait untuk mendukung kebutuhan kemitraan, termasuk dukungan layanan bahasa atau laboratorium bahasa apabila diperlukan dan tersedia.",
        "evidenceGuide": "Permintaan layanan; bukti koordinasi; jadwal/penggunaan fasilitas; laporan dukungan layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 33 ayat (3)(e)"
      },
      {
        "id": "LPB-KUI_32",
        "no": "32",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "LPB-KUI memiliki dan menerapkan mekanisme/prosedur pemantauan dan evaluasi pelaksanaan kerja sama yang terdokumentasi.",
        "evidenceGuide": "SOP/pedoman monev; jadwal; instrumen; laporan monitoring dan evaluasi; bukti penerapan.",
        "regulationRef": "Standar Kerja Sama SPMI bagian definisi istilah, rasionale, dan indikator kinerja; IKU Sasaran 10"
      },
      {
        "id": "LPB-KUI_33",
        "no": "33",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "Pemantauan/evaluasi menilai kesesuaian implementasi dengan ruang lingkup perjanjian, rencana kegiatan, keluaran, manfaat, masa berlaku, serta tindak lanjut yang diperlukan.",
        "evidenceGuide": "Perjanjian; rencana implementasi; laporan dan luaran; analisis manfaat; catatan masa berlaku dan tindak lanjut.",
        "regulationRef": "Standar Kerja Sama SPMI bagian indikator dan target; IKU Sasaran 10"
      },
      {
        "id": "LPB-KUI_34",
        "no": "34",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "Kepuasan mitra diukur menggunakan instrumen yang telah diuji validitas dan reliabilitasnya; hasil pengukuran dianalisis dengan definisi responden, periode, dan cara perhitungan yang jelas.",
        "evidenceGuide": "Instrumen; bukti uji validitas/reliabilitas; daftar responden; rekap hasil; metode perhitungan; laporan analisis.",
        "regulationRef": "Standar Kerja Sama SPMI bagian indikator dan target (instrumen valid-reliabel; target minimal 80% sangat puas)"
      },
      {
        "id": "LPB-KUI_35",
        "no": "35",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "Hasil evaluasi implementasi dan kepuasan mitra dianalisis serta digunakan untuk menyusun dan memantau tindak lanjut perbaikan mutu kemitraan.",
        "evidenceGuide": "Analisis hasil evaluasi; rencana tindak lanjut; PIC dan tenggat; bukti realisasi; evaluasi efektivitas.",
        "regulationRef": "Standar Kerja Sama SPMI bagian indikator dan target; IKU Sasaran 10"
      },
      {
        "id": "LPB-KUI_36",
        "no": "36",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "LPB-KUI mengelola data yang membedakan jumlah dokumen kerja sama yang ditandatangani dari kerja sama yang aktif dan yang telah terimplementasi; status implementasi didukung bukti kegiatan/luaran.",
        "evidenceGuide": "Database status; MoU/MoA/IA; laporan kegiatan; daftar peserta/luaran; verifikasi unit pelaksana.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 10 bagian C; Standar Kerja Sama SPMI"
      },
      {
        "id": "LPB-KUI_37",
        "no": "37",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "LPB-KUI memantau capaian kerja sama internasional, nasional, dan lokal/wilayah terhadap target IKU universitas yang telah disahkan untuk periode audit.",
        "evidenceGuide": "Target IKU resmi tahun audit; definisi operasional; data capaian; sumber data; rekap dan analisis.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 10 bagian C"
      },
      {
        "id": "LPB-KUI_38",
        "no": "38",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "LPB-KUI menyusun perencanaan dan evaluasi kegiatan pengembangan bahasa dan/atau kerja sama internasional untuk mengakses sumber pendapatan sesuai mandat dan mekanisme persetujuan universitas.",
        "evidenceGuide": "Rencana pengembangan; identifikasi peluang; proposal; persetujuan; laporan perkembangan/realisasi sesuai kewenangan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 32 ayat (4)"
      },
      {
        "id": "LPB-KUI_39",
        "no": "39",
        "area": "Monitoring, Evaluasi, Mutu, dan Kepuasan Mitra",
        "question": "LPB-KUI menindaklanjuti hasil evaluasi program dan temuan AMI melalui rencana tindakan yang memuat akar masalah, kegiatan perbaikan, PIC, tenggat waktu, dan bukti verifikasi.",
        "evidenceGuide": "Formulir temuan; analisis akar masalah; rencana tindakan; bukti pelaksanaan; verifikasi efektivitas.",
        "regulationRef": "Siklus PPEPP; pedoman AMI UNIMEN yang berlaku"
      }
    ],
    "guides": [
      "INSTRUMEN AMI LPB-KUI UNIMEN: DRAFT 0.2",
      "Dasar utama: Standar Kerja Sama SPMI UNIMEN Revisi 02 Juni 2025.",
      "Dasar kewenangan: SOTK UNIMEN 2024 Pasal 32–33.",
      "Keselarasan kinerja: IKU UNIMEN 2024–2028 Sasaran 10; target yang digunakan harus target resmi periode audit.",
      "Batas penilaian: LPB-KUI dinilai pada fungsi perencanaan, fasilitasi, koordinasi, pemantauan, evaluasi, konsolidasi data, pengarsipan, dan pelaporan sesuai mandat. Substansi pelaksanaan tetap dinilai pada unit pelaksana/pemilik kegiatan.",
      "Prinsip bukti: MoU/MoA/IA yang ditandatangani tidak otomatis membuktikan implementasi. Status implementasi harus didukung bukti kegiatan, laporan, peserta, luaran, atau manfaat.",
      "Kriteria mitra: Periksa legalitas/reputasi dan syarat mitra sesuai Standar Kerja Sama; hindari menetapkan kesimpulan tanpa bukti penapisan.",
      "Kepuasan mitra: Standar menetapkan instrumen yang diuji validitas dan reliabilitas serta target minimal 80% menyatakan sangat puas. Pastikan definisi responden, periode, skala, dan rumus perhitungan ditetapkan.",
      "Layanan bahasa: SOTK menjadi dasar mandat. Standar Kerja Sama tidak menetapkan target numerik rinci layanan bahasa; gunakan target/SOP internal yang telah disahkan, bukan angka yang dibuat auditor.",
      "Kategori hasil audit: Gunakan kategori dan definisi S/OBS/KTS/TA sesuai Pedoman AMI UNIMEN yang berlaku. Jangan menciptakan kategori baru.",
      "TA: Tidak Dapat Diterapkan hanya jika ada alasan objektif bahwa kriteria tidak relevan/tidak berlaku pada periode audit; alasan wajib dicatat.",
      "KTS: Tetapkan hanya jika ada kriteria sah, berlaku, terukur, menjadi tanggung jawab LPB-KUI, dan terdapat bukti ketidaksesuaian.",
      "Dokumen awal: SK/struktur/uraian tugas; Renstra/Renop dan rencana kerja; program dan laporan Language Centre; SOP layanan; peta/daftar mitra; MoU/MoA/IA; status dan masa berlaku; rencana implementasi; laporan kegiatan/luaran; database kerja sama; instrumen dan hasil survei mitra; laporan monev; RTL.",
      "Catatan revisi: Draft 0.2 mengonsolidasikan butir tumpang tindih dan memperjelas batas kewenangan. Butir 25 digabung ke 24; 27 ke 6; 30 dan 33 ke 18; 32 ke 29; 35 ke 5. Penomoran disusun ulang menjadi 39 butir.",
      "SKALA PENILAIAN SETIAP BUTIR",
      "Skor: Kategori — Panduan penilaian",
      "0: Tidak ada bukti — Tidak ditemukan bukti objektif yang dapat diverifikasi.",
      "1: Tahap awal — Ada rencana/dokumen awal, tetapi belum dilaksanakan atau baru sebagian kecil.",
      "2: Sebagian terpenuhi — Sudah dilaksanakan, tetapi belum lengkap/konsisten atau bukti/capaian belum memadai.",
      "3: Terpenuhi — Kriteria dilaksanakan konsisten sesuai ketentuan dan bukti objektif memadai.",
      "4: Efektif dan meningkat — Kriteria terpenuhi, efektivitas dievaluasi, dan terdapat peningkatan berbasis data.",
      "N/A: Tidak berlaku — Wajib disertai alasan tertulis dan persetujuan auditor; tidak dihitung dalam rerata.",
      "Penghitungan rerata: Skor kosong dan N/A tidak dihitung. Rerata area dihitung dari skor numerik 0–4 pada butir dalam area tersebut. Rerata keseluruhan dihitung dari seluruh skor numerik. Rerata tidak menggantikan penetapan temuan.",
      "Status, skor, dan kategori temuan: Isi Status dengan S (Sesuai), OBS (Observasi), KTS (Ketidaksesuaian), atau TA (Tidak Dapat Diterapkan). Isi Skor 0–4/N/A sesuai rubrik. Isi Kategori Temuan dengan Mayor, Minor, Observasi, atau Tidak Ada Temuan setelah auditor menganalisis fakta/bukti terhadap kriteria yang sah. Kategori mayor/minor/observasi wajib mengikuti Pedoman AMI UNIMEN yang disahkan; tidak ditentukan otomatis oleh skor.",
      "Catatan penggunaan kategori: Kategori temuan dicatat hanya bila relevan. Jika status S atau TA dan tidak ada temuan, pilih 'Tidak Ada Temuan'. Jika terdapat KTS, auditor mengklasifikasikan tingkatnya berdasarkan Pedoman AMI. OBS dapat dicatat sebagai kategori observasi sesuai definisi pedoman. Jangan mengarang ambang skor mayor/minor."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "BAA-SDM",
    "shortName": "BAA-SDM",
    "fullName": "Biro Administrasi Akademik & Sumber Daya Manusia",
    "sheetTitle": "Matriks AMI BAA-SDM UNIMEN",
    "category": "Biro",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 44 & 46",
    "driveId": "1RgCpUMJWlQ2bK5FNykrvQ5KWpWk0ESlBJvBsWS4AGys",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1RgCpUMJWlQ2bK5FNykrvQ5KWpWk0ESlBJvBsWS4AGys/edit?usp=sharing",
    "areas": [
      "Tata kelola, organisasi, dan perencanaan BAA-SDM",
      "Administrasi registrasi dan status akademik mahasiswa",
      "Administrasi proses pendidikan dan pengajaran",
      "Pengelolaan data dan dokumen akademik",
      "Administrasi kepegawaian dosen dan tenaga kependidikan",
      "Perencanaan dan administrasi penerimaan SDM",
      "Pembinaan dan pengembangan karier SDM",
      "Evaluasi, pelaporan, dan peningkatan layanan"
    ],
    "items": [
      {
        "id": "BAA-SDM_1",
        "no": "1",
        "area": "Tata kelola, organisasi, dan perencanaan BAA-SDM",
        "question": "Apakah kedudukan BAA-SDM, garis pertanggungjawaban, dan koordinasi kerjanya dengan Wakil Rektor Bidang Akademik dan SDM serta unit terkait dapat ditelusuri dan berjalan sesuai pengaturan organisasi yang berlaku?",
        "evidenceGuide": "SOTK/struktur organisasi; keputusan atau penugasan; disposisi; notulen koordinasi; konfirmasi pimpinan dan unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 44 ayat (2)–(4) dan Pasal 46 ayat (2)–(3)."
      },
      {
        "id": "BAA-SDM_2",
        "no": "2",
        "area": "Tata kelola, organisasi, dan perencanaan BAA-SDM",
        "question": "Apakah pembagian tugas dan tanggung jawab personel BAA-SDM dapat ditelusuri dari penugasan atau pengaturan yang berlaku dan dilaksanakan dalam pekerjaan sehari-hari?",
        "evidenceGuide": "SK/penetapan personel; uraian tugas bila tersedia; surat tugas; pembagian pekerjaan; contoh keluaran pekerjaan; wawancara.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46; dokumen penugasan/organisasi yang berlaku."
      },
      {
        "id": "BAA-SDM_3",
        "no": "3",
        "area": "Tata kelola, organisasi, dan perencanaan BAA-SDM",
        "question": "Apakah rencana kerja BAA-SDM disusun berdasarkan mandat SOTK, kebutuhan administrasi akademik dan kepegawaian, arahan pimpinan, serta hasil pelaksanaan sebelumnya?",
        "evidenceGuide": "Rencana kerja; usulan kegiatan; kebutuhan layanan; dokumen anggaran terkait; arahan/disposisi; laporan periode sebelumnya.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a–b; dokumen perencanaan universitas yang berlaku."
      },
      {
        "id": "BAA-SDM_4",
        "no": "4",
        "area": "Tata kelola, organisasi, dan perencanaan BAA-SDM",
        "question": "Apakah mekanisme kerja dan koordinasi administrasi akademik serta kepegawaian BAA-SDM dapat ditelusuri dari ketentuan, penugasan, keputusan, atau praktik yang berlaku?",
        "evidenceGuide": "Peraturan/keputusan yang tersedia; surat tugas; disposisi; formulir/alur bila tersedia; rekaman proses; wawancara pelaksana dan unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf c; dokumen pengaturan dan bukti pelaksanaan yang tersedia."
      },
      {
        "id": "BAA-SDM_5",
        "no": "5",
        "area": "Administrasi registrasi dan status akademik mahasiswa",
        "question": "Apakah BAA-SDM memproses permohonan administrasi akademik mahasiswa yang memang menjadi lingkup tugas biro, serta meneruskan permohonan yang memerlukan keputusan akademik kepada fakultas/program studi atau pejabat berwenang?",
        "evidenceGuide": "Register permohonan layanan; formulir/berkas pendukung; bukti verifikasi administrasi; disposisi/konfirmasi fakultas atau prodi; bukti penyelesaian dan arsip.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan akademik dan penerimaan mahasiswa yang berlaku."
      },
      {
        "id": "BAA-SDM_6",
        "no": "6",
        "area": "Administrasi registrasi dan status akademik mahasiswa",
        "question": "Apabila administrasi perubahan status akademik mahasiswa ditangani BAA-SDM, apakah permohonan dan perubahan status diproses berdasarkan kelengkapan dokumen serta persetujuan/keputusan pejabat yang berwenang?",
        "evidenceGuide": "Permohonan; rekomendasi prodi/fakultas bila dipersyaratkan; persetujuan/keputusan; bukti pembaruan data; arsip layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; pedoman akademik/ketentuan status mahasiswa yang berlaku."
      },
      {
        "id": "BAA-SDM_7",
        "no": "7",
        "area": "Administrasi registrasi dan status akademik mahasiswa",
        "question": "Apakah data registrasi dan status mahasiswa yang menjadi sumber administrasi BAA-SDM dikonfirmasi atau direkonsiliasi dengan unit akademik pemilik informasi sebelum digunakan lebih lanjut?",
        "evidenceGuide": "Daftar mahasiswa; hasil rekonsiliasi; catatan perbedaan; konfirmasi prodi/fakultas; bukti koreksi dan pembaruan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; bukti koordinasi dan pengelolaan data aktual."
      },
      {
        "id": "BAA-SDM_8",
        "no": "8",
        "area": "Administrasi registrasi dan status akademik mahasiswa",
        "question": "Apakah informasi layanan administrasi mahasiswa yang ditangani BAA-SDM disampaikan secara jelas, termasuk persyaratan dan alur yang memang berlaku?",
        "evidenceGuide": "Informasi layanan; pengumuman; formulir; register permohonan; contoh komunikasi; umpan balik pengguna.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; bukti layanan aktual dan ketentuan yang berlaku."
      },
      {
        "id": "BAA-SDM_9",
        "no": "9",
        "area": "Administrasi registrasi dan status akademik mahasiswa",
        "question": "Apakah arsip permohonan dan keputusan akademik yang diterima atau dikelola BAA-SDM disimpan secara tertib, dapat ditelusuri, dan diakses sesuai kewenangan?",
        "evidenceGuide": "Arsip fisik/digital; indeks dokumen; register; hak akses; sampel berkas yang disamarkan; catatan akses/peminjaman bila tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan kearsipan dan perlindungan data yang relevan setelah diverifikasi."
      },
      {
        "id": "BAA-SDM_10",
        "no": "10",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah BAA-SDM memfasilitasi administrasi kalender akademik dan jadwal kegiatan pendidikan berdasarkan keputusan/arahan pimpinan akademik serta koordinasi dengan fakultas dan program studi?",
        "evidenceGuide": "Kalender akademik yang ditetapkan; rancangan/jadwal; disposisi/persetujuan; surat/notulen koordinasi; bukti distribusi informasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan akademik dan keputusan pimpinan yang berlaku."
      },
      {
        "id": "BAA-SDM_11",
        "no": "11",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah administrasi penjadwalan perkuliahan yang dilakukan BAA-SDM menggunakan data kelas, mata kuliah, dan dosen yang telah dikonfirmasi oleh fakultas/program studi?",
        "evidenceGuide": "Jadwal kuliah; data kelas/mata kuliah/dosen; konfirmasi prodi/fakultas; catatan perubahan; bukti distribusi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; bukti koordinasi dengan fakultas/prodi."
      },
      {
        "id": "BAA-SDM_12",
        "no": "12",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah BAA-SDM mendukung administrasi kegiatan perkuliahan dan ujian melalui penyediaan informasi, dokumen, atau pencatatan yang secara nyata menjadi tanggung jawab biro?",
        "evidenceGuide": "Jadwal dan pengumuman; formulir administrasi; daftar peserta bila dikelola biro; berita acara yang diterima; rekaman layanan; bukti koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; pedoman akademik dan bukti pelaksanaan."
      },
      {
        "id": "BAA-SDM_13",
        "no": "13",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah pengolahan administratif nilai dan hasil studi oleh BAA-SDM, jika menjadi tugasnya, didasarkan pada nilai yang disampaikan atau disahkan dosen/unit akademik berwenang tanpa mengubah substansi penilaian?",
        "evidenceGuide": "Rekap nilai; bukti input/pengesahan; log perubahan; KHS/transkrip; permohonan koreksi; persetujuan koreksi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan akademik yang berlaku."
      },
      {
        "id": "BAA-SDM_14",
        "no": "14",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah perubahan data atau catatan akademik mahasiswa yang diproses BAA-SDM didasarkan pada permohonan/dokumen sumber serta persetujuan fakultas, program studi, dosen, atau pejabat akademik yang berwenang?",
        "evidenceGuide": "Permohonan perubahan; dokumen sumber; rekomendasi/persetujuan unit akademik; bukti pembaruan; arsip dan catatan komunikasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; pedoman akademik dan keputusan yang berlaku."
      },
      {
        "id": "BAA-SDM_15",
        "no": "15",
        "area": "Administrasi proses pendidikan dan pengajaran",
        "question": "Apakah perubahan administratif pada jadwal, data kelas, atau dokumen hasil studi yang diproses BAA-SDM memiliki dasar permintaan/persetujuan dan jejak perubahan yang dapat ditelusuri?",
        "evidenceGuide": "Permohonan koreksi; persetujuan pejabat/dosen berwenang; log perubahan yang tersedia; catatan komunikasi; dokumen sebelum/sesudah.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan akademik dan otorisasi yang berlaku."
      },
      {
        "id": "BAA-SDM_16",
        "no": "16",
        "area": "Pengelolaan data dan dokumen akademik",
        "question": "Apakah data akademik yang menjadi sumber atau tanggung jawab administrasi BAA-SDM diverifikasi kelengkapan dan konsistensinya sebelum disampaikan atau digunakan dalam proses berikutnya?",
        "evidenceGuide": "Daftar sumber data; daftar periksa/rekonsiliasi; sampel data; konfirmasi prodi/fakultas; catatan koreksi; bukti serah data.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; bukti pengelolaan data akademik aktual."
      },
      {
        "id": "BAA-SDM_17",
        "no": "17",
        "area": "Pengelolaan data dan dokumen akademik",
        "question": "Apakah dokumen akademik yang diterbitkan atau dikelola BAA-SDM memiliki dasar penerbitan, identitas, dan arsip salinan yang dapat diverifikasi?",
        "evidenceGuide": "Register surat/dokumen; nomor dokumen; dasar penerbitan; arsip salinan; sampel verifikasi dokumen.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan akademik dan tata naskah yang berlaku."
      },
      {
        "id": "BAA-SDM_18",
        "no": "18",
        "area": "Pengelolaan data dan dokumen akademik",
        "question": "Apakah data akademik yang menjadi tanggung jawab administrasi BAA-SDM diverifikasi dan diserahkan kepada PTI & PDPT atau unit pengelola yang ditetapkan secara lengkap, konsisten, serta dapat ditelusuri?",
        "evidenceGuide": "Rekap data tervalidasi; daftar/berita acara serah data; tanda terima; catatan koreksi; korespondensi; konfirmasi PTI & PDPT.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; ketentuan pelaporan pendidikan tinggi yang berlaku."
      },
      {
        "id": "BAA-SDM_19",
        "no": "19",
        "area": "Pengelolaan data dan dokumen akademik",
        "question": "Apakah pengelolaan arsip dan akses dokumen/data akademik oleh BAA-SDM dilakukan sesuai kewenangan, dengan koordinasi kepada PTI & PDPT untuk pengamanan teknis sistem?",
        "evidenceGuide": "Daftar pengguna/otorisasi akses yang dikelola biro; prosedur permintaan akses; arsip fisik/digital; bukti permintaan bantuan/koordinasi teknis; catatan insiden terkait dokumen.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; pembagian tanggung jawab pengelolaan data/TI yang berlaku."
      },
      {
        "id": "BAA-SDM_20",
        "no": "20",
        "area": "Administrasi kepegawaian dosen dan tenaga kependidikan",
        "question": "Apakah data induk kepegawaian dosen dan tenaga kependidikan yang dikelola BAA-SDM diperbarui berdasarkan dokumen sumber yang sah dan dapat ditelusuri?",
        "evidenceGuide": "Data induk pegawai; berkas personalia; dokumen sumber relevan; log/riwayat pembaruan; sampel berkas dengan data sensitif disamarkan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a–b; ketentuan kepegawaian yang berlaku."
      },
      {
        "id": "BAA-SDM_21",
        "no": "21",
        "area": "Administrasi kepegawaian dosen dan tenaga kependidikan",
        "question": "Apakah pencatatan riwayat kepegawaian, status kerja, penempatan, dan perubahan jabatan oleh BAA-SDM didasarkan pada keputusan atau dokumen resmi pejabat berwenang?",
        "evidenceGuide": "SK/keputusan; surat tugas/penempatan; dokumen perubahan status/jabatan; register; arsip personalia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a–b; keputusan dan ketentuan kepegawaian yang berlaku."
      },
      {
        "id": "BAA-SDM_22",
        "no": "22",
        "area": "Administrasi kepegawaian dosen dan tenaga kependidikan",
        "question": "Apakah administrasi kehadiran, cuti, izin, dan ketidakhadiran yang menjadi lingkup BAA-SDM dicatat berdasarkan dokumen dan persetujuan atasan/pejabat yang berwenang?",
        "evidenceGuide": "Rekap kehadiran yang dikelola; permohonan cuti/izin; persetujuan; rekapitulasi; bukti koordinasi dengan atasan/unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a; kebijakan kepegawaian dan otorisasi yang berlaku."
      },
      {
        "id": "BAA-SDM_23",
        "no": "23",
        "area": "Administrasi kepegawaian dosen dan tenaga kependidikan",
        "question": "Apakah dokumen riwayat pendidikan, pelatihan, sertifikasi, dan perkembangan karier dosen/tenaga kependidikan yang menjadi arsip BAA-SDM dihimpun, diperbarui, dan dapat ditelusuri?",
        "evidenceGuide": "Berkas personalia; dokumen pendidikan/pelatihan/sertifikasi; riwayat jabatan/karier; daftar periksa kelengkapan; bukti pembaruan arsip dengan data sensitif disamarkan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a–b; ketentuan penilaian kinerja dan pembagian kewenangan yang berlaku."
      },
      {
        "id": "BAA-SDM_24",
        "no": "24",
        "area": "Administrasi kepegawaian dosen dan tenaga kependidikan",
        "question": "Apakah layanan administrasi kepegawaian yang ditangani BAA-SDM memberikan informasi persyaratan dan alur sesuai ketentuan yang berlaku serta menyediakan jejak status permohonan?",
        "evidenceGuide": "Informasi layanan; register permohonan; bukti penerimaan; status proses; surat hasil; umpan balik pengguna.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a–b; bukti layanan aktual."
      },
      {
        "id": "BAA-SDM_25",
        "no": "25",
        "area": "Perencanaan dan administrasi penerimaan SDM",
        "question": "Apakah kebutuhan dosen dan tenaga kependidikan dihimpun dan direncanakan BAA-SDM bersama unit pengguna sebagai bahan pertimbangan pimpinan?",
        "evidenceGuide": "Usulan fakultas/unit; analisis kebutuhan; peta jabatan/beban kerja bila tersedia; proyeksi kebutuhan; notulen koordinasi; rekomendasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; dokumen perencanaan SDM yang berlaku."
      },
      {
        "id": "BAA-SDM_26",
        "no": "26",
        "area": "Perencanaan dan administrasi penerimaan SDM",
        "question": "Apakah administrasi proses penerimaan dosen dan tenaga kependidikan yang ditugaskan kepada BAA-SDM dilaksanakan berdasarkan kebutuhan dan persyaratan yang telah ditetapkan pejabat/universitas berwenang?",
        "evidenceGuide": "Bukti penugasan biro; usulan kebutuhan; pengumuman; persyaratan; berkas pelamar; daftar tahapan; keputusan/ketentuan yang menjadi dasar.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; ketentuan penerimaan SDM yang berlaku."
      },
      {
        "id": "BAA-SDM_27",
        "no": "27",
        "area": "Perencanaan dan administrasi penerimaan SDM",
        "question": "Apakah dokumen dan tahapan administrasi seleksi SDM yang menjadi tanggung jawab BAA-SDM dihimpun secara tertib dan dapat ditelusuri tanpa mengambil alih penilaian tim seleksi?",
        "evidenceGuide": "Daftar berkas; pemeriksaan administratif bila ditugaskan; jadwal; berita acara; hasil dari tim seleksi; arsip keputusan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; dokumen proses penerimaan aktual."
      },
      {
        "id": "BAA-SDM_28",
        "no": "28",
        "area": "Perencanaan dan administrasi penerimaan SDM",
        "question": "Apakah administrasi penempatan dan penerimaan awal dosen/tenaga kependidikan dilaksanakan berdasarkan keputusan atau surat penugasan pejabat berwenang?",
        "evidenceGuide": "SK/keputusan; surat penempatan/tugas; bukti pemberitahuan; dokumen orientasi bila ada; konfirmasi unit penerima.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; keputusan dan penugasan yang berlaku."
      },
      {
        "id": "BAA-SDM_29",
        "no": "29",
        "area": "Pembinaan dan pengembangan karier SDM",
        "question": "Apakah kebutuhan pembinaan dan pengembangan kompetensi SDM dihimpun dari usulan unit, arahan pimpinan, serta informasi evaluasi yang dapat diakses secara sah?",
        "evidenceGuide": "Usulan unit; arahan pimpinan; pemetaan kompetensi; hasil evaluasi yang relevan; rencana kebutuhan; notulen koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; dokumen pengembangan SDM yang berlaku."
      },
      {
        "id": "BAA-SDM_30",
        "no": "30",
        "area": "Pembinaan dan pengembangan karier SDM",
        "question": "Apakah program pembinaan dan pengembangan kompetensi SDM direncanakan atau difasilitasi BAA-SDM berdasarkan prioritas yang disetujui dan sumber daya yang tersedia?",
        "evidenceGuide": "Rencana/program; persetujuan/arahan; jadwal; undangan; anggaran yang relevan; materi; bukti fasilitasi/pelaksanaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; rencana kerja dan bukti pelaksanaan aktual."
      },
      {
        "id": "BAA-SDM_31",
        "no": "31",
        "area": "Pembinaan dan pengembangan karier SDM",
        "question": "Apakah keikutsertaan dosen dan tenaga kependidikan dalam kegiatan pembinaan/pengembangan kompetensi yang difasilitasi atau dicatat BAA-SDM terdokumentasi?",
        "evidenceGuide": "Surat tugas; daftar peserta; sertifikat; laporan kegiatan; rekap pengembangan kompetensi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; dokumen pengembangan SDM aktual."
      },
      {
        "id": "BAA-SDM_32",
        "no": "32",
        "area": "Pembinaan dan pengembangan karier SDM",
        "question": "Apakah informasi dan administrasi pengembangan karier dosen serta tenaga kependidikan difasilitasi BAA-SDM sesuai ketentuan dan pembagian kewenangan yang berlaku?",
        "evidenceGuide": "Informasi persyaratan; berkas usulan; bukti fasilitasi; status proses; dokumen/keputusan pejabat berwenang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b; ketentuan karier dan kepegawaian yang berlaku."
      },
      {
        "id": "BAA-SDM_33",
        "no": "33",
        "area": "Evaluasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah BAA-SDM menghimpun dan menelaah informasi pelaksanaan layanan administrasi akademik dan kepegawaian yang menjadi tanggung jawabnya untuk mengenali kendala dan kebutuhan perbaikan?",
        "evidenceGuide": "Rekap layanan; catatan kendala/keluhan; laporan; umpan balik pengguna; notulen koordinasi; data layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46; data dan bukti pelaksanaan fungsi BAA-SDM."
      },
      {
        "id": "BAA-SDM_34",
        "no": "34",
        "area": "Evaluasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah hasil evaluasi layanan BAA-SDM, pemeriksaan, arahan pimpinan, atau masukan pengguna ditindaklanjuti sesuai kewenangan biro dan dikoordinasikan bila melibatkan unit lain?",
        "evidenceGuide": "Catatan evaluasi; disposisi/arahan; daftar tindak lanjut; penanggung jawab; bukti penyelesaian; konfirmasi unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46; bukti evaluasi dan tindak lanjut aktual."
      },
      {
        "id": "BAA-SDM_35",
        "no": "35",
        "area": "Evaluasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah BAA-SDM menyampaikan laporan pelaksanaan fungsi administrasi akademik dan kepegawaian kepada pimpinan melalui mekanisme koordinasi dan pelaporan yang berjalan?",
        "evidenceGuide": "Laporan; rekap layanan; bahan rapat; bukti penyampaian; notulen; arahan pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 44 ayat (3) dan Pasal 46 ayat (3)–(4); bukti pelaporan aktual."
      },
      {
        "id": "BAA-SDM_36",
        "no": "36",
        "area": "Evaluasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah hasil evaluasi layanan BAA-SDM digunakan untuk memperbaiki proses administrasi, memperjelas koordinasi, dan meningkatkan ketertiban layanan dalam lingkup kewenangan biro?",
        "evidenceGuide": "Rencana perbaikan; pembaruan formulir/alur bila dilakukan; bukti sosialisasi; data sebelum-sesudah; catatan efektivitas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf c; bukti peningkatan layanan aktual."
      }
    ],
    "guides": [],
    "regulations": [
      {
        "doc": "SOTK UNIMEN 2024 Pasal 44",
        "substance": "Nomenklatur biro tingkat universitas; kedudukan kepala biro; pengangkatan/pemberhentian; pertanggungjawaban kepada Rektor di bawah koordinasi Wakil Rektor; kemungkinan bagian/subbagian."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 46 ayat (1)–(3)",
        "substance": "BAA-SDM sebagai unit pelayanan teknis dan administrasi akademik serta administrasi kepegawaian; dipimpin kepala biro; koordinasi dengan Wakil Rektor Bidang Akademik dan SDM."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf a",
        "substance": "Administrasi pendidikan dan pengajaran serta perencanaan tata usaha kepegawaian dosen dan tenaga kependidikan."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf b",
        "substance": "Perencanaan, penerimaan, pembinaan, dan pengembangan karier dosen serta tenaga kependidikan."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 46 ayat (4) huruf c",
        "substance": "Struktur, mekanisme, tata kerja, dan rincian tugas BAA-SDM diatur dengan peraturan universitas."
      },
      {
        "doc": "Ketentuan akademik internal UNIMEN yang berlaku",
        "substance": "Kalender akademik, registrasi/status mahasiswa, perkuliahan/ujian/nilai, yudisium, dokumen akademik, dan pelaporan."
      },
      {
        "doc": "Ketentuan kepegawaian internal UNIMEN yang berlaku",
        "substance": "Data induk, status kerja, penerimaan, administrasi kepegawaian, pembinaan, pengembangan kompetensi/karier, serta otorisasi keputusan."
      },
      {
        "doc": "Pembagian tugas BAA-SDM dengan fakultas/prodi, pimpinan, dan PTI & PDPT",
        "substance": "Sumber data, otorisasi keputusan, pengelolaan sistem, penyerahan data, dan pelaksanaan administrasi lintas unit."
      }
    ],
    "authorityNotes": []
  },
  {
    "id": "BAUKSPK",
    "shortName": "BAUKSPK",
    "fullName": "Biro Administrasi Umum, Keuangan, Sarana Prasarana & Kepegawaian",
    "sheetTitle": "Matriks AMI BAUKSPK UNIMEN",
    "category": "Biro",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 44–45",
    "driveId": "1Ddc5Gn3GguRJcmBSvh3MF3ioGQ9IADnzbUcTKO0PuYU",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1Ddc5Gn3GguRJcmBSvh3MF3ioGQ9IADnzbUcTKO0PuYU/edit?usp=sharing",
    "areas": [
      "Tata kelola dan perencanaan",
      "Perencanaan dan pengelolaan anggaran",
      "Pembukuan, perbendaharaan, dan pertanggungjawaban",
      "Pengadaan, distribusi, dan perlengkapan",
      "Pengelolaan aset dan kekayaan",
      "Sarana prasarana dan pemeliharaan",
      "Jaminan sosial, kesehatan, kesejahteraan, dan K3",
      "Evaluasi, pelaporan, dan peningkatan"
    ],
    "items": [
      {
        "id": "BAUKSPK_1",
        "no": "1",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah kedudukan BAUKSPK, garis koordinasi, dan hubungan kerjanya dengan Rektor, Wakil Rektor bidang keuangan dan aset, serta unit terkait terlaksana sebagaimana pengaturan organisasi yang berlaku?",
        "evidenceGuide": "SOTK/struktur organisasi; surat penugasan; disposisi; notulen koordinasi; konfirmasi pimpinan dan unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 44–45."
      },
      {
        "id": "BAUKSPK_2",
        "no": "2",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah pembagian tugas dan tanggung jawab personel BAUKSPK dapat ditelusuri serta dijalankan sesuai penugasan dan kewenangan yang diberikan?",
        "evidenceGuide": "SK/penetapan personel; uraian tugas bila tersedia; surat tugas; pembagian pekerjaan; wawancara; contoh keluaran pekerjaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45; dokumen penugasan/organisasi yang berlaku."
      },
      {
        "id": "BAUKSPK_3",
        "no": "3",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah kegiatan BAUKSPK direncanakan dengan mempertimbangkan mandat SOTK, kebutuhan layanan universitas, prioritas pimpinan, dan hasil pelaksanaan periode sebelumnya?",
        "evidenceGuide": "Rencana kerja; usulan kegiatan; dokumen anggaran; disposisi/arahan; notulen; laporan periode sebelumnya.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45; dokumen perencanaan universitas yang berlaku."
      },
      {
        "id": "BAUKSPK_4",
        "no": "4",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah mekanisme kerja dan alur koordinasi untuk menjalankan fungsi utama BAUKSPK telah ditetapkan atau dapat ditelusuri dari ketentuan, penugasan, keputusan, dan praktik kerja yang berlaku?",
        "evidenceGuide": "Peraturan/keputusan; surat tugas; disposisi; alur proses/formulir bila tersedia; rekaman proses; wawancara pelaksana dan pengguna layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf i; dokumen pengaturan dan bukti pelaksanaan yang tersedia."
      },
      {
        "id": "BAUKSPK_5",
        "no": "5",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah kebutuhan personel, kompetensi, sarana kerja, sistem pendukung, dan anggaran operasional BAUKSPK diidentifikasi serta dikomunikasikan kepada pihak berwenang?",
        "evidenceGuide": "Data personel/beban kerja; identifikasi kebutuhan; usulan pengembangan kompetensi; usulan sarana dan anggaran; bukti koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45; dokumen perencanaan sumber daya dan penugasan."
      },
      {
        "id": "BAUKSPK_6",
        "no": "6",
        "area": "Perencanaan dan pengelolaan anggaran",
        "question": "Apakah BAUKSPK mengoordinasikan penyusunan rancangan anggaran pendapatan dan belanja universitas dengan menghimpun kebutuhan dari unit-unit terkait?",
        "evidenceGuide": "Surat/undangan permintaan usulan; usulan unit; rekapitulasi; korespondensi; notulen; rancangan anggaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf a; dokumen dan praktik penganggaran universitas."
      },
      {
        "id": "BAUKSPK_7",
        "no": "7",
        "area": "Perencanaan dan pengelolaan anggaran",
        "question": "Apakah usulan dan alokasi anggaran yang dikelola BAUKSPK memiliki dasar kebutuhan dan perhitungan yang dapat ditelusuri?",
        "evidenceGuide": "Usulan kegiatan; rincian kebutuhan; kertas kerja/perhitungan; data pendukung; pagu/alokasi; klarifikasi unit pengusul.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf a; dokumen anggaran yang berlaku."
      },
      {
        "id": "BAUKSPK_8",
        "no": "8",
        "area": "Perencanaan dan pengelolaan anggaran",
        "question": "Apakah perubahan atau penyesuaian anggaran yang diproses BAUKSPK didukung alasan, jejak perubahan, dan persetujuan pejabat yang berwenang?",
        "evidenceGuide": "Usulan perubahan; alasan/analisis; versi dokumen; persetujuan/disposisi; catatan perubahan; komunikasi kepada unit.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf a dan d; dokumen otorisasi anggaran yang berlaku."
      },
      {
        "id": "BAUKSPK_9",
        "no": "9",
        "area": "Perencanaan dan pengelolaan anggaran",
        "question": "Apakah realisasi anggaran dipantau dan dibandingkan dengan alokasi atau rencana untuk mengidentifikasi deviasi dan kebutuhan tindak lanjut?",
        "evidenceGuide": "Laporan realisasi; buku/rekap anggaran; perbandingan rencana-realisasi; catatan deviasi; notulen pembahasan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf c dan d; dokumen anggaran dan laporan aktual."
      },
      {
        "id": "BAUKSPK_10",
        "no": "10",
        "area": "Perencanaan dan pengelolaan anggaran",
        "question": "Apakah informasi mengenai posisi dan realisasi anggaran disampaikan kepada pimpinan atau unit terkait untuk mendukung pengendalian dan pengambilan keputusan?",
        "evidenceGuide": "Laporan/rekap posisi anggaran; bukti penyampaian; bahan rapat; disposisi/arahan; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf c dan d; bukti pelaporan dan koordinasi aktual."
      },
      {
        "id": "BAUKSPK_11",
        "no": "11",
        "area": "Pembukuan, perbendaharaan, dan pertanggungjawaban",
        "question": "Apakah transaksi keuangan yang diproses atau dicatat oleh BAUKSPK didukung dokumen sumber dan memiliki jejak pencatatan yang dapat ditelusuri?",
        "evidenceGuide": "Bukti transaksi; kuitansi/faktur; dokumen permintaan/persetujuan; buku kas/bank atau sistem pencatatan; sampel transaksi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b; dokumen transaksi dan ketentuan keuangan yang berlaku."
      },
      {
        "id": "BAUKSPK_12",
        "no": "12",
        "area": "Pembukuan, perbendaharaan, dan pertanggungjawaban",
        "question": "Apakah pencatatan keuangan dilakukan secara konsisten dan dapat direkonsiliasi dengan dokumen sumber serta posisi kas/bank atau catatan terkait?",
        "evidenceGuide": "Buku kas/bank; jurnal/rekap; rekening koran bila relevan; bukti rekonsiliasi; koreksi pencatatan; sampel periode.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b dan d; catatan keuangan aktual."
      },
      {
        "id": "BAUKSPK_13",
        "no": "13",
        "area": "Pembukuan, perbendaharaan, dan pertanggungjawaban",
        "question": "Apakah penerimaan dan pengeluaran dana yang ditangani BAUKSPK dapat ditelusuri dasar, penerima/penyetor, tujuan, waktu, dan persetujuannya sesuai kewenangan?",
        "evidenceGuide": "Bukti penerimaan/pengeluaran; dokumen permintaan; persetujuan/disposisi; bukti transfer/kas; daftar penerima; sampel transaksi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf d; matriks otorisasi/ketentuan keuangan yang berlaku jika tersedia."
      },
      {
        "id": "BAUKSPK_14",
        "no": "14",
        "area": "Pembukuan, perbendaharaan, dan pertanggungjawaban",
        "question": "Apakah laporan pertanggungjawaban keuangan disusun berdasarkan catatan dan bukti transaksi yang tersedia serta disampaikan kepada pihak yang berwenang?",
        "evidenceGuide": "Laporan pertanggungjawaban; lampiran bukti; rekap transaksi; tanda terima/penyampaian; catatan koreksi/pengembalian berkas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf c; dokumen pelaporan aktual."
      },
      {
        "id": "BAUKSPK_15",
        "no": "15",
        "area": "Pembukuan, perbendaharaan, dan pertanggungjawaban",
        "question": "Apakah koreksi, selisih, atau ketidaklengkapan dalam pencatatan dan pertanggungjawaban keuangan ditelusuri serta ditindaklanjuti?",
        "evidenceGuide": "Catatan selisih/koreksi; permintaan klarifikasi; bukti perbaikan; rekonsiliasi ulang; korespondensi; hasil pemeriksaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b–d; bukti koreksi dan tindak lanjut aktual."
      },
      {
        "id": "BAUKSPK_16",
        "no": "16",
        "area": "Pengadaan, distribusi, dan perlengkapan",
        "question": "Apakah kebutuhan perlengkapan dihimpun dan direncanakan dengan mempertimbangkan usulan unit, kondisi persediaan, prioritas, dan ketersediaan anggaran?",
        "evidenceGuide": "Usulan unit; daftar kebutuhan; catatan stok; analisis prioritas; rencana pengadaan; dokumen anggaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf e; dokumen perencanaan aktual."
      },
      {
        "id": "BAUKSPK_17",
        "no": "17",
        "area": "Pengadaan, distribusi, dan perlengkapan",
        "question": "Apakah proses pengadaan perlengkapan yang difasilitasi atau dilaksanakan BAUKSPK memiliki jejak kebutuhan, proses pemilihan/permintaan, persetujuan, dan hasil pengadaan sesuai kewenangan yang berlaku?",
        "evidenceGuide": "Dokumen kebutuhan; permintaan penawaran/pembelian; pembandingan bila dilakukan; persetujuan pejabat berwenang; pesanan/kontrak; bukti pembayaran/penerimaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf e; ketentuan pengadaan dan otorisasi yang benar-benar berlaku."
      },
      {
        "id": "BAUKSPK_18",
        "no": "18",
        "area": "Pengadaan, distribusi, dan perlengkapan",
        "question": "Apakah barang/perlengkapan yang diterima diperiksa kesesuaian jenis, jumlah, kondisi, dan dokumen penerimaannya sebelum dicatat atau didistribusikan?",
        "evidenceGuide": "Bukti penerimaan; berita acara; faktur/surat jalan; catatan pemeriksaan; dokumentasi kondisi; konfirmasi unit penerima.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf e; bukti penerimaan aktual."
      },
      {
        "id": "BAUKSPK_19",
        "no": "19",
        "area": "Pengadaan, distribusi, dan perlengkapan",
        "question": "Apakah distribusi dan penyimpanan perlengkapan dilakukan secara tertelusur sehingga lokasi, unit/penerima, dan perubahan persediaan dapat diketahui?",
        "evidenceGuide": "Bukti permintaan/penyerahan; kartu stok/daftar persediaan; catatan lokasi; tanda terima; observasi fisik.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf e; catatan distribusi dan penyimpanan aktual."
      },
      {
        "id": "BAUKSPK_20",
        "no": "20",
        "area": "Pengelolaan aset dan kekayaan",
        "question": "Apakah data inventaris kekayaan/aset universitas yang menjadi tanggung jawab BAUKSPK diperbarui berdasarkan bukti perolehan, perubahan lokasi, kondisi, dan status barang?",
        "evidenceGuide": "Daftar inventaris; kartu aset/barang; dokumen perolehan; berita acara mutasi; data lokasi/kondisi; sampel pemeriksaan fisik.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b dan e; catatan inventaris aktual."
      },
      {
        "id": "BAUKSPK_21",
        "no": "21",
        "area": "Pengelolaan aset dan kekayaan",
        "question": "Apakah keberadaan dan kondisi aset/perlengkapan diperiksa secara berkala atau melalui kegiatan pemeriksaan fisik yang dapat dibuktikan?",
        "evidenceGuide": "Berita acara pemeriksaan/stock opname; daftar pembanding; dokumentasi; catatan selisih; konfirmasi unit pengguna.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b dan e; bukti pemeriksaan fisik aktual."
      },
      {
        "id": "BAUKSPK_22",
        "no": "22",
        "area": "Pengelolaan aset dan kekayaan",
        "question": "Apakah perpindahan, peminjaman, pengembalian, atau perubahan status aset dicatat dan didukung persetujuan atau bukti serah terima yang sesuai kewenangan?",
        "evidenceGuide": "Formulir/berita acara mutasi; bukti serah terima; persetujuan/disposisi; catatan peminjaman/pengembalian; pembaruan inventaris.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b dan e; ketentuan aset dan otorisasi yang berlaku."
      },
      {
        "id": "BAUKSPK_23",
        "no": "23",
        "area": "Pengelolaan aset dan kekayaan",
        "question": "Apakah kondisi aset yang rusak, hilang, tidak digunakan, atau memerlukan penanganan khusus diidentifikasi, dilaporkan, dan diteruskan kepada pihak berwenang untuk keputusan lebih lanjut?",
        "evidenceGuide": "Laporan kondisi; dokumentasi; berita acara; laporan kehilangan/kerusakan bila ada; rekomendasi; disposisi/keputusan pejabat berwenang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf b dan e; bukti pelaporan/keputusan aktual."
      },
      {
        "id": "BAUKSPK_24",
        "no": "24",
        "area": "Sarana prasarana dan pemeliharaan",
        "question": "Apakah kebutuhan pemeliharaan sarana prasarana dan pertamanan diidentifikasi berdasarkan kondisi fasilitas, laporan pengguna, dan prioritas kebutuhan universitas?",
        "evidenceGuide": "Daftar kondisi fasilitas; laporan/keluhan pengguna; hasil observasi; rencana pemeliharaan; usulan kebutuhan dan anggaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf f; bukti identifikasi kebutuhan aktual."
      },
      {
        "id": "BAUKSPK_25",
        "no": "25",
        "area": "Sarana prasarana dan pemeliharaan",
        "question": "Apakah permintaan pemeliharaan atau perbaikan fasilitas ditindaklanjuti dan dapat ditelusuri dari penerimaan laporan sampai pelaksanaan pekerjaan?",
        "evidenceGuide": "Logbook/tiket atau catatan permintaan; disposisi; surat tugas; dokumentasi pekerjaan; bukti penggunaan bahan/jasa; konfirmasi pengguna.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf f; rekaman pelaksanaan aktual."
      },
      {
        "id": "BAUKSPK_26",
        "no": "26",
        "area": "Sarana prasarana dan pemeliharaan",
        "question": "Apakah hasil pemeliharaan atau perbaikan dikonfirmasi melalui pemeriksaan kondisi fasilitas atau umpan balik pengguna sebelum pekerjaan dinyatakan selesai?",
        "evidenceGuide": "Catatan pemeriksaan; berita acara bila digunakan; dokumentasi sebelum-sesudah; konfirmasi unit pengguna; catatan pekerjaan ulang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf f; bukti pemeriksaan dan konfirmasi aktual."
      },
      {
        "id": "BAUKSPK_27",
        "no": "27",
        "area": "Sarana prasarana dan pemeliharaan",
        "question": "Apakah kebutuhan pengembangan, rehabilitasi, atau renovasi sarana prasarana dianalisis dan diusulkan dengan mempertimbangkan kondisi, fungsi, risiko, prioritas, dan kemampuan anggaran?",
        "evidenceGuide": "Kajian/identifikasi kebutuhan; dokumentasi kondisi; usulan unit; telaah teknis bila tersedia; prioritas; usulan anggaran; persetujuan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf f; dokumen perencanaan dan keputusan aktual."
      },
      {
        "id": "BAUKSPK_28",
        "no": "28",
        "area": "Jaminan sosial, kesehatan, kesejahteraan, dan K3",
        "question": "Apakah kebutuhan dan rencana pengelolaan jaminan sosial, kesehatan, dan kesejahteraan dosen serta tenaga kependidikan diidentifikasi dan dikoordinasikan sesuai kebijakan serta kewenangan universitas?",
        "evidenceGuide": "Program/kebijakan yang tersedia; identifikasi kebutuhan; data kepesertaan agregat; usulan; bukti koordinasi dengan unit/pihak terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf g; kebijakan SDM/kesejahteraan yang berlaku jika tersedia."
      },
      {
        "id": "BAUKSPK_29",
        "no": "29",
        "area": "Jaminan sosial, kesehatan, kesejahteraan, dan K3",
        "question": "Apakah layanan atau fasilitasi jaminan sosial, kesehatan, dan kesejahteraan yang menjadi tanggung jawab BAUKSPK dilaksanakan dan ditindaklanjuti berdasarkan bukti layanan serta koordinasi yang dapat ditelusuri?",
        "evidenceGuide": "Rekap layanan agregat; bukti pendaftaran/koordinasi; surat/komunikasi dengan penyedia layanan; catatan tindak lanjut; konfirmasi penerima secara proporsional.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf g; bukti pelaksanaan dan kebijakan relevan."
      },
      {
        "id": "BAUKSPK_30",
        "no": "30",
        "area": "Jaminan sosial, kesehatan, kesejahteraan, dan K3",
        "question": "Apakah aspek keamanan, keselamatan dan kesehatan kerja (K3), serta lingkungan yang menjadi lingkup BAUKSPK diidentifikasi dan dikoordinasikan sesuai kondisi serta risiko fasilitas universitas?",
        "evidenceGuide": "Catatan identifikasi risiko; hasil observasi; penugasan/tim bila ada; koordinasi unit terkait; rencana pengendalian; dokumentasi sarana keselamatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf h; ketentuan internal/eksternal relevan setelah diverifikasi."
      },
      {
        "id": "BAUKSPK_31",
        "no": "31",
        "area": "Jaminan sosial, kesehatan, kesejahteraan, dan K3",
        "question": "Apakah laporan kondisi tidak aman, insiden, atau masalah lingkungan ditangani, diteruskan kepada pihak berwenang, dan ditindaklanjuti berdasarkan bukti yang tersedia?",
        "evidenceGuide": "Catatan laporan; dokumentasi kondisi; berita acara; komunikasi/disposisi; tindakan perbaikan; catatan simulasi/sosialisasi bila tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf h; bukti penanganan aktual."
      },
      {
        "id": "BAUKSPK_32",
        "no": "32",
        "area": "Evaluasi, pelaporan, dan peningkatan",
        "question": "Apakah BAUKSPK menghimpun dan menelaah informasi pelaksanaan layanan utama untuk mengenali kendala, keterlambatan, kebutuhan pengguna, atau risiko pengelolaan?",
        "evidenceGuide": "Rekap layanan; laporan realisasi; catatan kendala/keluhan; wawancara; notulen koordinasi; data transaksi/pemeliharaan relevan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45; data dan bukti pelaksanaan fungsi BAUKSPK."
      },
      {
        "id": "BAUKSPK_33",
        "no": "33",
        "area": "Evaluasi, pelaporan, dan peningkatan",
        "question": "Apakah hasil evaluasi, pemeriksaan, arahan pimpinan, atau masukan pengguna ditindaklanjuti dan kemajuannya dapat ditelusuri?",
        "evidenceGuide": "Catatan evaluasi; disposisi/arahan; daftar tindak lanjut; penanggung jawab; bukti penyelesaian; konfirmasi hasil perbaikan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 45; bukti evaluasi dan tindak lanjut aktual."
      },
      {
        "id": "BAUKSPK_34",
        "no": "34",
        "area": "Evaluasi, pelaporan, dan peningkatan",
        "question": "Apakah BAUKSPK menyampaikan informasi atau laporan pelaksanaan fungsi dan kondisi layanan kepada pimpinan melalui mekanisme pelaporan dan koordinasi yang berjalan?",
        "evidenceGuide": "Laporan kegiatan/keuangan/aset/sarpras sesuai lingkup; bahan rapat; surat/email penyampaian; notulen; arahan dan tindak lanjut pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 44 ayat (3) dan Pasal 45; bukti pelaporan dan koordinasi aktual."
      }
    ],
    "guides": [],
    "regulations": [
      {
        "doc": "SOTK UNIMEN 2024 Pasal 44",
        "substance": "Jenis biro universitas, kedudukan pimpinan biro, garis pertanggungjawaban kepada Rektor di bawah koordinasi Wakil Rektor, kemungkinan pembagian bagian/subbagian."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 45 ayat (1)–(3)",
        "substance": "BAUKSPK sebagai unit pelayanan teknis administrasi keuangan dan administrasi umum; koordinasi dengan Wakil Rektor bidang keuangan dan aset."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf a–d",
        "substance": "Perencanaan APB universitas; pembukuan keuangan dan kekayaan; pertanggungjawaban keuangan; perhitungan anggaran dan pengelolaan perbendaharaan."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf e–f",
        "substance": "Perencanaan, pengadaan, distribusi, inventarisasi dan penyimpanan perlengkapan; perencanaan dan perawatan sarana prasarana dan pertamanan."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf g–h",
        "substance": "Pengelolaan jaminan sosial, kesehatan dan kesejahteraan dosen/tendik; sistem keamanan, K3 dan lingkungan."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 45 ayat (4) huruf i",
        "substance": "Struktur, mekanisme, tata kerja, dan rincian tugas BAUKSPK diatur dengan peraturan universitas."
      }
    ],
    "authorityNotes": []
  },
  {
    "id": "BKA",
    "shortName": "BKA",
    "fullName": "Biro Kemahasiswaan dan Alumni",
    "sheetTitle": "Matriks AMI Biro Kemahasiswaan dan Alumni UNIMEN",
    "category": "Biro",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 47",
    "driveId": "1Q1wdxh5LYco1-L3RCHrB_-c5r8Uk1F7UI-abWo7Io1M",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1Q1wdxh5LYco1-L3RCHrB_-c5r8Uk1F7UI-abWo7Io1M/edit?usp=sharing",
    "areas": [
      "A. Tata kelola, perencanaan, dan koordinasi",
      "B. Pembinaan kemahasiswaan dan pengkaderan",
      "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
      "D. Prestasi, PKM, dan PPK Ormawa",
      "E. Alumni dan tracer study",
      "F. Administrasi, pelaporan, dan peningkatan layanan"
    ],
    "items": [
      {
        "id": "BKA_1",
        "no": "1",
        "area": "A. Tata kelola, perencanaan, dan koordinasi",
        "question": "Apakah BKA memiliki rencana kerja tahunan yang memuat program kemahasiswaan, alumni, dan kader sesuai mandat SOTK?",
        "evidenceGuide": "Renja/program kerja; kalender kegiatan; target; dokumen pengesahan atau persetujuan pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a; Standar Kemahasiswaan 2020 bagian C dan E (status keberlakuan perlu dikonfirmasi)."
      },
      {
        "id": "BKA_2",
        "no": "2",
        "area": "A. Tata kelola, perencanaan, dan koordinasi",
        "question": "Apakah program kerja BKA disusun berdasarkan evaluasi pelaksanaan program sebelumnya dan kebutuhan mahasiswa/alumni?",
        "evidenceGuide": "Evaluasi tahun sebelumnya; hasil survei/masukan; notula; analisis kebutuhan; dasar penentuan prioritas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a; Standar Kemahasiswaan 2020 bagian D."
      },
      {
        "id": "BKA_3",
        "no": "3",
        "area": "A. Tata kelola, perencanaan, dan koordinasi",
        "question": "Apakah pembagian tugas personel BKA ditetapkan dan dipahami dalam pelaksanaan layanan kemahasiswaan, alumni, dan kader?",
        "evidenceGuide": "SK/uraian tugas; pembagian tugas; jadwal layanan; bukti koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (2) dan ayat (4)."
      },
      {
        "id": "BKA_4",
        "no": "4",
        "area": "A. Tata kelola, perencanaan, dan koordinasi",
        "question": "Apakah BKA mengoordinasikan pelaksanaan program kemahasiswaan dengan fakultas, program studi, organisasi mahasiswa, dan unit terkait?",
        "evidenceGuide": "Surat koordinasi; undangan; notula; rencana kegiatan bersama; laporan koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (3) dan ayat (4) huruf a."
      },
      {
        "id": "BKA_5",
        "no": "5",
        "area": "A. Tata kelola, perencanaan, dan koordinasi",
        "question": "Apakah pelaksanaan program BKA dipantau dan dievaluasi untuk mengetahui ketercapaian target serta kebutuhan perbaikan?",
        "evidenceGuide": "Instrumen/rekap monitoring; laporan evaluasi; indikator; rekomendasi; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a–c; Standar Kemahasiswaan 2020 bagian D."
      },
      {
        "id": "BKA_6",
        "no": "6",
        "area": "B. Pembinaan kemahasiswaan dan pengkaderan",
        "question": "Apakah BKA merencanakan dan mendukung kegiatan pembinaan mahasiswa tingkat universitas sesuai kebutuhan dan kalender akademik?",
        "evidenceGuide": "Program pembinaan; kalender; proposal; surat tugas; laporan kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (1) dan ayat (4) huruf a."
      },
      {
        "id": "BKA_7",
        "no": "7",
        "area": "B. Pembinaan kemahasiswaan dan pengkaderan",
        "question": "Apakah kegiatan pembinaan mahasiswa baru yang menjadi lingkup BKA dikoordinasikan dengan unit penyelenggara penerimaan/orientasi yang berwenang?",
        "evidenceGuide": "Rencana kegiatan; surat koordinasi; materi; daftar hadir; laporan kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a; Standar Kemahasiswaan 2020 bagian E."
      },
      {
        "id": "BKA_8",
        "no": "8",
        "area": "B. Pembinaan kemahasiswaan dan pengkaderan",
        "question": "Apakah BKA mengelola administrasi, memfasilitasi, dan mengoordinasikan pembinaan organisasi kemahasiswaan tingkat universitas sesuai ketentuan yang berlaku?",
        "evidenceGuide": "Data organisasi; dokumen pengesahan/penugasan; program kerja; administrasi kegiatan; bukti fasilitasi dan koordinasi; laporan kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a; Standar Kemahasiswaan 2020 bagian C angka 9."
      },
      {
        "id": "BKA_9",
        "no": "9",
        "area": "B. Pembinaan kemahasiswaan dan pengkaderan",
        "question": "Apakah BKA mengelola dan mengoordinasikan kegiatan pengkaderan mahasiswa, termasuk koordinasi dengan unsur/unit terkait sesuai garis koordinasi universitas?",
        "evidenceGuide": "Program kaderisasi; surat tugas; undangan; materi; daftar hadir; laporan; dokumentasi koordinasi dengan unsur terkait termasuk IMM.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (1), ayat (3), dan ayat (4) huruf a–c."
      },
      {
        "id": "BKA_10",
        "no": "10",
        "area": "B. Pembinaan kemahasiswaan dan pengkaderan",
        "question": "Apakah kegiatan kemahasiswaan dan pengkaderan didokumentasikan serta dilaporkan secara tertib?",
        "evidenceGuide": "Program kaderisasi; surat tugas; undangan; materi; daftar hadir; laporan; dokumentasi koordinasi dengan unsur terkait termasuk IMM.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf b–c."
      },
      {
        "id": "BKA_11",
        "no": "11",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA mengidentifikasi kebutuhan layanan kemahasiswaan pada bidang penalaran, minat, dan bakat?",
        "evidenceGuide": "Hasil survei/identifikasi kebutuhan; masukan mahasiswa; analisis kebutuhan; rencana tindak lanjut.",
        "regulationRef": "Standar Kemahasiswaan 2020 bagian A angka 5 dan bagian E; status keberlakuan standar perlu dikonfirmasi."
      },
      {
        "id": "BKA_12",
        "no": "12",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA memfasilitasi kegiatan pengembangan penalaran dan kreativitas mahasiswa?",
        "evidenceGuide": "Program; panduan; daftar peserta; laporan; hasil/produk kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf e–f; Standar Kemahasiswaan 2020 bagian A dan E."
      },
      {
        "id": "BKA_13",
        "no": "13",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA memfasilitasi pengembangan minat dan bakat mahasiswa di bidang seni, olahraga, dan kegiatan lainnya?",
        "evidenceGuide": "Program latihan/kegiatan; surat tugas; daftar peserta; dokumentasi; laporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf e; Standar Kemahasiswaan 2020 bagian A angka 5."
      },
      {
        "id": "BKA_14",
        "no": "14",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA mengelola data dan dokumentasi prestasi mahasiswa pada tingkat universitas?",
        "evidenceGuide": "Basis data prestasi; salinan sertifikat; rekap capaian; verifikasi sumber; laporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf e."
      },
      {
        "id": "BKA_15",
        "no": "15",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA mendukung mahasiswa mengikuti kompetisi akademik, seni, olahraga, dan kegiatan lain di tingkat wilayah, nasional, atau internasional?",
        "evidenceGuide": "Informasi kompetisi; surat rekomendasi/tugas; bukti fasilitasi; laporan keikutsertaan dan hasil.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf e."
      },
      {
        "id": "BKA_16",
        "no": "16",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA mengelola administrasi dan fasilitasi layanan beasiswa mahasiswa sesuai ketentuan dan kewenangan yang berlaku?",
        "evidenceGuide": "Pedoman/kriteria beasiswa; pengumuman; berkas administrasi pengajuan; register penerima; bukti verifikasi administratif; berita acara/rekomendasi; keputusan pejabat/tim berwenang; laporan dan evaluasi.",
        "regulationRef": "Standar Kemahasiswaan 2020 bagian A angka 5 dan bagian E; status keberlakuan perlu dikonfirmasi."
      },
      {
        "id": "BKA_17",
        "no": "17",
        "area": "C. Layanan, kesejahteraan, minat-bakat, dan prestasi mahasiswa",
        "question": "Apakah BKA melakukan evaluasi kepuasan mahasiswa terhadap layanan kemahasiswaan yang dikelolanya?",
        "evidenceGuide": "Instrumen survei; hasil rekap; analisis; rekomendasi; bukti tindak lanjut.",
        "regulationRef": "Standar Kemahasiswaan 2020 bagian D dan E; status keberlakuan perlu dikonfirmasi."
      },
      {
        "id": "BKA_18",
        "no": "18",
        "area": "D. Prestasi, PKM, dan PPK Ormawa",
        "question": "Apakah BKA merancang atau mengoordinasikan fasilitasi Program Kreativitas Mahasiswa (PKM) sesuai kalender dan ketentuan program?",
        "evidenceGuide": "Rencana fasilitasi; sosialisasi; panduan; jadwal; dokumentasi; laporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf f."
      },
      {
        "id": "BKA_19",
        "no": "19",
        "area": "D. Prestasi, PKM, dan PPK Ormawa",
        "question": "Apakah BKA menyediakan informasi dan sosialisasi PKM/PPK Ormawa kepada mahasiswa dan organisasi mahasiswa?",
        "evidenceGuide": "Materi sosialisasi; pengumuman; daftar peserta; dokumentasi; kanal informasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf f."
      },
      {
        "id": "BKA_20",
        "no": "20",
        "area": "D. Prestasi, PKM, dan PPK Ormawa",
        "question": "Apakah BKA memfasilitasi koordinasi mahasiswa, pembimbing, fakultas, dan pihak terkait dalam persiapan PKM/PPK Ormawa?",
        "evidenceGuide": "Notula; daftar tim; surat tugas; bukti konsultasi/koordinasi; jadwal.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf f."
      },
      {
        "id": "BKA_21",
        "no": "21",
        "area": "D. Prestasi, PKM, dan PPK Ormawa",
        "question": "Apakah proses pengajuan, pengiriman, dan arsip administrasi PKM/PPK Ormawa yang menjadi tugas BKA dapat ditelusuri?",
        "evidenceGuide": "Daftar usulan; bukti pengiriman; tanda terima; korespondensi; arsip dokumen.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf b, c, dan f."
      },
      {
        "id": "BKA_22",
        "no": "22",
        "area": "D. Prestasi, PKM, dan PPK Ormawa",
        "question": "Apakah BKA mendokumentasikan hasil, capaian, dan evaluasi fasilitasi PKM/PPK Ormawa sebagai dasar perbaikan program?",
        "evidenceGuide": "Rekap pengajuan/pendanaan/luaran; laporan; evaluasi; rekomendasi; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf f."
      },
      {
        "id": "BKA_23",
        "no": "23",
        "area": "E. Alumni dan tracer study",
        "question": "Apakah BKA menyusun rencana dan mengelola pelaksanaan tracer study untuk menelusuri lulusan sesuai mandat SOTK?",
        "evidenceGuide": "Rencana tracer study; jadwal; sasaran responden; instrumen; penugasan pelaksana; mekanisme pengumpulan dan pengolahan data.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf d; Standar Kemahasiswaan 2020 bagian C angka 3, 7, dan 10."
      },
      {
        "id": "BKA_24",
        "no": "24",
        "area": "E. Alumni dan tracer study",
        "question": "Apakah instrumen dan mekanisme tracer study tersedia serta ditinjau sesuai kebutuhan informasi lulusan?",
        "evidenceGuide": "Instrumen; panduan; mekanisme pengumpulan; bukti peninjauan; versi instrumen.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf d; Standar Kemahasiswaan 2020 bagian C angka 7."
      },
      {
        "id": "BKA_25",
        "no": "25",
        "area": "E. Alumni dan tracer study",
        "question": "Apakah BKA melaksanakan pengumpulan, pengelolaan, dan pemutakhiran data alumni secara terstruktur dalam pelaksanaan tracer study?",
        "evidenceGuide": "Basis data alumni; daftar kontak; bukti pembaruan; rekap respons; mekanisme validasi dan pengamanan data.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf d."
      },
      {
        "id": "BKA_26",
        "no": "26",
        "area": "E. Alumni dan tracer study",
        "question": "Apakah hasil tracer study dianalisis dan disajikan dalam laporan yang dapat digunakan oleh pimpinan, fakultas, dan program studi?",
        "evidenceGuide": "Laporan tracer; analisis masa tunggu/pekerjaan/kesesuaian bidang bila tersedia; bukti penyampaian.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf d; Standar Kemahasiswaan 2020 bagian C angka 3 dan 10."
      },
      {
        "id": "BKA_27",
        "no": "27",
        "area": "E. Alumni dan tracer study",
        "question": "Apakah hasil tracer study dimanfaatkan atau direkomendasikan untuk perbaikan layanan mahasiswa dan pengembangan program studi?",
        "evidenceGuide": "Rekomendasi; notula pembahasan; bukti penyampaian; rencana tindak lanjut; respons unit penerima.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf d."
      },
      {
        "id": "BKA_28",
        "no": "28",
        "area": "F. Administrasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah administrasi kegiatan kemahasiswaan, alumni, dan kader dikelola secara tertib, lengkap, dan mudah ditelusuri?",
        "evidenceGuide": "Register kegiatan; arsip surat; proposal; laporan; basis data; daftar dokumen.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf b–c."
      },
      {
        "id": "BKA_29",
        "no": "29",
        "area": "F. Administrasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah BKA menyusun dan menyampaikan laporan kegiatan kemahasiswaan, alumni, dan kader kepada pimpinan sesuai garis koordinasi?",
        "evidenceGuide": "Laporan berkala/tahunan; bukti penyampaian; disposisi/umpan balik; rekap kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (3) dan ayat (4) huruf b–c."
      },
      {
        "id": "BKA_30",
        "no": "30",
        "area": "F. Administrasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah data kemahasiswaan dan alumni yang dikelola BKA dijaga keakuratan, kemutakhiran, keamanan, dan kerahasiaannya?",
        "evidenceGuide": "Daftar sumber data; bukti verifikasi/pembaruan; pengaturan akses; kebijakan privasi; log perubahan jika tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf b–d; prinsip tata kelola data."
      },
      {
        "id": "BKA_31",
        "no": "31",
        "area": "F. Administrasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah masukan, keluhan, atau permohonan layanan kemahasiswaan yang menjadi lingkup BKA dicatat, ditindaklanjuti, atau diteruskan kepada unit berwenang?",
        "evidenceGuide": "Register masukan; bukti penerimaan; disposisi/rujukan; bukti penyelesaian; rekap tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (1) dan ayat (4) huruf b."
      },
      {
        "id": "BKA_32",
        "no": "32",
        "area": "F. Administrasi, pelaporan, dan peningkatan layanan",
        "question": "Apakah BKA menyusun tindak lanjut atas hasil evaluasi program dan layanan serta memantau pelaksanaannya?",
        "evidenceGuide": "Rencana tindak lanjut; PIC; tenggat; bukti pelaksanaan; hasil pemantauan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 47 ayat (4) huruf a–c; Standar Kemahasiswaan 2020 bagian D."
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN — Keterangan",
      "Skor 0 — Tidak ada bukti pelaksanaan.",
      "Skor 1 — Tahap awal; pelaksanaan belum memadai dan bukti sangat terbatas.",
      "Skor 2 — Sebagian terpenuhi; pelaksanaan/bukti belum konsisten atau belum lengkap.",
      "Skor 3 — Terpenuhi; pelaksanaan sesuai kriteria dan bukti memadai.",
      "Skor 4 — Efektif dan meningkat; pelaksanaan terukur, dievaluasi, dan ditingkatkan.",
      "N/A — Tidak berlaku; wajib disertai alasan dan persetujuan auditor.",
      "Sel kosong — Belum dinilai; tidak dihitung dalam rata-rata.",
      "Perhitungan — Rata-rata skor dihitung dari nilai numerik 0–4; N/A dan sel kosong diabaikan."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "Laboratorium",
    "shortName": "Laboratorium",
    "fullName": "Unit Pengelola Laboratorium Terpadu",
    "sheetTitle": "Matriks AMI Laboratorium UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "Konsolidasi Lintas Laboratorium UNIMEN",
    "driveId": "1i13aTTZ_E9X9ZeduvfD8Ma-ODUsWYInOYo6FWuRi4aY",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1i13aTTZ_E9X9ZeduvfD8Ma-ODUsWYInOYo6FWuRi4aY/edit?usp=sharing",
    "areas": [
      "Legalitas dan tata kelola",
      "Koordinasi",
      "Perencanaan dan prioritas",
      "Dokumen dan SOP",
      "Inventaris dan aset",
      "Pemeliharaan",
      "Penggunaan dan layanan",
      "SDM dan kompetensi",
      "Keselamatan dan keamanan",
      "Aksesibilitas dan lingkungan",
      "Evaluasi dan pelaporan",
      "Tindak lanjut",
      "Kondisi ruang dan lingkungan",
      "Ketersediaan dan kelayakan peralatan",
      "Bahan dan perangkat pendukung",
      "SOP operasional dan penggunaan alat",
      "Pemeliharaan dan perbaikan",
      "Keselamatan dan kesiapsiagaan darurat",
      "Kompetensi dan pengarahan pengguna",
      "Keamanan dan pengendalian akses",
      "Pemanfaatan dan dokumentasi kegiatan",
      "Umpan balik dan keluhan pengguna",
      "Limbah dan lingkungan",
      "Aksesibilitas dan akomodasi pengguna",
      "Kalibrasi/verifikasi alat ukur dan alat uji",
      "Perangkat lunak, akun, dan privasi",
      "Perangkat lunak dan keamanan digital",
      "Jaringan dan akses internet"
    ],
    "items": [
      {
        "id": "Laboratorium_1",
        "no": "1",
        "area": "Legalitas dan tata kelola",
        "question": "Apakah unit pengelola laboratorium telah ditetapkan secara formal dengan struktur, pembagian fungsi, uraian tugas, wewenang, dan tanggung jawab yang jelas, termasuk penugasan koordinator masing-masing laboratorium?",
        "evidenceGuide": "SK/ketetapan pembentukan unit; struktur organisasi; SK koordinator laboratorium; uraian tugas dan tanggung jawab; dokumen pembagian kewenangan.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U01"
      },
      {
        "id": "Laboratorium_2",
        "no": "2",
        "area": "Koordinasi",
        "question": "Apakah koordinasi antara unit pengelola dan koordinator masing-masing laboratorium dilaksanakan secara berkala dan terdokumentasi untuk memastikan pengelolaan lintas laboratorium berjalan?",
        "evidenceGuide": "Notulen/rekaman koordinasi; daftar isu dan kebutuhan; pembagian tugas; tindak lanjut keputusan koordinasi.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U02"
      },
      {
        "id": "Laboratorium_3",
        "no": "3",
        "area": "Perencanaan dan prioritas",
        "question": "Apakah unit pengelola menyusun rencana kerja dan prioritas kebutuhan/pengembangan fasilitas empat laboratorium berdasarkan kebutuhan pembelajaran, penelitian dan PkM, kondisi serta pemanfaatan aset, dan tingkat risiko?",
        "evidenceGuide": "Rencana kerja tahunan; analisis kebutuhan; daftar kondisi dan pemanfaatan alat; usulan pengadaan/penggantian/pengembangan; daftar prioritas dan dasar penetapannya.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U03"
      },
      {
        "id": "Laboratorium_4",
        "no": "4",
        "area": "Dokumen dan SOP",
        "question": "Apakah pedoman pengelolaan laboratorium dan daftar induk SOP ditetapkan serta dipantau, dan apakah setiap laboratorium memiliki SOP yang disahkan serta sesuai karakteristik dan risiko kegiatannya?",
        "evidenceGuide": "Pedoman/ketetapan; daftar induk SOP; SOP penggunaan, peminjaman/penggunaan alat, pemeliharaan, keselamatan, dan keadaan darurat; status pengesahan; bukti sosialisasi dan evaluasi.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U04"
      },
      {
        "id": "Laboratorium_5",
        "no": "5",
        "area": "Inventaris dan aset",
        "question": "Apakah inventaris aset laboratorium dikelola secara terpusat dan mutasi, peminjaman, kerusakan, kehilangan, serta penghapusan aset dicatat dan dilaporkan sesuai kewenangan?",
        "evidenceGuide": "Daftar inventaris induk per laboratorium; kartu aset; formulir peminjaman/mutasi; berita acara kerusakan/kehilangan/penghapusan; laporan aset.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U05"
      },
      {
        "id": "Laboratorium_6",
        "no": "6",
        "area": "Pemeliharaan",
        "question": "Apakah jadwal pemeliharaan preventif dan pemeriksaan kondisi sarana/peralatan tersedia serta kerusakan ditangani dan ditindaklanjuti dengan status penyelesaian yang dapat ditelusuri?",
        "evidenceGuide": "Jadwal pemeliharaan; checklist pemeriksaan; log kerusakan; bukti perbaikan; status dan verifikasi penyelesaian.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U06"
      },
      {
        "id": "Laboratorium_7",
        "no": "7",
        "area": "Penggunaan dan layanan",
        "question": "Apakah penggunaan laboratorium diatur melalui jadwal dan mekanisme izin/pencatatan, serta data pemanfaatan untuk pembelajaran, penelitian, dan PkM direkap secara berkala?",
        "evidenceGuide": "Jadwal penggunaan; formulir izin; logbook; rekap pemanfaatan per laboratorium dan per jenis kegiatan.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U07"
      },
      {
        "id": "Laboratorium_8",
        "no": "8",
        "area": "SDM dan kompetensi",
        "question": "Apakah pengelola dan laboran/teknisi (jika tersedia) ditugaskan sesuai kompetensi dan tanggung jawab, serta pengelola, dosen, mahasiswa, dan pengguna memperoleh pengarahan/pelatihan sesuai kebutuhan fasilitas?",
        "evidenceGuide": "SK penugasan; uraian tugas; ijazah/sertifikat/rekam kompetensi; daftar hadir pelatihan; materi pengarahan; instruksi kerja.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U08"
      },
      {
        "id": "Laboratorium_9",
        "no": "9",
        "area": "Keselamatan dan keamanan",
        "question": "Apakah unit pengelola memiliki mekanisme pelaporan insiden dan kondisi tidak aman serta memantau kesiapan sarana keselamatan, keamanan, dan keadaan darurat berdasarkan risiko masing-masing laboratorium?",
        "evidenceGuide": "Prosedur/formulir insiden; catatan insiden dan tindak lanjut; checklist inspeksi K3; daftar sarana keselamatan; laporan pemantauan per laboratorium.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U09"
      },
      {
        "id": "Laboratorium_10",
        "no": "10",
        "area": "Aksesibilitas dan lingkungan",
        "question": "Apakah unit pengelola mengoordinasikan identifikasi hambatan akses dan kebutuhan akomodasi pengguna berkebutuhan khusus pada empat laboratorium serta mendorong tindak lanjut sesuai kondisi fasilitas?",
        "evidenceGuide": "Hasil identifikasi aksesibilitas; masukan/keluhan pengguna; catatan koordinasi; rencana dan bukti tindak lanjut perbaikan.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U10"
      },
      {
        "id": "Laboratorium_11",
        "no": "11",
        "area": "Evaluasi dan pelaporan",
        "question": "Apakah unit pengelola melaksanakan monitoring dan evaluasi pengelolaan laboratorium, menganalisis kepuasan pengguna, serta melaporkan kinerja dan kebutuhan pengembangan kepada pimpinan secara berkala?",
        "evidenceGuide": "Instrumen dan laporan monitoring-evaluasi; hasil survei kepuasan; analisis kebutuhan; laporan kinerja berkala; bukti penyampaian kepada pimpinan.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U11"
      },
      {
        "id": "Laboratorium_12",
        "no": "12",
        "area": "Tindak lanjut",
        "question": "Apakah temuan monitoring, evaluasi, keluhan pengguna, dan audit ditindaklanjuti dengan penanggung jawab, tenggat waktu, serta bukti penyelesaian yang dapat diverifikasi?",
        "evidenceGuide": "Daftar temuan/keluhan; rencana tindak lanjut; penetapan PIC dan tenggat; bukti penyelesaian; hasil verifikasi tindak lanjut.",
        "regulationRef": "",
        "auditLevel": "Unit Pengelola",
        "labUnit": "Lintas laboratorium",
        "itemCode": "U12"
      },
      {
        "id": "Laboratorium_13",
        "no": "13",
        "area": "Kondisi ruang dan lingkungan",
        "question": "Apakah ruang laboratorium memiliki kondisi, kapasitas, tata letak, pencahayaan, ventilasi, kebersihan, dan kondisi lingkungan yang mendukung aktivitas laboratorium secara aman dan efektif, termasuk kondisi akustik apabila relevan?",
        "evidenceGuide": "Observasi ruang dan area kerja; denah/tata letak; data kapasitas; checklist kebersihan; bukti pemeliharaan lingkungan; pengamatan akustik bila relevan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L01"
      },
      {
        "id": "Laboratorium_14",
        "no": "14",
        "area": "Ketersediaan dan kelayakan peralatan",
        "question": "Apakah jumlah dan spesifikasi peralatan utama sesuai dengan kebutuhan capaian pembelajaran dan kegiatan laboratorium, memiliki identitas inventaris, serta berfungsi dan berada dalam kondisi layak/aman digunakan?",
        "evidenceGuide": "Daftar inventaris; RPS/modul praktikum atau kebutuhan kegiatan; label/kode alat; hasil pemeriksaan fungsi; log pengujian alat khusus; penanda alat rusak/tidak layak dan bukti tindak lanjut.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L02"
      },
      {
        "id": "Laboratorium_15",
        "no": "15",
        "area": "Bahan dan perangkat pendukung",
        "question": "Apakah bahan habis pakai, bahan praktikum, dan perangkat pendukung tersedia, dicatat, serta disimpan, diberi label, dipisahkan, dan dipantau kondisinya sesuai karakteristik, risiko, dan masa simpan apabila relevan?",
        "evidenceGuide": "Kartu stok; daftar bahan/perangkat; label dan tata letak penyimpanan; catatan masa simpan/kedaluwarsa; bukti pengadaan dan pemantauan bahan; prosedur penyimpanan bahan khusus bila digunakan. Untuk IPA, periksa juga penyimpanan bahan kimia/biologis berlabel dan pemantauan masa simpan apabila digunakan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L03"
      },
      {
        "id": "Laboratorium_16",
        "no": "16",
        "area": "SOP operasional dan penggunaan alat",
        "question": "Apakah SOP penggunaan laboratorium dan peminjaman/penggunaan alat tersedia, disahkan, mudah diakses, dipahami pengguna, dan diterapkan sehingga aktivitas penggunaan dapat ditelusuri?",
        "evidenceGuide": "SOP yang disahkan; bukti sosialisasi; formulir peminjaman/penggunaan; tata tertib; logbook penggunaan; observasi penerapan prosedur.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L04"
      },
      {
        "id": "Laboratorium_17",
        "no": "17",
        "area": "Pemeliharaan dan perbaikan",
        "question": "Apakah pemeliharaan preventif, pemeriksaan fungsi, dan perbaikan ruang, peralatan, serta perangkat pendukung dilaksanakan sesuai kebutuhan dan dicatat sehingga kondisi fasilitas dapat ditelusuri?",
        "evidenceGuide": "Jadwal pemeliharaan; checklist pemeriksaan; log pemeliharaan/perbaikan; rekaman uji fungsi; catatan gangguan dan penyelesaiannya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L05"
      },
      {
        "id": "Laboratorium_18",
        "no": "18",
        "area": "Keselamatan dan kesiapsiagaan darurat",
        "question": "Apakah prosedur keselamatan dan keadaan darurat disesuaikan dengan potensi bahaya laboratorium, disosialisasikan, dan didukung sarana pengendalian risiko, pertolongan pertama, pencegahan/pemadam kebakaran, tanda bahaya, serta jalur evakuasi yang sesuai?",
        "evidenceGuide": "SOP keselamatan/darurat; identifikasi risiko; checklist sarana keselamatan; APAR/perlengkapan terkait; fasilitas P3K dan cuci tangan bila relevan; rambu bahaya; denah evakuasi; observasi jalur keluar dan pengendalian bahaya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L06"
      },
      {
        "id": "Laboratorium_19",
        "no": "19",
        "area": "Kompetensi dan pengarahan pengguna",
        "question": "Apakah pengguna memperoleh pengarahan atau pelatihan sebelum menggunakan alat, mesin, bahan, atau fasilitas yang memerlukan kompetensi khusus, dan pengoperasian dilakukan oleh pengguna yang telah mendapat instruksi sesuai kebutuhan?",
        "evidenceGuide": "Daftar hadir dan materi pengarahan/pelatihan; instruksi kerja; daftar pengguna berwenang bila ada; bukti kompetensi atau pendampingan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L07"
      },
      {
        "id": "Laboratorium_20",
        "no": "20",
        "area": "Keamanan dan pengendalian akses",
        "question": "Apakah akses ke ruang laboratorium dan penyimpanan alat/bahan dikendalikan sesuai tingkat risiko, kebutuhan operasional, serta tata tertib penggunaan?",
        "evidenceGuide": "Prosedur akses; daftar pemegang kunci/akses; catatan akses atau peminjaman bila tersedia; observasi pengamanan ruang dan penyimpanan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L08"
      },
      {
        "id": "Laboratorium_21",
        "no": "21",
        "area": "Pemanfaatan dan dokumentasi kegiatan",
        "question": "Apakah penggunaan laboratorium dijadwalkan dan dilaksanakan sesuai tujuan akademik, serta kegiatan praktikum/pembelajaran dan, jika relevan, penelitian atau PkM didokumentasikan melalui logbook, catatan peminjaman, pemeriksaan, dan rekaman kegiatan/hasil?",
        "evidenceGuide": "Jadwal dan tata tertib penggunaan; logbook kegiatan; formulir peminjaman; modul/panduan praktikum; laporan/rekaman praktik, pengujian atau pembelajaran bahasa; catatan pemeriksaan dan penggunaan fasilitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L09"
      },
      {
        "id": "Laboratorium_22",
        "no": "22",
        "area": "Umpan balik dan keluhan pengguna",
        "question": "Apakah pengguna dapat menyampaikan keluhan atau masukan terkait fasilitas dan layanan laboratorium, serta tersedia bukti pencatatan, penanganan, dan tindak lanjutnya?",
        "evidenceGuide": "Formulir/saluran keluhan; rekap masukan; catatan penanganan; bukti tindak lanjut dan komunikasi kepada pengguna.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L10"
      },
      {
        "id": "Laboratorium_23",
        "no": "23",
        "area": "Limbah dan lingkungan",
        "question": "Apakah sampah dan limbah kegiatan laboratorium, termasuk limbah B3 apabila dihasilkan, dipilah, disimpan sementara, dan dikelola sesuai karakteristik serta ketentuan yang berlaku?",
        "evidenceGuide": "SOP pemilahan/pengelolaan limbah; catatan pengelolaan atau serah terima; label/wadah penyimpanan; observasi area penyimpanan dan pemilahan. Limbah B3 diverifikasi hanya apabila dihasilkan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L11"
      },
      {
        "id": "Laboratorium_24",
        "no": "24",
        "area": "Aksesibilitas dan akomodasi pengguna",
        "question": "Apakah akses fisik dan penggunaan laboratorium memperhatikan kebutuhan pengguna berkebutuhan khusus, hambatan akses yang teridentifikasi, serta akomodasi yang relevan dengan kondisi fasilitas?",
        "evidenceGuide": "Observasi akses masuk dan ruang aktivitas; identifikasi hambatan; prosedur/rekaman akomodasi; masukan pengguna; catatan perbaikan akses. Butir ini memeriksa kondisi akses fisik pada laboratorium; koordinasi kebijakan lintas laboratorium tetap diperiksa pada Unit Pengelola U10.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "IPA",
        "itemCode": "L12"
      },
      {
        "id": "Laboratorium_25",
        "no": "25",
        "area": "Kondisi ruang dan lingkungan",
        "question": "Apakah ruang laboratorium memiliki kondisi, kapasitas, tata letak, pencahayaan, ventilasi, kebersihan, dan kondisi lingkungan yang mendukung aktivitas laboratorium secara aman dan efektif, termasuk kondisi akustik apabila relevan?",
        "evidenceGuide": "Observasi ruang dan area kerja; denah/tata letak; data kapasitas; checklist kebersihan; bukti pemeliharaan lingkungan; pengamatan akustik bila relevan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L01"
      },
      {
        "id": "Laboratorium_26",
        "no": "26",
        "area": "Ketersediaan dan kelayakan peralatan",
        "question": "Apakah jumlah dan spesifikasi peralatan utama sesuai dengan kebutuhan capaian pembelajaran dan kegiatan laboratorium, memiliki identitas inventaris, serta berfungsi dan berada dalam kondisi layak/aman digunakan?",
        "evidenceGuide": "Daftar inventaris; RPS/modul praktikum atau kebutuhan kegiatan; label/kode alat; hasil pemeriksaan fungsi; log pengujian alat khusus; penanda alat rusak/tidak layak dan bukti tindak lanjut.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L02"
      },
      {
        "id": "Laboratorium_27",
        "no": "27",
        "area": "Bahan dan perangkat pendukung",
        "question": "Apakah bahan habis pakai, bahan praktikum, dan perangkat pendukung tersedia, dicatat, serta disimpan, diberi label, dipisahkan, dan dipantau kondisinya sesuai karakteristik, risiko, dan masa simpan apabila relevan?",
        "evidenceGuide": "Kartu stok; daftar bahan/perangkat; label dan tata letak penyimpanan; catatan masa simpan/kedaluwarsa; bukti pengadaan dan pemantauan bahan; prosedur penyimpanan bahan khusus bila digunakan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L03"
      },
      {
        "id": "Laboratorium_28",
        "no": "28",
        "area": "SOP operasional dan penggunaan alat",
        "question": "Apakah SOP penggunaan laboratorium dan peminjaman/penggunaan alat tersedia, disahkan, mudah diakses, dipahami pengguna, dan diterapkan sehingga aktivitas penggunaan dapat ditelusuri?",
        "evidenceGuide": "SOP yang disahkan; bukti sosialisasi; formulir peminjaman/penggunaan; tata tertib; logbook penggunaan; observasi penerapan prosedur.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L04"
      },
      {
        "id": "Laboratorium_29",
        "no": "29",
        "area": "Pemeliharaan dan perbaikan",
        "question": "Apakah pemeliharaan preventif, pemeriksaan fungsi, dan perbaikan ruang, peralatan, serta perangkat pendukung dilaksanakan sesuai kebutuhan dan dicatat sehingga kondisi fasilitas dapat ditelusuri?",
        "evidenceGuide": "Jadwal pemeliharaan; checklist pemeriksaan; log pemeliharaan/perbaikan; rekaman uji fungsi; catatan gangguan dan penyelesaiannya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L05"
      },
      {
        "id": "Laboratorium_30",
        "no": "30",
        "area": "Keselamatan dan kesiapsiagaan darurat",
        "question": "Apakah prosedur keselamatan dan keadaan darurat disesuaikan dengan potensi bahaya laboratorium, disosialisasikan, dan didukung sarana pengendalian risiko, pertolongan pertama, pencegahan/pemadam kebakaran, tanda bahaya, serta jalur evakuasi yang sesuai?",
        "evidenceGuide": "SOP keselamatan/darurat; identifikasi risiko; checklist sarana keselamatan; APAR/perlengkapan terkait; fasilitas P3K dan cuci tangan bila relevan; rambu bahaya; denah evakuasi; observasi jalur keluar dan pengendalian bahaya. Untuk Teknik Sipil, periksa pengendalian risiko beban berat, bagian bergerak, debu, dan kebisingan sesuai aktivitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L06"
      },
      {
        "id": "Laboratorium_31",
        "no": "31",
        "area": "Kompetensi dan pengarahan pengguna",
        "question": "Apakah pengguna memperoleh pengarahan atau pelatihan sebelum menggunakan alat, mesin, bahan, atau fasilitas yang memerlukan kompetensi khusus, dan pengoperasian dilakukan oleh pengguna yang telah mendapat instruksi sesuai kebutuhan?",
        "evidenceGuide": "Daftar hadir dan materi pengarahan/pelatihan; instruksi kerja; daftar pengguna berwenang bila ada; bukti kompetensi atau pendampingan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L07"
      },
      {
        "id": "Laboratorium_32",
        "no": "32",
        "area": "Keamanan dan pengendalian akses",
        "question": "Apakah akses ke ruang laboratorium dan penyimpanan alat/bahan dikendalikan sesuai tingkat risiko, kebutuhan operasional, serta tata tertib penggunaan?",
        "evidenceGuide": "Prosedur akses; daftar pemegang kunci/akses; catatan akses atau peminjaman bila tersedia; observasi pengamanan ruang dan penyimpanan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L08"
      },
      {
        "id": "Laboratorium_33",
        "no": "33",
        "area": "Pemanfaatan dan dokumentasi kegiatan",
        "question": "Apakah penggunaan laboratorium dijadwalkan dan dilaksanakan sesuai tujuan akademik, serta kegiatan praktikum/pembelajaran dan, jika relevan, penelitian atau PkM didokumentasikan melalui logbook, catatan peminjaman, pemeriksaan, dan rekaman kegiatan/hasil?",
        "evidenceGuide": "Jadwal dan tata tertib penggunaan; logbook kegiatan; formulir peminjaman; modul/panduan praktikum; laporan/rekaman praktik, pengujian atau pembelajaran bahasa; catatan pemeriksaan dan penggunaan fasilitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L09"
      },
      {
        "id": "Laboratorium_34",
        "no": "34",
        "area": "Umpan balik dan keluhan pengguna",
        "question": "Apakah pengguna dapat menyampaikan keluhan atau masukan terkait fasilitas dan layanan laboratorium, serta tersedia bukti pencatatan, penanganan, dan tindak lanjutnya?",
        "evidenceGuide": "Formulir/saluran keluhan; rekap masukan; catatan penanganan; bukti tindak lanjut dan komunikasi kepada pengguna.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L10"
      },
      {
        "id": "Laboratorium_35",
        "no": "35",
        "area": "Limbah dan lingkungan",
        "question": "Apakah sampah dan limbah kegiatan laboratorium, termasuk limbah B3 apabila dihasilkan, dipilah, disimpan sementara, dan dikelola sesuai karakteristik serta ketentuan yang berlaku?",
        "evidenceGuide": "SOP pemilahan/pengelolaan limbah; catatan pengelolaan atau serah terima; label/wadah penyimpanan; observasi area penyimpanan dan pemilahan. Limbah B3 diverifikasi hanya apabila dihasilkan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L11"
      },
      {
        "id": "Laboratorium_36",
        "no": "36",
        "area": "Aksesibilitas dan akomodasi pengguna",
        "question": "Apakah akses fisik dan penggunaan laboratorium memperhatikan kebutuhan pengguna berkebutuhan khusus, hambatan akses yang teridentifikasi, serta akomodasi yang relevan dengan kondisi fasilitas?",
        "evidenceGuide": "Observasi akses masuk dan ruang aktivitas; identifikasi hambatan; prosedur/rekaman akomodasi; masukan pengguna; catatan perbaikan akses. Butir ini memeriksa kondisi akses fisik pada laboratorium; koordinasi kebijakan lintas laboratorium tetap diperiksa pada Unit Pengelola U10.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "L12"
      },
      {
        "id": "Laboratorium_37",
        "no": "37",
        "area": "Kalibrasi/verifikasi alat ukur dan alat uji",
        "question": "Apakah alat ukur dan alat uji yang memerlukan ketertelusuran pengukuran memiliki bukti kalibrasi atau verifikasi sesuai fungsi alat, tujuan penggunaan, dan ketentuan yang relevan?",
        "evidenceGuide": "Daftar alat yang memerlukan kalibrasi/verifikasi; sertifikat atau rekaman kalibrasi/verifikasi; identitas alat; status dan masa berlaku; alasan alat tertentu tidak memerlukan kalibrasi bila relevan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Teknik Sipil",
        "itemCode": "TS01"
      },
      {
        "id": "Laboratorium_38",
        "no": "38",
        "area": "Kondisi ruang dan lingkungan",
        "question": "Apakah ruang laboratorium memiliki kondisi, kapasitas, tata letak, pencahayaan, ventilasi, kebersihan, dan kondisi lingkungan yang mendukung aktivitas laboratorium secara aman dan efektif, termasuk kondisi akustik apabila relevan?",
        "evidenceGuide": "Observasi ruang dan area kerja; denah/tata letak; data kapasitas; checklist kebersihan; bukti pemeliharaan lingkungan; pengamatan akustik bila relevan. Untuk Bahasa, periksa pula kondisi akustik yang mendukung kegiatan menyimak dan berbicara.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L01"
      },
      {
        "id": "Laboratorium_39",
        "no": "39",
        "area": "Ketersediaan dan kelayakan peralatan",
        "question": "Apakah jumlah dan spesifikasi peralatan utama sesuai dengan kebutuhan capaian pembelajaran dan kegiatan laboratorium, memiliki identitas inventaris, serta berfungsi dan berada dalam kondisi layak/aman digunakan?",
        "evidenceGuide": "Daftar inventaris; RPS/modul praktikum atau kebutuhan kegiatan; label/kode alat; hasil pemeriksaan fungsi; log pengujian alat khusus; penanda alat rusak/tidak layak dan bukti tindak lanjut.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L02"
      },
      {
        "id": "Laboratorium_40",
        "no": "40",
        "area": "Bahan dan perangkat pendukung",
        "question": "Apakah bahan habis pakai, bahan praktikum, dan perangkat pendukung tersedia, dicatat, serta disimpan, diberi label, dipisahkan, dan dipantau kondisinya sesuai karakteristik, risiko, dan masa simpan apabila relevan?",
        "evidenceGuide": "Kartu stok; daftar bahan/perangkat; label dan tata letak penyimpanan; catatan masa simpan/kedaluwarsa; bukti pengadaan dan pemantauan bahan; prosedur penyimpanan bahan khusus bila digunakan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L03"
      },
      {
        "id": "Laboratorium_41",
        "no": "41",
        "area": "SOP operasional dan penggunaan alat",
        "question": "Apakah SOP penggunaan laboratorium dan peminjaman/penggunaan alat tersedia, disahkan, mudah diakses, dipahami pengguna, dan diterapkan sehingga aktivitas penggunaan dapat ditelusuri?",
        "evidenceGuide": "SOP yang disahkan; bukti sosialisasi; formulir peminjaman/penggunaan; tata tertib; logbook penggunaan; observasi penerapan prosedur.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L04"
      },
      {
        "id": "Laboratorium_42",
        "no": "42",
        "area": "Pemeliharaan dan perbaikan",
        "question": "Apakah pemeliharaan preventif, pemeriksaan fungsi, dan perbaikan ruang, peralatan, serta perangkat pendukung dilaksanakan sesuai kebutuhan dan dicatat sehingga kondisi fasilitas dapat ditelusuri?",
        "evidenceGuide": "Jadwal pemeliharaan; checklist pemeriksaan; log pemeliharaan/perbaikan; rekaman uji fungsi; catatan gangguan dan penyelesaiannya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L05"
      },
      {
        "id": "Laboratorium_43",
        "no": "43",
        "area": "Keselamatan dan kesiapsiagaan darurat",
        "question": "Apakah prosedur keselamatan dan keadaan darurat disesuaikan dengan potensi bahaya laboratorium, disosialisasikan, dan didukung sarana pengendalian risiko, pertolongan pertama, pencegahan/pemadam kebakaran, tanda bahaya, serta jalur evakuasi yang sesuai?",
        "evidenceGuide": "SOP keselamatan/darurat; identifikasi risiko; checklist sarana keselamatan; APAR/perlengkapan terkait; fasilitas P3K dan cuci tangan bila relevan; rambu bahaya; denah evakuasi; observasi jalur keluar dan pengendalian bahaya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L06"
      },
      {
        "id": "Laboratorium_44",
        "no": "44",
        "area": "Kompetensi dan pengarahan pengguna",
        "question": "Apakah pengguna memperoleh pengarahan atau pelatihan sebelum menggunakan alat, mesin, bahan, atau fasilitas yang memerlukan kompetensi khusus, dan pengoperasian dilakukan oleh pengguna yang telah mendapat instruksi sesuai kebutuhan?",
        "evidenceGuide": "Daftar hadir dan materi pengarahan/pelatihan; instruksi kerja; daftar pengguna berwenang bila ada; bukti kompetensi atau pendampingan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L07"
      },
      {
        "id": "Laboratorium_45",
        "no": "45",
        "area": "Keamanan dan pengendalian akses",
        "question": "Apakah akses ke ruang laboratorium dan penyimpanan alat/bahan dikendalikan sesuai tingkat risiko, kebutuhan operasional, serta tata tertib penggunaan?",
        "evidenceGuide": "Prosedur akses; daftar pemegang kunci/akses; catatan akses atau peminjaman bila tersedia; observasi pengamanan ruang dan penyimpanan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L08"
      },
      {
        "id": "Laboratorium_46",
        "no": "46",
        "area": "Pemanfaatan dan dokumentasi kegiatan",
        "question": "Apakah penggunaan laboratorium dijadwalkan dan dilaksanakan sesuai tujuan akademik, serta kegiatan praktikum/pembelajaran dan, jika relevan, penelitian atau PkM didokumentasikan melalui logbook, catatan peminjaman, pemeriksaan, dan rekaman kegiatan/hasil?",
        "evidenceGuide": "Jadwal dan tata tertib penggunaan; logbook kegiatan; formulir peminjaman; modul/panduan praktikum; laporan/rekaman praktik, pengujian atau pembelajaran bahasa; catatan pemeriksaan dan penggunaan fasilitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L09"
      },
      {
        "id": "Laboratorium_47",
        "no": "47",
        "area": "Umpan balik dan keluhan pengguna",
        "question": "Apakah pengguna dapat menyampaikan keluhan atau masukan terkait fasilitas dan layanan laboratorium, serta tersedia bukti pencatatan, penanganan, dan tindak lanjutnya?",
        "evidenceGuide": "Formulir/saluran keluhan; rekap masukan; catatan penanganan; bukti tindak lanjut dan komunikasi kepada pengguna.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L10"
      },
      {
        "id": "Laboratorium_48",
        "no": "48",
        "area": "Limbah dan lingkungan",
        "question": "Apakah sampah dan limbah kegiatan laboratorium, termasuk limbah B3 apabila dihasilkan, dipilah, disimpan sementara, dan dikelola sesuai karakteristik serta ketentuan yang berlaku?",
        "evidenceGuide": "SOP pemilahan/pengelolaan limbah; catatan pengelolaan atau serah terima; label/wadah penyimpanan; observasi area penyimpanan dan pemilahan. Limbah B3 diverifikasi hanya apabila dihasilkan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L11"
      },
      {
        "id": "Laboratorium_49",
        "no": "49",
        "area": "Aksesibilitas dan akomodasi pengguna",
        "question": "Apakah akses fisik dan penggunaan laboratorium memperhatikan kebutuhan pengguna berkebutuhan khusus, hambatan akses yang teridentifikasi, serta akomodasi yang relevan dengan kondisi fasilitas?",
        "evidenceGuide": "Observasi akses masuk dan ruang aktivitas; identifikasi hambatan; prosedur/rekaman akomodasi; masukan pengguna; catatan perbaikan akses. Butir ini memeriksa kondisi akses fisik pada laboratorium; koordinasi kebijakan lintas laboratorium tetap diperiksa pada Unit Pengelola U10.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "L12"
      },
      {
        "id": "Laboratorium_50",
        "no": "50",
        "area": "Perangkat lunak, akun, dan privasi",
        "question": "Apakah perangkat lunak pembelajaran bahasa tersedia dan berfungsi sesuai kebutuhan, serta akun, rekaman suara, dan data pengguna dikelola dengan prosedur yang menjaga kerahasiaan dan keamanan?",
        "evidenceGuide": "Daftar perangkat lunak; bukti penggunaan dan pengujian fungsi; prosedur pengelolaan akun; pengaturan akses; ketentuan penyimpanan/penggunaan rekaman suara dan data; catatan insiden/tindak lanjut bila ada.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Bahasa",
        "itemCode": "BHS01"
      },
      {
        "id": "Laboratorium_51",
        "no": "51",
        "area": "Kondisi ruang dan lingkungan",
        "question": "Apakah ruang laboratorium memiliki kondisi, kapasitas, tata letak, pencahayaan, ventilasi, kebersihan, dan kondisi lingkungan yang mendukung aktivitas laboratorium secara aman dan efektif, termasuk kondisi akustik apabila relevan?",
        "evidenceGuide": "Observasi ruang dan area kerja; denah/tata letak; data kapasitas; checklist kebersihan; bukti pemeliharaan lingkungan; pengamatan akustik bila relevan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L01"
      },
      {
        "id": "Laboratorium_52",
        "no": "52",
        "area": "Ketersediaan dan kelayakan peralatan",
        "question": "Apakah jumlah dan spesifikasi peralatan utama sesuai dengan kebutuhan capaian pembelajaran dan kegiatan laboratorium, memiliki identitas inventaris, serta berfungsi dan berada dalam kondisi layak/aman digunakan?",
        "evidenceGuide": "Daftar inventaris; RPS/modul praktikum atau kebutuhan kegiatan; label/kode alat; hasil pemeriksaan fungsi; log pengujian alat khusus; penanda alat rusak/tidak layak dan bukti tindak lanjut.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L02"
      },
      {
        "id": "Laboratorium_53",
        "no": "53",
        "area": "Bahan dan perangkat pendukung",
        "question": "Apakah bahan habis pakai, bahan praktikum, dan perangkat pendukung tersedia, dicatat, serta disimpan, diberi label, dipisahkan, dan dipantau kondisinya sesuai karakteristik, risiko, dan masa simpan apabila relevan?",
        "evidenceGuide": "Kartu stok; daftar bahan/perangkat; label dan tata letak penyimpanan; catatan masa simpan/kedaluwarsa; bukti pengadaan dan pemantauan bahan; prosedur penyimpanan bahan khusus bila digunakan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L03"
      },
      {
        "id": "Laboratorium_54",
        "no": "54",
        "area": "SOP operasional dan penggunaan alat",
        "question": "Apakah SOP penggunaan laboratorium dan peminjaman/penggunaan alat tersedia, disahkan, mudah diakses, dipahami pengguna, dan diterapkan sehingga aktivitas penggunaan dapat ditelusuri?",
        "evidenceGuide": "SOP yang disahkan; bukti sosialisasi; formulir peminjaman/penggunaan; tata tertib; logbook penggunaan; observasi penerapan prosedur.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L04"
      },
      {
        "id": "Laboratorium_55",
        "no": "55",
        "area": "Pemeliharaan dan perbaikan",
        "question": "Apakah pemeliharaan preventif, pemeriksaan fungsi, dan perbaikan ruang, peralatan, serta perangkat pendukung dilaksanakan sesuai kebutuhan dan dicatat sehingga kondisi fasilitas dapat ditelusuri?",
        "evidenceGuide": "Jadwal pemeliharaan; checklist pemeriksaan; log pemeliharaan/perbaikan; rekaman uji fungsi; catatan gangguan dan penyelesaiannya.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L05"
      },
      {
        "id": "Laboratorium_56",
        "no": "56",
        "area": "Keselamatan dan kesiapsiagaan darurat",
        "question": "Apakah prosedur keselamatan dan keadaan darurat disesuaikan dengan potensi bahaya laboratorium, disosialisasikan, dan didukung sarana pengendalian risiko, pertolongan pertama, pencegahan/pemadam kebakaran, tanda bahaya, serta jalur evakuasi yang sesuai?",
        "evidenceGuide": "SOP keselamatan/darurat; identifikasi risiko; checklist sarana keselamatan; APAR/perlengkapan terkait; fasilitas P3K dan cuci tangan bila relevan; rambu bahaya; denah evakuasi; observasi jalur keluar dan pengendalian bahaya. Untuk Komputer, periksa juga instalasi listrik, kabel, stopkontak, dan perangkat pelindung.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L06"
      },
      {
        "id": "Laboratorium_57",
        "no": "57",
        "area": "Kompetensi dan pengarahan pengguna",
        "question": "Apakah pengguna memperoleh pengarahan atau pelatihan sebelum menggunakan alat, mesin, bahan, atau fasilitas yang memerlukan kompetensi khusus, dan pengoperasian dilakukan oleh pengguna yang telah mendapat instruksi sesuai kebutuhan?",
        "evidenceGuide": "Daftar hadir dan materi pengarahan/pelatihan; instruksi kerja; daftar pengguna berwenang bila ada; bukti kompetensi atau pendampingan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L07"
      },
      {
        "id": "Laboratorium_58",
        "no": "58",
        "area": "Keamanan dan pengendalian akses",
        "question": "Apakah akses ke ruang laboratorium dan penyimpanan alat/bahan dikendalikan sesuai tingkat risiko, kebutuhan operasional, serta tata tertib penggunaan?",
        "evidenceGuide": "Prosedur akses; daftar pemegang kunci/akses; catatan akses atau peminjaman bila tersedia; observasi pengamanan ruang dan penyimpanan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L08"
      },
      {
        "id": "Laboratorium_59",
        "no": "59",
        "area": "Pemanfaatan dan dokumentasi kegiatan",
        "question": "Apakah penggunaan laboratorium dijadwalkan dan dilaksanakan sesuai tujuan akademik, serta kegiatan praktikum/pembelajaran dan, jika relevan, penelitian atau PkM didokumentasikan melalui logbook, catatan peminjaman, pemeriksaan, dan rekaman kegiatan/hasil?",
        "evidenceGuide": "Jadwal dan tata tertib penggunaan; logbook kegiatan; formulir peminjaman; modul/panduan praktikum; laporan/rekaman praktik, pengujian atau pembelajaran bahasa; catatan pemeriksaan dan penggunaan fasilitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L09"
      },
      {
        "id": "Laboratorium_60",
        "no": "60",
        "area": "Umpan balik dan keluhan pengguna",
        "question": "Apakah pengguna dapat menyampaikan keluhan atau masukan terkait fasilitas dan layanan laboratorium, serta tersedia bukti pencatatan, penanganan, dan tindak lanjutnya?",
        "evidenceGuide": "Formulir/saluran keluhan; rekap masukan; catatan penanganan; bukti tindak lanjut dan komunikasi kepada pengguna.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L10"
      },
      {
        "id": "Laboratorium_61",
        "no": "61",
        "area": "Limbah dan lingkungan",
        "question": "Apakah sampah dan limbah kegiatan laboratorium, termasuk limbah B3 apabila dihasilkan, dipilah, disimpan sementara, dan dikelola sesuai karakteristik serta ketentuan yang berlaku?",
        "evidenceGuide": "SOP pemilahan/pengelolaan limbah; catatan pengelolaan atau serah terima; label/wadah penyimpanan; observasi area penyimpanan dan pemilahan. Limbah B3 diverifikasi hanya apabila dihasilkan.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L11"
      },
      {
        "id": "Laboratorium_62",
        "no": "62",
        "area": "Aksesibilitas dan akomodasi pengguna",
        "question": "Apakah akses fisik dan penggunaan laboratorium memperhatikan kebutuhan pengguna berkebutuhan khusus, hambatan akses yang teridentifikasi, serta akomodasi yang relevan dengan kondisi fasilitas?",
        "evidenceGuide": "Observasi akses masuk dan ruang aktivitas; identifikasi hambatan; prosedur/rekaman akomodasi; masukan pengguna; catatan perbaikan akses. Butir ini memeriksa kondisi akses fisik pada laboratorium; koordinasi kebijakan lintas laboratorium tetap diperiksa pada Unit Pengelola U10.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "L12"
      },
      {
        "id": "Laboratorium_63",
        "no": "63",
        "area": "Perangkat lunak dan keamanan digital",
        "question": "Apakah perangkat lunak yang digunakan memiliki dasar penggunaan/lisensi yang sah serta pembaruan sistem, perlindungan malware, pengelolaan akun, dan pencadangan data dilaksanakan sesuai kewenangan dan ketentuan yang berlaku?",
        "evidenceGuide": "Daftar perangkat lunak dan bukti lisensi/dasar penggunaan; rekaman pembaruan sistem; bukti perlindungan malware; prosedur pengelolaan akun; rekaman pencadangan dan pemulihan sesuai kewenangan pengelola.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "KOM01"
      },
      {
        "id": "Laboratorium_64",
        "no": "64",
        "area": "Jaringan dan akses internet",
        "question": "Apakah koneksi jaringan lokal dan akses internet yang berada dalam pengelolaan laboratorium mendukung kegiatan praktikum, serta gangguan dicatat dan ditindaklanjuti bersama unit yang berwenang?",
        "evidenceGuide": "Dokumentasi jaringan lokal; hasil pemeriksaan konektivitas; jadwal/rekaman pemantauan; catatan gangguan dan tindak lanjut; bukti koordinasi dengan unit pengelola jaringan universitas.",
        "regulationRef": "",
        "auditLevel": "Laboratorium",
        "labUnit": "Komputer",
        "itemCode": "KOM02"
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN MATRIKS AMI LABORATORIUM",
      "1. Instrumen versi konsolidasi memuat 64 butir, turun dari 136 baris pada versi sumber; penggabungan dilakukan pada pernyataan yang beririsan atau berulang.",
      "2. Unit Pengelola dinilai satu kali untuk tata kelola lintas empat laboratorium melalui 12 butir.",
      "3. Kriteria umum laboratorium tetap dinilai terpisah pada IPA, Teknik Sipil, Bahasa, dan Komputer agar bukti, skor, serta temuan setiap laboratorium tidak tercampur.",
      "4. Kriteria umum tiap laboratorium terdiri atas 12 butir. Kriteria khusus hanya ditambahkan jika aspek tersebut tidak tercakup oleh kriteria umum: kalibrasi/verifikasi pada Teknik Sipil; perangkat lunak, akun, dan privasi pada Bahasa; perangkat lunak/lisensi, keamanan digital, serta jaringan pada Komputer.",
      "5. Sejumlah kriteria khusus dari versi sumber telah dilebur ke kriteria umum, misalnya penyimpanan bahan dan limbah IPA, pengujian/perawatan peralatan, pengarahan pengguna, dokumentasi kegiatan, dan pengendalian risiko sesuai karakteristik laboratorium.",
      "6. Isi skor berdasarkan bukti objektif, bukan pernyataan lisan semata.",
      "7. Gunakan N/A hanya bila kriteria benar-benar tidak relevan; tuliskan alasan pada Bukti Aktual/Catatan Auditor.",
      "8. Skala 0–4/N/A merupakan rancangan kerja dan harus diselaraskan dengan Pedoman AMI UNIMEN yang berlaku.",
      "9. Isi uraian temuan, akar masalah, rekomendasi/RTL, PIC, tenggat, dan status berdasarkan hasil audit.",
      "10. Klasifikasi Mayor, Minor, Observasi, atau Tidak Ada Temuan mengikuti Pedoman AMI; kategori tidak ditentukan otomatis dari skor.",
      "11. Batas kewenangan: audit laboratorium tidak otomatis membebankan tanggung jawab jaringan universitas, pengadaan, pembayaran, atau keputusan anggaran kepada koordinator laboratorium.",
      "12. Kalibrasi/verifikasi hanya dinilai untuk alat yang memerlukannya berdasarkan karakteristik, tujuan penggunaan, dan ketentuan teknis yang relevan.",
      "13. Kolom Butir Sumber dan sheet Jejak Konsolidasi menunjukkan asal butir pada versi 0.2. Sheet Peta Kesesuaian tetap memuat rujukan dan kode butir sumber.",
      "14. Draf ini adalah versi 0.3 hasil konsolidasi dan tetap memerlukan telaah/pengesahan sesuai mekanisme universitas."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "LPIP",
    "shortName": "LPIP",
    "fullName": "Lembaga Pengkajian & Pengembangan Ilmu Pengetahuan",
    "sheetTitle": "Matriks AMI LPIP UNIMEN",
    "category": "Lembaga",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 34–35",
    "driveId": "1tfVngXLSjarRM9tezLBjORzIFA5Et21zl0pi4h9KDVw",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1tfVngXLSjarRM9tezLBjORzIFA5Et21zl0pi4h9KDVw/edit?usp=sharing",
    "areas": [
      "Tata Kelola, Perencanaan, dan Pelaporan",
      "Pengembangan Institusi dan Reputasi",
      "Promosi, Pemasaran, dan PMB",
      "Humas, Informasi Publik, Website, dan Media",
      "Pengembangan Brand dan Identitas Institusi",
      "Alumni dan Pemangku Kepentingan",
      "Kemitraan, Koordinasi, dan Tindak Lanjut"
    ],
    "items": [
      {
        "id": "LPIP_1",
        "no": "1",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPIP memiliki rencana kerja tahunan yang diturunkan dari Renstra/Renop dan SOTK universitas.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34–35; IKU Sasaran 9"
      },
      {
        "id": "LPIP_2",
        "no": "2",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Rencana kerja memuat sasaran, indikator, target, jadwal, PIC, dan kebutuhan sumber daya.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "IKU Sasaran 9"
      },
      {
        "id": "LPIP_3",
        "no": "3",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Program kerja mencakup pengembangan institusi, promosi, PMB, humas, reputasi, brand, dan alumni sesuai mandat LPIP.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34–35"
      },
      {
        "id": "LPIP_4",
        "no": "4",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Pelaksanaan program dimonitor dan dievaluasi secara berkala berdasarkan indikator dan target.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35; IKU Sasaran 9"
      },
      {
        "id": "LPIP_5",
        "no": "5",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "LPIP menyusun laporan tahunan kegiatan dan rencana pengembangan lanjutan kepada Rektor melalui Wakil Rektor.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(1)(g)"
      },
      {
        "id": "LPIP_6",
        "no": "6",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Dokumen, data dukung, dan arsip kegiatan dikelola tertib serta mudah ditelusuri.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35; prinsip akuntabilitas"
      },
      {
        "id": "LPIP_7",
        "no": "7",
        "area": "Tata Kelola, Perencanaan, dan Pelaporan",
        "question": "Pembagian tugas internal dan koordinasi dengan Wakil Rektor/unit terkait terdokumentasi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34(2),(7)"
      },
      {
        "id": "LPIP_8",
        "no": "8",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "LPIP menyusun analisis kebutuhan dan peluang pengembangan institusi berdasarkan data internal dan eksternal.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(e)–(f)"
      },
      {
        "id": "LPIP_9",
        "no": "9",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "Rencana pengembangan institusi berfokus pada peningkatan kualitas akademik, fasilitas, dan layanan serta dikoordinasikan dengan unit pemilik program.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(e)"
      },
      {
        "id": "LPIP_10",
        "no": "10",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "LPIP melakukan riset pasar dan analisis kompetitif untuk mengidentifikasi peluang pengembangan/promosi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(f)"
      },
      {
        "id": "LPIP_11",
        "no": "11",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "Hasil riset pasar dan analisis kompetitif digunakan sebagai dasar rekomendasi program.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(f)"
      },
      {
        "id": "LPIP_12",
        "no": "12",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "LPIP menetapkan indikator pemantauan citra, reputasi, eksposur, dan pengakuan institusi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34(1); Pasal 35(a)"
      },
      {
        "id": "LPIP_13",
        "no": "13",
        "area": "Pengembangan Institusi dan Reputasi",
        "question": "Hasil evaluasi pengembangan institusi ditindaklanjuti dalam rencana perbaikan.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(e),(g)"
      },
      {
        "id": "LPIP_14",
        "no": "14",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "LPIP memiliki strategi promosi tahunan yang menetapkan audiens, wilayah, pesan, kanal, jadwal, dan target.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(a)–(b)"
      },
      {
        "id": "LPIP_15",
        "no": "15",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Materi promosi menyajikan informasi program studi, fasilitas, layanan, dan keunggulan secara akurat dan mutakhir.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(b),(j)"
      },
      {
        "id": "LPIP_16",
        "no": "16",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Promosi dilaksanakan melalui kanal yang direncanakan, termasuk media sosial, brosur, seminar, atau kanal relevan lainnya.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(b)"
      },
      {
        "id": "LPIP_17",
        "no": "17",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "LPIP memantau jangkauan, interaksi, prospek calon mahasiswa, dan efektivitas kanal promosi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(b),(f)"
      },
      {
        "id": "LPIP_18",
        "no": "18",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Strategi pemasaran PMB dikoordinasikan dengan BAA-SDM, fakultas, prodi, dan unit terkait.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34(1); Standar Kemahasiswaan"
      },
      {
        "id": "LPIP_19",
        "no": "19",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Alur promosi menuju pendaftaran dan seleksi calon mahasiswa terdokumentasi dan terhubung dengan unit berwenang.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "Standar Kemahasiswaan SPMI"
      },
      {
        "id": "LPIP_20",
        "no": "20",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Data promosi dan PMB dianalisis untuk mengevaluasi target dan memperbaiki strategi periode berikutnya.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "IKU Sasaran 3; SOTK Pasal 35(b),(g)"
      },
      {
        "id": "LPIP_21",
        "no": "21",
        "area": "Promosi, Pemasaran, dan PMB",
        "question": "Tanggung jawab LPIP dalam promosi dibedakan dari kewenangan seleksi, registrasi, dan penetapan mahasiswa baru.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34–35; Standar Kemahasiswaan"
      },
      {
        "id": "LPIP_22",
        "no": "22",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "LPIP memiliki rencana kerja kehumasan dan mekanisme koordinasi komunikasi institusi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(d)"
      },
      {
        "id": "LPIP_23",
        "no": "23",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "Informasi publik melalui kanal resmi diverifikasi, diperbarui, dan konsisten dengan kebijakan universitas.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(d)"
      },
      {
        "id": "LPIP_24",
        "no": "24",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "Pengelolaan konten website dikoordinasikan dengan unit teknis TI dan pemilik informasi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(d); Pasal 37"
      },
      {
        "id": "LPIP_25",
        "no": "25",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "Publikasi berita, kegiatan, capaian, dan informasi resmi universitas terdokumentasi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(d)"
      },
      {
        "id": "LPIP_26",
        "no": "26",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "Komunikasi dengan media massa dilaksanakan melalui mekanisme dan penanggung jawab yang jelas.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(d)"
      },
      {
        "id": "LPIP_27",
        "no": "27",
        "area": "Humas, Informasi Publik, Website, dan Media",
        "question": "Respons publik, pemberitaan, pertanyaan, atau keluhan terkait reputasi dipantau dan dikoordinasikan tindak lanjutnya.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 34(1); Pasal 35(d)"
      },
      {
        "id": "LPIP_28",
        "no": "28",
        "area": "Pengembangan Brand dan Identitas Institusi",
        "question": "LPIP memiliki pedoman/acuan penggunaan identitas atau brand universitas dalam komunikasi dan promosi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(i); Standar Jati Diri"
      },
      {
        "id": "LPIP_29",
        "no": "29",
        "area": "Pengembangan Brand dan Identitas Institusi",
        "question": "Materi komunikasi publik menggunakan identitas, simbol, nama, dan informasi resmi secara konsisten.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "Standar Jati Diri; SOTK Pasal 35(i)"
      },
      {
        "id": "LPIP_30",
        "no": "30",
        "area": "Pengembangan Brand dan Identitas Institusi",
        "question": "Keunggulan dan program akademik yang dikomunikasikan kepada publik didukung data yang dapat diverifikasi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(j)"
      },
      {
        "id": "LPIP_31",
        "no": "31",
        "area": "Pengembangan Brand dan Identitas Institusi",
        "question": "Konsistensi citra universitas pada kanal dan kegiatan promosi dievaluasi dan ditindaklanjuti.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(i)"
      },
      {
        "id": "LPIP_32",
        "no": "32",
        "area": "Alumni dan Pemangku Kepentingan",
        "question": "Program hubungan alumni dikoordinasikan dengan unit pengelola alumni dan tracer study.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(h); Standar Kemahasiswaan"
      },
      {
        "id": "LPIP_33",
        "no": "33",
        "area": "Alumni dan Pemangku Kepentingan",
        "question": "Kegiatan alumni direncanakan untuk memperkuat hubungan jangka panjang dan mendorong kontribusi bagi universitas.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(h)"
      },
      {
        "id": "LPIP_34",
        "no": "34",
        "area": "Alumni dan Pemangku Kepentingan",
        "question": "Data kegiatan dan komunikasi alumni dikelola bersama unit pemilik basis data alumni.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(h)"
      },
      {
        "id": "LPIP_35",
        "no": "35",
        "area": "Alumni dan Pemangku Kepentingan",
        "question": "Masukan dan kontribusi alumni dihimpun serta disampaikan kepada unit terkait sebagai bahan pengembangan institusi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(h)"
      },
      {
        "id": "LPIP_36",
        "no": "36",
        "area": "Kemitraan, Koordinasi, dan Tindak Lanjut",
        "question": "Hubungan/kerja sama yang dibangun LPIP memiliki tujuan relevan dengan pengembangan dan eksposur institusi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(c)"
      },
      {
        "id": "LPIP_37",
        "no": "37",
        "area": "Kemitraan, Koordinasi, dan Tindak Lanjut",
        "question": "Inisiasi dan pelaksanaan kerja sama dikoordinasikan dengan unit pengelola kerja sama untuk mencegah duplikasi kewenangan.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(c); LPB-KUI Pasal 32–33"
      },
      {
        "id": "LPIP_38",
        "no": "38",
        "area": "Kemitraan, Koordinasi, dan Tindak Lanjut",
        "question": "Hasil kerja sama yang dikoordinasikan LPIP dipantau kontribusinya terhadap eksposur atau pengembangan institusi.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "SOTK Pasal 35(c)"
      },
      {
        "id": "LPIP_39",
        "no": "39",
        "area": "Kemitraan, Koordinasi, dan Tindak Lanjut",
        "question": "Temuan evaluasi dan AMI ditindaklanjuti dengan rencana perbaikan, PIC, dan tenggat waktu.",
        "evidenceGuide": "Rencana/laporan, SK/pedoman, data, publikasi, tangkapan layar, notulen, evaluasi, wawancara, atau bukti relevan.",
        "regulationRef": "Siklus PPEPP; pengembangan instrumen AMI"
      }
    ],
    "guides": [],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "LPPM",
    "shortName": "LPPM",
    "fullName": "Lembaga Penelitian dan Pengabdian kepada Masyarakat",
    "sheetTitle": "Matriks AMI LPPM UNIMEN",
    "category": "Lembaga",
    "sotkRef": "Permendiktisaintek 39/2025 & SOTK UNIMEN",
    "driveId": "1cn0oAUBkglCyhNUvm74-AO7oe8lSj-MESCtf9m7DPq4",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1cn0oAUBkglCyhNUvm74-AO7oe8lSj-MESCtf9m7DPq4/edit?usp=sharing",
    "areas": [
      "Tata kelola dan perencanaan",
      "Penelitian - proses",
      "Penelitian - luaran",
      "Penelitian - masukan",
      "PkM - proses",
      "PkM - luaran",
      "PkM - masukan",
      "Pendanaan, sumber daya, dan dukungan",
      "Publikasi, jurnal, dan HKI",
      "Kerja sama dan unit terkait",
      "Data, pelaporan, dan administrasi",
      "Evaluasi dan peningkatan"
    ],
    "items": [
      {
        "id": "LPPM_1",
        "no": "1",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah arah kebijakan dan program penelitian LPPM diturunkan dari misi perguruan tinggi serta memuat strategi, arah kebijakan, program, dan pelaksanaan penelitian?",
        "evidenceGuide": "Renstra universitas/LPPM, RIP/roadmap, program kerja, matriks keterkaitan misi.",
        "regulationRef": "Permendiktisaintek 39/2025 Pasal 52 ayat (2); SOTK UNIMEN Pasal 28–29",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_2",
        "no": "2",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah arah kebijakan dan program PkM diturunkan dari misi perguruan tinggi serta memuat strategi, arah kebijakan, program, dan pelaksanaan PkM?",
        "evidenceGuide": "Renstra/roadmap PkM, program kerja, pemetaan kebutuhan masyarakat/mitra.",
        "regulationRef": "Permendiktisaintek 39/2025 Pasal 58 ayat (2); SOTK UNIMEN Pasal 28–29",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_3",
        "no": "3",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah LPPM memiliki rencana kerja tahunan dan target yang terhubung dengan Renstra/Renop universitas serta IKU yang relevan?",
        "evidenceGuide": "Rencana kerja, RKAT, target, matriks IKU, evaluasi capaian.",
        "regulationRef": "Permendiktisaintek 39/2025 Pasal 52 ayat (2), 58 ayat (2); IKU UNIMEN",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_4",
        "no": "4",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah struktur pelaksana, uraian tugas, penugasan, dan mekanisme koordinasi internal LPPM ditetapkan dan dijalankan?",
        "evidenceGuide": "SK pengelola, uraian tugas, pembagian peran, notulen koordinasi.",
        "regulationRef": "SOTK UNIMEN Pasal 28–29; prinsip tata kelola dalam Pasal 54 ayat (2) dan 60 ayat (2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_5",
        "no": "5",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah pedoman/SOP penelitian dan PkM mencakup perencanaan, pelaksanaan, penilaian, pengawasan, dan pengendalian?",
        "evidenceGuide": "Pedoman/SOP, formulir, alur proses, bukti sosialisasi dan penerapan.",
        "regulationRef": "Permendiktisaintek 39/2025 Pasal 54 ayat (1)–(2) dan Pasal 60 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_6",
        "no": "6",
        "area": "Penelitian - proses",
        "question": "Apakah perencanaan penelitian ditetapkan berdasarkan misi perguruan tinggi dan arah kebijakan/roadmap penelitian?",
        "evidenceGuide": "Roadmap/RIP, rencana tahunan, pemetaan tema, target luaran dan dampak.",
        "regulationRef": "Pasal 52 ayat (2); Pasal 54 ayat (1)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_7",
        "no": "7",
        "area": "Penelitian - proses",
        "question": "Apakah seleksi dan penilaian proposal penelitian dilakukan berdasarkan kriteria yang ditetapkan, terdokumentasi, dan dapat ditelusuri?",
        "evidenceGuide": "Pengumuman, pedoman, rubrik, lembar review, berita acara, hasil seleksi.",
        "regulationRef": "Pasal 54 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_8",
        "no": "8",
        "area": "Penelitian - proses",
        "question": "Apakah pelaksanaan penelitian mengikuti kaidah dan metode ilmiah sesuai otonomi keilmuan dan budaya akademik?",
        "evidenceGuide": "Proposal, metode, catatan kemajuan, laporan, hasil telaah/review.",
        "regulationRef": "Pasal 55 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_9",
        "no": "9",
        "area": "Penelitian - proses",
        "question": "Apakah perguruan tinggi/LPPM menetapkan dan menerapkan kode etik penelitian?",
        "evidenceGuide": "Kode etik, pernyataan integritas, prosedur penanganan dugaan pelanggaran, bukti sosialisasi.",
        "regulationRef": "Pasal 55 ayat (3) huruf a",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_10",
        "no": "10",
        "area": "Penelitian - proses",
        "question": "Apakah pengelolaan dan kepemilikan HKI atas hasil penelitian diatur dan diterapkan sesuai ketentuan?",
        "evidenceGuide": "Kebijakan HKI, perjanjian/kontrak, formulir pengalihan/lisensi, bukti pencatatan.",
        "regulationRef": "Pasal 55 ayat (3) huruf b",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_11",
        "no": "11",
        "area": "Penelitian - proses",
        "question": "Apakah ketentuan kerja sama penelitian ditetapkan, termasuk peran, hak, kewajiban, luaran, dan pengelolaan hasil?",
        "evidenceGuide": "MoU/MoA/IA, kontrak, perjanjian kolaborasi, pembagian peran dan luaran.",
        "regulationRef": "Pasal 55 ayat (3) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_12",
        "no": "12",
        "area": "Penelitian - proses",
        "question": "Apakah persyaratan publikasi hasil penelitian dan ketentuan penulisnya ditetapkan dan disosialisasikan?",
        "evidenceGuide": "Pedoman publikasi, authorship policy, pernyataan kontribusi, bukti sosialisasi.",
        "regulationRef": "Pasal 55 ayat (3) huruf d",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_13",
        "no": "13",
        "area": "Penelitian - proses",
        "question": "Apakah pelaksanaan penelitian melibatkan dosen, peneliti, dan/atau mahasiswa sesuai ketentuan dan kapasitas pembimbingan?",
        "evidenceGuide": "Surat tugas, tim peneliti, daftar mahasiswa, pembimbing, catatan kegiatan.",
        "regulationRef": "Pasal 56 ayat (1)–(4)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_14",
        "no": "14",
        "area": "Penelitian - proses",
        "question": "Untuk penelitian bersama dosen/peneliti/mahasiswa, apakah sistem pengelolaannya mengatur tugas, hak, dan kewajiban para pihak?",
        "evidenceGuide": "Kontrak/lembar kesepakatan, pembagian tugas, hak/kewajiban, kesepakatan luaran.",
        "regulationRef": "Pasal 56 ayat (5)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_15",
        "no": "15",
        "area": "Penelitian - proses",
        "question": "Apakah pengawasan dan pengendalian penelitian mencakup pemantauan kemajuan, penilaian hasil, verifikasi luaran, dan tindak lanjut?",
        "evidenceGuide": "Instrumen monev, laporan kemajuan/akhir, hasil review, berita acara, RTL.",
        "regulationRef": "Pasal 54 ayat (1); SOTK Pasal 28",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_16",
        "no": "16",
        "area": "Penelitian - luaran",
        "question": "Apakah mutu, relevansi, dan kemanfaatan hasil penelitian dievaluasi terhadap misi, visi, dan target dampak perguruan tinggi?",
        "evidenceGuide": "Laporan luaran, penilaian mutu, pemetaan relevansi, analisis manfaat/dampak.",
        "regulationRef": "Pasal 53 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_17",
        "no": "17",
        "area": "Penelitian - luaran",
        "question": "Apakah hasil penelitian disebarluaskan dengan mengutamakan lisensi terbuka atau mekanisme akses masyarakat, khususnya penelitian yang didanai Pemerintah, dengan memperhatikan pengecualian yang diatur?",
        "evidenceGuide": "Repositori, publikasi, lisensi, kebijakan akses, dasar pengecualian untuk hasil rahasia/mengganggu/membahayakan kepentingan umum.",
        "regulationRef": "Pasal 53 ayat (3)–(4)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_18",
        "no": "18",
        "area": "Penelitian - masukan",
        "question": "Apakah dosen/peneliti memperoleh akses memadai terhadap sarana, prasarana, dan pembiayaan penelitian?",
        "evidenceGuide": "Daftar fasilitas, akses laboratorium/perpustakaan/TIK, alokasi dan realisasi dana.",
        "regulationRef": "Pasal 57 ayat (1)–(2) huruf a",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_19",
        "no": "19",
        "area": "Penelitian - masukan",
        "question": "Apakah penugasan dosen dalam penelitian sesuai bobot tugas dan kompetensi, serta didukung program peningkatan kompetensi?",
        "evidenceGuide": "SK/penugasan, beban kerja, rekam kompetensi, pelatihan/pendampingan.",
        "regulationRef": "Pasal 57 ayat (2) huruf b",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_20",
        "no": "20",
        "area": "Penelitian - masukan",
        "question": "Apakah sistem TIK yang andal digunakan untuk mendokumentasikan, mengevaluasi, melaporkan, dan menyebarluaskan proses serta hasil penelitian?",
        "evidenceGuide": "Sistem/database, SOP input, log pembaruan, laporan, repositori, bukti diseminasi.",
        "regulationRef": "Pasal 57 ayat (2) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_21",
        "no": "21",
        "area": "PkM - proses",
        "question": "Apakah perencanaan PkM didasarkan pada misi perguruan tinggi, kebutuhan masyarakat/mitra, dan arah kebijakan PkM?",
        "evidenceGuide": "Roadmap, analisis kebutuhan, profil mitra, rencana program dan target dampak.",
        "regulationRef": "Pasal 58 ayat (2); Pasal 60 ayat (1)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_22",
        "no": "22",
        "area": "PkM - proses",
        "question": "Apakah seleksi dan penilaian proposal PkM dilakukan berdasarkan kriteria yang jelas dan terdokumentasi?",
        "evidenceGuide": "Pedoman, pengumuman, rubrik, lembar review, berita acara seleksi.",
        "regulationRef": "Pasal 60 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_23",
        "no": "23",
        "area": "PkM - proses",
        "question": "Apakah pelaksanaan PkM diarahkan pada penerapan ilmu pengetahuan dan teknologi?",
        "evidenceGuide": "Rencana kegiatan, metode/intervensi, produk/layanan/teknologi, laporan pelaksanaan.",
        "regulationRef": "Pasal 61 ayat (1)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_24",
        "no": "24",
        "area": "PkM - proses",
        "question": "Apakah kode etik PkM ditetapkan dan diterapkan sesuai ketentuan peraturan perundang-undangan?",
        "evidenceGuide": "Kode etik, pernyataan integritas, prosedur pengaduan/penanganan, bukti sosialisasi.",
        "regulationRef": "Pasal 61 ayat (2) huruf a",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_25",
        "no": "25",
        "area": "PkM - proses",
        "question": "Apakah pengelolaan dan kepemilikan HKI atas hasil PkM diatur dan diterapkan?",
        "evidenceGuide": "Kebijakan HKI, kontrak dengan mitra, persetujuan pemanfaatan hasil, bukti pencatatan.",
        "regulationRef": "Pasal 61 ayat (2) huruf b",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_26",
        "no": "26",
        "area": "PkM - proses",
        "question": "Apakah ketentuan kerja sama PkM ditetapkan dan tercantum dalam dokumen kerja sama dengan mitra?",
        "evidenceGuide": "MoU/MoA/IA, kontrak/nota kesepahaman kegiatan, peran dan tanggung jawab mitra.",
        "regulationRef": "Pasal 61 ayat (2) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_27",
        "no": "27",
        "area": "PkM - proses",
        "question": "Apakah persyaratan diseminasi hasil PkM dan ketentuan penulisnya ditetapkan?",
        "evidenceGuide": "Pedoman diseminasi, ketentuan authorship, laporan/publikasi, bukti sosialisasi.",
        "regulationRef": "Pasal 61 ayat (2) huruf d",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_28",
        "no": "28",
        "area": "PkM - proses",
        "question": "Apakah kegiatan PkM dilaksanakan oleh dosen, dosen bersama mahasiswa, dan/atau mahasiswa dengan bimbingan dosen yang memenuhi persyaratan?",
        "evidenceGuide": "Surat tugas, daftar pelaksana, penugasan pembimbing, bukti pembimbingan.",
        "regulationRef": "Pasal 62 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_29",
        "no": "29",
        "area": "PkM - proses",
        "question": "Apakah pengawasan dan pengendalian PkM mencakup pemantauan pelaksanaan, penilaian hasil, masukan mitra, dan tindak lanjut?",
        "evidenceGuide": "Instrumen monev, laporan, umpan balik mitra, berita acara, RTL.",
        "regulationRef": "Pasal 60 ayat (1)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_30",
        "no": "30",
        "area": "PkM - luaran",
        "question": "Apakah mutu, relevansi, dan kemanfaatan hasil PkM dievaluasi berdasarkan misi, visi, dan target dampak perguruan tinggi?",
        "evidenceGuide": "Laporan hasil, evaluasi mitra/penerima manfaat, indikator manfaat/dampak.",
        "regulationRef": "Pasal 59 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_31",
        "no": "31",
        "area": "PkM - luaran",
        "question": "Apakah hasil PkM disebarluaskan dengan memaksimalkan lisensi terbuka atau mekanisme yang dapat diakses masyarakat, terutama kegiatan yang dibiayai Pemerintah?",
        "evidenceGuide": "Repositori, publikasi, modul/produk terbuka, lisensi, bukti diseminasi.",
        "regulationRef": "Pasal 59 ayat (3)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_32",
        "no": "32",
        "area": "PkM - masukan",
        "question": "Apakah pelaksana PkM memperoleh akses memadai terhadap sarana, prasarana, dan pembiayaan?",
        "evidenceGuide": "Daftar fasilitas, dukungan sarana, anggaran, realisasi dan dukungan mitra.",
        "regulationRef": "Pasal 63 ayat (1)–(2) huruf a",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_33",
        "no": "33",
        "area": "PkM - masukan",
        "question": "Apakah penugasan dosen PkM sesuai bobot yang ditetapkan perguruan tinggi dan didukung peningkatan kompetensi?",
        "evidenceGuide": "Surat tugas, pembobotan tugas, rekam kompetensi, pelatihan/pendampingan.",
        "regulationRef": "Pasal 63 ayat (2) huruf b",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_34",
        "no": "34",
        "area": "PkM - masukan",
        "question": "Apakah sistem TIK yang andal digunakan untuk mendokumentasikan, mengevaluasi, melaporkan, dan menyebarluaskan proses serta hasil PkM?",
        "evidenceGuide": "Database/sistem, laporan, log pembaruan, repositori, bukti diseminasi.",
        "regulationRef": "Pasal 63 ayat (2) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_35",
        "no": "35",
        "area": "Pendanaan, sumber daya, dan dukungan",
        "question": "Apakah LPPM mengidentifikasi dan mengusulkan kebutuhan pendanaan penelitian dan PkM secara memadai serta memantau realisasinya?",
        "evidenceGuide": "RKA/RKAT, usulan anggaran, sumber dana, realisasi, laporan pertanggungjawaban.",
        "regulationRef": "Pasal 57 ayat (2) huruf a; Pasal 63 ayat (2) huruf a; IKU",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_36",
        "no": "36",
        "area": "Pendanaan, sumber daya, dan dukungan",
        "question": "Apakah LPPM mengupayakan sumber pendanaan penelitian/PkM eksternal dan mendokumentasikan hasilnya?",
        "evidenceGuide": "Proposal hibah, kontrak, surat dukungan, bukti pendanaan.",
        "regulationRef": "SOTK Pasal 28; IKU UNIMEN",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_37",
        "no": "37",
        "area": "Publikasi, jurnal, dan HKI",
        "question": "Apakah fasilitasi publikasi, pengelolaan jurnal, dan layanan HKI mendukung mutu, relevansi, kemanfaatan, serta diseminasi hasil penelitian/PkM?",
        "evidenceGuide": "Program fasilitasi, daftar publikasi, status jurnal, dokumen HKI, bukti diseminasi.",
        "regulationRef": "Pasal 53, 55, 59, 61; SOTK Pasal 29",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_38",
        "no": "38",
        "area": "Kerja sama dan unit terkait",
        "question": "Apakah kerja sama penelitian dan PkM dilaksanakan sesuai ketentuan kerja sama dan dievaluasi manfaat serta pemenuhan hak/kewajiban para pihak?",
        "evidenceGuide": "MoU/MoA/IA, kontrak, laporan kegiatan, evaluasi mitra.",
        "regulationRef": "Pasal 55 ayat (3) huruf c; Pasal 61 ayat (2) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_39",
        "no": "39",
        "area": "Data, pelaporan, dan administrasi",
        "question": "Apakah data penelitian dan PkM terdokumentasi secara andal, mutakhir, dapat ditelusuri, dievaluasi, dilaporkan, dan disebarluaskan melalui TIK?",
        "evidenceGuide": "Database, arsip digital, laporan, repositori, log pembaruan, bukti diseminasi.",
        "regulationRef": "Pasal 57 ayat (2) huruf c; Pasal 63 ayat (2) huruf c",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_40",
        "no": "40",
        "area": "Evaluasi dan peningkatan",
        "question": "Apakah hasil pemantauan dan evaluasi penelitian/PkM digunakan untuk pengendalian, perbaikan proses, dan peningkatan mutu secara berkelanjutan?",
        "evidenceGuide": "Analisis hasil monev, RTL, bukti koreksi, evaluasi efektivitas, revisi pedoman.",
        "regulationRef": "Pasal 54 ayat (1); Pasal 60 ayat (1); prinsip PPEPP Pasal 68",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_41",
        "no": "41",
        "area": "Evaluasi dan peningkatan",
        "question": "Apakah penilaian audit menggunakan triangulasi sumber data dan sudut pandang yang saling melengkapi?",
        "evidenceGuide": "Dokumen, wawancara, observasi, data sistem, konfirmasi mitra/peneliti.",
        "regulationRef": "Pasal 66 ayat (1)–(2)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      },
      {
        "id": "LPPM_42",
        "no": "42",
        "area": "Evaluasi dan peningkatan",
        "question": "Apakah LPPM menindaklanjuti hasil evaluasi/audit dengan tindakan korektif yang jelas, penanggung jawab, tenggat, dan verifikasi efektivitas?",
        "evidenceGuide": "RTL/CAPA, akar masalah, PIC, tenggat, bukti penyelesaian dan verifikasi.",
        "regulationRef": "Pasal 68 ayat (1)–(4)",
        "internalStandard": "Isi nomor/klausul standar internal yang berlaku"
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN",
      "Dokumen ini adalah Draf Revisi 0.2 untuk validasi, bukan instrumen resmi sebelum ditelaah dan disahkan.",
      "Kolom Standar Internal UNIMEN wajib diisi dengan nomor/klausul standar yang benar-benar telah ditetapkan dan berlaku.",
      "Permendiktisaintek 39/2025 Pasal 52–63 menjadi acuan substansi utama penelitian dan PkM.",
      "Permendiktisaintek 10/2026 mengubah ketentuan tertentu dalam Permendiktisaintek 39/2025; tidak mengubah langsung Pasal 52–63.",
      "Gunakan triangulasi bukti: dokumen/sistem, wawancara, observasi, dan konfirmasi pihak terkait jika relevan.",
      "Target IKU bukan otomatis kriteria ketidaksesuaian. Pastikan target, definisi, periode, dan unit penanggung jawab.",
      "Skor 0–4 adalah alat bantu penilaian internal. Klasifikasi temuan mengikuti pedoman AMI UNIMEN yang disahkan."
    ],
    "regulations": [
      {
        "doc": "Permendiktisaintek 39/2025 Pasal 52",
        "substance": "Standar penelitian terdiri atas standar luaran, proses, dan masukan; implementasi berdasarkan misi perguruan tinggi."
      },
      {
        "doc": "Pasal 53",
        "substance": "Luaran penelitian: mutu, relevansi, kemanfaatan; mendukung misi, visi, target dampak; akses terbuka dengan pengecualian tertentu."
      },
      {
        "doc": "Pasal 54–56",
        "substance": "Proses penelitian: perencanaan, pelaksanaan, penilaian, pengawasan, pengendalian; kaidah ilmiah; kode etik, HKI, kerja sama, publikasi/authorship; pelaksana dan pembagian tugas/hak/kewajiban."
      },
      {
        "doc": "Pasal 57",
        "substance": "Masukan penelitian: akses sarana-prasarana-pembiayaan; penugasan dan kompetensi dosen; TIK untuk dokumentasi, evaluasi, pelaporan, diseminasi."
      },
      {
        "doc": "Pasal 58–59",
        "substance": "Standar PkM terdiri atas luaran, proses, masukan; luaran dinilai dari mutu, relevansi, kemanfaatan, misi/visi/dampak dan akses penyebarluasan."
      },
      {
        "doc": "Pasal 60–62",
        "substance": "Proses PkM: perencanaan, pelaksanaan, penilaian, pengawasan, pengendalian; penerapan IPTEK; kode etik, HKI, kerja sama, diseminasi/authorship; pelaksana dan pembimbingan mahasiswa."
      },
      {
        "doc": "Pasal 63",
        "substance": "Masukan PkM: akses sarana-prasarana-pembiayaan; penugasan dan kompetensi dosen; TIK untuk dokumentasi, evaluasi, pelaporan, diseminasi."
      },
      {
        "doc": "Pasal 65–68",
        "substance": "SPM Dikti bidang akademik/nonakademik; triangulasi; kewajiban SPMI dan siklus PPEPP; evaluasi berkala melalui pemantauan, evaluasi diri, AMI/asesmen."
      },
      {
        "doc": "Permendiktisaintek 10/2026",
        "substance": "Perubahan atas sejumlah ketentuan Permendiktisaintek 39/2025; naskah perubahan tidak mengubah langsung Pasal 52–63 standar penelitian dan PkM."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 28–29; IKU 2024–2028",
        "substance": "Mandat dan indikator kinerja operasional LPPM; dipakai bersama standar nasional dan standar internal yang berlaku."
      }
    ],
    "authorityNotes": []
  },
  {
    "id": "P4",
    "shortName": "P4",
    "fullName": "Pusat Pengembangan Pendidikan dan Pembelajaran",
    "sheetTitle": "Matriks AMI P4 UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 38",
    "driveId": "11zlrMd6gbXZntYvzRU5v4tr9l83eyLyLcDuZuzeIqk0",
    "driveUrl": "https://docs.google.com/spreadsheets/d/11zlrMd6gbXZntYvzRU5v4tr9l83eyLyLcDuZuzeIqk0/edit?usp=sharing",
    "areas": [
      "Tata kelola, organisasi, dan perencanaan",
      "Pengembangan kurikulum dan pendidikan",
      "Pengembangan kompetensi dosen",
      "Program MBKM",
      "Teknologi dan inovasi pembelajaran",
      "Evaluasi, monitoring, dan peningkatan pembelajaran",
      "Pengembangan program, kerja sama, dan dukungan kelembagaan"
    ],
    "items": [
      {
        "id": "P4_1",
        "no": "1",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah kedudukan P4, garis koordinasi, dan pertanggungjawaban Kepala P4 telah ditetapkan serta dilaksanakan sesuai SOTK UNIMEN?",
        "evidenceGuide": "SK Kepala P4; struktur organisasi; dokumen koordinasi; laporan kepada Rektor/Wakil Rektor I.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (1), (3), dan (8)",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_2",
        "no": "2",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah pengangkatan dan pemberhentian pimpinan P4 dilaksanakan sesuai ketentuan dalam SOTK?",
        "evidenceGuide": "SK pengangkatan/pemberhentian; dokumen pertimbangan BPH bila tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (6)",
        "internalStandard": "Perlu ditetapkan berdasarkan standar internal UNIMEN yang relevan dan berlaku."
      },
      {
        "id": "P4_3",
        "no": "3",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah kebutuhan kepala bidang atau personel pendukung P4 diidentifikasi dan ditetapkan sesuai kebutuhan organisasi dan program?",
        "evidenceGuide": "Analisis kebutuhan personel; SK penugasan; uraian tugas; pembagian tanggung jawab.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (4)",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_4",
        "no": "4",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah prosedur, mekanisme, dan tata kerja P4 telah diatur dalam ketentuan universitas dan digunakan sebagai pedoman pelaksanaan tugas?",
        "evidenceGuide": "Peraturan/pedoman/SOP P4; bukti sosialisasi dan penerapan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (7)",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_5",
        "no": "5",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah P4 menyusun rencana kerja dan program pengembangan pendidikan serta pembelajaran berdasarkan tugas dan fungsi yang ditetapkan?",
        "evidenceGuide": "Renja/program kerja; rencana kegiatan; indikator dan target yang telah disahkan bila ada.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (1), (2), dan (9)",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_6",
        "no": "6",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah pelaksanaan program P4 didukung perencanaan kebutuhan sumber daya dan penganggaran serta dipantau realisasinya sesuai mekanisme universitas?",
        "evidenceGuide": "Usulan kebutuhan; RKA; dokumen realisasi; laporan kegiatan. Kewenangan penetapan anggaran tetap pada pejabat berwenang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 36 dan Pasal 38",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_7",
        "no": "7",
        "area": "Pengembangan kurikulum dan pendidikan",
        "question": "Apakah P4 melaksanakan peran pengembangan kurikulum agar selaras dengan standar akademik nasional dan atau internasional serta relevan dengan kebutuhan dan perkembangan ilmu pengetahuan?",
        "evidenceGuide": "Panduan/rekomendasi pengembangan kurikulum; hasil kajian; notula lokakarya; dokumen pendampingan prodi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 1",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum."
      },
      {
        "id": "P4_8",
        "no": "8",
        "area": "Pengembangan kurikulum dan pendidikan",
        "question": "Apakah dukungan P4 terhadap pengembangan atau peninjauan kurikulum dilakukan melalui koordinasi dengan fakultas dan program studi sesuai kewenangan masing-masing?",
        "evidenceGuide": "Undangan/notula koordinasi; catatan telaah; rekomendasi; bukti pendampingan. Penetapan kurikulum mengikuti kewenangan universitas/fakultas/prodi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 1",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_9",
        "no": "9",
        "area": "Pengembangan kurikulum dan pendidikan",
        "question": "Apakah P4 menyediakan layanan bimbingan atau konsultasi pengembangan kurikulum bagi fakultas dan program studi?",
        "evidenceGuide": "Jadwal layanan; permintaan konsultasi; catatan pendampingan; materi/panduan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf e angka 2",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_10",
        "no": "10",
        "area": "Pengembangan kurikulum dan pendidikan",
        "question": "Apakah P4 merancang atau mengembangkan usulan program akademik baru dengan mempertimbangkan kebutuhan pasar kerja, perkembangan ilmu pengetahuan, dan perkembangan global?",
        "evidenceGuide": "Kajian kebutuhan; naskah usulan; analisis relevansi; berita acara pembahasan. P4 tidak otomatis menjadi pemegang kewenangan pembukaan program studi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf c angka 1",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_11",
        "no": "11",
        "area": "Pengembangan kurikulum dan pendidikan",
        "question": "Apakah P4 memfasilitasi pengayaan pengalaman belajar mahasiswa melalui pengembangan program akademik yang relevan dan terkoordinasi dengan unit terkait?",
        "evidenceGuide": "Rancangan program; dokumen koordinasi; laporan pelaksanaan; umpan balik peserta.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf c",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_12",
        "no": "12",
        "area": "Pengembangan kompetensi dosen",
        "question": "Apakah kebutuhan pengembangan profesional dosen di bidang pengajaran diidentifikasi sebagai dasar penyusunan program pelatihan P4?",
        "evidenceGuide": "Analisis kebutuhan pelatihan; hasil survei; masukan fakultas/prodi; rencana pelatihan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_13",
        "no": "13",
        "area": "Pengembangan kompetensi dosen",
        "question": "Apakah P4 menyelenggarakan pelatihan dosen terkait peningkatan kualitas pengajaran, metodologi pembelajaran, dan keterampilan teknis pembelajaran?",
        "evidenceGuide": "Program dan materi pelatihan; undangan; daftar hadir; dokumentasi; laporan kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi."
      },
      {
        "id": "P4_14",
        "no": "14",
        "area": "Pengembangan kompetensi dosen",
        "question": "Apakah P4 memfasilitasi pengembangan kompetensi dosen dalam pemanfaatan teknologi untuk pembelajaran?",
        "evidenceGuide": "Materi pelatihan; panduan; daftar peserta; produk atau praktik pembelajaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 2 dan angka 4",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi. Standar Sarana dan Prasarana Pembelajaran (STD/SPMI-UNIMEN/III/A-007 Rev.02, 7 September 2026), terkait keandalan TIK dan sumber pembelajaran digital."
      },
      {
        "id": "P4_15",
        "no": "15",
        "area": "Pengembangan kompetensi dosen",
        "question": "Apakah pelaksanaan pelatihan dosen dievaluasi untuk mengetahui ketercapaian tujuan dan kebutuhan tindak lanjut?",
        "evidenceGuide": "Instrumen evaluasi; hasil evaluasi; umpan balik peserta; laporan dan rencana tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (2) dan ayat (9) huruf a angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi."
      },
      {
        "id": "P4_16",
        "no": "16",
        "area": "Pengembangan kompetensi dosen",
        "question": "Apakah hasil pelatihan atau pengembangan profesional dosen didokumentasikan dan dimanfaatkan sebagai bahan perbaikan program pengembangan dosen berikutnya?",
        "evidenceGuide": "Rekap peserta; sertifikat bila ada; laporan; dokumentasi tindak lanjut. Penilaian kinerja dosen bukan otomatis kewenangan P4.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (2) dan ayat (9) huruf a angka 2",
        "internalStandard": "Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_17",
        "no": "17",
        "area": "Program MBKM",
        "question": "Apakah P4 menyusun atau mengoordinasikan rancangan pelaksanaan program MBKM sebagai bagian dari kebijakan pengembangan pendidikan UNIMEN?",
        "evidenceGuide": "Dokumen rancangan/program MBKM; pedoman; surat tugas; notula koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (2) dan ayat (9) huruf a angka 3",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_18",
        "no": "18",
        "area": "Program MBKM",
        "question": "Apakah pelaksanaan program MBKM difasilitasi melalui koordinasi dengan fakultas, program studi, dan unit terkait?",
        "evidenceGuide": "Dokumen koordinasi; daftar program/kegiatan; surat tugas; laporan pelaksanaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 3",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_19",
        "no": "19",
        "area": "Program MBKM",
        "question": "Apakah informasi, panduan, atau sosialisasi mengenai program Kampus Berdampak disediakan bagi dosen dan mahasiswa sesuai kebutuhan?",
        "evidenceGuide": "Panduan; materi sosialisasi; pengumuman; daftar hadir; dokumentasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (2) dan ayat (9) huruf a angka 3",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Dosen dan Tenaga Kependidikan (STD/SPMI-UNIMEN/III/A-006 Rev.02, 7 September 2026), khususnya pengembangan profesional berkelanjutan berbasis analisis kesenjangan kompetensi. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_20",
        "no": "20",
        "area": "Program MBKM",
        "question": "Apakah pelaksanaan program Kampus Berdampak  dievaluasi dan hasilnya digunakan sebagai bahan rekomendasi perbaikan program?",
        "evidenceGuide": "Laporan evaluasi; umpan balik; rekomendasi; bukti tindak lanjut. Penilaian akademik mahasiswa tetap pada unit akademik berwenang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (2) serta ayat (9) huruf b",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_21",
        "no": "21",
        "area": "Teknologi dan inovasi pembelajaran",
        "question": "Apakah P4 mengembangkan atau memfasilitasi peningkatan pembelajaran berbasis teknologi, termasuk pembelajaran daring, sesuai kebutuhan pembelajaran universitas?",
        "evidenceGuide": "Program pengembangan; panduan; materi; laporan fasilitasi; dokumentasi penerapan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 4",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Sarana dan Prasarana Pembelajaran (STD/SPMI-UNIMEN/III/A-007 Rev.02, 7 September 2026), terkait keandalan TIK dan sumber pembelajaran digital."
      },
      {
        "id": "P4_22",
        "no": "22",
        "area": "Teknologi dan inovasi pembelajaran",
        "question": "Apakah kebutuhan infrastruktur pembelajaran digital diidentifikasi dan dikoordinasikan dengan unit yang memiliki kewenangan teknis?",
        "evidenceGuide": "Analisis kebutuhan; rekomendasi teknis; notula koordinasi dengan PTI & PDPT/unit terkait. Pengelolaan teknis infrastruktur bukan otomatis tanggung jawab P4.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 4",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Sarana dan Prasarana Pembelajaran (STD/SPMI-UNIMEN/III/A-007 Rev.02, 7 September 2026), terkait keandalan TIK dan sumber pembelajaran digital."
      },
      {
        "id": "P4_23",
        "no": "23",
        "area": "Teknologi dan inovasi pembelajaran",
        "question": "Apakah P4 mendorong atau memfasilitasi penerapan pembelajaran daring, blended learning, dan pembelajaran berbasis aplikasi atau perangkat lunak?",
        "evidenceGuide": "Panduan/model pembelajaran; kegiatan pendampingan; contoh implementasi; laporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf d angka 1",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Sarana dan Prasarana Pembelajaran (STD/SPMI-UNIMEN/III/A-007 Rev.02, 7 September 2026), terkait keandalan TIK dan sumber pembelajaran digital."
      },
      {
        "id": "P4_24",
        "no": "24",
        "area": "Teknologi dan inovasi pembelajaran",
        "question": "Apakah P4 mengembangkan atau menyebarluaskan metode pengajaran inovatif dan berbasis riset untuk meningkatkan efektivitas pembelajaran?",
        "evidenceGuide": "Hasil kajian; model/metode; modul; publikasi; diseminasi; laporan uji coba.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf a angka 5 dan huruf d",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan."
      },
      {
        "id": "P4_25",
        "no": "25",
        "area": "Teknologi dan inovasi pembelajaran",
        "question": "Apakah P4 melaksanakan riset dan pengembangan di bidang pendidikan untuk mendukung perbaikan metode pengajaran dan pembelajaran?",
        "evidenceGuide": "Agenda riset; proposal/laporan; hasil kajian; produk pengembangan; dokumentasi diseminasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (5) dan ayat (9) huruf d angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan."
      },
      {
        "id": "P4_26",
        "no": "26",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah P4 melaksanakan evaluasi terhadap kualitas pembelajaran dan pengajaran di program studi sesuai mekanisme dan pembagian kewenangan universitas?",
        "evidenceGuide": "Instrumen evaluasi; jadwal; data/rekap; laporan. Dibedakan dari audit mutu internal yang menjadi ranah LPM.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf b angka 1",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_27",
        "no": "27",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah P4 mengevaluasi efektivitas kurikulum yang diterapkan di program studi dan menyampaikan hasilnya kepada unit terkait?",
        "evidenceGuide": "Hasil kajian/evaluasi kurikulum; laporan; rekomendasi; bukti penyampaian.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf b angka 1",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_28",
        "no": "28",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah P4 menyusun mekanisme atau prosedur monitoring implementasi kurikulum dan metode pengajaran di fakultas?",
        "evidenceGuide": "Pedoman/prosedur; instrumen; jadwal; bukti sosialisasi dan pelaksanaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf b angka 3",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum. Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_29",
        "no": "29",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah hasil evaluasi pembelajaran dan pengajaran disusun dalam laporan yang memuat temuan atau area perbaikan serta rekomendasi?",
        "evidenceGuide": "Laporan evaluasi; analisis; rekomendasi; bukti penyampaian kepada pimpinan/unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf b angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_30",
        "no": "30",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah rekomendasi hasil evaluasi pembelajaran ditindaklanjuti atau dikoordinasikan dengan fakultas dan program studi, serta kemajuannya dipantau?",
        "evidenceGuide": "Rencana tindak lanjut; notula koordinasi; bukti pelaksanaan; laporan pemantauan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf b angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan. Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_31",
        "no": "31",
        "area": "Evaluasi, monitoring, dan peningkatan pembelajaran",
        "question": "Apakah P4 menyediakan masukan atau dukungan pengembangan pembelajaran untuk membantu peningkatan kualitas layanan pendidikan bagi mahasiswa?",
        "evidenceGuide": "Panduan/layanan; catatan konsultasi; rekomendasi; umpan balik mahasiswa/unit.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf e angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan."
      },
      {
        "id": "P4_32",
        "no": "32",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah P4 menjalin atau memfasilitasi kerja sama dengan perguruan tinggi, industri, dan institusi lain untuk mendukung pengembangan kurikulum dan pengalaman belajar mahasiswa?",
        "evidenceGuide": "Dokumen kerja sama; rencana kegiatan; notula; laporan implementasi; bukti manfaat.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf c angka 2",
        "internalStandard": "Standar Isi Pembelajaran (STD/SPMI-UNIMEN/III/A-005 Rev.02, 7 September 2026), terutama pernyataan isi tentang kurikulum dan review kurikulum."
      },
      {
        "id": "P4_33",
        "no": "33",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah kerja sama yang difasilitasi P4 ditindaklanjuti dalam bentuk kegiatan yang relevan dengan pengembangan pendidikan dan pembelajaran?",
        "evidenceGuide": "Rencana tindak lanjut; kegiatan bersama; laporan; produk/hasil kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (9) huruf c angka 2",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan."
      },
      {
        "id": "P4_34",
        "no": "34",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah pembentukan atau pengembangan pusat studi/unit terkait untuk mendukung pendidikan dan pembelajaran didasarkan pada kebutuhan dan ketentuan universitas?",
        "evidenceGuide": "Kajian kebutuhan; usulan pembentukan; SK/ketetapan bila dibentuk; struktur dan program kerja.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (5)",
        "internalStandard": "Standar Proses Pembelajaran (STD/SPMI-UNIMEN/III/A-002 Rev.02, 7 September 2026), terutama perencanaan, pelaksanaan, evaluasi proses pembelajaran dan strategi peningkatan."
      },
      {
        "id": "P4_35",
        "no": "35",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah kegiatan pusat studi atau unit terkait yang berada dalam koordinasi P4 dipantau dan didokumentasikan sesuai tujuan pembentukannya?",
        "evidenceGuide": "Program kerja; laporan kegiatan; dokumentasi; hasil riset/pengembangan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (5)",
        "internalStandard": "Perlu ditetapkan berdasarkan standar internal UNIMEN yang relevan dan berlaku."
      },
      {
        "id": "P4_36",
        "no": "36",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah P4 menyusun laporan pelaksanaan program dan menyampaikan pertanggungjawaban kepada pimpinan sesuai garis koordinasi yang ditetapkan?",
        "evidenceGuide": "Laporan berkala/tahunan; laporan kegiatan; bukti penyampaian kepada Rektor/Wakil Rektor I.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 38 ayat (3) dan (8); Pasal 36",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      },
      {
        "id": "P4_37",
        "no": "37",
        "area": "Pengembangan program, kerja sama, dan dukungan kelembagaan",
        "question": "Apakah administrasi, arsip program, dokumentasi kegiatan, dan hasil pengembangan pendidikan P4 dikelola secara tertib dan dapat ditelusuri?",
        "evidenceGuide": "Daftar arsip; dokumen program; laporan; basis data kegiatan; dokumentasi produk.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 38; Pasal 36 dan Pasal 38",
        "internalStandard": "Standar Pengelolaan Pendidikan (STD/SPMI-UNIMEN/III/A-004 Rev.02, 7 September 2026), terkait perencanaan, pengendalian, evaluasi diri, AMI, dan tindak lanjut."
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN",
      "1. Instrumen terdiri atas 30 butir dalam 6 area audit.",
      "2. Auditor mengisi skor pada kolom G, fakta/bukti aktual, kesimpulan/temuan, dan rekomendasi/RTL.",
      "3. Skor 0 = Tidak ada bukti; 1 = Tahap awal; 2 = Sebagian terpenuhi; 3 = Terpenuhi; 4 = Efektif dan meningkat.",
      "4. N/A hanya digunakan jika butir benar-benar tidak berlaku; alasan dicatat dan disetujui auditor.",
      "5. Sel kosong dan N/A diabaikan dalam perhitungan rata-rata pada sheet Ringkasan.",
      "6. Bukti dapat berupa SK, surat, disposisi, register, dokumen layanan, rekaman sistem, laporan, korespondensi, notulensi, wawancara, observasi, dan konfirmasi."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "PBK-PKA",
    "shortName": "PBK-PKA",
    "fullName": "Pusat Bimbingan Konseling & Pengembangan Karier Alumni",
    "sheetTitle": "Matriks AMI PBK-PKA UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 40",
    "driveId": "1PFZNsVeUj2KXEq-YzTgBcyry866H-8oq0Omkp3xhiJY",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1PFZNsVeUj2KXEq-YzTgBcyry866H-8oq0Omkp3xhiJY/edit?usp=sharing",
    "areas": [
      "Tata kelola, organisasi, dan perencanaan",
      "Layanan bimbingan dan konseling mahasiswa",
      "Program pengembangan karier mahasiswa",
      "Jaringan dan pengelolaan hubungan alumni",
      "Pengelolaan peluang karier dan kemitraan dunia kerja",
      "Administrasi, data, pelaporan, dan peningkatan layanan"
    ],
    "items": [
      {
        "id": "PBK-PKA_1",
        "no": "1",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah kedudukan PBK & PKA, garis koordinasi, dan mandat unit telah dituangkan dalam dokumen organisasi yang berlaku serta menjadi dasar pelaksanaan program?",
        "evidenceGuide": "SOTK; SK pengangkatan; bagan organisasi; uraian tugas; dokumen penetapan/koordinasi",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1), (4), dan (9)"
      },
      {
        "id": "PBK-PKA_2",
        "no": "2",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah pembagian tanggung jawab operasional untuk layanan konseling, pengembangan karier, pengelolaan alumni, serta administrasi ditetapkan secara tertulis dan sesuai kebutuhan unit?",
        "evidenceGuide": "SK penugasan; uraian tugas; pembagian kerja; alur koordinasi; notulen penetapan tugas",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (5), (7), dan (10) huruf e angka 3"
      },
      {
        "id": "PBK-PKA_3",
        "no": "3",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah PBK & PKA menyusun rencana kerja dan program tahunan yang mencakup layanan konseling, pengembangan karier, peluang kerja, dan hubungan alumni?",
        "evidenceGuide": "Renja; program kerja; jadwal; indikator; persetujuan/koordinasi pimpinan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1)–(3), (10)"
      },
      {
        "id": "PBK-PKA_4",
        "no": "4",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah kebutuhan SDM, kompetensi petugas, fasilitas, dan anggaran untuk menjalankan program PBK & PKA diidentifikasi serta diusulkan melalui mekanisme universitas?",
        "evidenceGuide": "Analisis kebutuhan; usulan anggaran; daftar fasilitas; inventaris; usulan/pemenuhan SDM; rencana pemenuhan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 ayat (1)–(2) dan Pasal 40"
      },
      {
        "id": "PBK-PKA_5",
        "no": "5",
        "area": "Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah koordinasi PBK & PKA dengan Wakil Rektor III dan unit terkait dilaksanakan secara terencana dan terdokumentasi?",
        "evidenceGuide": "Notulen rapat; surat tugas; korespondensi; rencana tindak lanjut",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (4), (9)"
      },
      {
        "id": "PBK-PKA_6",
        "no": "6",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah mahasiswa memperoleh informasi yang jelas mengenai cara mengakses layanan konseling pribadi, akademik, dan sosial PBK & PKA?",
        "evidenceGuide": "Informasi layanan; kanal pendaftaran; jadwal/kontak; alur akses; bukti sosialisasi",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1)–(2) dan ayat (10) huruf a angka 1 dan 3"
      },
      {
        "id": "PBK-PKA_7",
        "no": "7",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah setiap permohonan layanan konseling dicatat dan ditindaklanjuti melalui prosedur yang membatasi akses terhadap informasi pribadi mahasiswa?",
        "evidenceGuide": "Prosedur penerimaan; register layanan dengan identitas disamarkan saat audit; pengaturan hak akses; bukti tindak lanjut yang dianonimkan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (2); kebijakan perlindungan data/kerahasiaan yang berlaku"
      },
      {
        "id": "PBK-PKA_8",
        "no": "8",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah layanan konseling pribadi dan sosial diberikan sesuai kebutuhan mahasiswa serta batas kompetensi dan ruang lingkup layanan PBK & PKA?",
        "evidenceGuide": "Rekap jenis layanan secara agregat; catatan proses yang dianonimkan; umpan balik pengguna; prosedur rujukan bila diperlukan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1)–(2) dan ayat (10) huruf a angka 1"
      },
      {
        "id": "PBK-PKA_9",
        "no": "9",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah layanan bimbingan akademik PBK & PKA membantu mahasiswa menangani kesulitan belajar, pemilihan mata kuliah, dan pengelolaan waktu melalui koordinasi dengan PA/prodi bila diperlukan?",
        "evidenceGuide": "Panduan; catatan konsultasi yang dianonimkan; materi bimbingan; bukti rujukan/koordinasi dengan PA atau prodi",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf a angka 3"
      },
      {
        "id": "PBK-PKA_10",
        "no": "10",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah konseling karier mencakup dukungan perencanaan karier dan persiapan memasuki dunia profesional, termasuk penyusunan CV, wawancara kerja, atau pengembangan soft skills sesuai kebutuhan mahasiswa?",
        "evidenceGuide": "Materi/panduan CV; simulasi atau materi wawancara; kegiatan soft skills; catatan layanan yang dianonimkan; umpan balik",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (2) dan ayat (10) huruf a angka 2"
      },
      {
        "id": "PBK-PKA_11",
        "no": "11",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah petugas yang memberikan layanan konseling ditugaskan secara resmi dan memiliki kompetensi yang sesuai dengan jenis layanan yang dilaksanakan?",
        "evidenceGuide": "SK penugasan; riwayat pendidikan/pelatihan; sertifikat relevan bila ada; uraian tugas; bukti pengembangan kapasitas",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (5) dan (7); kebijakan SDM universitas yang berlaku"
      },
      {
        "id": "PBK-PKA_12",
        "no": "12",
        "area": "Layanan bimbingan dan konseling mahasiswa",
        "question": "Apakah tersedia prosedur rujukan kepada pihak atau tenaga profesional yang berwenang apabila kebutuhan mahasiswa melampaui kompetensi atau kapasitas layanan PBK & PKA?",
        "evidenceGuide": "Prosedur rujukan; daftar jejaring/mitra rujukan; bukti koordinasi yang dianonimkan; informasi persetujuan/komunikasi rujukan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1)–(2); kebijakan internal terkait"
      },
      {
        "id": "PBK-PKA_13",
        "no": "13",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah program pengembangan karier disusun berdasarkan identifikasi kebutuhan mahasiswa dan informasi perkembangan dunia kerja yang relevan?",
        "evidenceGuide": "Analisis kebutuhan; sumber informasi dunia kerja; rancangan program; jadwal; indikator program",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf b angka 1"
      },
      {
        "id": "PBK-PKA_14",
        "no": "14",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah program pengembangan karier dilaksanakan untuk meningkatkan keterampilan dan kompetensi kesiapan kerja mahasiswa?",
        "evidenceGuide": "Materi/modul; daftar peserta; dokumentasi pelaksanaan; hasil evaluasi atau umpan balik peserta",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf b angka 1 dan 3"
      },
      {
        "id": "PBK-PKA_15",
        "no": "15",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah PBK & PKA menghimpun dan memfasilitasi akses mahasiswa terhadap peluang magang atau kerja praktik melalui prosedur yang jelas?",
        "evidenceGuide": "Daftar peluang; sumber informasi; prosedur pendaftaran/seleksi bila dikelola unit; rekap mahasiswa yang difasilitasi; koordinasi dengan prodi",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf b angka 2"
      },
      {
        "id": "PBK-PKA_16",
        "no": "16",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah seminar, pelatihan, atau workshop karier dan pengembangan profesional yang direncanakan telah dilaksanakan dan didokumentasikan?",
        "evidenceGuide": "TOR; jadwal; materi; daftar hadir; dokumentasi; laporan pelaksanaan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf b angka 3"
      },
      {
        "id": "PBK-PKA_17",
        "no": "17",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah PBK & PKA melibatkan alumni, praktisi, atau mitra sebagai narasumber/mentor dalam kegiatan karier apabila relevan dengan tujuan program?",
        "evidenceGuide": "Undangan/surat tugas; profil narasumber/mentor; materi; daftar hadir; dokumentasi kegiatan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (3), (6), dan ayat (10) huruf b"
      },
      {
        "id": "PBK-PKA_18",
        "no": "18",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah efektivitas program pengembangan karier dievaluasi menggunakan data partisipasi dan umpan balik peserta, serta menghasilkan rekomendasi perbaikan?",
        "evidenceGuide": "Rekap partisipasi; instrumen dan hasil umpan balik; analisis evaluasi; rekomendasi perbaikan program",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 ayat (2) huruf b; Pasal 40 ayat (10) huruf b"
      },
      {
        "id": "PBK-PKA_19",
        "no": "19",
        "area": "Program pengembangan karier mahasiswa",
        "question": "Apakah koordinasi dengan program studi/fakultas dilakukan untuk mengidentifikasi kebutuhan karier yang relevan dengan bidang studi dan menyelaraskan fasilitasi yang diberikan PBK & PKA?",
        "evidenceGuide": "Notulen/korespondensi; hasil identifikasi kebutuhan; agenda kolaborasi; bukti tindak lanjut dengan prodi/fakultas",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (6) dan (9)"
      },
      {
        "id": "PBK-PKA_20",
        "no": "20",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah PBK & PKA memiliki mekanisme komunikasi dan pemeliharaan jejaring alumni yang dapat diakses sesuai ketentuan universitas?",
        "evidenceGuide": "Strategi/kanal komunikasi; prosedur pengelolaan jejaring; dokumentasi komunikasi/kegiatan; pengelola kanal",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (1), (3), dan ayat (10) huruf c angka 1"
      },
      {
        "id": "PBK-PKA_21",
        "no": "21",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah basis data alumni memuat informasi yang diperlukan untuk komunikasi, pelacakan alumni, dan fasilitasi hubungan alumni sesuai tujuan pengumpulan data?",
        "evidenceGuide": "Struktur basis data; elemen data; formulir pembaruan; rekap cakupan data; tujuan penggunaan data",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf c angka 1"
      },
      {
        "id": "PBK-PKA_22",
        "no": "22",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah pembaruan dan pemanfaatan basis data alumni dilakukan dengan prosedur validasi, pengaturan hak akses, dan perlindungan data yang berlaku?",
        "evidenceGuide": "Log pembaruan; prosedur validasi; daftar hak akses; kebijakan privasi/retensi; koordinasi dengan pengelola sistem bila ada",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf c angka 1; kebijakan perlindungan data yang berlaku"
      },
      {
        "id": "PBK-PKA_23",
        "no": "23",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah kegiatan yang melibatkan alumni, seperti reuni, seminar karier, atau mentoring, direncanakan dan dilaksanakan sesuai kebutuhan serta kapasitas unit?",
        "evidenceGuide": "Program/jadwal; undangan; daftar hadir; dokumentasi; laporan kegiatan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (3) dan ayat (10) huruf c angka 2"
      },
      {
        "id": "PBK-PKA_24",
        "no": "24",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah tersedia kanal atau platform yang dikelola atau difasilitasi PBK & PKA untuk berbagi pengalaman, informasi peluang kerja, dan kontribusi alumni?",
        "evidenceGuide": "Kanal/platform; penanggung jawab; panduan/moderasi; contoh informasi yang dipublikasikan; dokumentasi aktivitas",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (3) dan ayat (10) huruf c angka 3"
      },
      {
        "id": "PBK-PKA_25",
        "no": "25",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah PBK & PKA mengembangkan bentuk kemitraan atau kolaborasi dengan alumni untuk mendukung kegiatan universitas sesuai kebutuhan dan kesepakatan para pihak?",
        "evidenceGuide": "Program kolaborasi; korespondensi/kesepakatan; dokumentasi kontribusi jejaring, ide, pengalaman, atau dukungan alumni",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf c angka 4"
      },
      {
        "id": "PBK-PKA_26",
        "no": "26",
        "area": "Jaringan dan pengelolaan hubungan alumni",
        "question": "Apakah partisipasi dan kontribusi alumni dalam kegiatan universitas direkap sebagai informasi kinerja hubungan alumni?",
        "evidenceGuide": "Rekap alumni terlibat; jenis kontribusi; laporan kegiatan; sumber data dan periode rekap",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (3) dan ayat (10) huruf c"
      },
      {
        "id": "PBK-PKA_27",
        "no": "27",
        "area": "Pengelolaan peluang karier dan kemitraan dunia kerja",
        "question": "Apakah PBK & PKA membangun komunikasi/kemitraan dengan perusahaan, instansi pemerintah, atau organisasi lain untuk memperoleh informasi dan membuka peluang karier bagi mahasiswa dan alumni?",
        "evidenceGuide": "Peta mitra; korespondensi; notulen pertemuan; dokumen kerja sama jika ada; peluang yang dihasilkan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (6) dan ayat (10) huruf b angka 4 serta huruf d angka 2"
      },
      {
        "id": "PBK-PKA_28",
        "no": "28",
        "area": "Pengelolaan peluang karier dan kemitraan dunia kerja",
        "question": "Apakah informasi peluang kerja dan magang diperiksa sumber dan relevansinya sebelum disebarluaskan kepada mahasiswa dan alumni?",
        "evidenceGuide": "Sumber informasi; tanggal/masa berlaku; kriteria pemeriksaan; daftar peluang; catatan verifikasi",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf d angka 3"
      },
      {
        "id": "PBK-PKA_29",
        "no": "29",
        "area": "Pengelolaan peluang karier dan kemitraan dunia kerja",
        "question": "Apakah informasi lowongan pekerjaan dan peluang magang disebarluaskan melalui kanal yang digunakan mahasiswa dan alumni?",
        "evidenceGuide": "Arsip pengumuman; kanal publikasi; tanggal publikasi; bukti jangkauan/akses bila tersedia",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf d angka 3"
      },
      {
        "id": "PBK-PKA_30",
        "no": "30",
        "area": "Pengelolaan peluang karier dan kemitraan dunia kerja",
        "question": "Apakah PBK & PKA menyelenggarakan atau memfasilitasi job fair/kegiatan terkait pekerjaan sesuai program dan kapasitas unit?",
        "evidenceGuide": "TOR; daftar perusahaan/instansi; publikasi; daftar peserta; dokumentasi; laporan kegiatan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf d angka 1"
      },
      {
        "id": "PBK-PKA_31",
        "no": "31",
        "area": "Pengelolaan peluang karier dan kemitraan dunia kerja",
        "question": "Apakah hasil fasilitasi peluang kerja, magang, dan kemitraan direkap untuk mengetahui tindak lanjut dan manfaat yang dapat diverifikasi?",
        "evidenceGuide": "Rekap peluang; jumlah peserta/lamaran/wawancara/penempatan jika datanya tersedia dan sah; umpan balik mitra; laporan tindak lanjut",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (6) dan ayat (10) huruf d; indikator internal yang ditetapkan bila ada"
      },
      {
        "id": "PBK-PKA_32",
        "no": "32",
        "area": "Administrasi, data, pelaporan, dan peningkatan layanan",
        "question": "Apakah prosedur administrasi untuk layanan konseling, program karier, dan hubungan alumni tersedia dan diterapkan secara konsisten?",
        "evidenceGuide": "SOP/alur administrasi; formulir; register; arsip surat; bukti penerapan prosedur",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (8) dan ayat (10) huruf e angka 3"
      },
      {
        "id": "PBK-PKA_33",
        "no": "33",
        "area": "Administrasi, data, pelaporan, dan peningkatan layanan",
        "question": "Apakah data mahasiswa, alumni, layanan konseling, dan kegiatan karier dikelola sesuai tujuan, kewenangan akses, dan ketentuan perlindungan data yang berlaku?",
        "evidenceGuide": "Daftar jenis data; tujuan penggunaan; pengaturan hak akses; prosedur penyimpanan/penghapusan; bukti pengamanan; data konseling disajikan anonim/agregat",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf e angka 2; kebijakan perlindungan data yang berlaku"
      },
      {
        "id": "PBK-PKA_34",
        "no": "34",
        "area": "Administrasi, data, pelaporan, dan peningkatan layanan",
        "question": "Apakah laporan berkala yang mencakup kegiatan bimbingan konseling, pengembangan karier, dan hubungan alumni disusun serta disampaikan kepada Rektor?",
        "evidenceGuide": "Laporan berkala; bukti penyampaian; periode laporan; rekap kegiatan dan capaian",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 40 ayat (10) huruf e angka 1"
      },
      {
        "id": "PBK-PKA_35",
        "no": "35",
        "area": "Administrasi, data, pelaporan, dan peningkatan layanan",
        "question": "Apakah PBK & PKA menelaah capaian program dan layanan secara berkala untuk mengidentifikasi kendala, kebutuhan pengguna, dan area yang perlu diperbaiki?",
        "evidenceGuide": "Laporan evaluasi; data capaian; umpan balik; notulen telaah; analisis kendala dan akar masalah bila relevan",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 ayat (2) huruf b; mandat program PBK & PKA dalam Pasal 40"
      },
      {
        "id": "PBK-PKA_36",
        "no": "36",
        "area": "Administrasi, data, pelaporan, dan peningkatan layanan",
        "question": "Apakah hasil evaluasi diterjemahkan menjadi rencana tindak lanjut yang menetapkan tindakan, penanggung jawab, target waktu, dan cara verifikasi penyelesaian?",
        "evidenceGuide": "Daftar rencana tindak lanjut; PIC; tenggat; bukti pelaksanaan; verifikasi efektivitas tindak lanjut",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 ayat (2) huruf b dan d; Pasal 40"
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN",
      "1. Instrumen terdiri atas 30 butir dalam 6 area audit.",
      "2. Auditor mengisi skor pada kolom G, fakta/bukti aktual, kesimpulan/temuan, dan rekomendasi/RTL.",
      "3. Skor 0 = Tidak ada bukti; 1 = Tahap awal; 2 = Sebagian terpenuhi; 3 = Terpenuhi; 4 = Efektif dan meningkat.",
      "4. N/A hanya digunakan jika butir benar-benar tidak berlaku; alasan dicatat dan disetujui auditor.",
      "5. Sel kosong dan N/A diabaikan dalam perhitungan rata-rata pada sheet Ringkasan.",
      "6. Bukti dapat berupa SK, surat, disposisi, register, dokumen layanan, rekaman sistem, laporan, korespondensi, notulensi, wawancara, observasi, dan konfirmasi."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "Perpustakaan",
    "shortName": "Perpustakaan",
    "fullName": "Unit Pelaksana Teknis Perpustakaan",
    "sheetTitle": "Matriks AMI Perpustakaan UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 36",
    "driveId": "1VIoLYRQHOELJra37ECUKhu_YYcs5-X08K3VrZa1VzCk",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1VIoLYRQHOELJra37ECUKhu_YYcs5-X08K3VrZa1VzCk/edit?usp=sharing",
    "areas": [
      "Tata Kelola, Organisasi, dan Perencanaan",
      "Pengelolaan Koleksi dan Sumber Informasi",
      "Ruang, Fasilitas, dan Aksesibilitas",
      "Pelayanan Pengguna dan Layanan Digital",
      "Teknologi Informasi dan Dukungan Riset",
      "Kepuasan Pengguna, Administrasi, dan Pelaporan",
      "Pengawasan, Evaluasi, dan Peningkatan Mutu"
    ],
    "items": [
      {
        "id": "Perpustakaan_1",
        "no": "1",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah kedudukan, garis pertanggungjawaban, dan koordinasi Perpustakaan berjalan sesuai SOTK UNIMEN?",
        "evidenceGuide": "SOTK; struktur; SK kepala; surat penugasan; notulen koordinasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (1)–(4)"
      },
      {
        "id": "Perpustakaan_2",
        "no": "2",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah pembagian tugas dan tanggung jawab personel Perpustakaan ditetapkan dan dipahami?",
        "evidenceGuide": "SK/penugasan; uraian tugas; pembagian kerja; wawancara.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (2)–(4)"
      },
      {
        "id": "Perpustakaan_3",
        "no": "3",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "3. Apakah Perpustakaan memiliki rencana kerja tahunan yang memuat program pengembangan koleksi, layanan, teknologi informasi, serta peningkatan mutu perpustakaan beserta target dan indikator pencapaiannya?",
        "evidenceGuide": "Renja; program kerja; indikator kinerja; target tahunan; PIC; laporan realisasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5); Standar Sarana-Prasarana bagian C dan D"
      },
      {
        "id": "Perpustakaan_4",
        "no": "4",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah Perpustakaan memiliki advisory board yang memberikan masukan terhadap perencanaan pengembangan perpustakaan?",
        "evidenceGuide": "SK/penetapan advisory board; komposisi; undangan; notulen; rekomendasi; bukti tindak lanjut.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, pernyataan isi standar butir 13, hlm. 42"
      },
      {
        "id": "Perpustakaan_5",
        "no": "5",
        "area": "Pengelolaan Koleksi dan Sumber Informasi",
        "question": "5. Apakah ketersediaan bahan pustaka berupa buku teks memenuhi target minimal 600 judul sesuai bidang ilmu jurusan/program studi sebagaimana ditetapkan dalam Standar SPMI?",
        "evidenceGuide": "Daftar induk koleksi; katalog; rekap judul sesuai bidang ilmu jurusan/program studi; uji petik. Target minimal 600 judul; jangan mengasumsikan target 600 judul per prodi jika standar tidak menyatakan demikian.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja hlm. 44"
      },
      {
        "id": "Perpustakaan_6",
        "no": "6",
        "area": "Pengelolaan Koleksi dan Sumber Informasi",
        "question": "Apakah tersedia minimal 3 jurnal terakreditasi untuk setiap program studi?",
        "evidenceGuide": "Daftar jurnal per prodi; bukti status akreditasi/masa berlaku; akses/langganan; uji akses. Target: minimal 3 jurnal per prodi.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja hlm. 44"
      },
      {
        "id": "Perpustakaan_7",
        "no": "7",
        "area": "Pengelolaan Koleksi dan Sumber Informasi",
        "question": "Apakah pengadaan, penerimaan, inventarisasi, pengolahan, pemutakhiran, dan penyiangan koleksi dilaksanakan serta terdokumentasi?",
        "evidenceGuide": "Usulan; berita acara; register inventaris; katalogisasi; data pembaruan/penyiangan.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf a dan e"
      },
      {
        "id": "Perpustakaan_8",
        "no": "8",
        "area": "Pengelolaan Koleksi dan Sumber Informasi",
        "question": "Apakah koleksi dipetakan terhadap kebutuhan kurikulum dan referensi pada seluruh program studi?",
        "evidenceGuide": "Pemetaan koleksi per prodi; daftar referensi RPS; analisis kesenjangan; usulan dosen/prodi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf a angka 4; Standar Sarana-Prasarana hlm. 44"
      },
      {
        "id": "Perpustakaan_9",
        "no": "9",
        "area": "Pengelolaan Koleksi dan Sumber Informasi",
        "question": "Apakah katalog koleksi diperbarui dan dapat digunakan untuk menemukan sumber informasi?",
        "evidenceGuide": "Katalog/OPAC; sampel penelusuran; tanggal pembaruan; demonstrasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf a angka 3"
      },
      {
        "id": "Perpustakaan_10",
        "no": "10",
        "area": "Ruang, Fasilitas, dan Aksesibilitas",
        "question": "Apakah luas ruang perpustakaan minimal 200 m²?",
        "evidenceGuide": "Data ukur/denah; dokumen aset; observasi. Target: minimal 200 m².",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja tambahan hlm. 44"
      },
      {
        "id": "Perpustakaan_11",
        "no": "11",
        "area": "Ruang, Fasilitas, dan Aksesibilitas",
        "question": "Apakah ruang perpustakaan memiliki AC yang berfungsi baik dan penerangan yang cukup untuk membaca?",
        "evidenceGuide": "Observasi; checklist kondisi AC/penerangan; log pemeliharaan; dokumentasi.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja tambahan hlm. 44"
      },
      {
        "id": "Perpustakaan_12",
        "no": "12",
        "area": "Ruang, Fasilitas, dan Aksesibilitas",
        "question": "Apakah kelengkapan sarana ruang perpustakaan memenuhi rasio mahasiswa 1:100 sebagaimana ditetapkan dalam Standar SPMI?",
        "evidenceGuide": "Inventaris sarana; data jumlah mahasiswa; perhitungan rasio; observasi. Klarifikasi jenis sarana pembilang dan basis populasi sebelum menetapkan capaian.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja tambahan hlm. 44"
      },
      {
        "id": "Perpustakaan_13",
        "no": "13",
        "area": "Ruang, Fasilitas, dan Aksesibilitas",
        "question": "Apakah akses mahasiswa berkebutuhan khusus terhadap perpustakaan mencapai 100% sesuai sarana aksesibilitas yang diperlukan?",
        "evidenceGuide": "Observasi akses masuk dan ruang; ramp/jalur pemandu/label braille/informasi suara/toilet sesuai kebutuhan; uji akses; catatan kendala. Target: 100% dapat diakses.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, pernyataan isi butir 2 dan indikator kinerja tambahan hlm. 44"
      },
      {
        "id": "Perpustakaan_14",
        "no": "14",
        "area": "Ruang, Fasilitas, dan Aksesibilitas",
        "question": "Apakah Perpustakaan mengawasi kondisi sarana dan prasarana serta menyampaikan laporan kebutuhan pemeliharaan atau perbaikan kepada unit yang berwenang?",
        "evidenceGuide": "Checklist kondisi; laporan kerusakan; surat/tiket permintaan perbaikan; bukti koordinasi dan tindak lanjut unit berwenang.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, pernyataan isi butir 4–5; SOTK Pasal 36 ayat (5) huruf g"
      },
      {
        "id": "Perpustakaan_15",
        "no": "15",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah layanan perpustakaan dapat diakses secara manual dan elektronik?",
        "evidenceGuide": "Jam layanan; SOP/pedoman; bukti layanan manual; portal/aplikasi; uji akses.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, pernyataan isi butir 14–15, hlm. 42"
      },
      {
        "id": "Perpustakaan_16",
        "no": "16",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah e-library tersedia dan dapat diakses oleh sivitas akademika sesuai kebutuhan layanan?",
        "evidenceGuide": "URL/akun; demonstrasi akses; daftar koleksi digital; log akses; bukti gangguan/penanganan.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, pernyataan isi butir 14–15, hlm. 42"
      },
      {
        "id": "Perpustakaan_17",
        "no": "17",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah tingkat kunjungan e-library mencapai minimal 30% dari mahasiswa dan dosen?",
        "evidenceGuide": "Log analitik e-library; jumlah pengguna unik; data populasi mahasiswa+dosen; periode dan rumus perhitungan. Target: ≥30%.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja tambahan hlm. 44"
      },
      {
        "id": "Perpustakaan_18",
        "no": "18",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah layanan peminjaman, pengembalian, perpanjangan, dan penelusuran bahan pustaka berjalan sesuai ketentuan?",
        "evidenceGuide": "Pedoman layanan; register transaksi; sistem sirkulasi; sampel transaksi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf b dan f"
      },
      {
        "id": "Perpustakaan_19",
        "no": "19",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah layanan referensi dan bimbingan pemanfaatan sumber informasi diberikan kepada pengguna?",
        "evidenceGuide": "Panduan; catatan konsultasi; program pelatihan; materi; daftar hadir; evaluasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf b angka 3–4 dan huruf d"
      },
      {
        "id": "Perpustakaan_20",
        "no": "20",
        "area": "Pelayanan Pengguna dan Layanan Digital",
        "question": "Apakah informasi jam layanan, tata tertib, hak/kewajiban, dan mekanisme pengaduan tersedia dan mudah ditemukan?",
        "evidenceGuide": "Papan/situs informasi; tata tertib; kanal pengaduan; register dan respons keluhan.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf b dan f"
      },
      {
        "id": "Perpustakaan_21",
        "no": "21",
        "area": "Teknologi Informasi dan Dukungan Riset",
        "question": "Apakah sistem informasi perpustakaan mendukung pengelolaan koleksi, keanggotaan, sirkulasi, dan penelusuran?",
        "evidenceGuide": "Aplikasi; modul; akun petugas; demonstrasi; SOP penggunaan.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf c angka 1"
      },
      {
        "id": "Perpustakaan_22",
        "no": "22",
        "area": "Teknologi Informasi dan Dukungan Riset",
        "question": "Apakah akses jurnal online, e-book, dan basis data digital mendukung pembelajaran dan penelitian?",
        "evidenceGuide": "Daftar basis data; bukti akses/langganan; panduan; log penggunaan.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf c angka 2 dan huruf d"
      },
      {
        "id": "Perpustakaan_23",
        "no": "23",
        "area": "Teknologi Informasi dan Dukungan Riset",
        "question": "Apakah perangkat dan aplikasi khusus perpustakaan berfungsi, dipelihara, serta gangguannya dicatat?",
        "evidenceGuide": "Inventaris; catatan pemeliharaan; log gangguan; tiket/korespondensi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf c angka 3"
      },
      {
        "id": "Perpustakaan_24",
        "no": "24",
        "area": "Teknologi Informasi dan Dukungan Riset",
        "question": "Apakah kebutuhan jaringan dan infrastruktur TI yang berada di luar kewenangan Perpustakaan dikoordinasikan dengan PTI/PDPT?",
        "evidenceGuide": "Surat/tiket permintaan; notulen koordinasi; tindak lanjut. Audit tidak menilai tanggung jawab jaringan universitas secara keseluruhan.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf c; SOTK unit TI"
      },
      {
        "id": "Perpustakaan_25",
        "no": "25a",
        "area": "Kepuasan Pengguna, Administrasi, dan Pelaporan",
        "question": "Apakah indeks kepuasan civitas akademika terhadap layanan sarana dan prasarana perpustakaan mencapai minimal 3 pada skala 1–4?",
        "evidenceGuide": "Instrumen survei; data responden civitas akademika; hasil pengolahan; rumus indeks; analisis dan tindak lanjut.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja hlm. 44"
      },
      {
        "id": "Perpustakaan_26",
        "no": "25b",
        "area": "Kepuasan Pengguna, Administrasi, dan Pelaporan",
        "question": "Apakah persentase mahasiswa yang menyatakan sangat puas terhadap layanan sarana dan prasarana perpustakaan mencapai minimal 75%?",
        "evidenceGuide": "Instrumen survei; jumlah mahasiswa responden; jumlah kategori sangat puas; rumus persentase; analisis dan tindak lanjut.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, indikator kinerja hlm. 44"
      },
      {
        "id": "Perpustakaan_27",
        "no": "26",
        "area": "Kepuasan Pengguna, Administrasi, dan Pelaporan",
        "question": "Apakah data anggota, kunjungan, peminjaman, penggunaan e-library, dan kegiatan dihimpun secara berkala?",
        "evidenceGuide": "Basis data; statistik; log sistem; rekap bulanan/tahunan; definisi indikator.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf f"
      },
      {
        "id": "Perpustakaan_28",
        "no": "27",
        "area": "Kepuasan Pengguna, Administrasi, dan Pelaporan",
        "question": "Apakah laporan tahunan Perpustakaan disusun dan disampaikan kepada pimpinan?",
        "evidenceGuide": "Laporan tahunan; bukti penyampaian; rekap target-realisasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf f angka 1"
      },
      {
        "id": "Perpustakaan_29",
        "no": "28",
        "area": "Kepuasan Pengguna, Administrasi, dan Pelaporan",
        "question": "28. Apakah Perpustakaan melakukan analisis kebutuhan koleksi, fasilitas, SDM, dan anggaran serta menyampaikan usulan pemenuhannya kepada pimpinan atau unit terkait sesuai kewenangannya?",
        "evidenceGuide": "Analisis kebutuhan; daftar prioritas; usulan tertulis; rencana kerja; bukti koordinasi; keputusan pimpinan/unit terkait.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5); Standar Sarana-Prasarana bagian D"
      },
      {
        "id": "Perpustakaan_30",
        "no": "29",
        "area": "Pengawasan, Evaluasi, dan Peningkatan Mutu",
        "question": "Apakah pengawasan penggunaan fasilitas perpustakaan dilakukan secara berkala?",
        "evidenceGuide": "Jadwal pengawasan; checklist; laporan kondisi; catatan tindak lanjut.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf g angka 1"
      },
      {
        "id": "Perpustakaan_31",
        "no": "30",
        "area": "Pengawasan, Evaluasi, dan Peningkatan Mutu",
        "question": "Apakah Monev sarana dan prasarana perpustakaan dilakukan dan didokumentasikan?",
        "evidenceGuide": "Laporan Monev; instrumen; hasil; rekomendasi; bukti audit sarpras tahunan.",
        "regulationRef": "Standar Sarana dan Prasarana Pembelajaran, strategi pencapaian butir d–e, hlm. 44"
      },
      {
        "id": "Perpustakaan_32",
        "no": "31",
        "area": "Pengawasan, Evaluasi, dan Peningkatan Mutu",
        "question": "Apakah hasil evaluasi, survei kepuasan, dan pengaduan ditindaklanjuti dengan PIC, tenggat, dan bukti penyelesaian?",
        "evidenceGuide": "RTL; PIC; tenggat; bukti penyelesaian; verifikasi.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf g; siklus PPEPP"
      },
      {
        "id": "Perpustakaan_33",
        "no": "32",
        "area": "Pengawasan, Evaluasi, dan Peningkatan Mutu",
        "question": "Apakah hasil evaluasi digunakan untuk meningkatkan koleksi, akses, fasilitas, dan mutu layanan?",
        "evidenceGuide": "Perbandingan target-realisasi; keputusan peningkatan; bukti perubahan; evaluasi efektivitas.",
        "regulationRef": "SOTK 2024 Pasal 36 ayat (5) huruf g angka 2; Standar Sarana-Prasarana"
      }
    ],
    "guides": [
      "PETUNJUK PENGISIAN",
      "Isi skor berdasarkan bukti objektif; jangan memberi skor hanya karena dokumen tersedia tanpa memeriksa pelaksanaan.",
      "Skala 0–4/N/A pada workbook merupakan alat bantu kerja. Jika Pedoman AMI resmi UNIMEN menetapkan skala berbeda, gunakan skala resmi tersebut.",
      "Untuk setiap indikator kuantitatif, catat periode, numerator, denominator, sumber data, dan metode penghitungan.",
      "Butir N/A harus disertai alasan dan persetujuan auditor.",
      "Klasifikasi mayor/minor/observasi mengikuti Pedoman AMI UNIMEN; tidak ditentukan otomatis oleh skor.",
      "Perpustakaan tidak dinilai atas jaringan universitas atau keputusan anggaran yang menjadi kewenangan unit lain.",
      "Dasar: SOTK UNIMEN 2024 Pasal 36; Standar Sarana dan Prasarana Pembelajaran, hlm. 42–44."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "PIIBHC",
    "shortName": "PIIBHC",
    "fullName": "Pusat Inovasi, Inkubasi Bisnis, Halal Center & Pendanaan",
    "sheetTitle": "Matriks AMI PIIBHC UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 39",
    "driveId": "1JaxkAKEtkFlym8i5LN9KN_7KkOMZ7dOsfUcX6RCftIA",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1JaxkAKEtkFlym8i5LN9KN_7KkOMZ7dOsfUcX6RCftIA/edit?usp=sharing",
    "areas": [
      "1. Tata kelola, organisasi, dan perencanaan",
      "2. Pengembangan usaha dan inkubasi bisnis",
      "3. Kerja sama dan ekosistem kewirausahaan",
      "4. Pengelolaan Koperasi UNIMEN",
      "5. Pengelolaan UNIMEN Halal Centre",
      "6. Pengelolaan investasi dan pendanaan"
    ],
    "items": [
      {
        "id": "PIIBHC_1",
        "no": "1",
        "area": "1. Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah kedudukan, garis koordinasi, pertanggungjawaban, dan struktur PIIBHC telah ditetapkan serta dipahami oleh personel unit?",
        "evidenceGuide": "SOTK; SK pengangkatan; struktur organisasi; uraian tugas; dokumen koordinasi dan pelaporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (1), (4), (5), (9)."
      },
      {
        "id": "PIIBHC_2",
        "no": "2",
        "area": "1. Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah prosedur, mekanisme, dan tata kerja PIIBHC telah dituangkan dalam ketentuan atau SOP yang berlaku?",
        "evidenceGuide": "Peraturan universitas; pedoman kerja; SOP; formulir layanan; bukti sosialisasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (8)."
      },
      {
        "id": "PIIBHC_3",
        "no": "3",
        "area": "1. Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah PIIBHC memiliki rencana kerja dan target tahunan yang mencakup pengembangan usaha, inkubasi, koperasi, Halal Centre, investasi, dan pendanaan?",
        "evidenceGuide": "Renstra/Renop terkait; rencana kerja; RKAT; indikator dan target; penetapan program.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a–e; dokumen perencanaan universitas."
      },
      {
        "id": "PIIBHC_4",
        "no": "4",
        "area": "1. Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah penugasan dan pembagian tanggung jawab personel yang ditetapkan untuk PIIBHC terdokumentasi dan sesuai dengan kebutuhan operasional?",
        "evidenceGuide": "SK/nota penugasan yang tersedia; uraian tugas; pembagian kerja; bukti pelaksanaan tugas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (5) (kepala pusat dapat dibantu sesuai kebutuhan operasional)."
      },
      {
        "id": "PIIBHC_5",
        "no": "5",
        "area": "1. Tata kelola, organisasi, dan perencanaan",
        "question": "Apakah PIIBHC menyusun laporan pelaksanaan program dan menyampaikannya kepada pihak yang berwenang sesuai mekanisme pelaporan?",
        "evidenceGuide": "Laporan berkala/tahunan; bukti penyampaian; notulen evaluasi; tindak lanjut arahan pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (4), (9), dan ketentuan tata kerja yang berlaku."
      },
      {
        "id": "PIIBHC_6",
        "no": "6",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah mekanisme penerimaan dan penetapan calon tenant atau usaha dampingan telah ditetapkan dan diterapkan secara transparan sesuai kebijakan/program inkubasi PIIBHC?",
        "evidenceGuide": "Pedoman/program inkubasi; pengumuman atau undangan; kriteria yang digunakan; formulir; catatan/berita acara seleksi; daftar tenant.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a angka 1–2; kebijakan/program inkubasi PIIBHC yang berlaku."
      },
      {
        "id": "PIIBHC_7",
        "no": "7",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah PIIBHC mengidentifikasi profil, kebutuhan, dan tahap perkembangan usaha sebelum menentukan bentuk pendampingan?",
        "evidenceGuide": "Profil tenant; catatan konsultasi/asesmen; analisis kebutuhan; data awal perkembangan usaha.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a angka 1–2; mekanisme layanan inkubasi yang ditetapkan unit."
      },
      {
        "id": "PIIBHC_8",
        "no": "8",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah pendampingan inkubasi diberikan sesuai tahapan dan kebutuhan usaha, mulai dari perencanaan sampai pelaksanaan sesuai ruang lingkup layanan PIIBHC?",
        "evidenceGuide": "Rencana/tahapan pendampingan; catatan konsultasi; logbook; bukti kegiatan; perkembangan usaha.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a angka 1–2."
      },
      {
        "id": "PIIBHC_9",
        "no": "9",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah pelatihan, workshop, dan mentoring kewirausahaan disusun berdasarkan kebutuhan peserta atau tenant?",
        "evidenceGuide": "Analisis kebutuhan; TOR; materi; daftar hadir; dokumentasi; evaluasi kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a angka 3."
      },
      {
        "id": "PIIBHC_10",
        "no": "10",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah PIIBHC memantau perkembangan tenant dan mengevaluasi kebermanfaatan layanan inkubasi?",
        "evidenceGuide": "Indikator perkembangan tenant; laporan monitoring; umpan balik; evaluasi; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a."
      },
      {
        "id": "PIIBHC_11",
        "no": "11",
        "area": "2. Pengembangan usaha dan inkubasi bisnis",
        "question": "Apakah terdapat luaran program inkubasi yang terdokumentasi, seperti usaha yang terbentuk/berkembang, prototipe, produk, atau rencana bisnis?",
        "evidenceGuide": "Daftar usaha/tenant; business plan; prototipe/produk; dokumentasi usaha; laporan capaian.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf a."
      },
      {
        "id": "PIIBHC_12",
        "no": "12",
        "area": "3. Kerja sama dan ekosistem kewirausahaan",
        "question": "Apakah PIIBHC memetakan calon mitra strategis dari pemerintah, dunia usaha, industri, organisasi, atau lembaga internasional?",
        "evidenceGuide": "Peta mitra; basis data calon mitra; analisis kebutuhan kerja sama; korespondensi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (6) dan ayat (10) huruf b angka 1."
      },
      {
        "id": "PIIBHC_13",
        "no": "13",
        "area": "3. Kerja sama dan ekosistem kewirausahaan",
        "question": "Apakah kerja sama kewirausahaan yang difasilitasi PIIBHC memiliki dasar kesepakatan atau dokumentasi penugasan yang sesuai dengan tingkat dan bentuk kerja sama?",
        "evidenceGuide": "MoU/MoA/PKS atau bentuk kesepakatan yang sesuai; rencana kegiatan; pembagian peran; bukti pelaksanaan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (6) dan ayat (10) huruf b angka 1; ketentuan kerja sama universitas."
      },
      {
        "id": "PIIBHC_14",
        "no": "14",
        "area": "3. Kerja sama dan ekosistem kewirausahaan",
        "question": "Apakah PIIBHC memfasilitasi jaringan bisnis antara sivitas akademika, dunia industri, dan masyarakat?",
        "evidenceGuide": "Agenda temu bisnis; forum jejaring; daftar peserta; dokumentasi; tindak lanjut peluang kolaborasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf b angka 2."
      },
      {
        "id": "PIIBHC_15",
        "no": "15",
        "area": "3. Kerja sama dan ekosistem kewirausahaan",
        "question": "Apakah peluang investasi, pendanaan, atau program pengembangan bisnis yang diperoleh melalui kolaborasi dicatat dan ditindaklanjuti?",
        "evidenceGuide": "Daftar peluang; proposal; korespondensi; hasil penjajakan; keputusan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf b angka 3."
      },
      {
        "id": "PIIBHC_16",
        "no": "16",
        "area": "3. Kerja sama dan ekosistem kewirausahaan",
        "question": "Apakah hasil kerja sama dievaluasi berdasarkan realisasi kegiatan dan manfaat bagi pengembangan ekosistem kewirausahaan?",
        "evidenceGuide": "Laporan implementasi; evaluasi mitra; capaian kerja sama; rekomendasi keberlanjutan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf b."
      },
      {
        "id": "PIIBHC_17",
        "no": "17",
        "area": "4. Pengelolaan Koperasi UNIMEN",
        "question": "Apakah peran PIIBHC dalam pengembangan Koperasi UNIMEN, termasuk koordinasi kegiatan kewirausahaan, ditetapkan dan terdokumentasi sesuai pembagian kewenangan dengan pengurus koperasi?",
        "evidenceGuide": "SK/penugasan; AD/ART; kebijakan universitas; rencana kerja koperasi; notulen koordinasi; pembagian kewenangan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf c angka 1–2; AD/ART dan ketentuan koperasi yang berlaku."
      },
      {
        "id": "PIIBHC_18",
        "no": "18",
        "area": "4. Pengelolaan Koperasi UNIMEN",
        "question": "Apakah program atau layanan koperasi yang dikoordinasikan PIIBHC direncanakan dengan mempertimbangkan kebutuhan anggota dan sivitas akademika?",
        "evidenceGuide": "Rencana kerja koperasi; data/masukan anggota; daftar layanan; catatan koordinasi; evaluasi layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf c angka 1–2; AD/ART koperasi."
      },
      {
        "id": "PIIBHC_19",
        "no": "19",
        "area": "4. Pengelolaan Koperasi UNIMEN",
        "question": "Apakah koordinasi PIIBHC terhadap kegiatan koperasi yang mendukung kewirausahaan dilaksanakan sesuai penugasan dan prosedur yang berlaku?",
        "evidenceGuide": "Program kegiatan; prosedur; catatan koordinasi; bukti pelatihan/promosi; dokumen dukungan dana usaha jika memang menjadi kewenangan unit.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf c angka 2; ketentuan internal dan AD/ART koperasi."
      },
      {
        "id": "PIIBHC_20",
        "no": "20",
        "area": "4. Pengelolaan Koperasi UNIMEN",
        "question": "Apakah PIIBHC melakukan pemantauan atau koordinasi atas penerapan prinsip syariah dan keberlanjutan dalam kegiatan koperasi sejauh menjadi bagian dari mandat atau penugasan unit?",
        "evidenceGuide": "Kebijakan/prosedur koperasi; hasil telaah/pemantauan; notulen koordinasi; laporan evaluasi; tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf c angka 3; AD/ART dan ketentuan koperasi/prinsip syariah yang berlaku."
      },
      {
        "id": "PIIBHC_21",
        "no": "21",
        "area": "4. Pengelolaan Koperasi UNIMEN",
        "question": "Apakah PIIBHC memfasilitasi atau mengoordinasikan kemitraan Koperasi UNIMEN dengan koperasi lain sesuai mandat dan persetujuan yang berlaku?",
        "evidenceGuide": "Dokumen kemitraan; persetujuan pengurus/pejabat berwenang; catatan fasilitasi; bukti kegiatan; evaluasi manfaat.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf c angka 4."
      },
      {
        "id": "PIIBHC_22",
        "no": "22",
        "area": "5. Pengelolaan UNIMEN Halal Centre",
        "question": "Apakah ruang lingkup layanan, peran, dan batas kewenangan UNIMEN Halal Centre telah ditetapkan serta diinformasikan secara jelas kepada pengguna layanan?",
        "evidenceGuide": "SK/pedoman layanan; struktur/fungsi; informasi layanan; bukti penetapan atau kerja sama dengan pihak berwenang jika relevan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (2) dan ayat (10) huruf d; UU 33/2014 sebagaimana diubah terakhir dengan UU 6/2023; PP 42/2024 jo. PP 40/2026."
      },
      {
        "id": "PIIBHC_23",
        "no": "23",
        "area": "5. Pengelolaan UNIMEN Halal Centre",
        "question": "Apakah Halal Centre memfasilitasi pendampingan proses produk halal melalui personel dan skema yang memenuhi persyaratan regulasi, sesuai status dan kewenangan yang dimiliki?",
        "evidenceGuide": "Daftar pendamping; bukti kompetensi/pelatihan dan penugasan; status lembaga/kerja sama; daftar produk dampingan; catatan pendampingan; bukti komunikasi/pengajuan melalui sistem resmi jika relevan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (2) dan ayat (10) huruf d angka 1; UU 33/2014 jo. UU 6/2023; PP 42/2024 jo. PP 40/2026; ketentuan BPJPH yang berlaku."
      },
      {
        "id": "PIIBHC_24",
        "no": "24",
        "area": "5. Pengelolaan UNIMEN Halal Centre",
        "question": "Apakah konsultasi dan pelatihan halal dilaksanakan bagi mahasiswa, dosen, dan masyarakat sesuai kebutuhan?",
        "evidenceGuide": "Program konsultasi/pelatihan; materi; narasumber; daftar peserta; evaluasi kegiatan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf d angka 2."
      },
      {
        "id": "PIIBHC_25",
        "no": "25",
        "area": "5. Pengelolaan UNIMEN Halal Centre",
        "question": "Apakah program edukasi prinsip syariah dan halal direncanakan dan dilaksanakan secara terukur?",
        "evidenceGuide": "Rencana edukasi; materi; dokumentasi; peserta; evaluasi pemahaman/umpan balik.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf d angka 3."
      },
      {
        "id": "PIIBHC_26",
        "no": "26",
        "area": "5. Pengelolaan UNIMEN Halal Centre",
        "question": "Apakah PIIBHC mengelola atau mengoordinasikan investasi hanya dalam batas mandat/delegasi tertulis dan sesuai kebijakan universitas yang berlaku?",
        "evidenceGuide": "SOTK; surat mandat/delegasi; kebijakan investasi/keuangan; SOP; matriks kewenangan; persetujuan pejabat berwenang.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e angka 1; kebijakan investasi/keuangan dan delegasi kewenangan universitas."
      },
      {
        "id": "PIIBHC_27",
        "no": "27",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah kajian atas rencana investasi yang difasilitasi atau dikelola PIIBHC dilakukan sesuai prosedur dan tingkat kewenangan yang ditetapkan universitas?",
        "evidenceGuide": "Kajian kelayakan/risiko jika dipersyaratkan; rekomendasi; catatan analisis; persetujuan pejabat berwenang; dokumen pendukung.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e angka 1; kebijakan investasi/keuangan universitas yang berlaku."
      },
      {
        "id": "PIIBHC_28",
        "no": "28",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah PIIBHC memantau dan melaporkan perkembangan investasi yang berada dalam lingkup tanggung jawab atau penugasannya?",
        "evidenceGuide": "Laporan perkembangan/realisasi; indikator yang disepakati; catatan monitoring; laporan risiko; bukti pelaporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e angka 1; kebijakan dan delegasi internal."
      },
      {
        "id": "PIIBHC_29",
        "no": "29",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah PIIBHC mengidentifikasi dan menjajaki sumber pendanaan eksternal untuk mendukung program inkubasi dan kewirausahaan sesuai prioritas universitas?",
        "evidenceGuide": "Peta sumber pendanaan; proposal; korespondensi; bukti pengajuan; daftar peluang dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf b angka 3 dan huruf e angka 2."
      },
      {
        "id": "PIIBHC_30",
        "no": "30",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah PIIBHC mengoordinasikan penggunaan dan pelaporan pendanaan eksternal yang berada dalam tanggung jawabnya sesuai perjanjian dan ketentuan universitas?",
        "evidenceGuide": "Perjanjian pendanaan; pembagian peran; rencana penggunaan; bukti realisasi; laporan pertanggungjawaban sesuai kewenangan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e angka 2; ketentuan pemberi dana dan kebijakan keuangan universitas."
      },
      {
        "id": "PIIBHC_31",
        "no": "31",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah pendanaan eksternal yang diperoleh dikelola, digunakan, dan dipertanggungjawabkan sesuai perjanjian serta ketentuan yang berlaku?",
        "evidenceGuide": "Perjanjian pendanaan; rencana penggunaan; bukti realisasi; laporan pertanggungjawaban; hasil evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e angka 2; ketentuan pemberi dana dan kebijakan universitas."
      },
      {
        "id": "PIIBHC_32",
        "no": "32",
        "area": "6. Pengelolaan investasi dan pendanaan",
        "question": "Apakah capaian pengelolaan investasi dan pendanaan dievaluasi terhadap target serta digunakan untuk perbaikan program?",
        "evidenceGuide": "Laporan capaian; analisis deviasi; evaluasi risiko/hasil; rekomendasi dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 39 ayat (10) huruf e."
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN MATRIKS AMI PIIBHC",
      "1. Isi identitas audit, periode, auditor, dan auditee sesuai pelaksanaan.",
      "2. Auditor mengisi skor pada kolom G, fakta/bukti aktual, kesimpulan/temuan, dan rekomendasi/RTL.",
      "3. Skor 0 = Tidak ada bukti; 1 = Tahap awal; 2 = Sebagian terpenuhi; 3 = Terpenuhi; 4 = Efektif dan meningkat.",
      "4. N/A hanya digunakan jika butir benar-benar tidak berlaku; alasan dicatat dan disetujui auditor.",
      "5. Sel kosong dan N/A diabaikan dalam perhitungan rata-rata pada sheet Ringkasan.",
      "6. Bukti dapat berupa SK, surat, disposisi, register, dokumen layanan, rekaman sistem, laporan, korespondensi, notulensi, wawancara, observasi, dan konfirmasi."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "PTI-PDPT",
    "shortName": "PTI & PDPT",
    "fullName": "Pusat Teknologi Informasi & Pangkalan Data Perguruan Tinggi",
    "sheetTitle": "Matriks AMI PTI PDPT UNIMEN",
    "category": "UPT / Pusat",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 36–37",
    "driveId": "1nQsAjKbUsQ2ico9QaldIdhN00uv1okoKCxjLgFhRB4Y",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1nQsAjKbUsQ2ico9QaldIdhN00uv1okoKCxjLgFhRB4Y/edit?usp=sharing",
    "areas": [
      "Tata Kelola, Organisasi, dan Perencanaan",
      "Pengelolaan Sistem Informasi dan Aplikasi",
      "Data Akademik, Pangkalan Data, dan Pelaporan",
      "Keamanan Informasi dan Keberlangsungan Layanan",
      "Infrastruktur, Jaringan, dan Website",
      "Layanan Pengguna dan Koordinasi",
      "Evaluasi, Pelaporan, dan Peningkatan",
      "Administrasi dan Sumber Daya"
    ],
    "items": [
      {
        "id": "PTI-PDPT_1",
        "no": "1",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah kedudukan, mandat, struktur pertanggungjawaban, pembagian tugas, dan penugasan personel PTI & PDPT telah ditetapkan secara formal sesuai SOTK dan kebutuhan operasional?",
        "evidenceGuide": "SOTK/struktur organisasi; SK pengangkatan kepala; SK penugasan personel; uraian tugas; daftar personel; bukti kompetensi atau pelatihan; analisis kebutuhan personel dan sumber daya; dokumen pertanggungjawaban dan pelaporan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 dan Pasal 37 ayat (1)–(5)."
      },
      {
        "id": "PTI-PDPT_2",
        "no": "2",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah prosedur, mekanisme, dan tata kerja PTI & PDPT telah ditetapkan atau diatur dalam ketentuan universitas serta diterapkan dalam pelaksanaan tugas dan layanan?",
        "evidenceGuide": "Peraturan universitas; pedoman; SOP yang disahkan; alur kerja; bukti sosialisasi; sampel rekaman penerapan. Dokumen rancangan harus dibedakan dari dokumen yang telah disahkan.",
        "regulationRef": "SOTK Pasal 37 ayat (5)"
      },
      {
        "id": "PTI-PDPT_3",
        "no": "3",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah rencana kerja, prioritas program, serta kebutuhan anggaran operasional, pemeliharaan, dan pengembangan TI disusun, diusulkan, dan dipantau sesuai kebutuhan universitas, kewenangan PTI & PDPT, serta mekanisme penganggaran yang berlaku?",
        "evidenceGuide": "Rencana kerja tahunan; roadmap bila tersedia; analisis kebutuhan; daftar prioritas; rencana kegiatan dan estimasi biaya; usulan RKAT; bukti pembahasan/persetujuan; catatan pemantauan kegiatan atau realisasi yang menjadi akses dan tanggung jawab unit.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 ayat (2) huruf a dan d serta Pasal 37 ayat (1) dan ayat (6) huruf a–b; IKU sebagai arah strategis, bukan otomatis kriteria temuan."
      },
      {
        "id": "PTI-PDPT_4",
        "no": "4",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah usulan pengembangan sistem informasi dari unit kerja dihimpun, ditelaah, diprioritaskan, dan ditindaklanjuti oleh PTI & PDPT?",
        "evidenceGuide": "Formulir atau daftar usulan; analisis kebutuhan/kelayakan; daftar prioritas; persetujuan; status tindak lanjut dan komunikasi kepada pengusul.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf h"
      },
      {
        "id": "PTI-PDPT_5",
        "no": "5",
        "area": "Tata Kelola, Organisasi, dan Perencanaan",
        "question": "Apakah PTI & PDPT berkoordinasi dengan unit pemilik proses dan unit terkait untuk menghimpun kebutuhan, mengembangkan atau mengintegrasikan sistem, serta menangani kendala sistem dan data sesuai pembagian kewenangan?",
        "evidenceGuide": "Notulen/rekaman koordinasi; daftar kebutuhan dan isu; penugasan atau pembagian peran; komunikasi dengan BAA-SDM, fakultas, program studi, lembaga, biro, dan unit terkait; dokumen uji integrasi/rekonsiliasi; status tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf f–h dan Pasal 36 tentang koordinasi kegiatan teknis."
      },
      {
        "id": "PTI-PDPT_6",
        "no": "6",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah sistem informasi yang berada dalam lingkup pengelolaan PTI & PDPT dikelola dan dikembangkan untuk mendukung kebutuhan akademik dan nonakademik universitas?",
        "evidenceGuide": "Inventaris aplikasi/sistem beserta pengelola; dokumen kebutuhan; catatan pengembangan dan pemeliharaan; hasil pengujian; laporan gangguan.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf a–b"
      },
      {
        "id": "PTI-PDPT_7",
        "no": "7",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah SIMAKD UNIMEN dikelola, dikembangkan, dan dipelihara untuk mendukung layanan akademik secara daring bagi sivitas akademika?",
        "evidenceGuide": "Dokumentasi SIAK; daftar modul/fitur; panduan pengguna; log pemeliharaan dan perubahan; hasil pengujian; laporan gangguan dan penyelesaiannya.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf d"
      },
      {
        "id": "PTI-PDPT_8",
        "no": "8",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah layanan sistem informasi nonakademik dan dukungan teknis TI/SIM yang menjadi lingkup PTI & PDPT dikelola atau dikembangkan sesuai kebutuhan layanan umum universitas?",
        "evidenceGuide": "Daftar layanan dan aplikasi; deskripsi fungsi; permintaan layanan; catatan pemeliharaan; laporan gangguan dan penyelesaian.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf e"
      },
      {
        "id": "PTI-PDPT_9",
        "no": "9",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah pengembangan aplikasi oleh PTI & PDPT dilaksanakan melalui tahapan identifikasi kebutuhan, perancangan, pengujian, penerapan, dan dokumentasi?",
        "evidenceGuide": "Dokumen kebutuhan pengguna; rancangan sistem; skenario dan hasil pengujian; berita acara atau catatan penerapan; dokumentasi teknis dan panduan.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf h"
      },
      {
        "id": "PTI-PDPT_10",
        "no": "10",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah perubahan, pembaruan, dan pemeliharaan sistem informasi dikelola serta dicatat untuk menjaga keberlangsungan layanan?",
        "evidenceGuide": "Log perubahan; jadwal/catatan pemeliharaan; persetujuan perubahan bila berlaku; catatan versi; laporan gangguan dan tindak lanjut.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf a, f, dan h"
      },
      {
        "id": "PTI-PDPT_11",
        "no": "11",
        "area": "Pengelolaan Sistem Informasi dan Aplikasi",
        "question": "Apakah PTI & PDPT menganalisis proses bisnis bersama unit pemilik proses untuk mengidentifikasi peluang otomasi dan memberikan rekomendasi pengembangan sistem informasi?",
        "evidenceGuide": "Dokumen/peta proses bisnis; hasil analisis proses; identifikasi peluang otomasi; rekomendasi teknis; persetujuan atau tanggapan unit pemilik proses; rencana tindak lanjut.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf h"
      },
      {
        "id": "PTI-PDPT_12",
        "no": "12",
        "area": "Data Akademik, Pangkalan Data, dan Pelaporan",
        "question": "Apakah PTI & PDPT mengelola pangkalan data akademik universitas serta melakukan koordinasi teknis untuk menjaga konsistensi dan kesehatan pangkalan data?",
        "evidenceGuide": "Dokumentasi basis data; kamus data bila tersedia; log pemeliharaan/validasi teknis; catatan anomali; berita acara rekonsiliasi; catatan koreksi dan koordinasi.",
        "regulationRef": "SOTK Pasal 37 ayat (1) dan ayat (6) huruf g"
      },
      {
        "id": "PTI-PDPT_13",
        "no": "13",
        "area": "Data Akademik, Pangkalan Data, dan Pelaporan",
        "question": "Apakah PTI & PDPT menyediakan data dan informasi bagi pimpinan serta unit kerja, termasuk dukungan berbasis sistem untuk analisis, pengembangan universitas, dan pengambilan keputusan strategis, sesuai permintaan, kebutuhan, dan hak akses yang berwenang?",
        "evidenceGuide": "Permintaan data dari pimpinan/unit; persetujuan akses bila diperlukan; laporan atau dashboard; matriks hak akses; catatan pemberian/ekspor data; dokumentasi penyediaan data analitik; bukti pembahasan atau pemanfaatan bila tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf c."
      },
      {
        "id": "PTI-PDPT_14",
        "no": "14",
        "area": "Data Akademik, Pangkalan Data, dan Pelaporan",
        "question": "Apakah sistem informasi PTI & PDPT mendukung konektivitas, penginputan teknis, sinkronisasi, dan penyampaian data untuk pelaporan kinerja, akreditasi, PDDIKTI, serta sistem pelaporan eksternal lainnya melalui koordinasi dengan unit pemilik data?",
        "evidenceGuide": "Dokumentasi konektivitas; bukti input/sinkronisasi/pengiriman; log sistem; bukti dukungan BKD, LED, LKPS, LKPT, PDDIKTI, MONEV, atau sistem terkait; catatan kendala dan penyelesaiannya; bukti koordinasi dengan BAA-SDM/unit pemilik data.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf c–d; pembagian kewenangan pengelolaan substansi data dan fasilitasi teknis PDDIKTI."
      },
      {
        "id": "PTI-PDPT_15",
        "no": "15",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah pemberian, perubahan, pembatasan, dan pencabutan hak akses serta pembuatan, perubahan, dan penonaktifan akun pengguna dilaksanakan berdasarkan kewenangan dan kebutuhan pengguna serta dapat ditelusuri?",
        "evidenceGuide": "Matriks peran/hak akses; daftar akun aktif/nonaktif; permintaan dan persetujuan akun/akses; log pembuatan, perubahan, pembatasan, dan pencabutan; bukti peninjauan akses bila tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf c dan j; standar teknis internal terkait akses perlu diverifikasi status pengesahannya."
      },
      {
        "id": "PTI-PDPT_16",
        "no": "16",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah aspek keamanan informasi dipertimbangkan dan diterapkan dalam pengelolaan serta pengembangan sistem informasi, aplikasi, jaringan, dan pangkalan data sesuai kebijakan yang berlaku?",
        "evidenceGuide": "Kebijakan/SOP keamanan yang berlaku bila tersedia; dokumentasi pengamanan; catatan evaluasi keamanan; log atau laporan insiden; bukti tindak lanjut.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf j; kebijakan internal keamanan bila telah disahkan"
      },
      {
        "id": "PTI-PDPT_17",
        "no": "17",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah pencadangan data dilaksanakan dan kemampuan pemulihan data diperiksa untuk menjaga ketersediaan data apabila terjadi gangguan atau kehilangan data?",
        "evidenceGuide": "Kebijakan/jadwal/log backup; lokasi penyimpanan; catatan keberhasilan/kegagalan; bukti uji pemulihan/restore; tindak lanjut atas kegagalan backup.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf f; kriteria rinci mengacu kebijakan internal yang disahkan"
      },
      {
        "id": "PTI-PDPT_18",
        "no": "18",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah gangguan pada sistem informasi, jaringan, dan pangkalan data dicatat, ditangani, serta ditindaklanjuti oleh PTI & PDPT sesuai kewenangannya?",
        "evidenceGuide": "Register/tiket gangguan; kronologi; klasifikasi internal bila ada; tindakan pemulihan; status penyelesaian; evaluasi dan tindak lanjut.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf f dan j"
      },
      {
        "id": "PTI-PDPT_19",
        "no": "19",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah PTI & PDPT mengidentifikasi layanan TI penting dan menetapkan langkah penanganan atau eskalasi ketika terjadi gangguan layanan?",
        "evidenceGuide": "Daftar layanan penting; prosedur/alur eskalasi; pembagian tanggung jawab; rencana pemulihan bila tersedia; catatan simulasi atau kejadian nyata.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf f dan j"
      },
      {
        "id": "PTI-PDPT_20",
        "no": "20",
        "area": "Keamanan Informasi dan Keberlangsungan Layanan",
        "question": "Apakah aspek keamanan dan kelayakan perangkat lunak serta pertimbangan terhadap vendor ditelaah sebelum sistem diterapkan atau digunakan sesuai kewenangan PTI & PDPT?",
        "evidenceGuide": "Dokumen telaah teknis software/vendor; informasi lisensi; hasil uji kelayakan; rekomendasi teknis; dokumen pengadaan/persetujuan dari pihak berwenang.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf j"
      },
      {
        "id": "PTI-PDPT_21",
        "no": "21",
        "area": "Infrastruktur, Jaringan, dan Website",
        "question": "Apakah server lokal, server internet, dan infrastruktur TI yang menjadi lingkup PTI & PDPT dikelola serta dipelihara untuk mendukung layanan universitas?",
        "evidenceGuide": "Inventaris server; dokumentasi arsitektur/infrastruktur; catatan pemeliharaan; log pemantauan; laporan gangguan dan perbaikan.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf k"
      },
      {
        "id": "PTI-PDPT_22",
        "no": "22",
        "area": "Infrastruktur, Jaringan, dan Website",
        "question": "Apakah jaringan komputer universitas, termasuk layanan intranet dan internet, dikelola, dipelihara, dan dikembangkan serta aksesnya disediakan untuk mendukung kegiatan akademik, administrasi, dan layanan sivitas akademika?",
        "evidenceGuide": "Topologi jaringan; inventaris perangkat; dokumentasi konfigurasi; daftar titik/cakupan akses bila tersedia; catatan pemeliharaan; hasil pemantauan; laporan gangguan/kendala akses dan tindak lanjutnya.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf k–l."
      },
      {
        "id": "PTI-PDPT_23",
        "no": "23",
        "area": "Infrastruktur, Jaringan, dan Website",
        "question": "Apakah kapasitas dan kinerja jaringan dipantau sebagai dasar pemeliharaan dan pengembangan jaringan sesuai kebutuhan universitas?",
        "evidenceGuide": "Catatan monitoring; laporan penggunaan/kinerja; analisis kebutuhan; rekomendasi; usulan pemeliharaan atau pengembangan.",
        "regulationRef": "Penjabaran fungsi SOTK Pasal 37 ayat (6) huruf k; IKU sebagai arah strategis"
      },
      {
        "id": "PTI-PDPT_24",
        "no": "24",
        "area": "Infrastruktur, Jaringan, dan Website",
        "question": "Apakah website UNIMEN dikelola dan dipelihara dari sisi teknis serta pembaruan atau publikasi kontennya dikoordinasikan dengan unit pemilik informasi sesuai pembagian kewenangan?",
        "evidenceGuide": "Dokumentasi website; log pembaruan/pemeliharaan; daftar administrator/kontributor; alur pengajuan dan publikasi; bukti persetujuan/pengiriman konten oleh unit pemilik informasi; catatan gangguan dan koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf m; pembagian tanggung jawab substansi konten dengan unit pemilik informasi."
      },
      {
        "id": "PTI-PDPT_25",
        "no": "25",
        "area": "Infrastruktur, Jaringan, dan Website",
        "question": "Apakah PTI & PDPT memberikan dukungan teknis terhadap keterhubungan dan akses sistem informasi pembelajaran serta layanan digital universitas sesuai kewenangannya?",
        "evidenceGuide": "Daftar sistem yang didukung; dokumentasi integrasi/konektivitas; hasil uji akses; laporan gangguan; catatan dukungan teknis dan koordinasi.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf d dan f; standar SPMI terkait perlu diverifikasi status pengesahannya"
      },
      {
        "id": "PTI-PDPT_26",
        "no": "26",
        "area": "Layanan Pengguna dan Koordinasi",
        "question": "Apakah permintaan layanan TI, pertanyaan, masukan, dan keluhan pengguna diterima, dicatat, ditangani, serta dianalisis sebagai dasar perbaikan layanan?",
        "evidenceGuide": "SOP/alur layanan; helpdesk/tiket; daftar permintaan dan keluhan; tanggal/status penanganan; catatan penyelesaian dan eskalasi; survei/rekap masukan; analisis umpan balik; daftar perbaikan dan bukti tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 37 ayat (6) huruf e–f; standar SPMI terkait layanan perlu diverifikasi status pengesahannya."
      },
      {
        "id": "PTI-PDPT_27",
        "no": "27",
        "area": "Layanan Pengguna dan Koordinasi",
        "question": "Apakah PTI & PDPT menyediakan panduan, informasi, atau pendampingan kepada pengguna dalam memanfaatkan sistem informasi universitas?",
        "evidenceGuide": "Panduan pengguna; FAQ/informasi layanan; materi sosialisasi; dokumentasi pelatihan, konsultasi, atau pendampingan.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf d–e"
      },
      {
        "id": "PTI-PDPT_28",
        "no": "28",
        "area": "Evaluasi, Pelaporan, dan Peningkatan",
        "question": "Apakah kinerja sistem informasi, pangkalan data, jaringan, aplikasi, dan layanan TI dimonitor serta dievaluasi, dan hasilnya digunakan untuk menetapkan tindakan perbaikan serta prioritas pengembangan?",
        "evidenceGuide": "Laporan monitoring/evaluasi; dashboard atau log kinerja; notulen evaluasi; daftar masalah dan analisis; rencana tindakan perbaikan; daftar prioritas pengembangan; bukti penyelesaian dan verifikasi tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 36 tentang monitoring dan evaluasi serta Pasal 37 ayat (6) huruf f–g; standar internal terkait TI diverifikasi sebelum menjadi kriteria formal."
      },
      {
        "id": "PTI-PDPT_29",
        "no": "29",
        "area": "Evaluasi, Pelaporan, dan Peningkatan",
        "question": "Apakah PTI & PDPT menyusun dan menyampaikan laporan pelaksanaan kegiatan serta kinerja unit kepada pimpinan sesuai jalur koordinasi dan pertanggungjawaban?",
        "evidenceGuide": "Laporan kegiatan dan kinerja; bukti penyampaian; notulen pembahasan; arahan atau umpan balik pimpinan bila tersedia.",
        "regulationRef": "SOTK Pasal 36 ayat (2) huruf d; Pasal 37 ayat (2)"
      },
      {
        "id": "PTI-PDPT_30",
        "no": "30",
        "area": "Evaluasi, Pelaporan, dan Peningkatan",
        "question": "Apakah perkembangan teknologi informasi dipantau dan dikaji sebagai bahan rekomendasi pengembangan atau pembaruan sistem dan infrastruktur TI?",
        "evidenceGuide": "Kajian/tren teknologi; analisis kebutuhan dan risiko; rekomendasi teknis; dokumentasi pembahasan atau penyampaian rekomendasi.",
        "regulationRef": "SOTK Pasal 37 ayat (6) huruf i"
      },
      {
        "id": "PTI-PDPT_31",
        "no": "31",
        "area": "Evaluasi, Pelaporan, dan Peningkatan",
        "question": "Apakah temuan audit atau evaluasi internal yang berkaitan dengan tugas PTI & PDPT ditindaklanjuti dan hasil perbaikannya diverifikasi?",
        "evidenceGuide": "Laporan audit/evaluasi; daftar temuan; rencana tindakan korektif; bukti pelaksanaan; hasil verifikasi; status tindak lanjut.",
        "regulationRef": "SOTK Pasal 36 ayat (2) huruf b; standar/pedoman SPMI yang disahkan dan berlaku"
      },
      {
        "id": "PTI-PDPT_32",
        "no": "32",
        "area": "Administrasi dan Sumber Daya",
        "question": "Apakah dokumentasi teknis, inventaris perangkat dan infrastruktur TI, informasi lisensi perangkat lunak, serta arsip pemeliharaan dan layanan yang menjadi tanggung jawab PTI & PDPT dikelola secara tertib dan dapat ditelusuri?",
        "evidenceGuide": "Dokumentasi sistem; inventaris teknis/perangkat; daftar atau informasi lisensi; arsip pemeliharaan; arsip layanan; rekonsiliasi inventaris dengan unit pengelola aset bila diperlukan.",
        "regulationRef": "SOTK Pasal 36 ayat (2) huruf d; Pasal 37 ayat (6) huruf h, j–k"
      }
    ],
    "guides": [],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "Sekretariat-Univ",
    "shortName": "Sekretariat Univ",
    "fullName": "Sekretariat Universitas",
    "sheetTitle": "Matriks AMI Sekretariat Universitas UNIMEN",
    "category": "Biro",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 43",
    "driveId": "1nadsLpvPpvDda7mAe0jgtzj_AdWkrPqvm9z9MVtgkvw",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1nadsLpvPpvDda7mAe0jgtzj_AdWkrPqvm9z9MVtgkvw/edit?usp=sharing",
    "areas": [
      "Administrasi dan Notulensi Pimpinan",
      "Keprotokoleran Pimpinan",
      "Tata Usaha dan Kearsipan Kesekretariatan",
      "Layanan Tamu VVIP",
      "Proses dan Administrasi Produk Hukum",
      "Layanan Informasi dan Keamanan"
    ],
    "items": [
      {
        "id": "Sekretariat-Univ_1",
        "no": "1",
        "area": "Administrasi dan Notulensi Pimpinan",
        "question": "Apakah perencanaan administrasi kegiatan pimpinan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Perencanaan dan penyiapan administrasi kegiatan Rektor/Wakil Rektor dilakukan berdasarkan agenda, arahan, dan penugasan yang diterima Sekretariat.\nBatas kewenangan: Terbatas pada administrasi kegiatan pimpinan; tidak mencakup seluruh administrasi unit universitas.",
        "evidenceGuide": "Agenda/penugasan pimpinan; daftar kebutuhan administrasi; korespondensi; dokumen persiapan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Dosen dan Tenaga Kependidikan 2026 (Standar Masukan), relevan pada kecukupan, kualifikasi, penugasan, pengembangan, dan layanan tenaga kependidikan/personel pendukung. Standar Pembiayaan Pendidikan (Standar Masukan), relevan pada perencanaan dan dukungan pembiayaan operasional sesuai kewenangan."
      },
      {
        "id": "Sekretariat-Univ_2",
        "no": "2",
        "area": "Administrasi dan Notulensi Pimpinan",
        "question": "Apakah pengelolaan agenda pimpinan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Agenda Rektor/Wakil Rektor yang dikelola Sekretariat dicatat, diperbarui, dan dikomunikasikan kepada pihak terkait.\nBatas kewenangan: Prioritas dan keputusan kehadiran pimpinan tetap pada pimpinan.",
        "evidenceGuide": "Agenda pimpinan; undangan; kalender kegiatan; bukti pembaruan/koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_3",
        "no": "3",
        "area": "Administrasi dan Notulensi Pimpinan",
        "question": "Apakah penyiapan bahan administrasi rapat telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Undangan, daftar hadir, bahan administratif, dan kebutuhan dokumentasi rapat pimpinan disiapkan serta disampaikan kepada pihak yang berhak.\nBatas kewenangan: Substansi bahan rapat disiapkan unit pemilik materi; akses dokumen mengikuti kewenangan.",
        "evidenceGuide": "Undangan; daftar hadir; bahan administratif; bukti distribusi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_4",
        "no": "4",
        "area": "Administrasi dan Notulensi Pimpinan",
        "question": "Apakah pencatatan dan notulensi rapat pimpinan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Rapat pimpinan yang ditugaskan untuk didokumentasikan memiliki catatan/notulensi yang merekam pokok pembahasan, keputusan/arahan, dan tindak lanjut secara akurat.\nBatas kewenangan: Notulensi adalah rekaman rapat, bukan pengganti keputusan resmi atau penetapan pimpinan.",
        "evidenceGuide": "Notulensi; daftar hadir; catatan keputusan/arahan; dokumentasi rapat.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_5",
        "no": "5",
        "area": "Administrasi dan Notulensi Pimpinan",
        "question": "Apakah pemantauan tindak lanjut administratif telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Penugasan atau tindak lanjut administratif hasil rapat/arahan pimpinan dicatat, diteruskan kepada unit terkait, dan status penyampaiannya dapat ditelusuri.\nBatas kewenangan: Sekretariat memantau alur administrasi dan status pelaporan, bukan melaksanakan tugas substantif unit penerima.",
        "evidenceGuide": "Daftar tindak lanjut; disposisi; korespondensi; bukti penerusan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_6",
        "no": "6",
        "area": "Keprotokoleran Pimpinan",
        "question": "Apakah perencanaan kegiatan keprotokoleran telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Kebutuhan keprotokoleran pimpinan pada kegiatan resmi yang menjadi lingkup Sekretariat direncanakan berdasarkan agenda dan susunan acara.\nBatas kewenangan: Fokus pada tata acara/protokol pimpinan; bukan pengelolaan keseluruhan acara oleh unit penyelenggara.",
        "evidenceGuide": "Rundown; susunan acara; rencana protokol; korespondensi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Dosen dan Tenaga Kependidikan 2026 (Standar Masukan), relevan pada kecukupan, kualifikasi, penugasan, pengembangan, dan layanan tenaga kependidikan/personel pendukung. Standar Pembiayaan Pendidikan (Standar Masukan), relevan pada perencanaan dan dukungan pembiayaan operasional sesuai kewenangan. Standar Sarana dan Prasarana Pembelajaran (Standar Masukan), relevan secara terbatas pada kecukupan, keamanan, aksesibilitas, dan pemeliharaan sarana/prasarana yang digunakan untuk layanan."
      },
      {
        "id": "Sekretariat-Univ_7",
        "no": "7",
        "area": "Keprotokoleran Pimpinan",
        "question": "Apakah penyiapan tata tempat dan tata penghormatan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Penyiapan tata tempat, tata upacara, dan tata penghormatan pimpinan pada kegiatan yang ditangani Sekretariat dilaksanakan sesuai ketentuan protokoler yang relevan.\nBatas kewenangan: Penilaian hanya atas kegiatan yang ditangani/dikoordinasikan Sekretariat; sarana fisik dikoordinasikan dengan BAUKSPK.",
        "evidenceGuide": "Susunan tempat; susunan acara; checklist protokol; dokumentasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Standar Sarana dan Prasarana Pembelajaran (Standar Masukan), relevan secara terbatas pada kecukupan, keamanan, aksesibilitas, dan pemeliharaan sarana/prasarana yang digunakan untuk layanan."
      },
      {
        "id": "Sekretariat-Univ_8",
        "no": "8",
        "area": "Keprotokoleran Pimpinan",
        "question": "Apakah koordinasi penerimaan dan pendampingan pimpinan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Koordinasi protokoler atas kedatangan, pendampingan, dan pergerakan pimpinan selama kegiatan resmi dilaksanakan sesuai susunan acara.\nBatas kewenangan: Berbeda dari layanan penerimaan tamu VVIP; butir ini berfokus pada pimpinan universitas.",
        "evidenceGuide": "Rundown; pembagian tugas; catatan koordinasi; dokumentasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_9",
        "no": "9",
        "area": "Keprotokoleran Pimpinan",
        "question": "Apakah evaluasi layanan keprotokoleran telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Pelaksanaan tugas keprotokoleran yang ditangani Sekretariat ditinjau dan kendala yang ditemukan ditindaklanjuti.\nBatas kewenangan: Tidak mensyaratkan survei formal jika belum ada ketentuan; bukti evaluasi dapat berupa catatan dan tindak lanjut yang dapat diverifikasi.",
        "evidenceGuide": "Catatan evaluasi; umpan balik penyelenggara/pimpinan; bukti tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_10",
        "no": "10",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah pengelolaan surat masuk telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Surat masuk yang dialamatkan kepada Rektor/universitas dan menjadi lingkup Sekretariat diterima, diregistrasi, serta diteruskan melalui mekanisme yang berlaku.\nBatas kewenangan: Surat yang dikelola langsung oleh fakultas/biro/unit tidak otomatis menjadi objek audit Sekretariat.",
        "evidenceGuide": "Register surat; aplikasi persuratan; tanda terima; lembar disposisi; bukti penerusan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_11",
        "no": "11",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah pengelolaan surat keluar telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Surat keluar yang diproses melalui Sekretariat diperiksa kelengkapan administratifnya, diregistrasi, dan didistribusikan kepada tujuan.\nBatas kewenangan: Isi dan otorisasi surat berada pada unit pemrakarsa/pejabat penandatangan.",
        "evidenceGuide": "Register surat keluar; naskah final; bukti pengiriman; catatan koreksi administratif.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_12",
        "no": "12",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah pengelolaan disposisi telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Disposisi pimpinan yang diterima Sekretariat dicatat dan diteruskan kepada unit/pihak yang dituju dengan jejak penyampaian yang dapat ditelusuri.\nBatas kewenangan: Akuntabilitas pelaksanaan substansi disposisi berada pada unit penerima sesuai penugasan.",
        "evidenceGuide": "Lembar/aplikasi disposisi; register; bukti penerusan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_13",
        "no": "13",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah pengelolaan arsip kesekretariatan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Arsip surat dan dokumen kesekretariatan yang menjadi tanggung jawab Sekretariat ditata, disimpan, dan dapat ditemukan kembali sesuai ketentuan kearsipan yang berlaku.\nBatas kewenangan: Tidak mencakup arsip khusus akademik, keuangan, SDM, kemahasiswaan, atau unit lain.",
        "evidenceGuide": "Daftar arsip; klasifikasi/indeks; penyimpanan fisik/digital; uji temu kembali.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_14",
        "no": "14",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah pengendalian akses dokumen telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Dokumen kesekretariatan dikelola dan didistribusikan dengan memperhatikan klasifikasi, kerahasiaan, dan kewenangan akses.\nBatas kewenangan: Auditor hanya memeriksa bukti yang relevan dan berwenang; tidak meminta pembukaan data pribadi/rahasia yang tidak diperlukan.",
        "evidenceGuide": "Pengaturan akses; bukti distribusi; klasifikasi dokumen; konfirmasi penanggung jawab.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_15",
        "no": "15",
        "area": "Tata Usaha dan Kearsipan Kesekretariatan",
        "question": "Apakah ketertiban administrasi layanan kesekretariatan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Permintaan layanan tata usaha yang menjadi lingkup Sekretariat diterima, dicatat atau ditelusuri, dan ditangani sesuai mekanisme yang berlaku.\nBatas kewenangan: Jika SOP belum ditetapkan, ketiadaannya tidak otomatis menjadi ketidakpatuhan; periksa dasar penugasan dan praktik aktual.",
        "evidenceGuide": "Register/buku layanan; formulir; korespondensi; sampel berkas; wawancara.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_16",
        "no": "16",
        "area": "Layanan Tamu VVIP",
        "question": "Apakah perencanaan penerimaan tamu VVIP telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Rencana penerimaan tamu VVIP disiapkan berdasarkan konfirmasi kunjungan, agenda, arahan pimpinan, dan kebutuhan layanan.\nBatas kewenangan: Status VVIP dan bentuk layanan mengikuti ketentuan/penetapan universitas; jangan diasumsikan untuk semua tamu.",
        "evidenceGuide": "Surat/konfirmasi kunjungan; agenda; rencana penerimaan; korespondensi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Dosen dan Tenaga Kependidikan 2026 (Standar Masukan), relevan pada kecukupan, kualifikasi, penugasan, pengembangan, dan layanan tenaga kependidikan/personel pendukung. Standar Pembiayaan Pendidikan (Standar Masukan), relevan pada perencanaan dan dukungan pembiayaan operasional sesuai kewenangan. Standar Sarana dan Prasarana Pembelajaran (Standar Masukan), relevan secara terbatas pada kecukupan, keamanan, aksesibilitas, dan pemeliharaan sarana/prasarana yang digunakan untuk layanan."
      },
      {
        "id": "Sekretariat-Univ_17",
        "no": "17",
        "area": "Layanan Tamu VVIP",
        "question": "Apakah koordinasi layanan kunjungan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Koordinasi penerimaan dan pendampingan tamu VVIP dengan unit terkait dilakukan sebelum dan selama kunjungan.\nBatas kewenangan: Fasilitas, ruang, perlengkapan, dan konsumsi dikoordinasikan dengan BAUKSPK sesuai pembagian tugas.",
        "evidenceGuide": "Rundown; pembagian tugas; bukti koordinasi; catatan kebutuhan tamu.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_18",
        "no": "18",
        "area": "Layanan Tamu VVIP",
        "question": "Apakah pelaksanaan penerimaan tamu VVIP telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Penerimaan dan pendampingan tamu VVIP dilaksanakan sesuai rencana dan arahan pimpinan serta terdokumentasi secara proporsional.\nBatas kewenangan: Fokus pada layanan penerimaan tamu; tidak mengulang penilaian tata protokol pimpinan yang sudah tercakup di Area B.",
        "evidenceGuide": "Catatan pelaksanaan; dokumentasi yang diizinkan; laporan kegiatan; konfirmasi penyelenggara.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Standar Sarana dan Prasarana Pembelajaran (Standar Masukan), relevan secara terbatas pada kecukupan, keamanan, aksesibilitas, dan pemeliharaan sarana/prasarana yang digunakan untuk layanan."
      },
      {
        "id": "Sekretariat-Univ_19",
        "no": "19",
        "area": "Layanan Tamu VVIP",
        "question": "Apakah evaluasi layanan tamu VVIP telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Kendala layanan tamu VVIP dan umpan balik yang relevan dicatat serta ditindaklanjuti untuk memperbaiki layanan berikutnya.\nBatas kewenangan: Penilaian hanya pada aspek layanan yang dikendalikan Sekretariat.",
        "evidenceGuide": "Catatan evaluasi; umpan balik; bukti tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_20",
        "no": "20",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah penerimaan usulan produk hukum telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Usulan pembentukan atau perubahan produk hukum yang masuk ke Sekretariat diregistrasi dan diteruskan untuk diproses sesuai arahan/mekanisme universitas.\nBatas kewenangan: Unit pemrakarsa menetapkan kebutuhan dan menyiapkan substansi awal.",
        "evidenceGuide": "Surat usulan; register; disposisi; identitas unit pemrakarsa.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_21",
        "no": "21",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah telaah administratif dan hukum substantif rancangan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Kelengkapan administratif, struktur, format, dasar kewenangan, dasar hukum, konsistensi dengan peraturan yang lebih tinggi/ketentuan internal, serta teknik penyusunan rancangan produk hukum ditelaah dan dicatat sebelum proses penetapan.\nBatas kewenangan: Sekretariat melakukan telaah hukum substantif sesuai mandat dan kompetensi; unit pemrakarsa bertanggung jawab atas substansi teknis/kebijakan; penetapan tetap pada pejabat berwenang.",
        "evidenceGuide": "Checklist telaah administratif dan hukum; draf terkendali; catatan analisis/koreksi hukum; matriks kesesuaian dasar hukum; riwayat revisi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_22",
        "no": "22",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah pembahasan dan penyempurnaan rancangan produk hukum telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Telaah hukum dan pembahasan rancangan difasilitasi; masukan hukum, hasil pembahasan, dan perubahan rancangan terdokumentasi serta ditindaklanjuti.\nBatas kewenangan: Telaah dilakukan dalam lingkup kewenangan Sekretariat; apabila diperlukan pendapat/validasi pihak eksternal atau ahli, proses konsultasi dan hasilnya didokumentasikan.",
        "evidenceGuide": "Undangan; daftar hadir; notulensi; matriks masukan hukum; catatan konsultasi; versi draf.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_23",
        "no": "23",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah fasilitasi pembahasan dan harmonisasi telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Pembahasan rancangan produk hukum difasilitasi apabila diperlukan dan hasil masukan/perubahannya terdokumentasi.\nBatas kewenangan: Gunakan istilah harmonisasi hanya jika proses tersebut memang dilakukan/ditugaskan; tidak mengasumsikan kewenangan harmonisasi hukum formal.",
        "evidenceGuide": "Undangan; daftar hadir; notulensi; matriks masukan; versi draf.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_24",
        "no": "24",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah administrasi penetapan dan distribusi telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Produk hukum yang telah ditetapkan pejabat berwenang dicatat, diberi nomor sesuai mekanisme, didistribusikan, dan diarsipkan oleh Sekretariat.\nBatas kewenangan: Penetapan/pengesahan tetap kewenangan pejabat berwenang; Sekretariat tidak boleh mengubah substansi setelah penetapan.",
        "evidenceGuide": "Produk hukum final; register; bukti distribusi; arsip.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_25",
        "no": "25",
        "area": "Proses dan Administrasi Produk Hukum",
        "question": "Apakah pemeliharaan dokumentasi produk hukum telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Dokumentasi produk hukum dipelihara sehingga nomor, tanggal, pejabat penetap, versi, serta perubahan/pencabutan (jika ada) dapat ditelusuri.\nBatas kewenangan: Status berlaku/tidak berlaku harus didasarkan pada produk hukum/keputusan resmi, bukan penilaian sepihak Sekretariat.",
        "evidenceGuide": "Daftar/register produk hukum; salinan final; riwayat perubahan; bukti pencabutan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Belum ditemukan standar internal khusus produk hukum dalam dokumen yang diperiksa; SOTK dan ketentuan hukum yang berlaku menjadi acuan utama."
      },
      {
        "id": "Sekretariat-Univ_26",
        "no": "26",
        "area": "Layanan Informasi dan Keamanan",
        "question": "Apakah pengelolaan layanan informasi telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Permintaan informasi yang menjadi lingkup Sekretariat diterima, dicatat, dan ditanggapi atau diteruskan kepada unit/pejabat yang berwenang.\nBatas kewenangan: Jangan menyamakan fungsi ini dengan kehumasan/media partnership yang dikelola unit Kehumasan.",
        "evidenceGuide": "Register permintaan; korespondensi; bukti jawaban/penerusan; catatan waktu layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi."
      },
      {
        "id": "Sekretariat-Univ_27",
        "no": "27",
        "area": "Layanan Informasi dan Keamanan",
        "question": "Apakah kecukupan dan kompetensi petugas keamanan telah dipastikan sesuai kebutuhan layanan dan ketentuan yang berlaku?\nKriteria: Jumlah, kualifikasi, penugasan, dan kebutuhan pembinaan petugas keamanan diidentifikasi sesuai cakupan layanan.\nBatas kewenangan: Sekretariat mengelola petugas keamanan; pemenuhan anggaran/keputusan kepegawaian mengikuti kewenangan pejabat terkait.",
        "evidenceGuide": "Surat tugas/kontrak sesuai status petugas; daftar petugas; jadwal/pembagian shift; pembagian area; catatan pengarahan; laporan pengawasan; laporan kejadian.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Dosen dan Tenaga Kependidikan 2026 (Standar Masukan), relevan pada kecukupan, kualifikasi, penugasan, dan pengembangan tenaga kependidikan/personel pendukung. Status pengesahan perlu diverifikasi."
      },
      {
        "id": "Sekretariat-Univ_28",
        "no": "28",
        "area": "Layanan Informasi dan Keamanan",
        "question": "Apakah pengelolaan operasional petugas keamanan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Penugasan, penjadwalan, pembagian area/tugas, pengarahan, pengawasan, dan pelaporan petugas keamanan dilaksanakan secara tertib dan terdokumentasi.",
        "evidenceGuide": "Surat tugas/jadwal; catatan koordinasi; laporan petugas; daftar kontak eskalasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Standar Sarana dan Prasarana Pembelajaran (Standar Masukan), relevan secara terbatas pada kecukupan, keamanan, aksesibilitas, dan pemeliharaan sarana/prasarana yang digunakan untuk layanan."
      },
      {
        "id": "Sekretariat-Univ_29",
        "no": "29",
        "area": "Layanan Informasi dan Keamanan",
        "question": "Apakah evaluasi layanan informasi dan pengelolaan keamanan telah dilaksanakan sesuai kriteria dan kewenangan Sekretariat?\nKriteria: Layanan informasi dan pengelolaan petugas keamanan dievaluasi secara berkala; hasil evaluasi, kendala, kebutuhan pembinaan, dan tindak lanjut perbaikan dicatat.\nBatas kewenangan: Evaluasi mencakup pelaksanaan tugas dan kinerja layanan petugas keamanan yang dikelola Sekretariat serta layanan informasi dalam lingkupnya.",
        "evidenceGuide": "Rekap permintaan informasi; evaluasi layanan keamanan; catatan pengawasan petugas; keluhan/insiden; bukti pembinaan dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pengelolaan Pendidikan (Kode Draft: STD/SPMI-UNIMEN/III/A-004; kedudukan: Standar Proses), relevan pada perencanaan, pelaksanaan, pengawasan/pengendalian, tata kelola, manajemen risiko, serta pengelolaan data/informasi. Dimensi luaran dimaknai sebagai keluaran layanan/dokumen Sekretariat, bukan luaran pendidikan mahasiswa."
      },
      {
        "id": "Sekretariat-Univ_30",
        "no": "30",
        "area": "Layanan Informasi dan Keamanan",
        "question": "Apakah ketersediaan sumber daya pendukung layanan informasi dan keamanan telah direncanakan serta dipenuhi sesuai kebutuhan dan kewenangan Sekretariat?\nKriteria: Kebutuhan anggaran operasional, perlengkapan kerja, sarana komunikasi, dan fasilitas pendukung layanan informasi/keamanan diidentifikasi, diusulkan, dan dipenuhi melalui mekanisme universitas.\nBatas kewenangan: Sekretariat mengidentifikasi dan mengusulkan kebutuhan; persetujuan anggaran dan pengadaan mengikuti kewenangan pejabat/unit terkait.",
        "evidenceGuide": "Analisis kebutuhan; usulan/RKA; realisasi anggaran; daftar inventaris/perlengkapan; catatan pemeliharaan; bukti koordinasi dengan BAUKSPK atau unit terkait.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 43; klarifikasi pembagian kewenangan unit.",
        "internalStandard": "Standar Pembiayaan Pendidikan dan Standar Sarana dan Prasarana Pembelajaran (keduanya Standar Masukan), relevan pada dukungan pembiayaan operasional dan ketersediaan fasilitas. Batas tanggung jawab Sekretariat perlu dibedakan dari BAUKSPK/unit teknis; status pengesahan standar perlu diverifikasi."
      }
    ],
    "guides": [
      "PETUNJUK PENGGUNAAN",
      "1. Instrumen terdiri atas 30 butir dalam 6 area audit.",
      "2. Auditor mengisi skor pada kolom G, fakta/bukti aktual, kesimpulan/temuan, dan rekomendasi/RTL.",
      "3. Skor 0 = Tidak ada bukti; 1 = Tahap awal; 2 = Sebagian terpenuhi; 3 = Terpenuhi; 4 = Efektif dan meningkat.",
      "4. N/A hanya digunakan jika butir benar-benar tidak berlaku; alasan dicatat dan disetujui auditor.",
      "5. Sel kosong dan N/A diabaikan dalam perhitungan rata-rata pada sheet Ringkasan.",
      "6. Bukti dapat berupa SK, surat, disposisi, register, dokumen layanan, rekaman sistem, laporan, korespondensi, notulensi, wawancara, observasi, dan konfirmasi."
    ],
    "regulations": [],
    "authorityNotes": []
  },
  {
    "id": "LP2AIK",
    "shortName": "LP2AIK",
    "fullName": "Lembaga Pengkajian, Pengamalan Al-Islam & Kemuhammadiyahan",
    "sheetTitle": "Matriks Instrumen AMI LP2AIK UNIMEN",
    "category": "Lembaga",
    "sotkRef": "SOTK UNIMEN 2024 Pasal 30–31",
    "driveId": "1iWkT2ZIE98jpOVxLinre0jn4LUYtG8ML0D8RfyR-RpA",
    "driveUrl": "https://docs.google.com/spreadsheets/d/1iWkT2ZIE98jpOVxLinre0jn4LUYtG8ML0D8RfyR-RpA/edit?usp=sharing",
    "areas": [
      "Tata kelola dan perencanaan",
      "Pembelajaran dan pengembangan AIK",
      "Kompetensi AIK mahasiswa dan lulusan",
      "Pembinaan sivitas akademika",
      "Layanan akademik dan kemahasiswaan",
      "Penelitian, PkM, publikasi dan HKI bidang AIK",
      "Kerja sama dan jejaring AIK",
      "Layanan nonakademik dan unit layanan",
      "Pendanaan, SDM dan fasilitas",
      "Data, pelaporan dan peningkatan"
    ],
    "items": [
      {
        "id": "LP2AIK_1",
        "no": "1",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah LP2AIK memiliki rencana kerja terpadu yang mencakup perencanaan, pelaksanaan, evaluasi, pengendalian, dan peningkatan kegiatan AIK serta mencakup fungsi akademik dan nonakademik sesuai mandat SOTK?",
        "evidenceGuide": "Renstra/Renop/RKT atau rencana kerja tahunan; peta program akademik dan nonakademik; target; laporan pelaksanaan dan evaluasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1)–(2); Pasal 31 ayat (1)–(3)."
      },
      {
        "id": "LP2AIK_2",
        "no": "2",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah struktur pengelola, pembagian tugas, penugasan, dan mekanisme koordinasi LP2AIK ditetapkan serta dijalankan sesuai kewenangan?",
        "evidenceGuide": "SK pengelola; struktur organisasi; uraian tugas; pembagian fungsi; surat tugas; notulen koordinasi.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (5) dan ayat (9); Pasal 31."
      },
      {
        "id": "LP2AIK_3",
        "no": "3",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah rencana dan target LP2AIK dikaitkan dengan Sasaran 8 IKU UNIMEN serta diturunkan ke dalam dokumen perencanaan dan penganggaran yang relevan? (Sasaran 8 IKU UNIMEN meliputi:Kompetensi AIK lulusan, Kemampuan membaca Al-Qur'an, Kemampuan wudhu dan shalat rawatib, Kemampuan shalat jenazah, Partisipasi shalat berjamaah, Partisipasi pembinaan AIK, Kawasan kampus tanpa rokok)",
        "evidenceGuide": "Matriks program–IKU; Renstra/Renop; RKAT; target tahunan; laporan realisasi. Verifikasi bahwa dokumen dan target merupakan versi yang berlaku.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 8; Standar Umum AIK 2020 hlm. 137 hanya jika status keberlakuannya disahkan; SOTK Pasal 30–31."
      },
      {
        "id": "LP2AIK_4",
        "no": "4",
        "area": "Tata kelola dan perencanaan",
        "question": "Apakah dokumen induk, pedoman, kebijakan, SOP, dan administrasi LP2AIK tersedia, ditetapkan oleh pejabat berwenang, serta digunakan dalam pelaksanaan layanan kelembagaan?",
        "evidenceGuide": "Dokumen induk; kebijakan/pedoman/SOP; nomor dan tanggal pengesahan; formulir; arsip; bukti penerapan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (4); kebijakan internal AIK yang telah disahkan."
      },
      {
        "id": "LP2AIK_5",
        "no": "5",
        "area": "Pembelajaran dan pengembangan AIK",
        "question": "Apakah fungsi Pusat Pengembangan Pembelajaran AIK, Kelompok Keahlian Dosen bidang AIK, dan Pusat Pembelajaran AIK yang tercantum dalam SOTK telah memiliki penanggung jawab/penugasan, program kerja, serta mekanisme koordinasi dan evaluasi?",
        "evidenceGuide": "Periksa secara terpisah untuk setiap unsur yang secara faktual telah dibentuk/ditugaskan: (a) SK atau dokumen pembentukan/penugasan; (b) penanggung jawab dan uraian tugas; (c) program kerja dan jadwal; (d) bukti kegiatan/layanan; (e) laporan evaluasi. Jika unsur belum dibentuk, periksa rencana tindak lanjut dan dasar keputusan; jangan mengasumsikan keberadaannya.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf a dan g."
      },
      {
        "id": "LP2AIK_6",
        "no": "6",
        "area": "Pembelajaran dan pengembangan AIK",
        "question": "Apakah kebutuhan peningkatan kapasitas dosen dan tenaga kependidikan dalam mengintegrasikan nilai AIK dengan bidang keilmuan telah diidentifikasi dan ditindaklanjuti melalui program pembinaan yang dievaluasi?",
        "evidenceGuide": "Analisis kebutuhan; hasil pemetaan kompetensi; rencana/program pembinaan; materi; daftar peserta; penugasan narasumber; hasil evaluasi peserta/kegiatan; bukti tindak lanjut. Bedakan peran LP2AIK dari kewenangan pengelolaan kepegawaian unit SDM/fakultas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf b; IKU Sasaran 8 sepanjang relevan."
      },
      {
        "id": "LP2AIK_7",
        "no": "7",
        "area": "Pembelajaran dan pengembangan AIK",
        "question": "Apakah LP2AIK memberikan fasilitasi atau rekomendasi pengembangan kurikulum dan/atau materi pembelajaran AIK kepada unit akademik yang berwenang sesuai penugasan?",
        "evidenceGuide": "Bahan telaah; masukan tertulis; undangan/notulen koordinasi; rekomendasi LP2AIK; bukti penyampaian kepada P4/fakultas/prodi; tanggapan atau tindak lanjut unit pemilik kurikulum. Tidak menilai LP2AIK sebagai pemilik atau pengesah kurikulum/RPS.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf a dan g; SK/ketentuan penugasan yang berlaku. LP2AIK dinilai sebagai fasilitator, bukan pemilik kurikulum."
      },
      {
        "id": "LP2AIK_8",
        "no": "8",
        "area": "Pembelajaran dan pengembangan AIK",
        "question": "Apakah LP2AIK melaksanakan pemantauan/evaluasi terhadap aspek pembelajaran AIK yang menjadi ruang lingkup tugasnya dan menyampaikan rekomendasi perbaikan kepada unit akademik terkait?",
        "evidenceGuide": "Instrumen dan jadwal pemantauan; sampel hasil pemantauan; analisis temuan; rekomendasi tertulis; bukti penyampaian; status tindak lanjut unit akademik. Skor LP2AIK hanya pada kualitas fungsi pemantauan/evaluasi dan rekomendasinya.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf a; SK/ketentuan penugasan yang berlaku. Penilaian dibatasi pada fungsi evaluator/fasilitator LP2AIK."
      },
      {
        "id": "LP2AIK_9",
        "no": "9",
        "area": "Kompetensi AIK mahasiswa dan lulusan",
        "question": "Apakah LP2AIK memiliki pedoman, instrumen, jadwal, penilai, dan mekanisme pelaporan yang memadai untuk pelaksanaan asesmen kompetensi dasar AIK mahasiswa?",
        "evidenceGuide": "Pedoman asesmen yang berlaku; kisi-kisi/instrumen dan rubrik; SK/penugasan penilai; jadwal dan daftar peserta; prosedur pengolahan/pelaporan; bukti sosialisasi dan pengendalian mutu asesmen. Butir ini menilai tata kelola umum asesmen; kemampuan spesifik diperiksa pada butir 10–12.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf f–g; SK/pedoman asesmen AIK yang berlaku."
      },
      {
        "id": "LP2AIK_10",
        "no": "10",
        "area": "Kompetensi AIK mahasiswa dan lulusan",
        "question": "Apakah asesmen kemampuan membaca Al-Qur’an mahasiswa dilaksanakan menggunakan kriteria yang ditetapkan universitas?",
        "evidenceGuide": "Instrumen/rubrik membaca Al-Qur’an; kriteria kelancaran dan tajwid/tahsin yang disahkan; daftar penilai dan peserta; hasil asesmen; rekapitulasi.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 8.A indikator 2; pedoman/ketentuan asesmen AIK yang berlaku."
      },
      {
        "id": "LP2AIK_11",
        "no": "11",
        "area": "Kompetensi AIK mahasiswa dan lulusan",
        "question": "Apakah asesmen kemampuan wudhu dan shalat rawatib mahasiswa dilaksanakan sesuai HPT Muhammadiyah dan pedoman universitas?",
        "evidenceGuide": "Panduan HPT yang digunakan; instrumen/rubrik praktik; daftar penilai/peserta; hasil asesmen; rekapitulasi dan tindak lanjut.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 8.A indikator 3; pedoman AIK/HPT yang berlaku."
      },
      {
        "id": "LP2AIK_12",
        "no": "12",
        "area": "Kompetensi AIK mahasiswa dan lulusan",
        "question": "Apakah asesmen kemampuan tata cara shalat jenazah mahasiswa dilaksanakan sesuai HPT Muhammadiyah dan pedoman universitas?",
        "evidenceGuide": "Panduan/materi; rubrik praktik; daftar penilai/peserta; hasil asesmen; rekapitulasi dan tindak lanjut.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 8.A indikator 4; pedoman AIK/HPT yang berlaku."
      },
      {
        "id": "LP2AIK_13",
        "no": "13",
        "area": "Kompetensi AIK mahasiswa dan lulusan",
        "question": "Apakah hasil asesmen kompetensi AIK mahasiswa dianalisis untuk memetakan kebutuhan pembinaan, dan apakah tindak lanjut/asesmen ulang yang menjadi tanggung jawab LP2AIK dipantau?",
        "evidenceGuide": "Rekap hasil asesmen; analisis per kompetensi; pemetaan mahasiswa/kelompok yang memerlukan pembinaan; rencana dan penugasan tindak lanjut; catatan kemajuan; hasil asesmen ulang. Fokus pada tindak lanjut hasil asesmen mahasiswa, bukan pengulangan umum pembinaan sivitas pada butir 14–18.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf f–g; pedoman asesmen dan pembinaan AIK yang berlaku."
      },
      {
        "id": "LP2AIK_14",
        "no": "14",
        "area": "Pembinaan sivitas akademika",
        "question": "Apakah program pembinaan AIK/kajian keislaman bagi kelompok sasaran yang menjadi cakupan LP2AIK direncanakan, dikoordinasikan, dilaksanakan, dan dievaluasi secara periodik?",
        "evidenceGuide": "Kalender/program pembinaan; kelompok sasaran (pimpinan, dosen, tenaga kependidikan, mahasiswa) yang ditetapkan; jadwal dan materi; undangan/daftar hadir; laporan kegiatan; evaluasi; rekap partisipasi per kelompok dan periode. Laporkan cakupan masing-masing kelompok secara terpisah bila datanya tersedia.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1)–(2); IKU Sasaran 8.B indikator 6; Standar Umum AIK 2020 hlm. 138–139 hanya jika berlaku."
      },
      {
        "id": "LP2AIK_15",
        "no": "15",
        "area": "Pembinaan sivitas akademika",
        "question": "Apakah LP2AIK memantau, mencatat, menganalisis, dan melaporkan partisipasi pimpinan dan karyawan dalam shalat berjamaah ketika azan sesuai penugasan dan definisi operasional IKU yang berlaku?",
        "evidenceGuide": "Dokumen penugasan/kebijakan; definisi populasi dan denominator; periode dan metode sampling/pencatatan; sumber data; rekap kehadiran/partisipasi; analisis capaian; laporan dan tindak lanjut. Jika definisi operasional atau penugasan belum ditetapkan, catat sebagai kebutuhan klarifikasi; jangan membuat denominator sendiri.",
        "regulationRef": "IKU UNIMEN 2024–2028 Sasaran 8.B indikator 5; SOTK UNIMEN 2024 Pasal 30 ayat (1)–(2); ketentuan internal yang berlaku."
      },
      {
        "id": "LP2AIK_16",
        "no": "16",
        "area": "Pembinaan sivitas akademika",
        "question": "Apakah LP2AIK mengoordinasikan pembinaan SDM dan kebutuhan fasilitas AIK serta pendelegasian kegiatan pembinaan kepada unit kerja sesuai mandat SOTK?",
        "evidenceGuide": "Peta kegiatan pembinaan per unit; surat tugas/pendelegasian; penanggung jawab; jadwal; bukti koordinasi; laporan unit; catatan pemantauan. Untuk fasilitas, nilai koordinasi kebutuhan dan tindak lanjut, bukan kepemilikan aset.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (2)."
      },
      {
        "id": "LP2AIK_17",
        "no": "17",
        "area": "Pembinaan sivitas akademika",
        "question": "Apakah instruktur/pembina yang ditugaskan pada kegiatan AIK memiliki kompetensi, pengalaman, dan kesesuaian penugasan berdasarkan kriteria yang ditetapkan atau disetujui universitas?",
        "evidenceGuide": "SK/penugasan; uraian tugas; kualifikasi pendidikan/pelatihan atau pengalaman relevan; rekam jejak; materi yang diampu; evaluasi kinerja. Sertifikat hanya menjadi syarat jika diwajibkan oleh ketentuan resmi. Jika standar kompetensi formal belum tersedia, catat sebagai rekomendasi pengembangan standar, bukan otomatis ketidaksesuaian.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30–31; standar/pedoman kompetensi instruktur yang telah disahkan. Jika belum ada standar formal, catat sebagai kebutuhan pengembangan kriteria, bukan otomatis ketidaksesuaian."
      },
      {
        "id": "LP2AIK_18",
        "no": "18",
        "area": "Pembinaan sivitas akademika",
        "question": "Apakah program pembinaan dan pembiasaan kehidupan Islami yang menjadi mandat/penugasan LP2AIK dikoordinasikan, dipantau, dan dievaluasi bersama unit pelaksana terkait?",
        "evidenceGuide": "Daftar program yang secara resmi menjadi cakupan LP2AIK; dokumen penugasan; rencana dan jadwal; bukti koordinasi dengan unit pelaksana; laporan pelaksanaan; hasil pemantauan/evaluasi; rekomendasi dan tindak lanjut. Indikator kawasan tanpa rokok atau pengelolaan fasilitas kampus tidak dibebankan kepada LP2AIK tanpa mandat tertulis.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1)–(2) dan Pasal 31 ayat (1) huruf f; kebijakan Kampus Islami yang berlaku. Tidak memasukkan indikator kawasan tanpa rokok sebagai kewajiban LP2AIK tanpa dasar penugasan."
      },
      {
        "id": "LP2AIK_19",
        "no": "19",
        "area": "Layanan akademik dan kemahasiswaan",
        "question": "Apakah UKM yang secara resmi berada dalam koordinasi/pembinaan LP2AIK memiliki pembina/penanggung jawab, program kerja, dan evaluasi kegiatan?",
        "evidenceGuide": "Daftar UKM yang ditetapkan berada dalam koordinasi LP2AIK; SK pembina/penugasan; program kerja; laporan kegiatan; evaluasi; bukti koordinasi dengan kemahasiswaan dan organisasi terkait. Jika tidak ada UKM dalam mandat LP2AIK pada periode audit, N/A dengan alasan dan bukti penetapan ruang lingkup.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf f."
      },
      {
        "id": "LP2AIK_20",
        "no": "20",
        "area": "Layanan akademik dan kemahasiswaan",
        "question": "Apakah program mentoring BTQ dan/atau ibadah yang menjadi tanggung jawab LP2AIK dilaksanakan berdasarkan pedoman, dipantau keterlaksanaannya, dan dievaluasi hasilnya?",
        "evidenceGuide": "Pedoman; desain program; penugasan mentor; kriteria kompetensi mentor; daftar peserta; jadwal dan kehadiran; instrumen/rekap asesmen; laporan; evaluasi program. Hindari menghitung ulang remediasi asesmen butir 13 kecuali merupakan bagian formal dari program mentoring.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf f; pedoman internal yang berlaku."
      },
      {
        "id": "LP2AIK_21",
        "no": "21",
        "area": "Layanan akademik dan kemahasiswaan",
        "question": "Apakah peran LP2AIK dalam pembinaan/pendampingan IMM Komisariat UNIMEN dilaksanakan sesuai penugasan dan ketentuan organisasi yang berlaku?",
        "evidenceGuide": "SK atau surat penugasan pembina/pendamping; program koordinasi; bukti komunikasi/kegiatan bersama; laporan sesuai kewenangan; evaluasi hubungan koordinasi. Audit tidak menilai keputusan internal organisasi otonom yang berada di luar kewenangan LP2AIK.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf f; ketentuan organisasi yang relevan."
      },
      {
        "id": "LP2AIK_22",
        "no": "22",
        "area": "Penelitian, PkM, publikasi dan HKI bidang AIK",
        "question": "Apakah agenda penelitian bidang AIK atau integrasi AIK dengan bidang keilmuan lain direncanakan/dikoordinasikan melalui Pusat Studi AIK sesuai mandat dan pembagian tugas dengan LPPM?",
        "evidenceGuide": "Roadmap/agenda penelitian; dokumen pembentukan dan penugasan Pusat Studi AIK; proposal; bukti koordinasi dengan LPPM; penetapan pelaksana; daftar kegiatan/penelitian yang benar-benar berada dalam cakupan LP2AIK. Jika Pusat Studi belum dibentuk/ditugaskan, verifikasi rencana dan keputusan pimpinan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf c."
      },
      {
        "id": "LP2AIK_23",
        "no": "23",
        "area": "Penelitian, PkM, publikasi dan HKI bidang AIK",
        "question": "Untuk penelitian AIK yang secara formal dikelola atau dikoordinasikan LP2AIK, apakah proses penelitian memenuhi standar penelitian dan ketentuan etika yang berlaku?",
        "evidenceGuide": "Sampel dokumen penelitian yang menjadi cakupan LP2AIK: proposal dan seleksi/review; persetujuan etik bila dipersyaratkan; surat tugas/kontrak; monitoring; laporan; luaran; penggunaan sumber daya. Terapkan standar penelitian nasional dan internal hanya pada penelitian yang benar-benar berada dalam ruang lingkup LP2AIK.",
        "regulationRef": "Permendiktisaintek 39/2025 Pasal 52–57 jo. perubahan 10/2026 sepanjang relevan; standar penelitian internal yang telah disahkan."
      },
      {
        "id": "LP2AIK_24",
        "no": "24",
        "area": "Penelitian, PkM, publikasi dan HKI bidang AIK",
        "question": "Apakah kegiatan PkM bidang AIK yang dikelola atau dikoordinasikan LP2AIK didasarkan pada kebutuhan mitra dan diarahkan pada penerapan keilmuan/integrasi AIK atau pengembangan Persyarikatan?",
        "evidenceGuide": "Analisis kebutuhan mitra; rencana/proposal; penugasan; bukti koordinasi dengan LPPM/unit terkait; pelaksanaan; laporan; luaran; umpan balik mitra dan evaluasi manfaat. Batasi pada kegiatan PkM yang tercatat sebagai cakupan LP2AIK.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf d."
      },
      {
        "id": "LP2AIK_25",
        "no": "25",
        "area": "Penelitian, PkM, publikasi dan HKI bidang AIK",
        "question": "Apakah luaran penelitian dan PkM bidang AIK yang menjadi cakupan LP2AIK didokumentasikan, didiseminasikan, dan/atau difasilitasi untuk publikasi atau HKI melalui koordinasi dengan unit berwenang?",
        "evidenceGuide": "Daftar luaran yang dapat ditelusuri ke kegiatan pada butir 22–24; artikel/prosiding/buku; bukti diseminasi; dokumen fasilitasi publikasi; bukti pengajuan/sertifikat HKI; koordinasi dengan LPPM/unit HKI. Jangan mengaudit ulang proses PkM pada butir ini; fokus pada pengelolaan luaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (1) huruf d–e; Permendiktisaintek 39/2025 Pasal 58–63 jo. perubahan 10/2026 sepanjang relevan; standar internal sah."
      },
      {
        "id": "LP2AIK_26",
        "no": "26",
        "area": "Kerja sama dan jejaring AIK",
        "question": "Apakah kerja sama AIK dengan lembaga dalam dan/atau luar negeri direncanakan dan ditindaklanjuti melalui kegiatan yang relevan dengan mandat LP2AIK?",
        "evidenceGuide": "Dokumen kerja sama yang masih berlaku; rencana implementasi; penetapan PIC; bukti kegiatan; laporan; evaluasi manfaat dan tindak lanjut. MoU tanpa kegiatan implementasi tidak otomatis dinilai sebagai kerja sama efektif.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (3); kebijakan kerja sama universitas yang berlaku."
      },
      {
        "id": "LP2AIK_27",
        "no": "27",
        "area": "Kerja sama dan jejaring AIK",
        "question": "Apakah kerja sama LP2AIK dengan Persyarikatan dalam bidang AIK direncanakan, dilaksanakan, dan dievaluasi sesuai mandat SOTK?",
        "evidenceGuide": "Program kerja sama; surat/nota kesepahaman atau penugasan; bukti koordinasi dengan unsur Persyarikatan; kegiatan nyata; laporan; evaluasi dan tindak lanjut.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (3)."
      },
      {
        "id": "LP2AIK_28",
        "no": "28",
        "area": "Layanan nonakademik dan unit layanan",
        "question": "Apakah LP2AIK memiliki inventaris layanan nonakademik/profit center yang tercantum dalam SOTK, disertai status keberadaan, dasar mandat, dan unit/pengelola yang bertanggung jawab?",
        "evidenceGuide": "Daftar layanan/unit yang relevan (misalnya LazisMu UNIMEN, DKM, AIK Press, KBIH) dengan status aktual; SK/dokumen pembentukan atau penugasan; struktur/pengelola; relasi koordinasi dengan LP2AIK. Butir ini hanya inventarisasi dan verifikasi mandat, bukan penilaian kinerja seluruh layanan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (2) huruf a."
      },
      {
        "id": "LP2AIK_29",
        "no": "29",
        "area": "Layanan nonakademik dan unit layanan",
        "question": "Untuk layanan umum (misalnya LazisMu UNIMEN dan Dewan Kemakmuran Masjid-DKM) yang secara resmi dikoordinasikan LP2AIK, apakah mekanisme koordinasi, pemantauan, dan pelaporan sesuai batas kewenangan telah berjalan?",
        "evidenceGuide": "Dokumen penetapan hubungan koordinasi; penanggung jawab; program layanan; laporan yang dapat diakses LP2AIK; notulen koordinasi; hasil pemantauan/evaluasi. N/A jika layanan tidak ada atau tidak berada dalam kewenangan/penugasan LP2AIK, dengan bukti pendukung.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (2) huruf b."
      },
      {
        "id": "LP2AIK_30",
        "no": "30",
        "area": "Layanan nonakademik dan unit layanan",
        "question": "Untuk unit usaha/layanan (misalnya AIK Press dan KBIH) yang secara resmi berada dalam koordinasi LP2AIK, apakah mandat, rencana kerja, dan pelaporan yang menjadi kewenangan LP2AIK telah dipantau dan dievaluasi?",
        "evidenceGuide": "Dokumen mandat/pembentukan; penetapan pengelola; rencana kerja; bukti koordinasi; laporan yang dapat diakses sesuai kewenangan; evaluasi dan tindak lanjut. Audit tidak mengambil alih audit keuangan/unit usaha oleh SPI atau unit berwenang. N/A bila tidak ada atau tidak ditugaskan.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 31 ayat (2) huruf c."
      },
      {
        "id": "LP2AIK_31",
        "no": "31",
        "area": "Pendanaan, SDM dan fasilitas",
        "question": "Apakah LP2AIK mengidentifikasi kebutuhan SDM, fasilitas, dan sarana-prasarana untuk pelaksanaan program AIK serta menyampaikan dan memantau usulan pemenuhannya kepada unit pemilik kewenangan?",
        "evidenceGuide": "Analisis kebutuhan berbasis program; daftar prioritas; usulan tertulis; bukti koordinasi; tanggapan/keputusan unit berwenang; status pemenuhan. Tidak mensyaratkan LP2AIK memiliki atau mengelola aset dan anggaran.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (2); standar sarana-prasarana yang berlaku sepanjang relevan."
      },
      {
        "id": "LP2AIK_32",
        "no": "32",
        "area": "Pendanaan, SDM dan fasilitas",
        "question": "Apakah LP2AIK menyusun rencana untuk mengakses sumber pendapatan dari kegiatan dan kerja sama LP2AIK sesuai SOTK dan mekanisme persetujuan universitas?",
        "evidenceGuide": "Identifikasi peluang kegiatan/kerja sama; rencana/proposal; analisis kelayakan sederhana bila relevan; bukti koordinasi/persetujuan pejabat berwenang; laporan perkembangan. Penilaian terbatas pada fungsi perencanaan akses sumber pendapatan, bukan kepemilikan anggaran/aset atau realisasi yang dikendalikan unit lain.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (4). LP2AIK dinilai pada fungsi perencanaan akses sumber pendapatan, bukan sebagai pemilik anggaran atau pengelola aset universitas."
      },
      {
        "id": "LP2AIK_33",
        "no": "33",
        "area": "Data, pelaporan dan peningkatan",
        "question": "Apakah LP2AIK mengelola data dan arsip kegiatan AIK yang dilaksanakan, dikoordinasikan, difasilitasi, atau dipantau sesuai tugas dan fungsinya?",
        "evidenceGuide": "Daftar data dan arsip; sumber data; penanggung jawab; periode pembaruan; kelengkapan dokumen program, asesmen, pembinaan, penelitian/PkM, kerja sama, dan layanan yang menjadi cakupan LP2AIK; pengendalian akses dan pencadangan bila ditetapkan kebijakan. Data unit lain hanya sejauh diterima/dikoordinasikan/dipantau LP2AIK.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1)–(2) dan Pasal 31 ayat (1)–(4). Untuk aktivitas unit lain, bukti dibatasi pada data yang diterima/dikoordinasikan/dipantau LP2AIK."
      },
      {
        "id": "LP2AIK_34",
        "no": "34",
        "area": "Data, pelaporan dan peningkatan",
        "question": "Apakah LP2AIK menyusun dan menyampaikan laporan kinerja/program secara periodik melalui jalur pertanggungjawaban yang ditetapkan?",
        "evidenceGuide": "Laporan periodik sesuai periode yang ditentukan; konsistensi antara rencana, realisasi, dan capaian; bukti penyampaian kepada pimpinan; catatan arahan; tindak lanjut. Pastikan format dan frekuensi mengikuti ketentuan universitas.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (9); Pasal 31."
      },
      {
        "id": "LP2AIK_35",
        "no": "35",
        "area": "Data, pelaporan dan peningkatan",
        "question": "Apakah LP2AIK menganalisis hasil monitoring dan evaluasi program AIK untuk mengidentifikasi capaian, kesenjangan, faktor penyebab, dan prioritas perbaikan?",
        "evidenceGuide": "Rekap capaian terhadap target yang sah; analisis tren; kesenjangan; akar masalah/faktor penghambat; hasil pembahasan; rekomendasi prioritas. Butir ini menilai mutu analisis, bukan efektivitas penyelesaian RTL.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1) dan Pasal 31 ayat (1)–(4). IKU digunakan hanya pada indikator yang relevan dan memiliki definisi operasional/penugasan yang berlaku."
      },
      {
        "id": "LP2AIK_36",
        "no": "36",
        "area": "Data, pelaporan dan peningkatan",
        "question": "Apakah tindakan perbaikan atas hasil monitoring dan evaluasi dilaksanakan, diverifikasi, dan dievaluasi efektivitasnya pada periode berikutnya?",
        "evidenceGuide": "Daftar RTL; PIC dan tenggat; bukti pelaksanaan; verifikasi penyelesaian; evaluasi efektivitas; bukti perubahan program/pedoman atau hasil yang membaik. Bedakan penyelesaian administratif dengan bukti bahwa perbaikan efektif.",
        "regulationRef": "SOTK UNIMEN 2024 Pasal 30 ayat (1); Pasal 31; kebijakan internal yang berlaku."
      }
    ],
    "guides": [
      "MATRIKS AMI LP2AIK – (36 BUTIR)",
      "Draf hasil tindak lanjut validasi dokumen; belum menjadi instrumen resmi sebelum dikonfirmasi dan disahkan.",
      "Isi kolom F dengan nomor, versi, tanggal penetapan, dan klausul dokumen internal yang benar-benar berlaku.",
      "Gunakan satu skor untuk setiap butir setelah memeriksa bukti objektif. Pilihan skor: 0, 1, 2, 3, 4, atau N/A.",
      "Skor 0: Tidak ada bukti; 1: Tahap awal; 2: Sebagian terpenuhi; 3: Terpenuhi; 4: Efektif dan meningkat.",
      "N/A hanya untuk butir di luar ruang lingkup/periode atau tidak ada mandat yang relevan; wajib diberi alasan pada kolom K dan disetujui auditor.",
      "Sel kosong dan N/A tidak dihitung dalam rerata. Ringkasan menghitung jumlah butir dan rerata skor per area.",
      "Kategori mayor/minor/observasi, sampling, dan mekanisme RTL mengikuti Pedoman AMI UNIMEN yang telah disahkan.",
      "SOTK UNIMEN 2024 Pasal 30–31 merupakan acuan utama. IKU Sasaran 8 digunakan setelah definisi operasional dan PIC diverifikasi.",
      "Standar AIK 2020 hanya menjadi referensi awal sampai status pengesahan, versi, dan masa berlakunya diverifikasi.",
      "LP2AIK dinilai sesuai kewenangan: koordinasi/fasilitasi/pembinaan/pemantauan/evaluasi atau pelaksanaan yang resmi ditugaskan.",
      "Instrumen ini tidak menganggap LP2AIK sebagai pemilik kurikulum/RPS, aset, anggaran, seluruh proses LPPM, organisasi otonom, atau unit usaha.",
      "Untuk penelitian dan PkM, gunakan regulasi dan standar yang berlaku hanya pada kegiatan yang benar-benar berada dalam ruang lingkup LP2AIK."
    ],
    "regulations": [
      {
        "doc": "SOTK UNIMEN 2024 Pasal 30",
        "substance": "Mandat LP2AIK: pelaksanaan AIK; koordinasi pembinaan SDM/fasilitas; pendelegasian pembinaan; kerja sama; akses sumber pendapatan; pertanggungjawaban."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 31 ayat (1)",
        "substance": "Fungsi akademik: koordinasi Pusat Pengembangan Pembelajaran AIK dan KKD; peningkatan kapasitas dosen/tendik; penelitian, PkM, publikasi/HKI integrasi AIK; UKM, mentoring BTQ/ibadah, pembina IMM; Pusat Pembelajaran AIK."
      },
      {
        "doc": "SOTK UNIMEN 2024 Pasal 31 ayat (2)–(4)",
        "substance": "Fungsi nonakademik: koordinasi layanan/profit center; layanan umum LazisMu UNIMEN dan DKM; profit AIK Press dan KBIH; kerja sama Persyarikatan; administrasi berdasarkan dokumen induk/mutu LP2AIK."
      },
      {
        "doc": "IKU UNIMEN 2024–2028 Sasaran 8.A",
        "substance": "Kompetensi AIK lulusan; kemampuan baca Al-Qur’an; praktik wudhu dan shalat rawatib sesuai HPT; shalat jenazah sesuai HPT."
      },
      {
        "doc": "IKU UNIMEN 2024–2028 Sasaran 8.B",
        "substance": "Partisipasi pimpinan/karyawan shalat berjamaah ketika azan; kehadiran sivitas dalam pembinaan AIK/kajian."
      },
      {
        "doc": "IKU UNIMEN 2024–2028 Sasaran 8.C",
        "substance": "Indikator sivitas akademika tidak merokok di area kampus; penanggung jawab operasional harus dikonfirmasi."
      },
      {
        "doc": "Permendiktisaintek 39/2025 Pasal 52–57",
        "substance": "Standar penelitian; diterapkan pada penelitian yang dikelola LP2AIK sesuai ruang lingkup dan ketentuan yang berlaku."
      },
      {
        "doc": "Permendiktisaintek 39/2025 Pasal 58–63",
        "substance": "Standar PkM; diterapkan pada PkM yang dikelola LP2AIK sesuai ruang lingkup dan ketentuan yang berlaku."
      }
    ],
    "authorityNotes": [
      {
        "aspect": "Butir 7–8: pembelajaran AIK",
        "boundary": "LP2AIK sebagai fasilitator dan evaluator. Audit fasilitasi, pemantauan, evaluasi, rekomendasi, dan tindak lanjut; bukan kepemilikan kurikulum/RPS atau pelaksanaan pembelajaran unit lain."
      },
      {
        "aspect": "Butir 9–13: asesmen mahasiswa",
        "boundary": "LP2AIK sebagai pelaksana asesmen kompetensi AIK mahasiswa. Periksa perencanaan, pedoman, instrumen, pelaksanaan, hasil, analisis, pembinaan/remediasi, dan asesmen ulang."
      },
      {
        "aspect": "Butir 15: shalat berjamaah",
        "boundary": "LP2AIK sesuai klarifikasi bertanggung jawab pada pemantauan/pencatatan/evaluasi/pelaporan partisipasi sesuai definisi operasional dan ketentuan yang berlaku."
      },
      {
        "aspect": "Butir 18: Kampus Islami",
        "boundary": "Rumusan dipersempit pada koordinasi, pemantauan, dan evaluasi program pembinaan/pembiasaan kehidupan Islami. Indikator kawasan tanpa rokok tidak otomatis menjadi kewajiban LP2AIK."
      },
      {
        "aspect": "Butir 17: kompetensi instruktur",
        "boundary": "Nilai kesesuaian kompetensi dengan tugas berdasarkan standar/pedoman yang berlaku. Sertifikat bukan satu-satunya ukuran kecuali diwajibkan."
      },
      {
        "aspect": "Butir 31: fasilitas/SDM",
        "boundary": "LP2AIK mengidentifikasi kebutuhan dan mengoordinasikan pengajuan/pemenuhan dengan unit pemilik kewenangan. LP2AIK bukan pemilik aset/anggaran."
      },
      {
        "aspect": "Butir 32: sumber pendapatan",
        "boundary": "Mengacu spesifik pada SOTK Pasal 30 ayat (4): perencanaan akses sumber pendapatan dari kegiatan/kerja sama LP2AIK di luar sumber universitas dan sivitas akademika."
      },
      {
        "aspect": "Butir 33 dan 35: data/evaluasi",
        "boundary": "Dibatasi pada kegiatan akademik/nonakademik AIK sesuai tugas/fungsi LP2AIK dan data unit lain yang diterima, dikoordinasikan, dipantau, dievaluasi, atau dilaporkan LP2AIK. Tidak menganggap LP2AIK pemilik seluruh data tridarma universitas."
      },
      {
        "aspect": "Dasar utama",
        "boundary": "SOTK UNIMEN 2024 Pasal 30–31. SK/ketentuan internal digunakan sebagai penjabaran operasional sepanjang tidak bertentangan dengan SOTK."
      }
    ]
  }
];
