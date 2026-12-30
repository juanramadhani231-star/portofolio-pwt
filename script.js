// 1. Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
  });
});

// 2. Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
if (sessionStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  sessionStorage.setItem("theme", isDark ? "dark" : "light");
});

// 3. Filter Sertifikat
const filterBtns = document.querySelectorAll(".filter-btn");
const certCards = document.querySelectorAll(".cert-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    certCards.forEach((card) => {
      if (filter === "semua" || card.dataset.category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 4. Validasi Form Kontak
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const pesan = document.getElementById("pesan").value.trim();

  if (!nama || !email || !pesan) {
    formFeedback.textContent = "Semua kolom wajib diisi.";
    formFeedback.className = "form-feedback error";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formFeedback.textContent = "Masukkan alamat email yang valid.";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = `Terima kasih, ${nama}! Pesan kamu berhasil dikirim (simulasi).`;
  formFeedback.className = "form-feedback success";
  contactForm.reset();
});
