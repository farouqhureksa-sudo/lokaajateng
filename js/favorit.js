const container = document.getElementById("daftar-favorit");

function tampilkanFavorit() {
    const favorit = JSON.parse(
        localStorage.getItem("favorit")
    ) || [];

    const hasil = daftarWisata.filter(wisata =>
        favorit.includes(wisata.id)
    );

    container.innerHTML = "";

    if (hasil.length === 0) {
        container.innerHTML = `
            <p>Belum ada wisata favorit.</p>
            <a href="wisata.html" class="btn">
                Cari Wisata
            </a>
        `;
        return;
    }

    hasil.forEach(wisata => {
        container.innerHTML += `
            <div class="wisata-card">
                <img src="${wisata.gambar}" alt="${wisata.nama}">

                <div class="card-content">
                    <h3>${wisata.nama}</h3>
                    <p>${wisata.daerah}</p>

                    <a href="detail.html?id=${wisata.id}" class="btn">
                        Lihat Detail
                    </a>

                    <button onclick="hapusFavorit(${wisata.id})">
                        Hapus Favorit
                    </button>
                </div>
            </div>
        `;
    });
}

function hapusFavorit(id) {
    let favorit = JSON.parse(
        localStorage.getItem("favorit")
    ) || [];

    favorit = favorit.filter(item => item !== id);

    localStorage.setItem(
        "favorit",
        JSON.stringify(favorit)
    );

    tampilkanFavorit();
}

tampilkanFavorit();
