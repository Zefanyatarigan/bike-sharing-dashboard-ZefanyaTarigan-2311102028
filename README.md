
# Bike Sharing Dashboard

## Deskripsi Proyek

Bike Sharing Dashboard merupakan aplikasi visualisasi data berbasis web yang menyajikan informasi penyewaan sepeda pada sistem Capital Bikeshare di Washington D.C., Amerika Serikat, selama periode 2011–2012.

Proyek ini dibuat untuk memenuhi tugas individu mata kuliah Visualisasi Data.

## Tujuan Dashboard

- Mengetahui tren penyewaan sepeda setiap bulan.
- Membandingkan rata-rata penyewaan berdasarkan hari.
- Mengetahui komposisi penyewaan berdasarkan jenis pengguna.
- Menyajikan informasi melalui dashboard yang informatif, interaktif, dan responsif.

## Sumber Dataset

- Nama dataset: Bike Sharing Dataset
- Sumber: UCI Machine Learning Repository
- Kreator: Hadi Fanaee-T
- Periode data: 2011–2012
- File yang digunakan: day.csv
- Jumlah data: 731 baris
- Jumlah kolom: 16
- Lisensi dataset: CC BY 4.0

Dataset berisi informasi penyewaan sepeda harian, tanggal, kondisi cuaca, dan jumlah penyewaan berdasarkan jenis pengguna.

File CSV asli digunakan tanpa mengubah nilai data. Pengelompokan dan perhitungan dilakukan menggunakan JavaScript.

Link dataset:
https://archive.ics.uci.edu/dataset/275/bike-sharing-dataset

## Visualisasi Data

### 1. Bar Chart

Menampilkan perbandingan rata-rata penyewaan sepeda berdasarkan hari dalam seminggu, dari Senin hingga Minggu.

Kolom yang digunakan: weekday dan cnt.

### 2. Line Chart

Menampilkan tren total penyewaan sepeda setiap bulan dari Januari 2011 hingga Desember 2012.

Kolom yang digunakan: dteday dan cnt.

### 3. Pie Chart

Menampilkan proporsi penyewaan sepeda oleh pengguna terdaftar (registered) dan pengguna tidak terdaftar (casual).

Kolom yang digunakan: registered dan casual.

## Teknologi yang Digunakan

- HTML
- CSS
- JavaScript
- Chart.js
- GitHub
- Vercel

## Fitur Dashboard

- Empat kartu ringkasan data.
- Tiga jenis grafik interaktif.
- Tooltip untuk menampilkan detail nilai.
- Pengolahan data langsung dari file CSV.
- Tampilan responsif untuk desktop dan smartphone.

## Cara Menjalankan Secara Lokal

1. Unduh atau clone repository ini.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Gunakan ekstensi Live Server.
4. Jalankan file index.html melalui Live Server.
5. Pastikan koneksi internet tersedia untuk memuat Chart.js.


## Link Deployment

Dashboard dapat diakses secara publik melalui Vercel:

https://bike-sharing-dashboard-zefanya.vercel.app/

Repository GitHub:

https://github.com/Zefanyatarigan/bike-sharing-dashboard-ZefanyaTarigan-2311102028


## Referensi

Fanaee-T, H. (2013). Bike Sharing [Dataset].
UCI Machine Learning Repository.
https://doi.org/10.24432/C5W894

Fanaee-T, H., & Gama, J. (2013).
Event labeling combining ensemble detectors and background knowledge.
Progress in Artificial Intelligence.
https://doi.org/10.1007/s13748-013-0040-3

Lisensi dataset:
https://creativecommons.org/licenses/by/4.0/
