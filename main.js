// ============================================================
// MAIN — main.js
// ============================================================

// Mobile nav toggle
function toggleMobile() {
  document.getElementById('nav')?.classList.toggle('mobile-open');
}

// Sticky header shadow
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (header) {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(139,69,19,.14)'
      : '0 2px 16px rgba(139,69,19,.06)';
  }
});

// Close mobile nav on outside click
document.addEventListener('click', (e) => {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  if (nav?.classList.contains('mobile-open') && !nav.contains(e.target) && e.target !== hamburger) {
    nav.classList.remove('mobile-open');
  }
});

// Keyboard escape closes modals
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCart();
    closeAuth();
    closeCheckout();
  }
});

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// Price format utility (used across files)
function formatPrice(paise) {
  return '₹' + (paise / 100).toLocaleString('en-IN');
}

// Animate elements on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.cat-card, .why-card, .testi-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
});

function goToSeller() {
  window.location.href = "seller.html";
}