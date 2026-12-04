/*
  Data wisata LOKAJATENG.
  Info jam, tiket, dan musim berupa perkiraan umum — cek sumber resmi sebelum berangkat.
  sorotan: [judul, isi]   bulan: 1 = Januari ... 12 = Desember
  peta: kata kunci Google Maps   terkait: id wisata lain
*/
const daftarWisata = [
    {
        id: 1, nama: "Candi Borobudur", daerah: "Magelang", kategori: "Sejarah",
        gambar: "assets/images/Borobudur.jpg",
        deskripsi: "Candi Borobudur merupakan salah satu warisan budaya terkenal di Jawa Tengah.",
        tagline: "Candi Buddha terbesar di dunia, berdiri sejak abad ke-8.",
        jam: "Tiap hari, pagi sampai sore", tiket: "Tarif halaman dan naik candi berbeda", durasi: "3–4 jam",
        bulan: [5, 6, 7, 8, 9],
        musim: "Musim kemarau lebih nyaman, dengan langit pagi yang cerah untuk melihat matahari terbit.",
        cerita: "Dibangun pada masa Dinasti Syailendra sekitar abad ke-8 hingga ke-9 dan diakui UNESCO sebagai Warisan Dunia sejak 1991. Dindingnya memuat lebih dari 2.600 panel relief tentang ajaran dan kisah hidup Buddha.",
        sorotan: [["Membaca relief", "Susuri lorong tiap tingkat searah jarum jam untuk mengikuti urutan kisahnya."], ["Stupa induk", "Puncak candi dikelilingi stupa berlubang dengan arca Buddha di dalamnya."], ["Matahari terbit", "Pemandangan kabut dan perbukitan Menoreh dari area candi memukau di pagi hari."]],
        tips: ["Naik candi dibatasi kuota, pesan tiket lebih dulu", "Pakai alas kaki khusus (upanat) saat naik", "Datang pagi agar tidak terlalu panas", "Bawa topi, air minum, dan tabir surya"],
        peta: "Candi Borobudur, Magelang", terkait: [6, 5, 4]
    },
    {
        id: 2, nama: "Dataran Tinggi Dieng", daerah: "Wonosobo", kategori: "Alam",
        gambar: "assets/images/Dataran_Tinggi_Dieng.jpg",
        deskripsi: "Dieng menawarkan pemandangan alam pegunungan yang indah.",
        tagline: "Negeri di atas awan dengan telaga, kawah, dan candi kuno.",
        jam: "Pagi sampai sore; sunrise dari subuh", tiket: "Dibayar per objek wisata", durasi: "1–2 hari",
        bulan: [6, 7, 8, 9],
        musim: "Kemarau membawa langit cerah, tetapi udara paling dingin. Hujan membuat jalan licin dan pemandangan berkabut.",
        cerita: "Dataran tinggi sekitar 2.000 meter di atas permukaan laut ini membentang di Wonosobo dan Banjarnegara. Pada puncak kemarau, suhu pagi bisa mendekati nol derajat dan membentuk embun beku yang disebut warga embun upas.",
        sorotan: [["Telaga Warna", "Air telaga tampak berganti warna karena kandungan mineral belerangnya."], ["Kawah Sikidang", "Kawah aktif dengan semburan uap yang bisa dilihat dari jalur aman."], ["Sunrise Bukit Sikunir", "Dari puncak bukit, matahari terbit muncul di antara deretan gunung."]],
        tips: ["Bawa jaket tebal dan sarung tangan", "Berangkat subuh untuk mengejar sunrise", "Ikuti arahan petugas di sekitar kawah", "Pastikan kendaraan siap untuk jalan menanjak"],
        peta: "Dataran Tinggi Dieng, Wonosobo", terkait: [6, 1, 3]
    },
    {
        id: 3, nama: "Karimunjawa", daerah: "Jepara", kategori: "Pantai",
        gambar: "assets/images/pantai_karimunjawa.jpg",
        deskripsi: "Karimunjawa terkenal dengan pantai dan keindahan lautnya.",
        tagline: "Gugusan pulau berair jernih di tengah Laut Jawa.",
        jam: "Mengikuti jadwal kapal dan paket", tiket: "Biaya kapal ditambah paket wisata", durasi: "2–3 hari",
        bulan: [5, 6, 7, 8, 9, 10],
        musim: "Laut paling tenang di musim kemarau. Desember sampai Februari ombak sering tinggi dan jadwal kapal bisa berubah.",
        cerita: "Karimunjawa adalah gugusan lebih dari dua puluh pulau yang dilindungi sebagai taman nasional laut. Perairannya menjadi rumah bagi terumbu karang, penyu, dan hiu karang.",
        sorotan: [["Island hopping", "Singgah ke beberapa pulau kecil berpasir putih dalam satu perjalanan perahu."], ["Snorkeling", "Terumbu karang dangkal cocok untuk pemula yang ingin melihat ikan warna-warni."], ["Penangkaran hiu", "Lihat hiu karang kecil dari dekat di area penangkaran Pulau Menjangan Besar."]],
        tips: ["Cek jadwal kapal dan cuaca sebelum berangkat", "Bawa uang tunai, mesin ATM terbatas", "Pakai tabir surya yang aman untuk terumbu karang", "Jangan menginjak atau mengambil karang"],
        peta: "Karimunjawa, Jepara", terkait: [2, 8, 7]
    },
    {
        id: 4, nama: "Kota Lama", daerah: "Semarang", kategori: "Sejarah",
        gambar: "assets/images/Kota_Lama_Semarang.jpg",
        deskripsi: "Kawasan Kota Lama memiliki bangunan bersejarah dengan arsitektur khas.",
        tagline: "Little Netherlands yang paling hidup saat sore menjelang malam.",
        jam: "Kawasan terbuka, ramai sore–malam", tiket: "Masuk kawasan gratis", durasi: "2–3 jam",
        bulan: [5, 6, 7, 8, 9],
        musim: "Musim kemarau paling nyaman untuk berjalan kaki. Saat hujan deras, beberapa ruas jalan rawan tergenang.",
        cerita: "Kawasan ini dahulu menjadi pusat perdagangan dan pemerintahan di masa kolonial Belanda, dengan gedung bergaya Eropa dari abad ke-18 dan ke-19. Kini banyak bangunannya dipugar menjadi kafe, galeri, dan ruang pamer.",
        sorotan: [["Gereja Blenduk", "Ikon kawasan dengan kubah besar yang mudah dikenali dari kejauhan."], ["Taman Srigunting", "Taman kecil di depan gereja, tempat favorit warga bersantai dan berfoto."], ["Kafe di gedung tua", "Banyak gedung lama kini menjadi tempat ngopi dan makan malam."]],
        tips: ["Datang sore untuk foto di golden hour", "Sabtu malam sangat ramai, siapkan waktu parkir", "Jelajahi dengan jalan kaki, gangnya sempit", "Bawa payung kecil untuk jaga-jaga hujan"],
        peta: "Kota Lama Semarang", terkait: [5, 7, 8]
    },
    {
        id: 5, nama: "Lawang Sewu", daerah: "Semarang", kategori: "Sejarah",
        gambar: "assets/images/Semarang_-_Lawang_Sewu.jpg",
        deskripsi: "Lawang Sewu merupakan bangunan bersejarah yang menjadi ikon Semarang.",
        tagline: "Gedung seribu pintu yang menyimpan sejarah perkeretaapian.",
        jam: "Harian, cek jam resmi", tiket: "Berbayar, terjangkau", durasi: "1–2 jam",
        bulan: [5, 6, 7, 8, 9],
        musim: "Bangunannya teduh sepanjang tahun, tetapi hari cerah memudahkan perjalanan antar objek di Semarang.",
        cerita: "Gedung ini dibangun pada 1904–1907 sebagai kantor perusahaan kereta api Hindia Belanda, NIS. Namanya berarti seribu pintu karena jumlah pintu dan jendelanya yang sangat banyak.",
        sorotan: [["Kaca patri", "Jendela kaca patri di tangga utama menjadi spot foto paling terkenal."], ["Lorong dan jendela besar", "Deretan pintu tinggi menciptakan pola cahaya yang khas di dalam gedung."], ["Museum kereta api", "Koleksi benda perkeretaapian menjelaskan peran gedung ini di masa lalu."]],
        tips: ["Pilih sore agar cahaya di dalam gedung terbaik", "Ikut pemandu untuk mendengar cerita sejarahnya", "Pakai alas kaki nyaman, banyak anak tangga", "Ikuti arahan petugas, tidak semua area dibuka"],
        peta: "Lawang Sewu, Semarang", terkait: [4, 1, 6]
    },
    {
        id: 6, nama: "Candi Arjuna", daerah: "Banjarnegara", kategori: "Sejarah",
        gambar: "assets/images/Candi_Arjuno.jpg",
        deskripsi: "Kompleks Candi Arjuna berada di kawasan wisata Dataran Tinggi Dieng.",
        tagline: "Candi Hindu kuno di tengah udara sejuk Dieng.",
        jam: "Tiap hari, pagi sampai sore", tiket: "Berbayar, terjangkau", durasi: "1–2 jam",
        bulan: [6, 7, 8, 9],
        musim: "Kemarau memberi langit cerah, sementara pagi hari berkabut tipis dan sangat dingin.",
        cerita: "Kompleks ini terdiri atas lima candi yang dinamai dari tokoh pewayangan: Arjuna, Srikandi, Puntadewa, Sembadra, dan Semar. Candi-candi Hindu ini diperkirakan berasal dari abad ke-7 hingga ke-8, termasuk yang tertua di Jawa.",
        sorotan: [["Lima candi", "Berjalan di antara candi-candi kecil yang tertata rapi di hamparan rumput."], ["Kabut pagi", "Suasana berkabut membuat kompleks terasa tenang dan fotogenik."], ["Dekat objek lain", "Telaga Warna dan Kawah Sikidang berada tidak jauh dari sini."]],
        tips: ["Datang pagi saat kabut masih tipis", "Bawa jaket karena udara dingin", "Gabungkan dengan Telaga Warna dan Kawah Sikidang", "Hati-hati, lantai batu licin saat basah"],
        peta: "Candi Arjuna Dieng", terkait: [2, 1, 5]
    },
    {
        id: 7, nama: "Masjid Agung Demak", daerah: "Demak", kategori: "Religi",
        gambar: "assets/images/Musium_Masjid_Agung_Demak.jpg",
        deskripsi: "Masjid Agung Demak merupakan salah satu bangunan bersejarah Islam di Jawa.",
        tagline: "Masjid tertua di Jawa, peninggalan Kesultanan Demak.",
        jam: "Sepanjang hari, mengikuti waktu salat", tiket: "Gratis, donasi sukarela", durasi: "1–2 jam",
        bulan: [4, 5, 6, 7, 8, 9, 10],
        musim: "Ramai saat akhir pekan, malam Jumat, dan bulan Ramadan. Datang di hari biasa jika ingin lebih lengang.",
        cerita: "Masjid ini didirikan pada masa Kesultanan Demak, kerajaan Islam pertama di Jawa, dan dikenal dengan atap tiga tingkat serta tiang saka tatal. Di kompleksnya terdapat makam Raden Patah dan sebuah museum.",
        sorotan: [["Atap tiga tingkat", "Bentuk atap bersusun khas arsitektur masjid Nusantara awal."], ["Saka tatal", "Tiang penyangga yang menurut tradisi tersusun dari serpihan kayu."], ["Museum dan makam", "Pelajari sejarah Demak dan berziarah ke makam raja-raja di sekitar masjid."]],
        tips: ["Berpakaian sopan dan menutup aurat", "Hindari berkeliling saat waktu salat", "Rencanakan satu rute dengan Menara Kudus", "Jaga ketenangan karena banyak peziarah"],
        peta: "Masjid Agung Demak", terkait: [8, 4, 1]
    },
    {
        id: 8, nama: "Menara Kudus", daerah: "Kudus", kategori: "Religi",
        gambar: "assets/images/Masjid_Menara_Kudus.jpg",
        deskripsi: "Menara Kudus memiliki bentuk arsitektur yang menjadi ciri khas sejarah Kudus.",
        tagline: "Menara bergaya candi yang memadukan budaya Hindu, Jawa, dan Islam.",
        jam: "Sepanjang hari, mengikuti waktu salat", tiket: "Gratis, donasi sukarela", durasi: "1–2 jam",
        bulan: [4, 5, 6, 7, 8, 9, 10],
        musim: "Sangat ramai menjelang Ramadan dan setiap hari Jumat. Pagi hari biasanya lebih lengang.",
        cerita: "Menara ini dibangun oleh Sunan Kudus pada 1549 dan bentuknya menyerupai candi Jawa kuno. Kompleks masjid menyimpan makam Sunan Kudus, yang dikenal mengajarkan toleransi, termasuk tidak menyembelih sapi demi menghormati umat Hindu.",
        sorotan: [["Menara bergaya candi", "Batu bata bersusun dengan atap bertingkat, jarang ditemui pada menara masjid."], ["Makam Sunan Kudus", "Salah satu tujuan ziarah utama di pantai utara Jawa."], ["Kuliner Kudus", "Cicipi soto Kudus dan sate kerbau di warung sekitar kawasan."]],
        tips: ["Berpakaian sopan dan jaga ketenangan peziarah", "Hindari Jumat dan jelang Ramadan bila tak suka ramai", "Siapkan waktu jalan kaki dari area parkir", "Sempatkan mencicipi soto Kudus"],
        peta: "Menara Kudus", terkait: [7, 3, 4]
    }
];
