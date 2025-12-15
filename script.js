// Small JS for typing effect, mobile menu toggle, and year

// Typing effect
const typingEl = document.querySelector(".typing");
const phrases = ["Frontend Developer", "Fullstack Developer", "UI/UX Enthusiast", "React & JavaScript"];
let pIndex = 0, cIndex = 0;

function type() {
  if (!typingEl) return;
  const current = phrases[pIndex];
  if (cIndex < current.length) {
    typingEl.textContent += current.charAt(cIndex);
    cIndex++;
    setTimeout(type, 90);
  } else {
    setTimeout(erase, 1500);
  }
}
function erase() {
  if (!typingEl) return;
  if (cIndex > 0) {
    typingEl.textContent = typingEl.textContent.slice(0, -1);
    cIndex--;
    setTimeout(erase, 50);
  } else {
    pIndex = (pIndex + 1) % phrases.length;
    setTimeout(type, 300);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  type();

  // Mobile menu toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
      } else {
        navLinks.style.display = "flex";
      }
    });
  }

  // Set year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
