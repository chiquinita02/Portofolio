function tampilkanSapaan() {
    let jam = new Date().getHours();
    let sapaan = "";

    if (jam < 11) {
        sapaan = "Selamat pagi!";
    } else if (jam < 15) {
        sapaan = "Selamat siang!";
    } else if (jam < 18) {
        sapaan = "Selamat sore!";
    } else {
        sapaan = "Selamat malam!";
    }

    document.getElementById("sapaan").textContent = sapaan;
}

function gantiTema() {
    let tombol = document.getElementById("tombol-tema");
    document.body.classList.toggle("gelap");

    if (document.body.classList.contains("gelap")) {
        tombol.textContent = "Ganti ke Mode Terang";
    } else {
        tombol.textContent = "Ganti ke Mode Gelap";
    }
}

tampilkanSapaan();
document.getElementById("tombol-tema").addEventListener("click", gantiTema);