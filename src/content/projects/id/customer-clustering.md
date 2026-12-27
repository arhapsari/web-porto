---
title: Ada berapa jenis nasabah?
summary: Mengelompokkan 5.422 investor reksa dana untuk menentukan siapa yang perlu ditawari obligasi pemerintah, dan apa yang keliru pada percobaan pertama saya.
type: analysis
year: 2022
context: Proyek kursus RevoU Full Stack Data Analytics
tools: [Python, pandas, scikit-learn, seaborn]
repo: https://github.com/arhapsari/Customer-Clustering-Assignment
order: 1
noticeTitle: Beberapa hasil di notebook keliru
noticeText: Notebook dibiarkan seperti saat dikumpulkan. Koreksinya ada di bagian “Yang akan saya ubah”.
---

## Pertanyaannya

Sebuah platform reksa dana ingin menawarkan obligasi pemerintah kepada nasabahnya. Siapa yang perlu dihubungi, dan apa yang perlu disampaikan?

Kursus ini menyediakan profil nasabah, saldo reksa dana harian dari Agustus sampai Oktober 2021, dan data siapa yang memesan obligasi pada bulan September. Saya membersihkan data, mengelompokkan nasabah dengan K-means, lalu melatih regresi logistik untuk memprediksi siapa yang akan memesan obligasi.

## Temuan saya

Dua kelompok memberi gambaran paling sederhana yang tetap berguna. Grafik elbow menekuk paling tajam di angka dua, dan dua kelompok mudah ditindaklanjuti oleh tim pemasaran.

[chart: groups]

| | Investor pemula | Pekerja mapan |
| --- | --- | --- |
| Nasabah | 3.397 | 2.025 |
| Kelompok usia terbesar | 20–29 (75%) | 30–39 (45%) |
| Pekerjaan terbanyak | Pelajar (73%) | Karyawan swasta (46%) |
| Penghasilan terbanyak | Di bawah Rp10 juta (65%) | Rp50–100 juta (44%) |

## Rekomendasi saya

- **Investor pemula:** adakan kelas tentang jenis dan risiko investasi, beri voucer bagi peserta yang hadir, dan perkenalkan produk lewat media sosial.
- **Pekerja mapan:** jelaskan perbedaan obligasi pemerintah dengan reksa dana obligasi yang mungkin sudah mereka kenal, dan beri imbalan untuk referensi serta pembelian pertama.

## Seberapa baik model obligasinya

Saya menguji model pada 1.656 nasabah yang belum pernah dilihatnya. Model menemukan semua 708 orang yang memesan obligasi, tetapi juga menandai 551 orang yang tidak memesan. Artinya presisi 56% dan akurasi 67%. Menebak "tidak memesan" untuk semua orang akan benar 57%.

Jadi, model ini berguna agar tidak ada pembeli yang terlewat, tetapi terlalu longgar untuk kampanye kecil yang terarah.

## Yang akan saya ubah

Saya meninjau kembali proyek ini dan memeriksanya seolah-olah ditulis orang lain. Notebook-nya tetap seperti saat dikumpulkan, jadi berikut koreksinya.

### Label usia bergeser satu tingkat

Kode saya memberi label "Under 20s" untuk usia 20–29 dan "20-30 years" untuk usia 30–39. Nasabah yang benar-benar di bawah 20 tahun tidak mendapat label sama sekali. Kelompok kedua saya beri nama "Successful Gen Z", padahal kelompok usia terbesarnya 30-an. Tabel di atas memakai usia yang benar dan nama baru.

### Prediksi akhirnya tidak dapat dipakai

Notebook ditutup dengan pernyataan bahwa 885 nasabah akan membeli obligasi berikutnya. Angka itu salah. Skor terpasang pada nasabah yang keliru saat saya menggabungkan dua tabel, batasnya bukan 30% teratas seperti yang saya maksud, dan 885 orang itu sudah memesan pada bulan September. Seharusnya saya menyimpan ID nasabah bersama setiap skor dan menguji model pada bulan berikutnya.

### Saya membaca model tanpa memeriksa skala

Saya menulis bahwa perempuan dan karyawan swasta lebih mungkin membeli. Skala datanya sangat berbeda, dari 0 atau 1 sampai jutaan rupiah, dan bobot untuk gender dan pekerjaan mendekati nol. Model sebenarnya bergantung pada saldo reksa dana. Seharusnya saya menstandarkan data sebelum membandingkannya.

### Dua kelompok adalah pilihan, bukan bukti

Sepuluh klaster mendapat skor sedikit lebih tinggi daripada dua, 0,308 berbanding 0,292, dan keduanya rendah. Kelompok-kelompok ini saling tumpang tindih. Hasilnya juga lebih mencerminkan siapa nasabahnya, bukan cara mereka berinvestasi, karena kolom ya-atau-tidak seperti pekerjaan dan gender lebih dominan daripada data transaksi. Lain kali saya akan mengelompokkan berdasarkan perilaku investasi dulu, baru menggambarkan siapa mereka.

[chart: silhouette]
