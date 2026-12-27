import settings from './content/settings.json';

// Text for menus, buttons and the chart. Everything else is in src/content and can be edited at /admin.
export const langs = ['en', 'id'] as const;
export type Lang = (typeof langs)[number];

export const site = { name: 'Anandia Hapsari', ...settings };

/** Paths for pages in src/pages/[...lang]: English at /, Indonesian at /id/. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'id' }, props: { lang: 'id' as Lang } },
];

export const href = (lang: Lang, path = '') => (lang === 'en' ? `/${path}` : `/id/${path}`);

export const t = {
  en: {
    role: 'Data analyst',
    skip: 'Skip to content',
    menu: 'Main',
    work: 'Work',
    about: 'About',
    contact: 'Contact',
    switchTo: 'Bahasa Indonesia',
    homeTitle: 'Anandia Hapsari, data analyst',
    homeDescription: 'Portfolio of Anandia Hapsari, a data analyst in Indonesia.',
    read: 'Read the case study',
    moreAbout: 'More about me',
    projects: 'All projects',
    analysis: 'Analysis',
    app: 'Web app',
    all: 'All',
    filter: 'Show',
    code: 'Notebooks on GitHub',
    live: 'Open the app',
    tools: 'Tools',
    context: 'Context',
    chartTitle: 'How cleanly customers separate, by average silhouette score',
    chartAlt: 'Line chart of average silhouette score for 2 to 10 clusters. It is 0.292 at 2 clusters, lowest at 0.235 with 3, and highest at 0.308 with 10.',
    chose: 'I chose 2: 0.292',
    higher: '10 scored higher: 0.308',
    axis: 'Number of clusters',
    groups: {
      compare: 'Compare the groups by',
      of: 'of',
      hint: 'Choose a row to see the number of customers.',
      note: 'Share of customers in each group. Based on 5,422 customers.',
      age: { name: 'Age', point: 'Three in four newbies are in their twenties. Most established earners are 30 or older.', rows: ['Under 20', '20–29', '30–39', '40–49', '50 and over'] },
      job: { name: 'Job', point: 'Most newbies are students. Almost half of established earners work in the private sector.', rows: ['Student', 'Private sector', 'Homemaker', 'Business owner', 'Other'] },
      income: { name: 'Income', point: 'Almost all newbies earn Rp 50 million or less. Two in three established earners earn more.', rows: ['Under Rp 10 million', 'Rp 10–50 million', 'Rp 50–100 million', 'Over Rp 100 million'] },
    },
    notFound: 'This page does not exist',
    goHome: 'Go to the home page',
    backHome: 'Back to home',
    moreProjects: 'More projects',
    tilesAlt: '54 tiles, each for about 100 customers: 34 navy tiles for investment newbies and 20 pearl tiles for established earners.',
  },
  id: {
    role: 'Analis data',
    skip: 'Langsung ke isi',
    menu: 'Utama',
    work: 'Karya',
    about: 'Tentang',
    contact: 'Kontak',
    switchTo: 'English',
    homeTitle: 'Anandia Hapsari, analis data',
    homeDescription: 'Portofolio Anandia Hapsari, analis data di Indonesia.',
    read: 'Baca studi kasus',
    moreAbout: 'Selengkapnya tentang saya',
    projects: 'Semua proyek',
    analysis: 'Analisis',
    app: 'Aplikasi web',
    all: 'Semua',
    filter: 'Tampilkan',
    code: 'Notebook di GitHub',
    live: 'Buka aplikasi',
    tools: 'Alat',
    context: 'Konteks',
    chartTitle: 'Seberapa jelas nasabah terpisah, menurut rata-rata skor silhouette',
    chartAlt: 'Grafik garis rata-rata skor silhouette untuk 2 sampai 10 klaster. Nilainya 0,292 pada 2 klaster, terendah 0,235 pada 3 klaster, dan tertinggi 0,308 pada 10 klaster.',
    chose: 'Pilihan saya, 2: 0,292',
    higher: '10 lebih tinggi: 0,308',
    axis: 'Jumlah klaster',
    groups: {
      compare: 'Bandingkan kelompok menurut',
      of: 'dari',
      hint: 'Pilih satu baris untuk melihat jumlah nasabah.',
      note: 'Persentase nasabah di tiap kelompok. Berdasarkan 5.422 nasabah.',
      age: { name: 'Usia', point: 'Tiga dari empat investor pemula berusia 20-an. Sebagian besar pekerja mapan berusia 30 tahun ke atas.', rows: ['Di bawah 20', '20–29', '30–39', '40–49', '50 ke atas'] },
      job: { name: 'Pekerjaan', point: 'Sebagian besar investor pemula adalah pelajar. Hampir separuh pekerja mapan adalah karyawan swasta.', rows: ['Pelajar', 'Karyawan swasta', 'Ibu rumah tangga', 'Pengusaha', 'Lainnya'] },
      income: { name: 'Penghasilan', point: 'Hampir semua investor pemula berpenghasilan Rp50 juta atau kurang. Dua dari tiga pekerja mapan berpenghasilan lebih.', rows: ['Di bawah Rp10 juta', 'Rp10–50 juta', 'Rp50–100 juta', 'Di atas Rp100 juta'] },
    },
    notFound: 'Halaman ini tidak ada',
    goHome: 'Ke beranda',
    backHome: 'Kembali ke beranda',
    moreProjects: 'Proyek lainnya',
    tilesAlt: '54 ubin, masing-masing mewakili sekitar 100 nasabah: 34 ubin biru tua untuk investor pemula dan 20 ubin krem untuk pekerja mapan.',
  },
} as const;
