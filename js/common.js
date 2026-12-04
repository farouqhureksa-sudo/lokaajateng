/* LOKAJATENG — helper bersama: toast, favorit, menu aktif */
function toast(pesan) {
    let t = document.getElementById("toast");
    if (!t) {
        t = document.createElement("div");
        t.id = "toast";
        t.setAttribute("role", "status");
        document.body.appendChild(t);
    }
    t.textContent = pesan;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

function ambilFavorit() {
    try { return JSON.parse(localStorage.getItem("favorit")) || []; }
    catch { return []; }
}

// Tambah/hapus favorit. Mengembalikan true jika sekarang tersimpan.
function ubahFavorit(id) {
    let daftar = ambilFavorit();
    const ada = daftar.includes(id);
    daftar = ada ? daftar.filter(x => x !== id) : [...daftar, id];
    try { localStorage.setItem("favorit", JSON.stringify(daftar)); } catch {}
    return !ada;
}

// Tandai menu yang sedang aktif
(function () {
    const file = location.pathname.split("/").pop() || "index.html";
    const aktif = file === "detail.html" ? "wisata.html" : file;
    document.querySelectorAll(".nav-links a").forEach(a =>
        a.classList.toggle("active", a.getAttribute("href") === aktif));
})();
