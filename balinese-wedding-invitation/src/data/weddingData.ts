import { publicAssetUrl } from '../utils/assetUrl';

export const WEDDING_DATA = {
  mantra: {
    sanskrit:
      'Ihaiva stam ma vi yaustam, visvam ayur vyasnutam, kridantau putrair naptrbhih, modamanau sve grhe.',
    source: 'Rg Veda X.85.42',
    translation:
      'Wahai pasangan suami-istri, semoga kalian tetap bersatu dan tidak pernah terpisahkan. Semoga kalian mencapai hidup penuh kebahagiaan, tinggal di rumah yang penuh kegembiraan bersama anak dan cucu kalian.',
  },
  couple: {
    shortTitle: 'Aditya & Ayu',
    hashtag: '#AdityaAyuPawiwahan',
    weddingDateIso: '2027-01-24T09:00:00+08:00',
    displayDate: 'Minggu, 24 Januari 2027',
    locationSummary: 'Puri Saraswati, Ubud — Gianyar, Bali',
    groom: {
      fullName: 'I Putu Aditya Mahendra, S.T.',
      nickname: 'Aditya',
      childOrder: 'Putra pertama dari pasangan',
      parents: 'Bapak I Made Mahendra & Ibu Ni Luh Putu Sariani',
      origin: 'Banjar Tebesaya, Peliatan, Ubud, Gianyar, Bali',
      instagram: '@adityamahendra.bali',
    },
    bride: {
      fullName: 'Ni Kadek Ayu Larasati, S.Ds.',
      nickname: 'Ayu',
      childOrder: 'Putri kedua dari pasangan',
      parents: 'Bapak I Wayan Darmawan & Ibu Ni Made Dewi Astuti',
      origin: 'Banjar Pengosekan, Mas, Ubud, Gianyar, Bali',
      instagram: '@ayularasati.ubud',
    },
  },
  events: [
    {
      id: 'pawiwahan',
      title: 'Upacara Mepamit & Pawiwahan',
      subtitle: 'Prosesi Adat & Pengesahan Suci Pernikahan Hindu Bali',
      date: 'Minggu, 24 Januari 2027',
      time: '09.00 – 12.00 WITA',
      venue: 'Merajan Agung Puri Saraswati',
      address: 'Jl. Raya Pengosekan No. 88, Ubud, Gianyar, Bali 80571',
      mapsUrl: 'https://maps.google.com/?q=Pengosekan+Ubud+Gianyar+Bali',
      dressCode: 'Busana Adat Madya / Kebaya & Kamen Bali',
      calendarStart: '20270124T090000',
      calendarEnd: '20270124T120000',
    },
    {
      id: 'resepsi',
      title: 'Resepsi & Ramah Tamah',
      subtitle: 'Jamuan Malam & Doa Restu Bersama Keluarga Besar',
      date: 'Minggu, 24 Januari 2027',
      time: '17.00 – 21.00 WITA',
      venue: 'Bale Agung Taman Bhagawan Ubud',
      address: 'Jl. Raya Kedewatan No. 21, Ubud, Gianyar, Bali 80571',
      mapsUrl: 'https://maps.google.com/?q=Kedewatan+Ubud+Gianyar+Bali',
      dressCode: 'Tenun / Batik / Wastra Nusantara Bernuansa Bumi & Emas',
      calendarStart: '20270124T170000',
      calendarEnd: '20270124T210000',
    },
  ],
  stories: [
    {
      year: '2021',
      title: 'Pertemuan di Senja Denpasar',
      description:
        'Pertemuan pertama dalam sebuah pameran arsitektur dan kriya tradisional di Taman Budaya Art Centre Denpasar, saat membincangkan filosofi Tri Hita Karana.',
    },
    {
      year: '2024',
      title: 'Menapak Langkah Bersama',
      description:
        'Tiga tahun saling mengenal keluarga, budaya, dan impian. Di tepian persawahan Tegallalang, komitmen untuk melangkah menuju jenjang suci pun terucap.',
    },
    {
      year: '2026',
      title: 'Mepadik & Penyamaan Visi Keluarga',
      description:
        'Kedua keluarga besar dipertemukan secara resmi dalam prosesi adat Mepadik di Pengosekan, Ubud, menandai restu leluhur dan orang tua.',
    },
    {
      year: '2027',
      title: 'Menuju Grhasta Asrama',
      description:
        'Astungkara pada Minggu, 24 Januari 2027, kami memohon doa restu Bapak/Ibu/Saudara/i untuk mengawali kehidupan baru dalam ikatan suci Pawiwahan.',
    },
  ],
  gallery: [
    {
      src: publicAssetUrl('images/hero-bali-gate.jpg'),
      title: 'Candi Bentar Ubud',
      caption: 'Gerbang suci tempat kedua keluarga menyatukan doa di pagi Ubud.',
    },
    {
      src: publicAssetUrl('images/bali-gebyok-ceremony.jpg'),
      title: 'Bale & Gebyok Ukiran',
      caption: 'Kehangatan cahaya lampu tembaga dan harum bunga kamboja menjelang senja.',
    },
    {
      src: publicAssetUrl('images/bali-songket-jepun.jpg'),
      title: 'Songket & Bunga Jepun',
      caption: 'Wastra tenun benang emas berpadu kesederhanaan canang sari dan bunga jepun.',
    },
  ],
  gifts: [
    {
      bank: 'Bank BCA',
      accountNumber: '6115 8890 42',
      accountHolder: 'I Putu Aditya Mahendra',
    },
    {
      bank: 'Bank BPD Bali',
      accountNumber: '012 02 048912 3',
      accountHolder: 'Ni Kadek Ayu Larasati',
    },
  ],
  giftShippingAddress:
    'Banjar Pengosekan No. 88, Desa Mas, Kec. Ubud, Kab. Gianyar, Bali 80571 (a.n. Ayu Larasati)',
};

export const QUICK_BLESSINGS: string[] = [
  'Rahajeng Pawiwahan Aditya & Ayu! Astungkara langgeng riwekasan 🌸',
  'Om Swastyastu, selamat menempuh hidup baru Grehasta Asrama, semoga selalu harmonis & bahagia 🙏',
  'Dumogi Ida Sang Hyang Widhi Wasa ngicenin kerahayuan lan kebahagiaan sekala niskala ✨',
  'Selamat berbahagia untuk kedua mempelai dan keluarga besar di Ubud!',
];
