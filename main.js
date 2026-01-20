/* =========================
   REVEAL ON SCROLL
========================= */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  reveals.forEach(el => {
    if (el.classList.contains("show")) return;
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      el.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

/* =========================
   TYPING EFFECT
========================= */
const introTexts = ["Julia Antariksa", "Web Developer"];
const typingTarget = document.getElementById("typing-intro");

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeIntroSmooth() {
  if (!typingTarget) return;

  typingTarget.style.color = "#fff";
  const currentText = introTexts[textIndex];

  if (!deleting) {
    charIndex++;
    typingTarget.textContent = currentText.slice(0, charIndex);
    if (charIndex === currentText.length) {
      setTimeout(() => deleting = true, 800);
    }
  } else {
    charIndex--;
    typingTarget.textContent = currentText.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      textIndex = (textIndex + 1) % introTexts.length;
    }
  }

  setTimeout(typeIntroSmooth, deleting ? 50 : 120);
}

typeIntroSmooth();

/* =========================
   NAV ACTIVE
========================= */
const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    navItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
  });
});

/* =========================
   CONTACT FORM – EMAILJS
========================= */
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
      "service_vxnzmt8",
      "template_natk1ue",
      this
    ).then(
      () => {
        alert("Message sent successfully!");
        contactForm.reset();
      },
      (error) => {
        alert("Failed to send message. Please try again.");
        console.error(error);
      }
    );
  });
}

/* =========================
   HAMBURGER MENU TOGGLE
========================= */
const hamburger = document.createElement("div");
hamburger.classList.add("hamburger");
hamburger.innerHTML = "<span></span><span></span><span></span>";
document.querySelector(".header").appendChild(hamburger);

hamburger.addEventListener("click", () => {
  document.querySelector(".nav-menu").classList.toggle("active");
  hamburger.classList.toggle("open");
});

// =========================
// REVEAL ON SCROLL (UPGRADE DENGAN STAGGER)
// =========================

// Gunakan variabel reveals yang sudah ada
reveals.forEach((el, idx) => {
  el.dataset.idx = idx; // optional, untuk debug
});

function revealOnScroll() {
  reveals.forEach((el, idx) => {
    if (el.classList.contains("show")) return;
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) {
      el.style.transitionDelay = `${idx * 0.2}s`; // stagger delay
      el.classList.add("show");
    }
  });
}

// Event listener tetap sama
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

