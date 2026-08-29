import { brand } from '../brand';

/**
 * Bahasa Indonesia — SOURCE OF TRUTH.
 *
 * Copy is authored here first and translated into English, never the reverse
 * (docs/08-design-and-localisation.md#language--tone).
 *
 * Register: "kamu" for client-facing surfaces (segment C1/C2), "Anda" on the
 * institutional pages. Avoid DSM jargon. Never imply the reader is broken.
 */
export const dictionaryId = {
  meta: {
    title: `${brand.product} — Bicara dengan psikolog berlisensi`,
    description:
      'Terhubung dengan psikolog Indonesia berlisensi, di mana pun kamu berada. Skrining gratis, tanpa perlu membuat akun.',
  },

  nav: {
    home: 'Beranda',
    screening: 'Skrining gratis',
    psychologists: 'Cari psikolog',
    pricing: 'Biaya',
    business: 'Untuk perusahaan',
    about: 'Tentang kami',
    help: 'Butuh bantuan sekarang',
    menu: 'Menu',
    close: 'Tutup',
    skipToContent: 'Lompat ke konten utama',
  },

  common: {
    languageLabel: 'Bahasa',
    perSession: 'per sesi 50 menit',
    verified: 'Lisensi terverifikasi',
    verifiedShort: 'Terverifikasi',
    years: 'tahun praktik',
    nextAvailable: 'Jadwal terdekat',
    viewProfile: 'Lihat profil',
    back: 'Kembali',
    startScreening: 'Mulai skrining gratis',
    findPsychologist: 'Cari psikolog',
    minutes: 'menit',
    readMore: 'Selengkapnya',
  },

  crisisBar: {
    text: 'Sedang dalam keadaan darurat atau berpikir untuk mengakhiri hidup?',
    link: 'Lihat bantuan segera',
  },

  home: {
    heroKicker: 'Psikolog Indonesia, berlisensi, terverifikasi',
    heroTitle: 'Cerita ke orang yang memang terlatih mendengarkan.',
    heroBody:
      'Kamu tidak perlu menunggu sampai keadaan terasa cukup parah. Mulai dari skrining singkat — gratis, tanpa akun, dan hasilnya cuma kamu yang lihat.',
    heroPrimary: 'Mulai skrining gratis',
    heroSecondary: 'Lihat psikolog kami',
    heroNote: '5 menit · tanpa akun · tidak ada data yang kami simpan',

    trustTitle: 'Kenapa kami cuma bekerja dengan psikolog berlisensi',
    trustBody:
      'Di Indonesia, siapa pun bisa menyebut dirinya konselor. Tidak semua orang bisa menyebut dirinya Psikolog. Perbedaannya adalah pendidikan profesi, surat tanda registrasi, dan izin praktik yang bisa dicabut kalau dilanggar.',
    trustPoints: [
      {
        title: 'Kami cek STR dan SIPP',
        body: 'Setiap psikolog diverifikasi lisensinya sebelum bisa menerima klien, dan diperiksa ulang setiap tahun.',
      },
      {
        title: 'Kalau izinnya habis, jadwalnya tertutup',
        body: 'Sistem kami menutup jadwal secara otomatis saat izin praktik kedaluwarsa. Tidak ada pengecualian.',
      },
      {
        title: 'Kami ukur hasilnya',
        body: 'Setiap empat sesi kita ukur ulang. Kalau tidak ada perubahan, kita ganti pendekatan — bukan lanjut begitu saja.',
      },
    ],

    howTitle: 'Cara kerjanya',
    howSteps: [
      {
        title: 'Skrining singkat',
        body: 'Sembilan pertanyaan tentang suasana hati, tujuh tentang kecemasan. Hasilnya langsung muncul, dengan penjelasan apa artinya dan apa yang tidak.',
      },
      {
        title: 'Tiga rekomendasi',
        body: 'Bukan empat puluh nama untuk kamu pilah sendiri. Tiga psikolog, lengkap dengan alasan kenapa mereka cocok untukmu.',
      },
      {
        title: 'Sesi pertama',
        body: 'Video, telepon, atau chat — pilih yang paling nyaman. Kalau ternyata kurang cocok, kamu bisa ganti psikolog gratis dalam 24 jam.',
      },
    ],

    accessTitle: 'Jarak seharusnya bukan alasan',
    accessBody:
      'Sebagian besar psikolog Indonesia terkonsentrasi di beberapa kota besar. Kalau kamu tinggal di Kupang, Pontianak, atau Balikpapan, pilihan tatap muka mungkin hampir tidak ada — sementara psikolog di kota lain justru punya jadwal kosong. Itu masalah yang bisa diselesaikan.',
    accessStat: 'Psikolog kami tersebar di 8 provinsi',

    formatTitle: 'Tidak semua orang nyaman dengan video',
    formatBody:
      'Kamu bisa memilih sesi suara saja atau chat. Sesi suara jauh lebih hemat kuota, dan tidak perlu mencari tempat yang rapi untuk duduk.',

    privacyTitle: 'Yang kami lakukan dengan datamu',
    privacyBody:
      'Jawaban skriningmu tidak dikirim ke mana pun sampai kamu sendiri yang memutuskan untuk membuat akun. Nama yang ditampilkan boleh bukan nama aslimu. Nama di tagihan tidak menyebutkan layanan kesehatan jiwa.',
    privacyLink: 'Baca kebijakan privasi',

    ctaTitle: 'Mulai dari langkah yang paling kecil',
    ctaBody: 'Skrining lima menit. Tanpa akun, tanpa biaya, tanpa komitmen.',
  },

  screener: {
    title: 'Skrining kesehatan mental',
    intro:
      'Skrining ini memakai dua kuesioner yang dipakai luas oleh tenaga kesehatan di seluruh dunia: PHQ-9 untuk suasana hati dan GAD-7 untuk kecemasan.',
    introPoints: [
      'Sekitar 5 menit, 16 pertanyaan.',
      'Jawabanmu diproses di perangkatmu sendiri dan tidak dikirim ke server kami.',
      'Hasilnya bukan diagnosis. Hanya psikolog yang bisa mendiagnosis, dan itu butuh percakapan.',
    ],
    start: 'Mulai',
    questionOf: 'Pertanyaan {current} dari {total}',
    progressLabel: 'Kemajuan skrining',
    previous: 'Sebelumnya',
    next: 'Lanjut',
    finish: 'Lihat hasil',
    restart: 'Ulangi skrining',
    answerRequired: 'Pilih salah satu untuk lanjut.',

    resultTitle: 'Hasil skriningmu',
    resultDisclaimer:
      'Ini bukan diagnosis. Skor ini menggambarkan apa yang kamu rasakan dalam dua minggu terakhir, dan bisa berubah.',
    moodScore: 'Suasana hati (PHQ-9)',
    anxietyScore: 'Kecemasan (GAD-7)',
    outOf: 'dari',

    severity: {
      minimal: { label: 'Minimal', body: 'Gejala yang kamu laporkan berada di tingkat yang rendah.' },
      mild: { label: 'Ringan', body: 'Ada beberapa hal yang cukup mengganggu, meski belum berat.' },
      moderate: { label: 'Sedang', body: 'Gejalanya cukup berarti dan biasanya terasa mengganggu keseharian.' },
      severe: { label: 'Berat', body: 'Gejala yang kamu laporkan berada di tingkat yang tinggi.' },
    },

    recommendation: {
      minimal:
        'Kamu tidak harus punya masalah berat untuk boleh bicara dengan psikolog. Kalau ada sesuatu yang mengganjal, itu sudah cukup jadi alasan.',
      mild: 'Ini saat yang baik untuk bicara dengan seseorang, sebelum hal-hal kecil menumpuk.',
      moderate:
        'Kami sarankan kamu bicara dengan psikolog berlisensi. Perubahan pada tingkat ini biasanya lebih cepat kalau ditemani.',
      severe:
        'Kami sangat menyarankan kamu bicara dengan psikolog berlisensi dalam waktu dekat. Kamu tidak perlu menangani ini sendirian.',
    },

    seeMatches: 'Lihat psikolog yang cocok',
    saveNote: 'Hasil ini hilang kalau kamu menutup halaman. Kami sengaja tidak menyimpannya.',

    riskTitle: 'Sebelum lanjut — kami ingin memastikan kamu aman',
    riskBody:
      'Kamu menjawab bahwa ada pikiran untuk menyakiti diri sendiri atau merasa lebih baik tidak ada. Terima kasih sudah jujur. Itu tidak mudah.',
    riskBody2:
      'Kalau kamu merasa dalam bahaya sekarang, tolong hubungi salah satu nomor di bawah ini. Kamu tidak sedang merepotkan siapa pun.',
    riskContinue: 'Saya aman untuk saat ini, lanjutkan',
    riskSeeHelp: 'Lihat semua bantuan darurat',
  },

  directory: {
    title: 'Psikolog kami',
    subtitle:
      'Semua psikolog di sini sudah diverifikasi surat tanda registrasi dan izin praktiknya. Tidak ada konselor tanpa lisensi.',
    filterConcern: 'Keluhan',
    filterFormat: 'Bentuk sesi',
    filterLanguage: 'Bahasa',
    filterAll: 'Semua',
    resultCount: '{count} psikolog',
    noResults: 'Tidak ada psikolog yang cocok dengan filter itu. Coba longgarkan pilihanmu.',
    clearFilters: 'Hapus filter',
    licenceTitle: 'Lisensi',
    licenceVerifiedOn: 'Diverifikasi',
    licenceExpires: 'Berlaku sampai',
    approachTitle: 'Pendekatan',
    concernsTitle: 'Fokus penanganan',
    languagesTitle: 'Bahasa sesi',
    formatsTitle: 'Bentuk sesi',
    faithSensitive: 'Terbuka untuk pendekatan yang mempertimbangkan keyakinan',
    acceptsAdolescents: 'Menerima klien remaja',
    bookCta: 'Pesan sesi',
    bookNote: 'Pemesanan belum aktif. Ini versi pratinjau situs.',
  },

  concerns: {
    kecemasan: 'Kecemasan',
    depresi: 'Depresi & suasana hati',
    'stres-kerja': 'Stres kerja & burnout',
    hubungan: 'Hubungan & pasangan',
    keluarga: 'Keluarga',
    remaja: 'Remaja',
    trauma: 'Trauma',
    duka: 'Kehilangan & duka',
    tidur: 'Masalah tidur',
    akademik: 'Tekanan akademik',
  },

  formats: {
    video: 'Video',
    audio: 'Suara saja',
    chat: 'Chat',
  },

  pricing: {
    title: 'Biaya',
    subtitle:
      'Harga muncul sebelum kamu memasukkan data pembayaran. Tidak ada biaya tersembunyi, tidak ada langganan yang berjalan diam-diam.',
    tiers: [
      {
        name: 'Chat',
        price: 'Rp 149.000',
        unit: 'paket 7 hari',
        body: 'Pesan tertulis dengan psikolog, dibalas satu kali setiap hari kerja.',
        note: 'Bukan layanan darurat.',
        featured: false,
      },
      {
        name: 'Sesi standar',
        price: 'Rp 249.000',
        unit: 'per sesi 50 menit',
        body: 'Video, suara, atau chat langsung bersama psikolog berlisensi.',
        note: 'Pilihan paling umum.',
        featured: true,
      },
      {
        name: 'Sesi senior',
        price: 'Rp 399.000',
        unit: 'per sesi 50 menit',
        body: 'Bersama psikolog dengan pengalaman 5 tahun ke atas atau spesialisasi khusus.',
        note: 'Untuk kebutuhan yang lebih spesifik.',
        featured: false,
      },
    ],
    packageTitle: 'Paket 4 sesi',
    packageBody: 'Rp 899.000 untuk empat sesi standar — hemat sekitar 10%.',
    subsidyTitle: 'Kalau biaya jadi penghalang',
    subsidyBody:
      'Kami menyediakan sejumlah sesi bersubsidi setiap bulan, dan bekerja sama dengan kampus serta perusahaan yang menanggung biaya karyawannya. Biaya seharusnya bukan alasan untuk tidak mendapat bantuan.',
    guaranteeTitle: 'Ganti psikolog gratis',
    guaranteeBody:
      'Kalau sesi pertama terasa kurang cocok, kamu bisa minta ganti psikolog dalam 24 jam tanpa biaya tambahan. Kecocokan itu penting, dan tidak selalu ketemu di percobaan pertama.',
    cancelTitle: 'Pembatalan',
    cancelBody:
      'Gratis bila dibatalkan minimal 24 jam sebelumnya. Kalau psikolog yang membatalkan, kamu dapat pengembalian penuh.',
  },

  business: {
    title: 'Untuk perusahaan dan kampus',
    subtitle:
      'Layanan kesehatan mental untuk karyawan dan mahasiswa, dengan psikolog berlisensi Indonesia dan data yang tidak keluar dari Indonesia.',
    pointsTitle: 'Kenapa organisasi memilih kami',
    points: [
      {
        title: 'Data Anda tetap di Indonesia',
        body: 'Seluruh data pribadi dan data kesehatan disimpan dan diproses di dalam negeri. Ini persyaratan yang tidak bisa dipenuhi penyedia regional yang servernya di luar.',
      },
      {
        title: 'HR tidak pernah melihat siapa yang memakai',
        body: 'Laporan hanya dalam bentuk agregat, dengan batas minimum jumlah orang per kelompok. Ini ketentuan kontrak, bukan sekadar janji.',
      },
      {
        title: 'Psikolog berlisensi Indonesia',
        body: 'Bukan konselor bersertifikat pelatihan singkat, dan bukan psikolog dari negara lain yang tidak memegang izin praktik di Indonesia.',
      },
      {
        title: 'Hasil yang terukur',
        body: 'Laporan triwulanan berisi tingkat pemanfaatan dan perubahan skor secara agregat — bukan sekadar jumlah sesi.',
      },
    ],
    packagesTitle: 'Bentuk kerja sama',
    packages: [
      { name: 'EAP Essential', body: 'Skrining, pustaka mandiri, 2 sesi per karyawan per tahun, dasbor agregat.' },
      { name: 'EAP Plus', body: '6 sesi per tahun, pelatihan untuk atasan, dukungan krisis, tinjauan triwulanan.' },
      { name: 'Kampus', body: 'Akses untuk mahasiswa, alat bantu untuk unit konseling kampus, laporan per angkatan.' },
    ],
    ctaTitle: 'Ingin membahas kebutuhan organisasi Anda?',
    ctaBody: 'Hubungi kami dan kami akan menyiapkan penjelasan yang sesuai dengan jumlah karyawan dan sektor Anda.',
    ctaButton: 'Hubungi kami',
  },

  about: {
    title: `Tentang ${brand.product}`,
    lead: `${brand.product} adalah platform layanan psikologi dari ${brand.company}.`,
    bodyTitle: 'Kenapa kami membangun ini',
    body: [
      'Indonesia punya sekitar 280 juta penduduk dan hanya beberapa ribu psikolog klinis yang berpraktik. Sebagian besar terkonsentrasi di Jakarta, Bandung, Surabaya, dan beberapa kota besar lain.',
      'Akibatnya dua hal terjadi sekaligus. Orang di kota besar mengantre berminggu-minggu. Orang di luar Jawa sering tidak punya pilihan sama sekali — sementara psikolog yang baru lulus di kota lain justru punya jadwal kosong.',
      'Masalahnya bukan cuma jumlah. Saat ini hampir tidak mungkin bagi orang awam membedakan psikolog berlisensi dari orang yang menyebut dirinya konselor. Kalau kualitas tidak bisa dinilai, yang tersisa untuk dibandingkan tinggal harga — dan psikolog yang baik akhirnya pergi.',
      'Kami membangun platform ini untuk menutup kedua celah itu: memverifikasi siapa yang benar-benar berlisensi, dan menghubungkan mereka dengan orang yang membutuhkan, di mana pun mereka tinggal.',
    ],
    parentTitle: `Bagian dari ${brand.company}`,
    parentBody: `${brand.product} dikembangkan sebagai bagian dari ${brand.company}.`,
    principlesTitle: 'Yang kami pegang',
    principles: [
      'Setiap penilaian klinis punya psikolog berlisensi yang bertanggung jawab atas namanya.',
      'Kami mengumpulkan data sesedikit mungkin — hanya yang benar-benar dibutuhkan untuk layanan dan diwajibkan hukum.',
      'Kami bukan layanan krisis, dan kami tidak akan pernah mengaku begitu.',
      'Tidak ada terapi oleh AI. AI membantu psikolog mengurangi pekerjaan administratif, bukan menggantikan mereka.',
      'Kami tidak mengklaim hasil yang tidak didukung data kami sendiri.',
    ],
    statusTitle: 'Status',
    statusBody:
      'Situs ini adalah versi pratinjau. Pemesanan sesi belum aktif, dan data psikolog yang ditampilkan masih contoh.',
  },

  help: {
    title: 'Butuh bantuan sekarang',
    lead: 'Kalau kamu atau orang di sekitarmu sedang dalam bahaya, hubungi layanan di bawah ini. Jangan menunggu.',
    notCrisisTitle: `${brand.product} bukan layanan krisis`,
    notCrisisBody:
      'Kami tidak punya petugas yang siaga 24 jam untuk keadaan darurat. Untuk situasi mendesak, layanan di bawah ini yang tepat.',
    resourcesTitle: 'Layanan darurat',
    noPhoneNote: 'Nomor sedang diverifikasi',
    stayTitle: 'Kalau kamu sedang bertahan malam ini',
    stayBody: [
      'Beri tahu satu orang yang kamu percaya, siapa pun itu. Tidak perlu menjelaskan semuanya.',
      'Jauhkan benda yang bisa kamu pakai untuk menyakiti diri sendiri, atau minta orang lain menyimpannya.',
      'Jangan sendirian kalau bisa. Datangi orang, bukan ruangan kosong.',
      'Perasaan ini bisa berubah, meski sekarang rasanya tidak mungkin.',
    ],
    devNoticeTitle: 'Catatan internal — belum siap tayang',
    devNoticeBody:
      'Nomor layanan di halaman ini belum diverifikasi. Menampilkan nomor krisis yang tidak aktif adalah kegagalan paling serius yang bisa terjadi pada produk ini. Lihat docs/99-verification-checklist.md baris X1–X6.',
  },

  footer: {
    tagline: 'Layanan psikologi oleh psikolog Indonesia berlisensi.',
    navTitle: 'Halaman',
    legalTitle: 'Ketentuan',
    privacy: 'Kebijakan privasi',
    terms: 'Syarat layanan',
    contact: 'Kontak',
    crisisTitle: 'Dalam keadaan darurat',
    crisisBody: 'Hubungi 112, atau lihat halaman bantuan darurat.',
    disclaimer:
      'Situs ini tidak memberikan layanan gawat darurat. Bila ada bahaya langsung terhadap keselamatan jiwa, hubungi 112.',
    preview: 'Versi pratinjau — pemesanan belum aktif dan data psikolog masih contoh.',
    rights: 'Hak cipta dilindungi.',
  },
};
