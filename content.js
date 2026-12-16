/* =====================================================================
   ISI PORTFOLIO, M FAHRIL LUTHFI
   ---------------------------------------------------------------------
   Semua teks portfolio ada di file ini. Untuk menambah proyek,
   sertifikat, atau pengalaman baru, cukup salin satu blok { ... }
   di daftar yang sesuai, ubah isinya, lalu simpan. Desain di
   index.html tidak perlu disentuh.
   ===================================================================== */

window.CONTENT = {

  profil: {
    nama: ["Fahril", "Luthfi"],
    namaLengkap: "M Fahril Luthfi",
    peran: ["Aspiring Data Analyst", "Mahasiswa Sistem Informasi", "Data Storyteller"],
    ringkas: "Saya mengubah data mentah menjadi jawaban yang bisa dipakai untuk mengambil keputusan, dari pertanyaan bisnis, pembersihan data, sampai dashboard dan rekomendasi.",
    status: "Terbuka untuk magang Data Analyst",
    kampus: "UIN Sultan Syarif Kasim Riau",
    jurusan: "Sistem Informasi",
    lokasi: "Pekanbaru, Riau",
    email: "mfahrilluthfi@gmail.com",
    linkedin: "https://www.linkedin.com/in/m-fahril-luthfi-25f",
    github: "https://github.com/mfahrilluthfi-create",
    githubLabel: "mfahrilluthfi-create",
    instagram: "https://www.instagram.com/farelluth_/",
    instagramLabel: "@farelluth_",
    // Isi dengan nama file foto (misal "foto.jpg") jika sudah ada. Kosongkan untuk monogram.
    foto: "foto.jpg",
    // Foto besar di bagian Tentang (opsional). Kosongkan untuk memakai foto di atas.
    fotoPotret: "foto-potret.jpg"
  },

  angka: [
    { nilai: "989 rb+", label: "baris data yang dibersihkan dan dianalisis" },
    { nilai: "4", label: "proyek end-to-end, dari pertanyaan bisnis sampai rekomendasi" },
    { nilai: "3", label: "dashboard interaktif yang online" },
    { nilai: "8", label: "sertifikat data dan AI dari Dicoding dan IBM" }
  ],

  tentang: [
    "Saya mahasiswa Sistem Informasi yang memilih jalur data karena satu hal: angka yang dibaca dengan benar bisa mengubah keputusan. Di setiap proyek saya mulai dari pertanyaan bisnis yang terukur, lalu memastikan datanya bisa dipercaya sebelum menarik kesimpulan.",
    "Lewat Coding Camp powered by DBS Foundation 2026, saya menyelesaikan proyek analisis data dan machine learning dengan data nyata, termasuk menemukan label yang salah di dokumentasi dataset dan menulis keterbatasan analisis secara terbuka."
  ],
  fokus: ["Analisis data dengan Python dan SQL", "Dashboard interaktif dan data storytelling", "Kualitas dan validasi data", "Machine learning dasar untuk segmentasi"],

  /* ---------- PROYEK ----------
     gambar: path screenshot (opsional). bars: grafik batang kecil (opsional).
     unggulan: true untuk proyek yang tampil besar di atas (cukup satu). */
  proyek: [
    {
      unggulan: true,
      kategori: "Analisis e-commerce",
      skala: "7 tabel · 547 ribu baris",
      judul: "Pesanan terlambat menjatuhkan skor ulasan pelanggan",
      angka: [["4,29 → 2,57", "skor ulasan: tepat waktu vs terlambat"], ["+139,9%", "pertumbuhan pesanan Jan–Agu 2018 vs 2017"], ["62,5%", "revenue dari 10 kategori teratas"]],
      ringkas: "Menggabungkan tujuh tabel marketplace Brasil (96.211 pesanan) untuk menemukan kategori paling menguntungkan, tren bulanan, dan dampak keterlambatan. Segmentasi RFM menunjukkan 97% pelanggan hanya membeli sekali, sehingga rekomendasi utamanya adalah program retensi.",
      tools: ["Pandas", "Join multi-tabel", "RFM analysis", "Plotly", "Streamlit"],
      gambar: "ecommerce.jpg",
      dashboard: "https://ecommerce-analysis-xkakzvjtokhytpvbuqmxgj.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/ecommerce-analysis"
    },
    {
      kategori: "Analisis bike sharing",
      skala: "17.379 jam data",
      judul: "Hari kerja punya dua jam sibuk, akhir pekan hanya satu",
      angka: [["17:00", "puncak hari kerja, 525 sepeda/jam"], ["−45,5%", "penyewaan saat hujan ringan"]],
      ringkas: "Pola komuter jelas di hari kerja (08:00 dan 17:00), sedangkan akhir pekan berpola rekreasi. Saya menemukan label musim di dokumentasi dataset tidak cocok dengan tanggalnya, lalu melabeli ulang dan memvalidasi silang dengan data harian.",
      tools: ["Pandas", "Validasi data", "Seaborn", "Streamlit"],
      gambar: "bike.jpg",
      dashboard: "https://bike-sharing-dataset-ead24wbk9qtg6azwki5fyc.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/bike-sharing-dataset"
    },
    {
      kategori: "Analisis kualitas udara",
      skala: "12 stasiun · 420 ribu baris",
      judul: "PM2.5 turun 76% di hari berangin",
      angka: [["−76%", "PM2.5 hari berangin vs tenang"], ["104,5", "µg/m³ rata-rata Desember"]],
      ringkas: "Data per jam 12 stasiun di Beijing (2013–2017) diringkas menjadi rata-rata harian dengan aturan minimal 18 jam data valid. Semua stasiun melampaui batas tahunan 35 µg/m³. Temuan cuaca dilaporkan sebagai asosiasi.",
      tools: ["Time series", "Binning", "Plotly", "Streamlit"],
      bars: { judul: "PM2.5 menurut kecepatan angin (µg/m³)", maks: 130, data: [["≤1 m/s", 125.7, true], ["1–2 m/s", 85.4], ["2–3 m/s", 50.9], [">3 m/s", 30.1]] },
      dashboard: "https://airquality-6ppvmmka7sauxau7garvd8.streamlit.app/",
      kode: "https://github.com/mfahrilluthfi-create/airquality"
    },
    {
      kategori: "Machine learning",
      skala: "2.537 transaksi bank",
      judul: "Segmentasi nasabah dari pola transaksi",
      angka: [["0,57", "silhouette score K-Means"], ["2 model", "Decision Tree & Random Forest"]],
      ringkas: "Pipeline lengkap dari cleaning, outlier handling, scaling, sampai K-Means dan PCA. Segmen dikembalikan ke skala asli agar bisa dibaca tim bisnis, lalu dipakai melatih model klasifikasi dengan GridSearchCV.",
      tools: ["scikit-learn", "K-Means", "PCA", "Random Forest"],
      bars: { judul: "Jumlah data per tahap", maks: 2537, data: [["Data mentah", 2537], ["Setelah cleaning", 1945, true], ["Segmen 0", 980], ["Segmen 1", 965]] },
      kode: "https://github.com/mfahrilluthfi-create/bank-customer-segmentation"
    }
  ],

  caraKerja: [
    ["Pertanyaan", "Merumuskan pertanyaan bisnis yang spesifik: metrik, periode, dan target angka."],
    ["Wrangling", "Mencari tipe data salah, duplikasi saat join, dan celah data sebelum analisis."],
    ["Eksplorasi", "EDA dan uji sensitivitas agar temuan tidak bergantung pada satu asumsi."],
    ["Visualisasi", "Grafik yang langsung menjawab pertanyaan, lalu dashboard dengan filter."],
    ["Rekomendasi", "Langkah konkret untuk bisnis, dengan keterbatasan data yang ditulis jelas."]
  ],
  cerita: "Di dataset bike sharing, dokumentasi menyebut kode musim 1 sebagai spring, padahal tanggalnya jatuh di musim dingin. Saya memeriksa ulang terhadap tanggal sebelum menganalisis, karena satu label yang salah bisa membalik seluruh kesimpulan.",

  /* ---------- PERJALANAN (terbaru di atas) ---------- */
  perjalanan: [
    { waktu: "Des 2026", judul: "Portfolio data analyst diluncurkan", isi: "Empat proyek end-to-end dengan README studi kasus, tiga dashboard online." },
    { waktu: "Nov 2026", judul: "Seri Cybersecurity, Cisco Networking Academy", isi: "Lima kursus dari Introduction to Cybersecurity sampai Ethical Hacker, melalui Politeknik Caltex Riau." },
    { waktu: "Sep – Okt 2026", judul: "Coding Camp powered by DBS Foundation 2026", isi: "Jalur analisis data di Dicoding: Python, SQL, Data Science, Fundamental Analisis Data, dan Machine Learning." },
    { waktu: "Agu 2025", judul: "IBM SkillsBuild, Generative AI", isi: "Generative AI untuk pengembangan software dengan model IBM Granite." },
    { waktu: "2025", judul: "Mulai kuliah Sistem Informasi", isi: "UIN Sultan Syarif Kasim Riau, Pekanbaru." }
  ],

  keahlian: [
    { grup: "Analisis data", item: [["Python", "Pandas, NumPy"], ["SQL", "MySQL"], ["Statistik deskriptif", "agregasi, distribusi"], ["Data wrangling", "join, cleaning, validasi"], ["RFM analysis", "segmentasi pelanggan"]] },
    { grup: "Visualisasi", item: [["Streamlit", "3 dashboard online"], ["Plotly", "grafik interaktif"], ["Matplotlib, Seaborn", "notebook"], ["Data storytelling", "insight ke rekomendasi"]] },
    { grup: "ML & tools", item: [["scikit-learn", "K-Means, PCA, RF"], ["Jupyter, Colab", "notebook"], ["Git & GitHub", "versi dan publikasi"], ["Java, JavaFX", "aplikasi desktop"], ["Generative AI", "IBM Granite"]] }
  ],

  /* ---------- SERTIFIKAT ----------
     dicoding: kode verifikasi Dicoding. url: link verifikasi lain. */
  sertifikat: [
    { grup: "Data & pemrograman", sumber: "Dicoding · Coding Camp powered by DBS Foundation 2026", item: [
      { nama: "Belajar Fundamental Analisis Data", tgl: "10 Okt 2026", dicoding: "JLX1K743GP72" },
      { nama: "Belajar Dasar Structured Query Language (SQL)", tgl: "12 Sep 2026", dicoding: "JMZVL92EQXN9" },
      { nama: "Memulai Pemrograman dengan Python", tgl: "13 Sep 2026", dicoding: "GRX50D9ERZ0M" },
      { nama: "Belajar Machine Learning untuk Pemula", tgl: "14 Sep 2026", dicoding: "MEPJMVNEJP3V" },
      { nama: "Belajar Dasar Data Science", tgl: "9 Sep 2026", dicoding: "RVZKMK53EXD5" }
    ]},
    { grup: "Generative AI", sumber: "IBM SkillsBuild", item: [
      { nama: "Code Generation and Optimization Using IBM Granite", tgl: "7 Agu 2025", url: "https://www.credly.com/badges/d31abdf3-1a59-41c6-af7e-82651e4c72f1", label: "Badge Credly" },
      { nama: "IBM Granite Models for Software Development", tgl: "5 Agu 2025" },
      { nama: "Use Generative AI for Software Development", tgl: "5 Agu 2025" }
    ]},
    { grup: "Cybersecurity", sumber: "Cisco Networking Academy · Politeknik Caltex Riau", item: [
      { nama: "Introduction to Cybersecurity", tgl: "3 Nov 2026" },
      { nama: "Endpoint Security", tgl: "4 Nov 2026" },
      { nama: "Network Defense", tgl: "5 Nov 2026" },
      { nama: "Cyber Threat Management", tgl: "6 Nov 2026" },
      { nama: "Ethical Hacker", tgl: "6 Nov 2026" }
    ]},
    { grup: "Pengembangan diri", sumber: "Dicoding · Google for Education", item: [
      { nama: "Belajar Strategi Pengembangan Diri", tgl: "13 Sep 2026", dicoding: "MEPJMVV4JP3V" },
      { nama: "Introduction to Financial Literacy", tgl: "9 Sep 2026", dicoding: "GRX509EDRZ0M" },
      { nama: "Workshop Nasional Higher Education, Google for Education", tgl: "10 Nov 2026" }
    ]}
  ],

  /* Pesanan bulanan Jan 2017 – Agu 2018 dari proyek e-commerce (untuk grafik di kartu hero) */
  trenPesanan: [750, 1653, 2546, 2303, 3546, 3135, 3872, 4193, 4150, 4478, 7289, 5513, 7069, 6555, 7003, 6798, 6749, 6099, 6159, 6351]
};
