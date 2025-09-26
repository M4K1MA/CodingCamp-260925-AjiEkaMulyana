const navbar = document.getElementById("navbar");
let lastY = window.scrollY;
const delta = 5, hideAfter = 80;
const form = document.querySelector(".contact-form");
const msgPreview = document.createElement("div");
const closeBtn = document.createElement("span");

const hamburgerMenu = document.getElementById("hamburgerMenu");
const navLinks = document.getElementById("navLinks");

window.addEventListener("DOMContentLoaded", () => {
  let nama = prompt("Masukkan nama Anda:");
  const heroHeading = document.querySelector(".hero h1");
  if (nama && nama.trim() !== "") {
    heroHeading.textContent = `Hello ${nama}, Selamat datang di Essa Media`;
  } else {
    heroHeading.textContent = "Halo, Selamat datang di Essa Media";
  }

  document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      document.querySelectorAll(".accordion-item").forEach(i => {
        if (i !== item) i.classList.remove("active");
      });
      item.classList.toggle("active");
    });
  });

  hamburgerMenu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = hamburgerMenu.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });
  
  navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
          if (navLinks.classList.contains("active")) {
              navLinks.classList.remove("active");
              const icon = hamburgerMenu.querySelector("i");
              icon.classList.remove("fa-xmark");
              icon.classList.add("fa-bars");
          }
      });
  });
});

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (y > 2) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");

  if (Math.abs(y - lastY) <= delta) return;
  if (y > lastY && y > hideAfter) {
    navbar.classList.add("is-hidden");
  } else {
    navbar.classList.remove("is-hidden");
  }
  lastY = y <= 0 ? 0 : y;
}, { passive: true });

msgPreview.classList.add("message-preview");
document.body.appendChild(msgPreview);

closeBtn.textContent = "✖";
closeBtn.classList.add("close-button");
closeBtn.title = "Tutup";
msgPreview.appendChild(closeBtn);

closeBtn.addEventListener("click", () => {
  msgPreview.style.display = "none";
});

form.addEventListener("submit", e => {
  
  if (!form.checkValidity()) {
    return; 
  }
  
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("feedback").value.trim();

  const now = new Date();
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric", hour:"2-digit", minute:"2-digit" };
  const tanggal = now.toLocaleDateString("id-ID", options);

  msgPreview.innerHTML = `
    <strong>Pesan Berhasil Terkirim</strong><br><br>
    <b>Nama:</b> ${name || "-"}<br>
    <b>Email:</b> ${email || "-"}<br>
    <b>Pesan:</b> ${message || "-"}<br>
    <b>Feedback:</b> ${feedback || "-"}<br>
    <b>Tanggal:</b> ${tanggal}
  `;
  msgPreview.appendChild(closeBtn);

  msgPreview.style.display = "block";

  form.reset();
});