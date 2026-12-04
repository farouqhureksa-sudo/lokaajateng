// const container = document.getElementById("daftar-wisata");
// const inputSearch = document.getElementById("search");
// const filterKategori = document.getElementById("filter");

// function tampilkanSemua(data) {
//     container.innerHTML = "";

//     if (data.length === 0) {
//         container.innerHTML = "<p>Wisata tidak ditemukan.</p>";
//         return;
//     }

//     data.forEach(wisata => {
//         container.innerHTML += `
//             <div class="wisata-card">
//                 <img src="${wisata.gambar}" alt="${wisata.nama}">

//                 <div class="card-content">
//                     <span class="kategori">${wisata.kategori}</span>
//                     <h3>${wisata.nama}</h3>
//                     <p>${wisata.daerah}</p>

//                     <a href="detail.html?id=${wisata.id}" class="btn">
//                         Lihat Detail
//                     </a>
//                 </div>
//             </div>
//         `;
//     });
// }

// function cariWisata() {
//     const keyword = inputSearch.value.toLowerCase();
//     const kategori = filterKategori.value;

//     const hasil = daftarWisata.filter(wisata => {
//         const cocokNama =
//             wisata.nama.toLowerCase().includes(keyword);

//         const cocokDaerah =
//             wisata.daerah.toLowerCase().includes(keyword);

//         const cocokKategori =
//             kategori === "Semua" ||
//             wisata.kategori === kategori;

//         return (cocokNama || cocokDaerah) && cocokKategori;
//     });

//     tampilkanSemua(hasil);
// }

// inputSearch.addEventListener("input", cariWisata);
// filterKategori.addEventListener("change", cariWisata);

// tampilkanSemua(daftarWisata);


const container = document.getElementById("daftar-wisata");
const inputSearch = document.getElementById("search");
const filterKategori = document.getElementById("filter");

// ==================================
// MENAMPILKAN DAFTAR WISATA
// ==================================

function tampilkanSemua(data) {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = `
            <p>Wisata tidak ditemukan.</p>
        `;
        return;
    }

    // Mengambil daftar favorit dari LocalStorage
    const favorit = JSON.parse(
        localStorage.getItem("favorit")
    ) || [];

    data.forEach(wisata => {

        const sudahFavorit = favorit.includes(wisata.id);

        container.innerHTML += `
            <div class="wisata-card">

                <img src="${wisata.gambar}" alt="${wisata.nama}">

                <div class="card-content">

                    <span class="kategori">
                        ${wisata.kategori}
                    </span>

                    <h3>${wisata.nama}</h3>

                    <p>${wisata.daerah}</p>

                    <a
                        href="detail.html?id=${wisata.id}"
                        class="btn">
                        Lihat Detail
                    </a>

                    <button
                        class="favorite-btn ${sudahFavorit ? "is-saved" : ""}"
                        onclick="simpanFavorit(${wisata.id})">

                        ${sudahFavorit ? "♥ Tersimpan" : "♡ Favorit"}

                    </button>

                </div>
            </div>
        `;
    });
}

// ==================================
// FITUR SEARCH DAN FILTER
// ==================================

function cariWisata() {

    const keyword = inputSearch.value.toLowerCase();
    const kategori = filterKategori.value;

    const hasil = daftarWisata.filter(wisata => {

        const cocokNama =
            wisata.nama.toLowerCase().includes(keyword);

        const cocokDaerah =
            wisata.daerah.toLowerCase().includes(keyword);

        const cocokKategori =
            kategori === "Semua" ||
            wisata.kategori === kategori;

        return (cocokNama || cocokDaerah) && cocokKategori;

    });

    tampilkanSemua(hasil);
}


// ==================================
// FITUR TAMBAH FAVORIT
// ==================================

window.simpanFavorit = function(id) {

    let favorit = JSON.parse(
        localStorage.getItem("favorit")
    ) || [];

    id = Number(id);

    if (favorit.includes(id)) {

        toast("Wisata sudah ada di favorit!");

        return;
    }

    favorit.push(id);

    localStorage.setItem(
        "favorit",
        JSON.stringify(favorit)
    );

    toast("Wisata berhasil ditambahkan ke favorit!");

    // Memperbarui tampilan tombol
    cariWisata();
};


// ==================================
// EVENT LISTENER
// ==================================

inputSearch.addEventListener("input", cariWisata);

filterKategori.addEventListener("change", cariWisata);


// ==================================
// TAMPILKAN SEMUA WISATA
// ==================================

tampilkanSemua(daftarWisata);
