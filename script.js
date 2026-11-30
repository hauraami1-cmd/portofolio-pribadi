// 1. Dark Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");
const bodyElement = document.body;

const toggleTheme = () => {
    bodyElement.classList.toggle("dark-mode");

    if (bodyElement.classList.contains("dark-mode")) {
        themeToggleBtn.textContent = "☀️ Light Mode";
    } else {
        themeToggleBtn.textContent = "🌙 Dark Mode";
    }
};

themeToggleBtn.addEventListener("click", toggleTheme);

// 2. Form Handling (Mencegah Reload & Menampilkan Pesan di Halaman)
const contactForm = document.getElementById("contact-form");
const namaInput = document.getElementById("nama");
const formFeedback = document.getElementById("form-feedback");

const handleFormSubmit = (event) => {
    event.preventDefault(); // Mencegah halaman reload

    const namaPengirim = namaInput.value.trim();

    // Menampilkan pesan konfirmasi langsung di bawah form
    formFeedback.textContent = `Halo ${namaPengirim}, pesan Anda berhasil terkirim!`;
    formFeedback.hidden = false;

    // Mengosongkan input form setelah dikirim
    contactForm.reset();
};

contactForm.addEventListener("submit", handleFormSubmit);

// 3. Smooth Scroll untuk Navigasi
const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .hero-text a[href^="#"]');

const handleSmoothScroll = (event) => {
    event.preventDefault();

    const targetId = event.currentTarget.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
};

navLinks.forEach((link) => {
    link.addEventListener("click", handleSmoothScroll);
});