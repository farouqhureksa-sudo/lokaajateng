/* LOKAJATENG — halaman detail wisata */
const parameter = new URLSearchParams(window.location.search);
const id = Number(parameter.get("id"));
const wisata = daftarWisata.find(item => item.id === id);
const container = document.getElementById("detail-wisata");
const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function bacaCek(wid) {
    try { return JSON.parse(localStorage.getItem("cek-" + wid)) || []; }
    catch { return []; }
}

if (!wisata) {
    container.innerHTML = `
        <h2>Wisata tidak ditemukan.</h2>
        <a href="wisata.html" class="btn">Lihat semua wisata</a>`;
} else {
    document.title = `${wisata.nama} - LOKAJATENG`;

    const q = encodeURIComponent(wisata.peta);
    const cek = bacaCek(wisata.id);
    const terkait = wisata.terkait
        .map(t => daftarWisata.find(x => x.id === t))
        .filter(Boolean);

    container.innerHTML = `
        <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.html">Beranda</a><span>/</span>
            <a href="wisata.html">Jelajahi Wisata</a><span>/</span>
            <b>${wisata.nama}</b>
        </nav>

        <header class="d-hero">
            <img src="${wisata.gambar}" alt="${wisata.nama}" class="detail-image">
            <div class="d-hero-text">
                <span class="kategori">${wisata.kategori}</span>
                <h1 data-word-reveal>${wisata.nama}</h1>
                <p>${wisata.tagline}</p>
            </div>
        </header>

        <section class="d-facts">
            <div><small>Lokasi</small><b>${wisata.daerah}, Jawa Tengah</b></div>
            <div><small>Jam buka</small><b>${wisata.jam}</b></div>
            <div><small>Tiket</small><b>${wisata.tiket}</b></div>
            <div><small>Lama kunjungan</small><b>${wisata.durasi}</b></div>
        </section>

        <div class="d-grid">
            <div class="d-main">
                <section>
                    <h2>Tentang tempat ini</h2>
                    <p>${wisata.deskripsi}</p>
                    <p>${wisata.cerita}</p>
                </section>

                <section>
                    <h2>Yang bisa kamu lakukan</h2>
                    <ul class="d-highlights">
                        ${wisata.sorotan.map(([judul, isi]) =>
                            `<li><b>${judul}</b><span>${isi}</span></li>`).join("")}
                    </ul>
                </section>

                <section>
                    <h2>Waktu terbaik berkunjung</h2>
                    <div class="d-months">
                        ${BULAN.map((b, i) =>
                            `<span class="${wisata.bulan.includes(i + 1) ? "on" : ""}">${b}</span>`).join("")}
                    </div>
                    <p>${wisata.musim}</p>
                </section>

                <section>
                    <h2>Persiapan sebelum berangkat</h2>
                    <div class="d-progress"><i id="cek-bar"></i></div>
                    <p id="cek-teks"></p>
                    <ul class="d-check">
                        ${wisata.tips.map((t, i) => `
                            <li><label>
                                <input type="checkbox" data-cek="${i}" ${cek.includes(i) ? "checked" : ""}>
                                <span>${t}</span>
                            </label></li>`).join("")}
                    </ul>
                </section>
            </div>

            <aside class="d-side">
                <div class="d-card">
                    <button type="button" class="btn btn-ghost" id="fav-btn"></button>
                    <a class="btn" target="_blank" rel="noopener noreferrer"
                       href="https://www.google.com/maps/dir/?api=1&destination=${q}">Rute ke sini</a>
                    <a class="btn btn-ghost" target="_blank" rel="noopener noreferrer"
                       href="https://wa.me/?text=${encodeURIComponent(`Yuk ke ${wisata.nama}, ${wisata.daerah}! ${location.href}`)}">Ajak teman via WhatsApp</a>
                    <button type="button" class="btn btn-ghost" id="salin-btn">Salin tautan</button>
                    <a class="btn btn-ghost" target="_blank" rel="noopener noreferrer"
                       href="https://www.google.com/search?q=${encodeURIComponent("jam buka tiket " + wisata.nama + " terbaru")}">Cek jam &amp; tiket terbaru</a>
                </div>
                <div class="d-card d-map">
                    <iframe loading="lazy" title="Peta ${wisata.nama}"
                        src="https://www.google.com/maps?q=${q}&output=embed"></iframe>
                </div>
            </aside>
        </div>

        <section class="d-related">
            <h2>Wisata terkait</h2>
            <div class="wisata-container">
                ${terkait.map(x => `
                    <div class="wisata-card">
                        <img src="${x.gambar}" alt="${x.nama}">
                        <div class="card-content">
                            <span class="kategori">${x.kategori}</span>
                            <h3>${x.nama}</h3>
                            <p>${x.daerah}</p>
                            <a href="detail.html?id=${x.id}" class="btn">Lihat Detail</a>
                        </div>
                    </div>`).join("")}
            </div>
        </section>
    `;

    // Tombol favorit
    const favBtn = document.getElementById("fav-btn");
    function tampilFav(tersimpan) {
        favBtn.textContent = tersimpan ? "♥ Tersimpan di favorit" : "♡ Simpan ke favorit";
        favBtn.classList.toggle("is-saved", tersimpan);
    }
    tampilFav(ambilFavorit().includes(wisata.id));
    favBtn.addEventListener("click", () => {
        const tersimpan = ubahFavorit(wisata.id);
        tampilFav(tersimpan);
        toast(tersimpan ? "Ditambahkan ke favorit" : "Dihapus dari favorit");
    });

    // Salin tautan
    document.getElementById("salin-btn").addEventListener("click", () => {
        const salin = navigator.clipboard
            ? navigator.clipboard.writeText(location.href)
            : Promise.reject();
        salin.then(
            () => toast("Tautan disalin"),
            () => toast("Gagal menyalin, salin dari kolom alamat browser")
        );
    });

    // Checklist persiapan (tersimpan per wisata)
    const kotak = [...container.querySelectorAll("[data-cek]")];
    function perbaruiCek(simpan) {
        const centang = kotak.filter(k => k.checked);
        document.getElementById("cek-bar").style.width =
            (centang.length / kotak.length) * 100 + "%";
        document.getElementById("cek-teks").textContent =
            `${centang.length} dari ${kotak.length} persiapan selesai`;
        if (simpan) {
            try {
                localStorage.setItem("cek-" + wisata.id,
                    JSON.stringify(centang.map(k => Number(k.dataset.cek))));
            } catch {}
        }
    }
    kotak.forEach(k => k.addEventListener("change", () => perbaruiCek(true)));
    perbaruiCek(false);
}
