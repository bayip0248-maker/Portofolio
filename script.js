"use strict";

const projects = [
  {
    title: "Program C++ Sorting",
    category: "cpp",
    type: "TUGAS KULIAH",
    mark: "C++",
    description:
      "Latihan memahami dasar pengurutan data dan logika algoritma melalui program sederhana.",
    tags: ["C++", "Algoritma"],
  },
  {
    title: "Analisis Data Python",
    category: "python",
    type: "TUGAS KULIAH",
    mark: "Py",
    description:
      "Eksplorasi awal pengolahan dan pembacaan data menggunakan Python sebagai alat bantu.",
    tags: ["Python", "Data"],
  },
  {
    title: "Makalah Ilmiah",
    category: "akademik",
    type: "AKADEMIK",
    mark: "DOC",
    description:
      "Dokumentasi proses belajar menyusun tulisan ilmiah dan menyampaikan gagasan secara terstruktur.",
    tags: ["Penulisan", "Akademik"],
  },
];

const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = [...document.querySelectorAll(".nav__link")];
const header = document.querySelector(".site-header");
const themeToggle = document.querySelector(".theme-toggle");
const projectGrid = document.querySelector("#projects-grid");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const messageInput = document.querySelector("#pesan");
const characterCount = document.querySelector("#pesan-count");
const fieldRules = {
  nama: (value) => value.trim().length >= 3 || "Nama minimal 3 karakter.",
  email: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) || "Format email tidak valid.",
  subjek: (value) => value.trim().length >= 5 || "Subjek minimal 5 karakter.",
  pesan: (value) => {
    const length = value.trim().length;
    if (length < 10) return "Pesan minimal 10 karakter.";
    if (length > 500) return "Pesan maksimal 500 karakter.";
    return true;
  },
};

function setMenuOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
  navMenu.classList.toggle("is-open", isOpen);
}

navToggle.addEventListener("click", () => {
  setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (
    navToggle.getAttribute("aria-expanded") === "true" &&
    !navMenu.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    navToggle.focus();
  }
});

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === activeId;
          link.classList.toggle("is-active", isActive);
          if (isActive) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll("[data-reveal]").forEach((item) => revealObserver.observe(item));
} else {
  document.querySelectorAll("[data-reveal]").forEach((item) => item.classList.add("is-visible"));
}

function readSavedTheme() {
  try {
    return localStorage.getItem("exel-portfolio-theme");
  } catch (error) {
    console.warn("Preferensi tema tidak dapat dibaca dari penyimpanan lokal.", error);
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("exel-portfolio-theme", theme);
  } catch (error) {
    console.warn("Preferensi tema tidak dapat disimpan.", error);
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap"
  );
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#0B1120" : "#F8FAFC";
}

const storedTheme = readSavedTheme();
if (storedTheme === "light" || storedTheme === "dark") applyTheme(storedTheme);

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  saveTheme(nextTheme);
});

function renderProjects(category = "semua") {
  const visibleProjects =
    category === "semua" ? projects : projects.filter((project) => project.category === category);

  projectGrid.innerHTML = visibleProjects
    .map(
      (project) => `
        <article class="project-card">
          <div class="project-card__visual" aria-hidden="true">
            <span class="project-card__mark">${project.mark}</span>
          </div>
          <div class="project-card__body">
            <p class="project-card__type">${project.type}</p>
            <h3>${project.title}</h3>
            <p class="project-card__description">${project.description}</p>
            <div class="project-card__tags">
              ${project.tags.map((tag) => `<span class="project-card__tag">${tag}</span>`).join("")}
            </div>
            <span class="project-card__availability">Detail proyek segera ditambahkan</span>
          </div>
        </article>
      `
    )
    .join("");
}

renderProjects();

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    renderProjects(button.dataset.filter);
  });
});

function validateField(fieldName) {
  const input = contactForm.elements[fieldName];
  const errorElement = document.querySelector(`#${fieldName}-error`);
  const result = fieldRules[fieldName](input.value);
  const isValid = result === true;

  input.setAttribute("aria-invalid", String(!isValid));
  errorElement.textContent = isValid ? "" : result;
  return isValid;
}

Object.keys(fieldRules).forEach((fieldName) => {
  const input = contactForm.elements[fieldName];
  input.addEventListener("blur", () => validateField(fieldName));
  input.addEventListener("input", () => {
    if (input.hasAttribute("aria-invalid")) validateField(fieldName);
    if (fieldName === "pesan") {
      characterCount.textContent = `${input.value.length}/500`;
    }
    formStatus.classList.remove("is-visible");
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.classList.remove("is-visible");
  formStatus.textContent = "";

  if (contactForm.elements.website.value.trim()) return;

  const isFormValid = Object.keys(fieldRules)
    .map((fieldName) => validateField(fieldName))
    .every(Boolean);

  if (!isFormValid) {
    formStatus.dataset.type = "error";
    formStatus.textContent = "Periksa kembali kolom yang ditandai sebelum melanjutkan.";
    formStatus.classList.add("is-visible");
    contactForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const name = contactForm.elements.nama.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subjek.value.trim();
  const message = contactForm.elements.pesan.value.trim();
  const body = `Nama: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoUrl = `mailto:exel04@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.dataset.type = "success";
  formStatus.textContent =
    "Email sudah disiapkan di aplikasi email. Tekan Kirim di sana untuk mengirim pesan.";
  formStatus.classList.add("is-visible");
  window.location.href = mailtoUrl;
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());
