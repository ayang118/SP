document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formKonseling");
  const hasilDiv = document.getElementById("hasil");

  // Menampilkan riwayat konseling
  const tampilRiwayat = () => {
    let riwayat = JSON.parse(localStorage.getItem("konseling")) || [];
    if (hasilDiv) {
      hasilDiv.innerHTML = "<h3>Riwayat Konseling</h3>";
      if (riwayat.length === 0) {
        hasilDiv.innerHTML += "<p>Belum ada data konseling.</p>";
      } else {
        riwayat.slice().reverse().forEach(item => {
          hasilDiv.innerHTML += `
            <div class="riwayat-item fade-in">
              <p><strong>Nama:</strong> ${item.nama}</p>
              <p><strong>Kelas:</strong> ${item.kelas}</p>
              <p><strong>Keluhan:</strong> ${item.keluhan}</p>
              <small><em>${item.waktu}</em></small>
              <hr>
            </div>
          `;
        });
      }
    }
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nama = document.getElementById("nama").value;
      const kelas = document.getElementById("kelas").value;
      const keluhan = document.getElementById("keluhan").value;

      const data = { nama, kelas, keluhan, waktu: new Date().toLocaleString() };
      let riwayat = JSON.parse(localStorage.getItem("konseling")) || [];
      riwayat.push(data);
      localStorage.setItem("konseling", JSON.stringify(riwayat));

      form.reset();
      tampilRiwayat();
      alert("Data konseling berhasil dikirim!");
    });
  }

  tampilRiwayat();
});
