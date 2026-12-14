/**
 * PUSAT DATA UNDANGAN PERNIKAHAN
 * Ubah nama mempelai, orang tua, tanggal acara, lokasi, rekening hadiah,
 * foto galeri, dan URL musik latar di file ini.
 */
export const weddingData = {
  brandTitle: 'The Wedding Of',
  coverSubtitle: 'Undangan Pernikahan',
  openingGreeting: 'Dengan Memohon Rahmat & Ridho Tuhan Yang Maha Esa',
  openingMessage:
    'Kami bermaksud menyelenggarakan acara pernikahan putra-putri kami yang penuh kebahagiaan. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir serta memberikan doa restu.',

  couple: {
    shortTitle: 'Arga & Nadia',
    weddingDateDisplay: 'Sabtu, 15 Mei 2027',
    // Format ISO dengan zona waktu (+07:00 WIB / +08:00 WITA / +09:00 WIT) untuk countdown
    countdownTargetIso: '2027-05-15T09:00:00+07:00',
    groom: {
      nickName: 'Arga',
      fullName: 'Arga Pratama Wijaya, S.Kom.',
      childOrder: 'Putra Pertama dari Pasangan',
      parents: 'Bpk. Hendra Wijaya & Ibu Ratna Sari',
      origin: 'Jakarta Selatan',
      photo: '/images/groom-portrait.svg',
      instagram: 'https://instagram.com',
    },
    bride: {
      nickName: 'Nadia',
      fullName: 'Nadia Kusuma Putri, S.Psi.',
      childOrder: 'Putri Kedua dari Pasangan',
      parents: 'Bpk. Budi Santoso, S.H. & Ibu Dewi Lestari, S.Pd.',
      origin: 'Bandung, Jawa Barat',
      photo: '/images/bride-portrait.svg',
      instagram: 'https://instagram.com',
    },
  },

  events: [
    {
      id: 'ceremony',
      title: 'Akad / Pemberkatan',
      dayDate: 'Sabtu, 15 Mei 2027',
      time: '08.00 – 10.00 WIB',
      venueName: 'Pendopo Taman Sari',
      address: 'Jl. Kemang Raya No. 48, Jakarta Selatan',
    },
    {
      id: 'reception',
      title: 'Resepsi Pernikahan',
      dayDate: 'Sabtu, 15 Mei 2027',
      time: '11.00 – 14.00 WIB',
      venueName: 'Pendopo Taman Sari (Garden Hall)',
      address: 'Jl. Kemang Raya No. 48, Jakarta Selatan',
    },
  ],

  location: {
    venueLabel: 'Pendopo Taman Sari, Kemang, Jakarta Selatan',
    googleMapsUrl: 'https://maps.google.com/?q=Kemang+Jakarta+Selatan',
    calendarTitle: 'Pernikahan Arga & Nadia',
    calendarStartUtc: '20270515T010000Z',
    calendarEndUtc: '20270515T070000Z',
    calendarDetails: 'Dengan penuh rasa syukur kami mengundang Anda di hari bahagia Arga & Nadia.',
  },

  quote: {
    verse:
      '“Cinta bukanlah tentang saling memandang satu sama lain, melainkan bersama-sama memandang ke arah yang sama dalam ikatan kasih dan doa.”',
    source: '— Untaian Doa Pernikahan',
    closingWish:
      'Atas kehadiran serta doa restu Bapak/Ibu/Saudara/i sekalian, kami mengucapkan terima kasih yang sebesar-besarnya.',
    closingNote: 'Sampai jumpa di hari bahagia kami',
  },

  coverImage: '/images/hero-garden.svg',

  heroSlides: [
    {
      id: 'slide-1',
      src: '/images/hero-garden.svg',
      alt: 'Potret Prewedding Taman Bunga Arga & Nadia',
      caption: 'Awal Perjalanan Baru',
    },
    {
      id: 'slide-2',
      src: '/images/prewed-walk.svg',
      alt: 'Langkah Bersama Senja Hari',
      caption: 'Menuju Hari Bahagia',
    },
    {
      id: 'slide-3',
      src: '/images/wedding-rings.svg',
      alt: 'Cincin Pernikahan & Rangkaian Bunga',
      caption: 'Janji Suci Abadi',
    },
    {
      id: 'slide-4',
      src: '/images/reception-evening.svg',
      alt: 'Suasana Resepsi Taman Malam',
      caption: 'Merayakan Cinta Bersama Keluarga',
    },
    {
      id: 'slide-5',
      src: '/images/sunset-embrace.svg',
      alt: 'Senja Penuh Kasih',
      caption: 'Selamanya Bersama',
    },
  ],

  gallery: [
    {
      id: 'gal-1',
      src: '/images/hero-garden.svg',
      alt: 'Momen prewedding di taman bunga keemasan',
      title: 'Taman Keemasan',
    },
    {
      id: 'gal-2',
      src: '/images/prewed-walk.svg',
      alt: 'Berjalan berdua di bawah cahaya senja',
      title: 'Langkah Bersama',
    },
    {
      id: 'gal-3',
      src: '/images/wedding-rings.svg',
      alt: 'Detail cincin pernikahan dan bunga anggrek putih',
      title: 'Simbol Ikatan',
    },
    {
      id: 'gal-4',
      src: '/images/reception-evening.svg',
      alt: 'Dekorasi jamuan malam dengan lampu hangat',
      title: 'Malam Penuh Hangat',
    },
    {
      id: 'gal-5',
      src: '/images/sunset-embrace.svg',
      alt: 'Siluet senja pasangan mempelai',
      title: 'Cahaya Senja',
    },
  ],

  gifts: {
    intro:
      'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah ungkapan tanda kasih, Anda dapat menyampaikannya melalui rekening di bawah ini:',
    accounts: [
      {
        id: 'bca',
        bankName: 'Bank BCA',
        accountNumber: '1234567890',
        accountHolder: 'Arga Pratama Wijaya',
      },
      {
        id: 'mandiri',
        bankName: 'Bank Mandiri',
        accountNumber: '0987654321',
        accountHolder: 'Nadia Kusuma Putri',
      },
    ],
    shippingAddress:
      'Jl. Melati Indah No. 12, Kemang, Jakarta Selatan 12730 (a.n. Nadia Kusuma Putri)',
  },

  // Kosongkan string '' untuk memakai alunan piano/harpa ambient bawaan tanpa file eksternal,
  // atau isi dengan path '/audio/lagu-pernikahan.mp3' jika Anda menambahkan file MP3 di folder public/audio/
  musicUrl: '',

  socials: {
    instagram: 'https://instagram.com/djna911',
    facebook: 'https://facebook.com/dejuna.djk',
    twitter: 'https://x.com',
  },
};
