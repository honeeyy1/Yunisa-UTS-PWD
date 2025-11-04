function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", function() {
  const detailButtons = document.querySelectorAll(".btn-detail");
  const contactButtons = document.querySelectorAll(".btn-contact");

  // Tombol "Lihat Detail"
  detailButtons.forEach(button => {
    button.addEventListener("click", () => {
      const doctorName = button.parentElement.querySelector("h3").innerText;
      alert(`Detail ${doctorName}\n\nSpesialisasi: Psikolog Klinis\nPengalaman: 5 tahun\nLokasi: Rumah Sakit Sehat Jiwa Malang`);
    });
  });

  // Tombol "Hubungi"
  contactButtons.forEach(button => {
    button.addEventListener("click", () => {
      const doctorName = button.parentElement.querySelector("h3").innerText;
      alert(`Hubungi ${doctorName}\nNomor: 0812-3456-7890\nEmail: dokter@example.com`);
    });
  });
});
