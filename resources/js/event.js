document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("cekCuaca");
    const hasil = document.getElementById("hasilCuaca");

    if (!btn) return; // biar tidak error kalau belum ada element

    btn.addEventListener("click", () => {
        const kota = document.getElementById("kota").value;

        if (kota.length < 2) {
            hasil.innerHTML = "Masukkan nama kota dengan benar.";
            return;
        }

        const cuaca = ["Cerah", "Berawan", "Hujan Ringan", "Hujan Lebat", "Badai Petir", "Berkabut"];
        const randomCuaca = cuaca[Math.floor(Math.random() * cuaca.length)];

        hasil.innerHTML = `
            <strong>Prakiraan cuaca untuk ${kota}:</strong><br>
            ${randomCuaca}
        `;
    });
});
