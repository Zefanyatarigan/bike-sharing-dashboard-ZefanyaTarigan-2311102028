
const angka = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 2
});

const format = nilai => angka.format(nilai);

async function muatDashboard() {
    const status = document.getElementById('status');
    status.textContent = 'Memuat dataset...';

    try {
        if (typeof Chart === 'undefined') {
            throw new Error('Chart.js gagal dimuat. Periksa koneksi internet.');
        }

        // =================================
        // 1. Membaca file CSV asli
        // =================================

        const response = await fetch('./data/day.csv');

        if (!response.ok) {
            throw new Error('File data/day.csv tidak dapat dibaca.');
        }

        const csv = await response.text();
        const [header, ...baris] = csv.trim().split(/\r?\n/);
        const kolom = header.split(',').map(nama => nama.trim());

        const wajib = [
            'dteday',
            'weekday',
            'casual',
            'registered',
            'cnt'
        ];

        if (!wajib.every(nama => kolom.includes(nama)) || !baris.length) {
            throw new Error('Struktur atau isi dataset tidak sesuai.');
        }

        const data = baris.filter(b => b.trim()).map(b => {
            const nilai = b.split(',');

            const ambil = nama => nilai[kolom.indexOf(nama)]?.trim();

            const bacaAngka = nama => {
                const teks = ambil(nama);

                if (!/^\d+$/.test(teks ?? '')) {
                    throw new Error('Nilai tidak valid pada kolom ' + nama);
                }

                return Number(teks);
            };

            const item = {
                tanggal: ambil('dteday'),
                hari: bacaAngka('weekday'),
                casual: bacaAngka('casual'),
                registered: bacaAngka('registered'),
                total: bacaAngka('cnt')
            };

            if (
                !/^\d{4}-\d{2}-\d{2}$/.test(item.tanggal) ||
                item.hari > 6 ||
                item.total !== item.casual + item.registered
            ) {
                throw new Error('Ditemukan data yang tidak konsisten.');
            }

            return item;
        });

        // =================================
        // 2. Pengolahan dataset
        // =================================

        let total = 0;
        let registered = 0;
        let casual = 0;

        const perHari = Array.from(
            { length: 7 },
            () => ({ jumlah: 0, n: 0 })
        );

        const perBulan = new Map();

        for (const item of data) {
            total += item.total;
            registered += item.registered;
            casual += item.casual;

            perHari[item.hari].jumlah += item.total;
            perHari[item.hari].n++;

            const bulan = item.tanggal.slice(0, 7);

            perBulan.set(
                bulan,
                (perBulan.get(bulan) || 0) + item.total
            );
        }

        // =================================
        // 3. Menampilkan kartu ringkasan
        // =================================

        document.getElementById('totalRental').textContent =
            format(total);

        document.getElementById('averageRental').textContent =
            format(total / data.length);

        document.getElementById('registeredRental').textContent =
            format(registered);

        document.getElementById('casualRental').textContent =
            format(casual);

        // Mengurutkan hari dari Senin sampai Minggu
        const urutanHari = [1, 2, 3, 4, 5, 6, 0];

        const rataHari = urutanHari.map(i =>
            perHari[i].n
                ? perHari[i].jumlah / perHari[i].n
                : null
        );

        // Menyiapkan label bulan
        const namaBulan = [
            'Jan', 'Feb', 'Mar', 'Apr',
            'Mei', 'Jun', 'Jul', 'Agu',
            'Sep', 'Okt', 'Nov', 'Des'
        ];

        const bulanUrut = [...perBulan.keys()].sort();

        const labelBulan = bulanUrut.map(kunci => {
            const [tahun, bulan] = kunci.split('-');

            return `${namaBulan[Number(bulan) - 1]} ${tahun.slice(-2)}`;
        });

        // =================================
        // 4. Pengaturan dasar Chart.js
        // =================================

        Chart.defaults.font.family = 'Segoe UI, Arial, sans-serif';
        Chart.defaults.color = '#64748b';

        const opsiDasar = {
            responsive: true,
            maintainAspectRatio: false
        };

        const sumbuY = judul => ({
            beginAtZero: true,

            title: {
                display: true,
                text: judul
            },

            ticks: {
                callback: nilai => format(nilai)
            },

            grid: {
                color: '#e2e8f0'
            }
        });

        const pluginKartesius = () => ({
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: ctx =>
                        `${ctx.dataset.label}: ${format(ctx.parsed.y)}`
                }
            }
        });

        // =================================
        // 5. LINE CHART
        // Tren penyewaan bulanan
        // =================================

        new Chart(document.getElementById('lineChart'), {
            type: 'line',

            data: {
                labels: labelBulan,

                datasets: [{
                    label: 'Total penyewaan',

                    data: bulanUrut.map(kunci =>
                        perBulan.get(kunci)
                    ),

                    borderColor: '#0d9488',
                    backgroundColor: 'rgba(13, 148, 136, 0.10)',
                    borderWidth: 3,
                    pointRadius: 3,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0
                }]
            },

            options: {
                ...opsiDasar,

                plugins: pluginKartesius(),

                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Bulan dan tahun'
                        },

                        ticks: {
                            maxRotation: 0,
                            autoSkip: true,
                            maxTicksLimit: 12
                        },

                        grid: {
                            display: false
                        }
                    },

                    y: sumbuY('Jumlah penyewaan')
                }
            }
        });

        // =================================
        // 6. BAR CHART
        // Rata-rata penyewaan per hari
        // =================================

        new Chart(document.getElementById('barChart'), {
            type: 'bar',

            data: {
                labels: [
                    'Senin',
                    'Selasa',
                    'Rabu',
                    'Kamis',
                    'Jumat',
                    'Sabtu',
                    'Minggu'
                ],

                datasets: [{
                    label: 'Rata-rata penyewaan',
                    data: rataHari,
                    backgroundColor: '#2563eb',
                    borderRadius: 6,
                    maxBarThickness: 48
                }]
            },

            options: {
                ...opsiDasar,

                plugins: pluginKartesius(),

                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Hari dalam seminggu'
                        },

                        ticks: {
                            autoSkip: false,
                            maxRotation: 45
                        },

                        grid: {
                            display: false
                        }
                    },

                    y: sumbuY('Rata-rata penyewaan')
                }
            }
        });

        // =================================
        // 7. PIE CHART
        // Komposisi jenis pengguna
        // =================================

        const persen = nilai =>
            format(nilai / total * 100) + '%';

        new Chart(document.getElementById('pieChart'), {
            type: 'pie',

            data: {
                labels: [
                    `Terdaftar (${persen(registered)})`,
                    `Tidak terdaftar (${persen(casual)})`
                ],

                datasets: [{
                    data: [registered, casual],

                    backgroundColor: [
                        '#2563eb',
                        '#f59e0b'
                    ],

                    borderColor: '#ffffff',
                    borderWidth: 3,
                    hoverOffset: 8
                }]
            },

            options: {
                ...opsiDasar,

                plugins: {
                    legend: {
                        position: 'bottom',
                        onClick: () => {}
                    },

                    tooltip: {
                        callbacks: {
                            label: ctx =>
                                `${format(ctx.raw)} penyewaan (${persen(ctx.raw)})`
                        }
                    }
                }
            }
        });

        // =================================
        // 8. Status keberhasilan
        // =================================

        status.textContent =
            `${format(data.length)} data harian berhasil dimuat. ` +
            `${bulanUrut.length} bulan pengamatan.`;

    } catch (error) {
        console.error(error);

        status.textContent =
            'Gagal memuat dashboard: ' + error.message;
    }
}

// Menjalankan dashboard
muatDashboard();