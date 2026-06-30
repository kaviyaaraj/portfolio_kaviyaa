// ── SCROLL PROGRESS ──
window.addEventListener('scroll', () => {
  const progress = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('prog').style.width = progress + '%';
});

// ── THEME TOGGLE ──
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeBtn.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

// ── HAMBURGER MENU ──
document.getElementById('ham').addEventListener('click', () =>
  document.getElementById('mob-menu').classList.toggle('open')
);

function closeMobileMenu() {
  document.getElementById('mob-menu').classList.remove('open');
}

// ── TYPING EFFECT ──
const roles = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'Java Spring Boot Dev',
  'Problem Solver',
  'Open to Opportunities'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedElement = document.getElementById('typed-r');

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typedElement.textContent = currentRole.slice(0, ++charIndex);
    
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1800);
      return;
    }
  } else {
    typedElement.textContent = currentRole.slice(0, --charIndex);
    
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 55 : 85);
}

if (typedElement) {
  typeEffect();
}

// ── COUNTER ANIMATION ──
function animateCounter(element) {
  const target = parseInt(element.dataset.target);
  const hasPlus = element.textContent.includes('+');
  const hasPercent = element.textContent.includes('%');
  
  let current = 0;
  const increment = target / (1600 / 16);
  
  const interval = setInterval(() => {
    current = Math.min(current + increment, target);
    const displayValue = current >= target ? target : Math.floor(current);
    element.textContent = displayValue + (hasPlus ? '+' : hasPercent ? '%' : '');
    
    if (current >= target) clearInterval(interval);
  }, 16);
}

// ── INTERSECTION OBSERVER FOR FADE-IN & COUNTERS ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
      
      // Animate counters in this section
      entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
      
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade').forEach(element => observer.observe(element));

// Animate hero counters immediately
setTimeout(() => {
  document.querySelectorAll('#hero [data-target]').forEach(animateCounter);
}, 500);

// ── CONTACT FORM ──
function sendMessage() {
  const name = document.getElementById('cf-n').value.trim();
  const email = document.getElementById('cf-e').value.trim();
  const subject = document.getElementById('cf-s').value.trim();
  const message = document.getElementById('cf-m').value.trim();
  const statusElement = document.getElementById('f-status');

  if (!name || !email || !subject || !message) {
    statusElement.textContent = '⚠️ Please fill all fields.';
    statusElement.style.color = '#f87171';
    statusElement.style.display = 'block';
    return;
  }

  // Construct mailto link
  const emailBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoLink = `mailto:kaviyaarajkumar@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

  window.location.href = mailtoLink;

  statusElement.textContent = '✅ Opening email client...';
  statusElement.style.color = 'var(--green)';
  statusElement.style.display = 'block';
}
