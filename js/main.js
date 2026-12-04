const container = document.getElementById("daftar-wisata");

function tampilkanWisata(data) {
    if (!container) return;

    container.innerHTML = "";

    data.forEach(wisata => {
        container.innerHTML += `
            <div class="wisata-card">
                <img src="${wisata.gambar}" alt="${wisata.nama}">

                <div class="card-content">
                    <span class="kategori">${wisata.kategori}</span>

                    <h3>${wisata.nama}</h3>

                    <p>${wisata.daerah}</p>

                    <a href="detail.html?id=${wisata.id}" class="btn">
                        Lihat Detail
                    </a>

                    <button onclick="simpanFavorit(${wisata.id})">
                        ♡ Favorit
                    </button>
                </div>
            </div>
        `;
    });
}

function simpanFavorit(id) {
    let favorit = JSON.parse(
        localStorage.getItem("favorit")
    ) || [];

    if (!favorit.includes(id)) {
        favorit.push(id);
        localStorage.setItem(
            "favorit",
            JSON.stringify(favorit)
        );
        toast("Wisata berhasil disimpan!");
    } else {
        toast("Wisata sudah ada di favorit!");
    }
}

tampilkanWisata(daftarWisata.slice(0, 3));
