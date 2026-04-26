// Initialize Icons
lucide.createIcons();

// --- Splash Screen Logic ---
document.addEventListener('DOMContentLoaded', () => {
  const splash = document.getElementById('splash');
  
  // Transition to landing page after 1.8s
  setTimeout(() => {
    splash.classList.add('hidden');
    // Once splash is hidden, trigger reveals that are in viewport
    setTimeout(() => {
      triggerReveals();
    }, 500); 
  }, 1800);
});

// --- Scroll Animations (Reveal) ---
const revealElements = document.querySelectorAll('.reveal');

const triggerReveals = () => {
  const windowHeight = window.innerHeight;
  const elementVisible = 100;

  revealElements.forEach((el) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - elementVisible) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', triggerReveals);

// --- Navbar interaction on scroll ---
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.boxShadow = 'var(--shadow-sm)';
    navbar.style.background = 'rgba(255, 255, 255, 0.8)';
  } else {
    navbar.style.boxShadow = 'none';
    navbar.style.background = 'rgba(255, 255, 255, 0.4)';
  }
});

// --- Optional: Smooth Drag for Pricing Carousel ---
const carousel = document.querySelector('.pricing-carousel');
let isDown = false;
let startX;
let scrollLeft;

carousel.addEventListener('mousedown', (e) => {
  isDown = true;
  carousel.style.cursor = 'grabbing';
  startX = e.pageX - carousel.offsetLeft;
  scrollLeft = carousel.scrollLeft;
});
carousel.addEventListener('mouseleave', () => {
  isDown = false;
  carousel.style.cursor = 'grab';
});
carousel.addEventListener('mouseup', () => {
  isDown = false;
  carousel.style.cursor = 'grab';
});
carousel.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - carousel.offsetLeft;
  const walk = (x - startX) * 2; // scroll-fast
  carousel.scrollLeft = scrollLeft - walk;
});
