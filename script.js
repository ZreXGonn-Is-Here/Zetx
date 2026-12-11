// ZETX PORTFOLIO — edit kontak di bagian CONFIG.
const CONFIG = {
  whatsappNumber: "", // Contoh: 6281234567890 (tanpa +, spasi, atau strip)
  tiktokUsername: ""  // Contoh: zetxusername (tanpa @)
};

// Typewriter: mengetik, berhenti sebentar, menghapus, lalu mengulang.
const typingElement = document.getElementById("typingText");
const phrases = ["Hi Gua Aldi", "Yo, Gua Zetx", "Welcome to my world"];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
function typeLoop() {
  const currentPhrase = phrases[phraseIndex];
  typingElement.textContent = currentPhrase.substring(0, characterIndex);
  let delay = deleting ? 55 : 105;
  if (!deleting && characterIndex === currentPhrase.length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }
  characterIndex += deleting ? -1 : 1;
  window.setTimeout(typeLoop, delay);
}
typeLoop();

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));

// Reveal animation when sections enter the screen.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Business easter egg.
document.getElementById("businessButton").addEventListener("click", () => {
  const secret = document.getElementById("businessSecret");
  secret.hidden = !secret.hidden;
  document.getElementById("businessButton").innerHTML = secret.hidden ? "Penasaran yaaa 😜 <span>↗</span>" : "Tutup dulu 😜 <span>↗</span>";
});

// Contact links: isi CONFIG di atas agar tombol aktif.
const whatsappLink = document.getElementById("whatsappLink");
const tiktokLink = document.getElementById("tiktokLink");
if (CONFIG.whatsappNumber.trim()) {
  whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber.trim()}`;
} else {
  whatsappLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Nomor WhatsApp belum diatur. Isi whatsappNumber di file script.js dulu ya.");
  });
}
if (CONFIG.tiktokUsername.trim()) {
  tiktokLink.href = `https://www.tiktok.com/@${CONFIG.tiktokUsername.trim().replace(/^@/, "")}`;
} else {
  tiktokLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Username TikTok belum diatur. Isi tiktokUsername di file script.js dulu ya.");
  });
}
document.getElementById("year").textContent = new Date().getFullYear();
