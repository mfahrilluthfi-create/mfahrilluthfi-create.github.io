/* =====================================================================
   ISI PORTFOLIO M FAHRIL LUTHFI
   Semua teks dan angka ada di file ini. Desainnya ada di index.html.

   CARA MENULIS TEKS
   - Dua bahasa  : L("teks Indonesia", "English text")
   - Satu bahasa : "teks biasa"   (tampil di kedua bahasa)
   - Jaga tanda koma dan tanda kutip. Panduan lengkap: CARA-EDIT.md
   ===================================================================== */
const L = (id, en) => ({ id, en });

window.CONTENT = {

  /* ---------- PROFIL ---------- */
  profil: {
    nama: ["Fahril", "Luthfi"],
    namaLengkap: "M Fahril Luthfi",
    peran: [
      L("Aspiring Data Analyst", "Aspiring Data Analyst"),
      L("Mahasiswa Sistem Informasi", "Information Systems Student"),
      L("Data Storyteller", "Data Storyteller")
    ],
    ringkas: L(
      "Saya mengubah data mentah menjadi jawaban yang bisa dipakai untuk mengambil keputusan. Empat studi kasus di bawah bisa dibaca dan dicoba langsung di halaman ini.",
      "I turn raw data into answers people can act on. You can read and explore the four case studies below right on this page."
    ),
    status: L("Terbuka untuk magang Data Analyst", "Open to Data Analyst internships"),
    fokus: "Data Analyst",
    jurusan: L("Sistem Informasi", "Information Systems"),
    kampus: "UIN Sultan Syarif Kasim Riau",
    angkatan: "2025",
    lokasi: L("Pekanbaru, Riau", "Pekanbaru, Indonesia"),

    email: "mfahrilluthfi@gmail.com",
    whatsapp: "",                       // contoh: "6281234567890". Kosong = tidak ditampilkan.
    linkedin: "https://www.linkedin.com/in/m-fahril-luthfi-25f",
    github: "https://github.com/mfahrilluthfi-create",
    githubLabel: "mfahrilluthfi-create",
    instagram: "https://www.instagram.com/farelluth_/",
    instagramLabel: "@farelluth_",

    cv: "CV-M-Fahril-Luthfi.pdf",       // ganti filenya dengan nama yang sama saat CV diperbarui
    foto: "foto.jpg",
    fotoPotret: "foto-potret.jpg"
  },

  /* ---------- ANGKA RINGKAS ---------- */
  angka: [
    [L("989 rb+", "989K+"), L("baris data dibersihkan dan dianalisis", "rows of data cleaned and analyzed")],
    ["4", L("studi kasus, dari pertanyaan sampai rekomendasi", "case studies, from question to recommendation")],
    ["3", L("dashboard interaktif di Streamlit", "interactive dashboards on Streamlit")],
    [L("242 jam", "242 hours"), L("kelas data dan machine learning bersertifikat Dicoding", "of certified data and machine learning classes, Dicoding")]
  ],

  /* ---------- PENGALAMAN KERJA ----------
     Masih kosong, jadi bagian ini belum tampil. Begitu ada magang atau
     kerja, hapus tanda // di contoh dan ubah isinya. Terbaru di atas. */
  pengalaman: [
    // { posisi: L("Data Analyst Intern", "Data Analyst Intern"), tempat: "Nama perusahaan", waktu: "Jul 2027 – Des 2027",
    //   hasil: [L("Hasil kerja pertama, sebutkan angkanya.", "First result, with a number."), L("Hasil kerja kedua.", "Second result.")] },
  ],

  /* ---------- PROYEK ----------
     Proyek pertama tampil paling besar. "id" dipakai untuk alamat
     halaman, jadi pakai huruf kecil tanpa spasi.
     Jenis grafik: "batang", "kolom", "garis", "petak", "tabel". */
  proyek: [
    {
      id: "ecommerce",
      singkat: L("E-commerce", "E-commerce"),
      kategori: L("E-commerce, 547 ribu baris", "E-commerce, 547K rows"),
      judul: L("Makin telat paketnya, makin rendah skor ulasannya", "The later the parcel, the lower the review"),
      ringkas: L(
        "Pesanan tepat waktu rata-rata mendapat skor 4,29. Begitu terlambat lebih dari seminggu, skornya tinggal 1,7.",
        "On-time orders average a review score of 4.29. Once a parcel is more than a week late, it drops to 1.7."
      ),
      angka: [
        [L("2,57", "2.57"), L("rata-rata skor pesanan terlambat", "average score for late orders")],
        [L("8,0%", "8.0%"), L("pesanan tiba terlambat", "of orders arrived late")],
        ["97%", L("pelanggan hanya membeli sekali", "of customers bought only once")]
      ],
      data: L("Marketplace Brasil, 7 tabel, 96.211 pesanan terkirim", "Brazilian marketplace, 7 tables, 96,211 delivered orders"),
      periode: L("Januari 2017 – Agustus 2018", "January 2017 – August 2018"),
      konteks: L("Proyek akhir kelas Belajar Fundamental Analisis Data, Dicoding", "Final project, Fundamental Data Analysis class, Dicoding"),
      alat: "Python, Pandas, Seaborn, Plotly, Streamlit",
      pertanyaan: [
        L("Seberapa jauh selisih skor ulasan antara pesanan terlambat dan tepat waktu?", "How far apart are review scores for late and on-time orders?"),
        L("Kapan permintaan memuncak, dan seberapa cepat pesanan tumbuh?", "When does demand peak, and how fast do orders grow?"),
        L("Kategori apa yang menghasilkan revenue terbesar?", "Which categories bring in the most revenue?")
      ],
      temuan: [
        {
          judul: L("Skor turun paling tajam setelah lewat 3 hari", "Scores fall hardest after day three"),
          teks: L(
            "Pesanan yang terlambat sampai 3 hari masih mendapat 3,77. Di rentang 3–7 hari rata-ratanya sudah 2,32. Sebanyak 54,1% pesanan terlambat diberi 1–2 bintang, dibanding 9,2% pada pesanan tepat waktu.",
            "Orders up to three days late still average 3.77. Between three and seven days the average is already 2.32. In total, 54.1% of late orders got one or two stars, against 9.2% of on-time orders."
          ),
          grafik: {
            jenis: "batang",
            judul: L("Rata-rata skor ulasan menurut lama keterlambatan", "Average review score by length of delay"),
            sub: L("Skala 1–5, 95.560 pesanan yang punya tanggal tiba dan ulasan", "Scale of 1–5, 95,560 orders with an arrival date and a review"),
            maks: 5, desimal: 2, satuanDetail: L("pesanan", "orders"),
            // [label, nilai, disorot?, jumlah data]
            data: [
              [L("Tepat waktu", "On time"), 4.29, false, 87902],
              [L("Telat sampai 3 hari", "Up to 3 days late"), 3.77, true, 2635],
              [L("Telat 3–7 hari", "3–7 days late"), 2.32, true, 1773],
              [L("Telat 7–14 hari", "7–14 days late"), 1.74, true, 1748],
              [L("Telat di atas 14 hari", "Over 14 days late"), 1.71, true, 1502]
            ]
          }
        },
        {
          judul: L("Pesanan tumbuh 139,9%, lalu mendatar", "Orders grew 139.9%, then levelled off"),
          teks: L(
            "Januari–Agustus 2018 mencatat 52.783 pesanan, naik dari 21.998 di periode yang sama 2017. Puncaknya November 2017 dengan 7.289 pesanan, dan 1.147 di antaranya masuk dalam satu hari pada 24 November.",
            "January–August 2018 logged 52,783 orders, up from 21,998 in the same months of 2017. The peak was November 2017 with 7,289 orders, 1,147 of them on a single day, 24 November."
          ),
          grafik: {
            jenis: "garis",
            judul: L("Pesanan terkirim per bulan", "Delivered orders per month"),
            satuan: L("pesanan", "orders"),
            x: L(
              ["Jan 17", "Feb 17", "Mar 17", "Apr 17", "Mei 17", "Jun 17", "Jul 17", "Agu 17", "Sep 17", "Okt 17", "Nov 17", "Des 17", "Jan 18", "Feb 18", "Mar 18", "Apr 18", "Mei 18", "Jun 18", "Jul 18", "Agu 18"],
              ["Jan 17", "Feb 17", "Mar 17", "Apr 17", "May 17", "Jun 17", "Jul 17", "Aug 17", "Sep 17", "Oct 17", "Nov 17", "Dec 17", "Jan 18", "Feb 18", "Mar 18", "Apr 18", "May 18", "Jun 18", "Jul 18", "Aug 18"]
            ),
            seri: [{ nama: L("Pesanan", "Orders"), data: [750, 1653, 2546, 2303, 3546, 3135, 3872, 4193, 4150, 4478, 7289, 5513, 7069, 6555, 7003, 6798, 6749, 6099, 6159, 6351] }],
            // titik yang diberi label: [seri ke-, titik ke- (mulai dari 0), teks]
            tanda: [[0, 10, L("Nov 2017: 7.289", "Nov 2017: 7,289")]]
          }
        },
        {
          judul: L("Sepuluh kategori menyumbang 62,5% revenue", "Ten categories bring in 62.5% of revenue"),
          teks: L(
            "Kesehatan dan kecantikan memimpin dengan 9,3%. Perlengkapan kamar paling banyak terjual (10.945 item), tetapi harga rata-ratanya hanya R$93,5, jadi posisinya ketiga.",
            "Health and beauty leads with 9.3%. Bed and bath sells the most items (10,945), but at an average price of only R$93.5 it ranks third."
          ),
          grafik: {
            jenis: "batang",
            judul: L("Porsi revenue 10 kategori teratas", "Revenue share of the top 10 categories"),
            sub: L("Persen dari total revenue produk R$13,18 juta", "Percent of total product revenue, R$13.18 million"),
            maks: 10, desimal: 1, satuan: "%",
            data: [
              [L("Kesehatan & kecantikan", "Health & beauty"), 9.3, true],
              [L("Jam tangan & hadiah", "Watches & gifts"), 8.8, true],
              [L("Perlengkapan kamar", "Bed & bath"), 7.8, true],
              [L("Olahraga & rekreasi", "Sports & leisure"), 7.2],
              [L("Aksesori komputer", "Computer accessories"), 6.7],
              [L("Dekorasi rumah", "Furniture & decor"), 5.4],
              [L("Peralatan rumah", "Housewares"), 4.7],
              [L("Barang unik", "Cool stuff"), 4.6],
              [L("Otomotif", "Auto"), 4.4],
              [L("Perkakas kebun", "Garden tools"), 3.6]
            ]
          }
        }
      ],
      rekomendasi: [
        L("Dahulukan perbaikan pengiriman di MA, CE, dan BA. Di antara negara bagian dengan minimal 500 pesanan, tingkat terlambatnya paling tinggi: 19,3%, 15,3%, dan 13,7%.", "Fix delivery in MA, CE and BA first. Among states with at least 500 orders they have the highest late rates: 19.3%, 15.3% and 13.7%."),
        L("Tangani keterlambatan sebelum lewat 3 hari, karena setelah itu skornya turun paling tajam.", "Step in before a delay passes three days, the point where scores drop hardest."),
        L("Siapkan stok dan kapasitas kirim sebelum akhir November.", "Have stock and delivery capacity ready before late November."),
        L("Dorong pembelian kedua. Pelanggan bernilai tinggi yang baru sekali membeli hanya 30,2% dari pelanggan, tetapi menyumbang 55,7% total pembayaran.", "Push for a second purchase. High-value customers who bought only once are 30.2% of customers but 55.7% of all payments.")
      ],
      kualitas: [
        L("Satu pesanan bisa punya beberapa ulasan dan pembayaran. Penggabungan tabel dijaga agar revenue tidak terhitung dua kali.", "One order can have several reviews and payments, so the joins were built to keep revenue from being counted twice."),
        L("Data 2016 dan September–Oktober 2018 hanya berisi sedikit pesanan, jadi tidak ikut dianalisis.", "2016 and September–October 2018 hold only a few orders, so they were left out.")
      ],
      batasan: [
        L("Hubungan keterlambatan dan skor ulasan adalah asosiasi, belum tentu sebab-akibat.", "The link between delay and review score is an association, not proof of cause."),
        L("Kaitan lonjakan 24 November dengan Black Friday masih dugaan, karena dataset tidak memuat data promosi.", "Tying the 24 November spike to Black Friday is still a guess, since the dataset has no promotion data.")
      ],
      gambar: "ecommerce.jpg",
      dashboard: "https://ecommerce-analysis-xkakzvjtokhytpvbuqmxgj.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/ecommerce-analysis"
    },

    {
      id: "bike",
      singkat: L("Sepeda", "Bikes"),
      kategori: L("Bike sharing, 17.379 jam data", "Bike sharing, 17,379 hours of data"),
      judul: L("Hari kerja punya dua jam sibuk, hari libur cuma satu", "Workdays have two rush hours, days off have one"),
      ringkas: L(
        "Sewa sepeda memuncak pukul 08:00 dan 17:00 di hari kerja. Di hari libur puncaknya landai, sekitar pukul 13:00.",
        "Rentals peak at 8 am and 5 pm on workdays. Days off have one gentle peak around 1 pm."
      ),
      angka: [
        ["525", L("sepeda per jam pada pukul 17:00 hari kerja", "bikes per hour at 5 pm on workdays")],
        [L("−45,5%", "−45.5%"), L("sewa saat hujan ringan atau salju, dibanding cerah", "rentals in light rain or snow, against clear weather")],
        ["731", L("hari cocok saat data per jam diuji silang dengan data harian", "days matched when hourly data was checked against daily data")]
      ],
      data: "Capital Bikeshare, Washington D.C.",
      periode: "2011 – 2012",
      konteks: L("Proyek akhir analisis data, Dicoding", "Final data analysis project, Dicoding"),
      alat: "Python, Pandas, Seaborn, Plotly, Streamlit",
      pertanyaan: [
        L("Jam berapa penyewaan memuncak di hari kerja dan di hari libur?", "When do rentals peak on workdays and on days off?"),
        L("Seberapa besar pengaruh cuaca buruk di tiap musim?", "How much does bad weather matter in each season?")
      ],
      temuan: [
        {
          judul: L("Hari kerja mengikuti jam kantor", "Workdays follow office hours"),
          teks: L(
            "Rata-rata 477 sepeda per jam pada pukul 08:00 dan 525 pada pukul 17:00. Lebih dari separuh sewa hari kerja (57,9%) terjadi pada pukul 07–09 dan 16–19. Hari libur memuncak pada 373 sepeda per jam.",
            "Rentals average 477 bikes per hour at 8 am and 525 at 5 pm. More than half of workday rentals (57.9%) fall between 7–9 am and 4–7 pm. Days off peak at 373 bikes per hour."
          ),
          grafik: {
            jenis: "garis",
            judul: L("Rata-rata sepeda disewa per jam", "Average bikes rented per hour"),
            satuan: L("sepeda", "bikes"),
            tiap: 6,
            x: ["00:00", "01:00", "02:00", "03:00", "04:00", "05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"],
            seri: [
              { nama: L("Hari kerja", "Workday"), data: [37, 17, 9, 5, 5, 25, 103, 291, 477, 242, 135, 158, 201, 198, 184, 201, 293, 525, 492, 348, 250, 186, 138, 89] },
              { nama: L("Hari libur", "Day off"), data: [91, 70, 53, 26, 8, 9, 19, 43, 106, 172, 256, 315, 366, 373, 365, 359, 353, 324, 281, 232, 175, 142, 116, 86] }
            ],
            tanda: [[0, 17, "17:00: 525"], [0, 8, "08:00: 477"]]
          }
        },
        {
          judul: L("Saat hujan, sewa musim dingin tinggal separuh", "Rain halves winter rentals"),
          teks: L(
            "Dibanding cuaca cerah, sewa saat hujan ringan atau salju lebih rendah 45,5%. Selisih terbesar ada di musim dingin (51,9%), terkecil di musim panas (29,7%).",
            "Compared with clear weather, rentals in light rain or snow are 45.5% lower. The gap is widest in winter (51.9%) and smallest in summer (29.7%)."
          ),
          grafik: {
            jenis: "batang",
            judul: L("Selisih sewa saat hujan ringan atau salju", "Gap in rentals during light rain or snow"),
            sub: L("Persen lebih rendah dari cuaca cerah di musim yang sama", "Percent below clear weather in the same season"),
            maks: 60, desimal: 1, satuan: "%",
            data: [
              [L("Musim dingin", "Winter"), 51.9, true],
              [L("Musim semi", "Spring"), 50.4],
              [L("Musim gugur", "Fall"), 44.4],
              [L("Musim panas", "Summer"), 29.7]
            ]
          }
        },
        {
          judul: L("Label musim di dokumentasi ternyata keliru", "The season labels in the documentation were wrong"),
          teks: L(
            "Dokumentasi dataset menyebut kode musim 1 sebagai spring, padahal tanggalnya jatuh di musim dingin. Saya melabeli ulang berdasarkan tanggal. Tanpa koreksi ini, semua kesimpulan per musim akan tertukar.",
            "The dataset documentation calls season code 1 spring, but its dates fall in winter. I relabelled the seasons from the dates. Without that fix, every seasonal conclusion would have been swapped."
          ),
          grafik: {
            jenis: "tabel",
            judul: L("Kode musim dan tanggal sebenarnya di data", "Season codes and their actual dates in the data"),
            kepala: [L("Kode", "Code"), L("Tanggal di data", "Dates in the data"), L("Label setelah koreksi", "Corrected label")],
            baris: [
              ["1", L("21 Des – 20 Mar", "21 Dec – 20 Mar"), L("Musim dingin", "Winter")],
              ["2", L("21 Mar – 20 Jun", "21 Mar – 20 Jun"), L("Musim semi", "Spring")],
              ["3", L("21 Jun – 22 Sep", "21 Jun – 22 Sep"), L("Musim panas", "Summer")],
              ["4", L("23 Sep – 20 Des", "23 Sep – 20 Dec"), L("Musim gugur", "Fall")]
            ]
          }
        }
      ],
      rekomendasi: [
        L("Isi stasiun sebelum pukul 07:00 dan 16:00 di hari kerja, lalu pindahkan sepeda antarstasiun pada pukul 10:00–15:00 saat permintaan rendah.", "Fill stations before 7 am and 4 pm on workdays, and move bikes between stations from 10 am to 3 pm, when demand is low."),
        L("Tawarkan paket sewa singkat di hari libur. Porsi pengguna kasualnya 31,7%, dibanding 13,2% di hari kerja.", "Offer short rental passes on days off, when casual riders make up 31.7% of rentals, against 13.2% on workdays."),
        L("Jadwalkan perawatan armada saat prakiraan hujan di musim dingin dan musim semi.", "Schedule fleet maintenance for rainy forecasts in winter and spring.")
      ],
      kualitas: [
        L("165 jam tidak tercatat, kemungkinan karena tidak ada penyewaan. Saat jam itu diisi nol, jam puncaknya tidak berubah.", "165 hours are missing, probably because nothing was rented. Filling them with zero did not move the peak hours."),
        L("Total harian dari data per jam sama persis dengan data harian di semua 731 hari.", "Daily totals from the hourly data match the daily file on all 731 days.")
      ],
      batasan: [
        L("Perbandingan antarmusim tercampur dengan pertumbuhan dari 2011 ke 2012.", "Seasonal comparisons are mixed with growth from 2011 to 2012."),
        L("Cuaca hujan lebat hanya tercatat 3 jam, jadi tidak dipakai untuk kesimpulan.", "Heavy rain appears in only 3 hours, so no conclusion rests on it.")
      ],
      gambar: "bike.jpg",
      dashboard: "https://bike-sharing-dataset-ead24wbk9qtg6azwki5fyc.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/bike-sharing-dataset"
    },

    {
      id: "udara",
      singkat: L("Udara", "Air"),
      kategori: L("Kualitas udara, 420 ribu baris", "Air quality, 420K rows"),
      judul: L("Di hari berangin, PM2.5 Beijing 76% lebih rendah", "On windy days, Beijing's PM2.5 is 76% lower"),
      ringkas: L(
        "Rata-rata PM2.5 mencapai 125,7 µg/m³ di hari tenang dan hanya 30,1 di hari berangin.",
        "PM2.5 averages 125.7 µg/m³ on calm days and only 30.1 on windy ones."
      ),
      angka: [
        [L("−76%", "−76%"), L("PM2.5 di hari berangin, dibanding hari tenang", "PM2.5 on windy days, against calm days")],
        [L("104,5", "104.5"), L("µg/m³ rata-rata bulan Desember, yang terburuk", "µg/m³ average in December, the worst month")],
        ["12 / 12", L("stasiun melampaui batas tahunan 35 µg/m³", "stations above the annual limit of 35 µg/m³")]
      ],
      data: L("12 stasiun pemantau di Beijing, data per jam", "12 monitoring stations in Beijing, hourly data"),
      periode: L("Maret 2013 – Februari 2017", "March 2013 – February 2017"),
      konteks: L("Proyek akhir kelas Belajar Fundamental Analisis Data, Dicoding", "Final project, Fundamental Data Analysis class, Dicoding"),
      alat: "Python, Pandas, Seaborn, Plotly, Streamlit",
      pertanyaan: [
        L("Stasiun mana yang paling tercemar?", "Which station is the most polluted?"),
        L("Kapan polusi paling buruk?", "When is pollution at its worst?"),
        L("Kondisi cuaca apa yang bisa dipakai untuk peringatan dini?", "Which weather conditions could trigger an early warning?")
      ],
      temuan: [
        {
          judul: L("Angin adalah sinyal terkuat", "Wind is the strongest signal"),
          teks: L(
            "PM2.5 turun bertahap seiring naiknya kecepatan angin (korelasi Spearman −0,45). Sepertiga hari tenang (33,3%) masuk kategori tercemar berat, dibanding 0,9% hari berangin.",
            "PM2.5 falls step by step as wind picks up (Spearman correlation −0.45). A third of calm days (33.3%) are heavily polluted, against 0.9% of windy days."
          ),
          grafik: {
            jenis: "batang",
            judul: L("Rata-rata PM2.5 menurut kecepatan angin", "Average PM2.5 by wind speed"),
            sub: L("µg/m³, rata-rata harian per stasiun", "µg/m³, daily average per station"),
            maks: 130, desimal: 1, satuanDetail: L("hari-stasiun", "station-days"),
            data: [
              [L("Sampai 1 m/s", "Up to 1 m/s"), 125.7, true, 2154],
              ["1–2 m/s", 85.4, false, 10354],
              ["2–3 m/s", 50.9, false, 3394],
              [L("Di atas 3 m/s", "Above 3 m/s"), 30.1, false, 1262]
            ]
          }
        },
        {
          judul: L("Desember terburuk, Agustus terbaik", "December is worst, August is best"),
          teks: L(
            "Rata-rata Desember 104,5 µg/m³, hampir dua kali Agustus (53,4). Musim dingin 2016/17 naik lagi ke 105,2 setelah 87,1 setahun sebelumnya.",
            "December averages 104.5 µg/m³, almost twice August (53.4). Winter 2016/17 climbed back to 105.2 after 87.1 the year before."
          ),
          grafik: {
            jenis: "kolom",
            judul: L("Rata-rata PM2.5 per bulan", "Average PM2.5 per month"),
            sub: "µg/m³, 2013–2017",
            desimal: 1, satuan: "µg/m³",
            acuan: [L("Batas harian 75", "Daily limit 75"), 75],
            data: [["Jan", 93.5], ["Feb", 85.0], ["Mar", 94.8], ["Apr", 72.6], [L("Mei", "May"), 63.0], ["Jun", 69.2], ["Jul", 71.6], [L("Agu", "Aug"), 53.4], ["Sep", 61.4], [L("Okt", "Oct"), 91.8], ["Nov", 93.1], [L("Des", "Dec"), 104.5, true]]
          }
        },
        {
          judul: L("Semua stasiun melampaui batas tahunan", "Every station exceeds the annual limit"),
          teks: L(
            "Dongsi tertinggi (85,9) dan Dingling terendah (65,7), padahal batasnya 35 µg/m³. Urutan teratas berganti saat diuji ulang, jadi saya tidak menunjuk satu stasiun sebagai yang terburuk.",
            "Dongsi is highest (85.9) and Dingling lowest (65.7), while the limit is 35 µg/m³. The top of the ranking changed when I retested it, so I don't name a single worst station."
          ),
          grafik: {
            jenis: "batang",
            judul: L("Rata-rata PM2.5 per stasiun", "Average PM2.5 per station"),
            sub: L("µg/m³, Maret 2013 – Februari 2017", "µg/m³, March 2013 – February 2017"),
            maks: 90, desimal: 1,
            acuan: [L("Batas tahunan 35", "Annual limit 35"), 35],
            data: [["Dongsi", 85.9, true], ["Nongzhanguan", 84.6], ["Wanshouxigong", 84.3], ["Gucheng", 83.6], ["Wanliu", 83.2], ["Guanyuan", 82.9], ["Aotizhongxin", 82.6], ["Tiantan", 82.3], ["Shunyi", 79.1], ["Changping", 70.8], ["Huairou", 69.5], ["Dingling", 65.7]]
          }
        }
      ],
      rekomendasi: [
        L("Pakai prakiraan angin lemah sebagai pemicu peringatan dini, terutama di musim dingin.", "Use forecasts of weak wind as an early warning trigger, above all in winter."),
        L("Siapkan rencana tanggap sebelum Oktober, saat rata-rata bulanan mulai naik lagi.", "Have a response plan ready before October, when monthly averages start rising again."),
        L("Jangan pakai hujan sebagai indikator, karena hubungannya tidak konsisten antarmusim.", "Don't use rain as an indicator, since its link to PM2.5 is not consistent across seasons.")
      ],
      kualitas: [
        L("Celah data sampai 343 jam tidak diisi tebakan. Hanya hari dengan minimal 18 jam data yang dihitung, sehingga 368 hari-stasiun dikeluarkan.", "Gaps of up to 343 hours were not filled with guesses. Only days with at least 18 hours of data count, which removed 368 station-days."),
        L("PM2.5 lebih besar dari PM10 di 5,18% baris, yang tidak masuk akal. Baris itu dipertahankan dan pengaruhnya diuji.", "PM2.5 exceeds PM10 in 5.18% of rows, which makes no physical sense. Those rows were kept and their effect was tested.")
      ],
      batasan: [
        L("Hubungan cuaca dan PM2.5 adalah asosiasi, dan variabel cuaca saling berkaitan.", "The link between weather and PM2.5 is an association, and weather variables move together."),
        L("Batas 75 dan 35 µg/m³ memakai standar Tiongkok GB 3095-2012.", "The 75 and 35 µg/m³ limits come from the Chinese standard GB 3095-2012.")
      ],
      dashboard: "https://airquality-6ppvmmka7sauxau7garvd8.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/airquality"
    },

    {
      id: "bank",
      singkat: L("Bank", "Bank"),
      kategori: L("Machine learning, 2.537 transaksi", "Machine learning, 2,537 transactions"),
      judul: L("Skor model bagus belum tentu segmennya berguna", "A good model score doesn't mean useful segments"),
      ringkas: L(
        "K-Means memberi silhouette 0,57. Saat diperiksa ulang, dua segmennya hanya membelah nama kota menurut abjad.",
        "K-Means scored a silhouette of 0.57. On a second look, its two segments simply split city names by alphabet."
      ),
      angka: [
        [L("0,57", "0.57"), L("silhouette score untuk 2 segmen", "silhouette score for 2 segments")],
        [L("L | M", "L | M"), L("batas abjad nama kota yang memisahkan segmen", "the letter boundary in city names that separates the segments")],
        ["100%", L("akurasi klasifikasi, yang justru jadi tanda bahaya", "classification accuracy, which turned out to be a warning sign")]
      ],
      data: L("2.537 transaksi bank, 1.945 setelah dibersihkan", "2,537 bank transactions, 1,945 after cleaning"),
      konteks: L("Proyek akhir kelas Belajar Machine Learning untuk Pemula, Dicoding", "Final project, Machine Learning for Beginners class, Dicoding"),
      alat: "Python, Pandas, scikit-learn, Seaborn",
      pertanyaan: [
        L("Bisakah nasabah dikelompokkan dari pola transaksinya?", "Can customers be grouped by their transaction patterns?"),
        L("Bisakah model menempatkan nasabah baru ke kelompoknya?", "Can a model place new customers into those groups?")
      ],
      temuan: [
        {
          judul: L("Segmen 0 berhenti di Louisville, segmen 1 mulai di Memphis", "Segment 0 ends at Louisville, segment 1 starts at Memphis"),
          teks: L(
            "Kolom kota diubah menjadi angka 0–42 menurut abjad dan tidak ikut di-scaling. Sebarannya lebih dari 10 kali fitur lain, jadi K-Means praktis hanya melihat kota. Clustering ulang dengan kolom kota saja memberi pembagian yang persis sama.",
            "The city column was encoded as 0–42 in alphabetical order and never scaled. Its spread is more than 10 times that of any other feature, so K-Means in effect saw only the city. Clustering on the city column alone gives exactly the same split."
          ),
          grafik: {
            jenis: "petak",
            judul: L("43 kota menurut abjad, diwarnai menurut segmen", "43 cities in alphabetical order, colored by segment"),
            kelompok: [
              { nama: L("Segmen 0, Albuquerque sampai Louisville", "Segment 0, Albuquerque to Louisville"), item: ["Albuquerque", "Atlanta", "Austin", "Baltimore", "Boston", "Charlotte", "Chicago", "Colorado Springs", "Columbus", "Dallas", "Denver", "Detroit", "El Paso", "Fort Worth", "Fresno", "Houston", "Indianapolis", "Jacksonville", "Kansas City", "Las Vegas", "Los Angeles", "Louisville"] },
              { nama: L("Segmen 1, Memphis sampai Washington", "Segment 1, Memphis to Washington"), item: ["Memphis", "Mesa", "Miami", "Milwaukee", "Nashville", "New York", "Oklahoma City", "Omaha", "Philadelphia", "Phoenix", "Portland", "Raleigh", "Sacramento", "San Antonio", "San Diego", "San Francisco", "San Jose", "Seattle", "Tucson", "Virginia Beach", "Washington"] }
            ]
          }
        },
        {
          judul: L("Profil kedua segmen hampir sama", "The two segments look almost the same"),
          teks: L(
            "Usia, saldo, dan nilai transaksi nyaris tidak berbeda. Segmen seperti ini tidak bisa dipakai untuk menawarkan produk yang berbeda.",
            "Age, balance and transaction value barely differ. Segments like these can't justify different product offers."
          ),
          grafik: {
            jenis: "tabel",
            judul: L("Rata-rata tiap segmen", "Average per segment"),
            kepala: ["", L("Segmen 0", "Segment 0"), L("Segmen 1", "Segment 1")],
            baris: [
              [L("Jumlah transaksi", "Transactions"), "980", "965"],
              [L("Usia (tahun)", "Age (years)"), L("45,1", "45.1"), L("44,3", "44.3")],
              [L("Saldo", "Balance"), L("5.142", "5,142"), L("5.059", "5,059")],
              [L("Nilai transaksi", "Transaction value"), L("255,5", "255.5"), L("258,1", "258.1")]
            ]
          }
        },
        {
          judul: L("Akurasi 100% punya penyebab yang sama", "The 100% accuracy has the same cause"),
          teks: L(
            "Decision Tree dan Random Forest menebak segmen tanpa salah karena segmennya memang dibentuk oleh satu batas di kolom kota. Angka itu tidak menunjukkan kemampuan memprediksi perilaku nasabah.",
            "The Decision Tree and Random Forest never miss because the segments were formed by a single cut in the city column. That number says nothing about predicting customer behavior."
          )
        }
      ],
      judulRekomendasi: L("Perbaikan untuk versi berikutnya", "What the next version needs"),
      rekomendasi: [
        L("Keluarkan kolom kota atau ubah dengan one-hot encoding, lalu scaling semua fitur.", "Drop the city column or one-hot encode it, then scale every feature."),
        L("Tambahkan fitur perilaku per akun, seperti frekuensi, nilai, dan jam transaksi.", "Add behavior features per account, such as frequency, value and time of transactions."),
        L("Periksa profil segmen sebelum percaya pada skornya.", "Look at the segment profiles before trusting the score.")
      ],
      kualitas: [
        L("Baris kosong dan duplikat dihapus, outlier disaring dengan metode IQR. Dari 2.537 baris tersisa 1.945.", "Empty and duplicate rows were removed and outliers filtered with the IQR method, leaving 1,945 of 2,537 rows.")
      ],
      batasan: [
        L("Studi kasus ini menunjukkan proses dan evaluasinya. Segmennya sendiri tidak disarankan untuk dipakai.", "This case study shows the process and its evaluation. The segments themselves should not be used.")
      ],
      kode: "https://github.com/mfahrilluthfi-create/bank-customer-segmentation"
    }
  ],

  /* ---------- CARA KERJA: [langkah, penjelasan, contoh nyata] ---------- */
  caraKerja: [
    [L("Bertanya dulu", "Ask first"), L("Pertanyaan bisnis ditulis lengkap dengan metrik dan periodenya.", "The business question is written down with its metric and period."), L("Seberapa jauh selisih skor ulasan pesanan terlambat dan tepat waktu?", "How far apart are review scores for late and on-time orders?")],
    [L("Periksa datanya", "Check the data"), L("Tipe data, duplikasi, dan label diperiksa sebelum dihitung.", "Types, duplicates and labels are checked before anything is counted."), L("Label musim di dataset sepeda tidak cocok dengan tanggalnya.", "Season labels in the bike dataset didn't match their dates.")],
    [L("Uji ulang", "Test again"), L("Temuan yang berubah saat asumsinya diganti tidak dijadikan kesimpulan.", "A finding that changes with the assumptions doesn't become a conclusion."), L("Stasiun udara terburuk berganti saat diuji, jadi tidak ditunjuk satu.", "The worst air station changed on a retest, so none was named.")],
    [L("Buat mudah dibaca", "Make it readable"), L("Satu grafik menjawab satu pertanyaan.", "One chart answers one question."), L("Tiga dashboard dengan filter, dan grafik interaktif di halaman ini.", "Three dashboards with filters, and interactive charts on this page.")],
    [L("Tutup dengan tindakan", "End with an action"), L("Temuan berujung pada langkah yang bisa dijalankan, berikut batasannya.", "Findings lead to steps that can be carried out, limits included."), L("Sepeda siap di stasiun sebelum pukul 07:00 dan 16:00.", "Bikes at the stations before 7 am and 4 pm.")]
  ],

  /* ---------- TENTANG ---------- */
  tentang: [
    L("Saya mahasiswa Sistem Informasi di UIN Sultan Syarif Kasim Riau yang sedang menuju karier Data Analyst. Setiap proyek saya mulai dari pertanyaan bisnis yang terukur, dan datanya saya periksa dulu sebelum menarik kesimpulan.",
      "I'm an Information Systems student at UIN Sultan Syarif Kasim Riau, working towards a career as a data analyst. Every project starts with a measurable business question, and I check the data before I draw a conclusion."),
    L("Lewat Coding Camp powered by DBS Foundation 2026 saya menyelesaikan kelas Python, SQL, analisis data, dan machine learning di Dicoding. Kode, catatan, dan keterbatasan tiap proyek terbuka di GitHub.",
      "Through Coding Camp powered by DBS Foundation 2026 I completed Dicoding classes in Python, SQL, data analysis and machine learning. The code, notes and limitations of every project are open on GitHub.")
  ],

  /* ---------- PERJALANAN (terbaru di atas) ---------- */
  perjalanan: [
    [L("Des 2026", "Dec 2026"), L("Portfolio diluncurkan", "Portfolio launched"), L("Empat studi kasus dengan grafik interaktif.", "Four case studies with interactive charts.")],
    ["Nov 2026", "Cisco Networking Academy", L("Lima kursus keamanan siber lewat Politeknik Caltex Riau.", "Five cybersecurity courses through Politeknik Caltex Riau.")],
    [L("Sep – Okt 2026", "Sep – Oct 2026"), "Coding Camp powered by DBS Foundation", L("Python, SQL, data science, analisis data, dan machine learning.", "Python, SQL, data science, data analysis and machine learning.")],
    [L("Agu 2025", "Aug 2025"), "IBM SkillsBuild", L("Tiga modul generative AI untuk pengembangan software.", "Three modules on generative AI for software development.")],
    ["2025", L("Mulai kuliah Sistem Informasi", "Started Information Systems degree"), "UIN Sultan Syarif Kasim Riau"]
  ],

  /* ---------- KEAHLIAN: [nama, dipakai di proyek (id), sertifikat] ---------- */
  keahlian: [
    ["Python, Pandas", ["ecommerce", "bike", "udara", "bank"], L("Dicoding, 60 jam", "Dicoding, 60 hours")],
    [L("Analisis data eksploratif", "Exploratory data analysis"), ["ecommerce", "bike", "udara", "bank"], L("Dicoding, 70 jam", "Dicoding, 70 hours")],
    [L("Pembersihan dan validasi data", "Data cleaning and validation"), ["ecommerce", "bike", "udara", "bank"], ""],
    [L("Visualisasi: Matplotlib, Seaborn, Plotly", "Visualization: Matplotlib, Seaborn, Plotly"), ["ecommerce", "bike", "udara", "bank"], ""],
    [L("Dashboard Streamlit", "Streamlit dashboards"), ["ecommerce", "bike", "udara"], ""],
    [L("Uji sensitivitas", "Sensitivity checks"), ["bike", "udara"], ""],
    [L("Gabungan multi-tabel dan RFM", "Multi-table joins and RFM"), ["ecommerce"], ""],
    ["Machine learning: scikit-learn", ["bank"], L("Dicoding, 90 jam", "Dicoding, 90 hours")],
    [L("SQL dasar", "Basic SQL"), [], L("Dicoding, 11 jam", "Dicoding, 11 hours")]
  ],
  keahlianLain: L("Juga dipakai: Jupyter, Google Colab, GitHub, Java, dan JavaFX.", "Also used: Jupyter, Google Colab, GitHub, Java and JavaFX."),

  /* ---------- SERTIFIKAT: [nama, tanggal, jam, link, teks link] ----------
     Grup pertama tampil terbuka, sisanya bisa dibuka-tutup. */
  sertifikat: [
    { grup: L("Data & pemrograman", "Data & programming"), sumber: "Dicoding, Coding Camp powered by DBS Foundation 2026", item: [
      ["Belajar Fundamental Analisis Data", L("10 Okt 2026", "10 Oct 2026"), 70, "https://www.dicoding.com/certificates/JLX1K743GP72"],
      ["Belajar Machine Learning untuk Pemula", "14 Sep 2026", 90, "https://www.dicoding.com/certificates/MEPJMVNEJP3V"],
      ["Memulai Pemrograman dengan Python", "13 Sep 2026", 60, "https://www.dicoding.com/certificates/GRX50D9ERZ0M"],
      ["Belajar Dasar Structured Query Language (SQL)", "12 Sep 2026", 11, "https://www.dicoding.com/certificates/JMZVL92EQXN9"],
      ["Belajar Dasar Data Science", "9 Sep 2026", 11, "https://www.dicoding.com/certificates/RVZKMK53EXD5"]
    ]},
    { grup: "Generative AI", sumber: "IBM SkillsBuild", item: [
      ["Code Generation and Optimization Using IBM Granite", L("7 Agu 2025", "7 Aug 2025"), 0, "https://www.credly.com/badges/d31abdf3-1a59-41c6-af7e-82651e4c72f1"],
      ["IBM Granite Models for Software Development", L("5 Agu 2025", "5 Aug 2025"), 0, ""],
      ["Use Generative AI for Software Development", L("5 Agu 2025", "5 Aug 2025"), 0, ""]
    ]},
    { grup: "Cybersecurity", sumber: "Cisco Networking Academy, Politeknik Caltex Riau", item: [
      ["Ethical Hacker", "6 Nov 2026", 0, ""],
      ["Cyber Threat Management", "6 Nov 2026", 0, ""],
      ["Network Defense", "5 Nov 2026", 0, ""],
      ["Endpoint Security", "4 Nov 2026", 0, ""],
      ["Introduction to Cybersecurity", "3 Nov 2026", 0, ""]
    ]},
    { grup: L("Pengembangan diri", "Personal development"), sumber: "Dicoding, Google for Education", item: [
      ["Workshop Nasional Higher Education, Google for Education", "10 Nov 2026", 0, ""],
      ["Belajar Strategi Pengembangan Diri", "13 Sep 2026", 0, "https://www.dicoding.com/certificates/MEPJMVV4JP3V"],
      ["Introduction to Financial Literacy", "9 Sep 2026", 0, "https://www.dicoding.com/certificates/GRX509EDRZ0M"]
    ]}
  ],

  /* ---------- LANSKAP DI HALAMAN DEPAN ----------
     24 baris = 24 bulan (Jan 2011 – Des 2012), 24 angka = rata-rata sepeda
     disewa per jam (00:00 – 23:00). Dari proyek bike sharing. */
  lanskap: { mulai: [2011, 1], data: [
    [15,10,7,5,2,4,18,51,122,82,51,56,73,74,71,74,84,130,116,84,59,42,32,22],
    [20,13,8,5,2,5,23,63,152,105,68,79,100,107,104,102,114,180,150,99,76,64,51,36],
    [19,12,9,5,3,7,30,83,182,125,80,93,120,122,119,125,139,225,199,133,90,65,51,32],
    [33,20,17,8,5,11,45,131,242,145,117,142,177,183,180,184,226,343,313,227,148,116,90,61],
    [60,37,24,12,6,18,68,181,312,182,167,204,250,257,230,247,310,453,419,315,233,178,132,86],
    [58,38,23,11,8,20,86,230,361,214,170,206,248,242,224,236,327,498,462,358,283,212,158,109],
    [74,44,30,16,7,19,81,208,318,197,170,208,238,239,228,223,285,435,425,332,274,223,171,112],
    [54,30,23,13,7,21,84,231,336,194,158,183,231,224,225,223,287,458,468,341,243,189,147,95],
    [57,36,28,15,6,20,76,203,294,182,162,196,228,227,214,241,300,442,403,316,211,169,134,90],
    [51,29,19,12,7,17,65,177,282,188,166,194,233,228,223,226,298,435,376,251,179,140,114,75],
    [35,25,17,8,6,16,62,176,286,173,138,162,206,205,203,205,244,331,287,202,154,119,88,59],
    [35,22,18,8,4,13,48,136,252,170,115,136,168,170,162,167,193,257,237,168,119,94,74,52],
    [33,24,18,10,4,16,53,140,287,166,116,138,170,182,167,181,219,311,284,208,148,111,83,54],
    [37,21,16,7,3,15,61,190,353,196,126,150,195,196,172,193,243,362,332,232,165,132,99,60],
    [51,37,21,11,5,21,82,235,446,264,193,238,297,306,287,301,366,559,544,376,255,196,142,87],
    [55,33,23,12,5,20,86,254,458,291,233,279,330,333,330,342,413,614,564,409,276,202,148,96],
    [73,45,30,14,7,22,100,279,469,298,245,306,357,366,330,358,443,645,610,449,323,235,189,125],
    [82,49,32,16,10,30,121,341,508,311,259,304,365,364,352,347,437,681,634,489,381,290,218,140],
    [93,53,38,18,9,32,116,320,500,306,255,289,336,329,319,325,422,648,618,495,380,293,223,151],
    [82,49,31,15,10,31,121,337,538,330,265,304,369,356,329,349,457,725,680,515,379,286,215,147],
    [87,52,38,21,10,35,122,343,533,320,288,360,432,433,409,413,509,751,698,503,352,255,192,131],
    [77,50,31,15,9,32,117,323,557,331,260,322,401,376,362,389,493,713,608,415,307,222,176,123],
    [59,37,21,10,8,26,87,256,454,272,204,238,301,311,295,316,373,493,430,307,211,162,125,93],
    [45,32,21,10,7,20,67,190,360,212,154,197,248,247,236,251,298,376,333,233,165,130,93,68]
  ]}
};
