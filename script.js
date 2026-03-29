// =========================
// Fade-Up Animation on Scroll
// =========================

const fadeElements = document.querySelectorAll('.fade-up');

function fadeUpOnScroll() {
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', fadeUpOnScroll);
window.addEventListener('load', fadeUpOnScroll);


// =========================
// Smooth Scroll for Internal Links
// =========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});


// =========================
// Mobile Menu Toggle (Optional)
// =========================

const menuBtn = document.querySelector('.menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (menuBtn && navMenu) {
  menuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
}


// =========================
// Placeholder for Future Features
// (Add to Cart, Filters, Search, etc.)
// =========================

console.log("Website Loaded Successfully");
