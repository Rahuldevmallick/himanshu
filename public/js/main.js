/* ═══════════════════════════════════════════════════════════════
   HIMANSHU PARIDA – MAIN JS
   ═══════════════════════════════════════════════════════════════ */

// ─── Navbar scroll effect ───────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─── Mobile menu ────────────────────────────────────────────────
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('.nav__mlink').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ─── Scroll reveal ──────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = (e.target.dataset.delay || 0) + 'ms';
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── Load services from API ──────────────────────────────────────
async function loadServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  // Inline fallback so page works even without the server
  const fallback = [
    { id:1, icon:'💉', name:'IV Cannulation & IV Fluids',       desc:'Safe IV line insertion and fluid administration at home.' },
    { id:2, icon:'🏥', name:"Foley's Catheterization",          desc:'Sterile catheter insertion and urine output care.' },
    { id:3, icon:'🫁', name:'Tracheostomy Care & Suction',       desc:'Cleaning, suction and maintenance of tracheostomy tube.' },
    { id:4, icon:'🩹', name:'Dressing, Wound Care & Bed Sore',   desc:'Professional dressing for wounds, surgical sites and bed sores.' },
    { id:5, icon:'🩺', name:"Ryle's Tube / Feeding Tube",        desc:'Safe insertion and feeding support for patients.' },
    { id:6, icon:'🔄', name:'Colostomy Bag Change',              desc:'Hygienic colostomy care and pouch replacement.' },
    { id:7, icon:'🧪', name:'IV Fluids & IV Management',         desc:'IV saline, antibiotics and drip monitoring at home.' },
    { id:8, icon:'🩸', name:'Blood Transfusion Assistance',      desc:'Assistance and monitoring during transfusion as prescribed.' },
    { id:9, icon:'👴', name:'Post-Operative & Elderly Care',      desc:'Vital monitoring, medication management and general nursing care at home.' },
    { id:10,icon:'📋', name:'General Nursing Care',              desc:'Patient assessment, vital checkup and health support.' },
  ];

  let services = fallback;
  try {
    const res = await fetch('/api/services');
    if (res.ok) services = await res.json();
  } catch { /* use fallback */ }

  grid.innerHTML = services.map((s, i) => `
    <div class="service-card reveal" data-delay="${i * 50}">
      <span class="service-card__icon">${s.icon}</span>
      <div class="service-card__name">${s.name}</div>
      <div class="service-card__desc">${s.desc}</div>
    </div>
  `).join('');

  // Observe the newly added cards
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

loadServices();

// ─── Set min booking date to today ─────────────────────────────
const dateInput = document.getElementById('date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}

// ─── Booking form ────────────────────────────────────────────────
const bookingForm = document.getElementById('booking-form');
const bookingMsg  = document.getElementById('booking-msg');

bookingForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = bookingForm.querySelector('#submit-booking');
  btn.disabled = true;
  btn.textContent = 'Submitting…';
  bookingMsg.className = 'form-msg';
  bookingMsg.style.display = 'none';

  const data = Object.fromEntries(new FormData(bookingForm));

  try {
    const res = await fetch('/api/booking', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      bookingMsg.textContent = '✅ ' + json.message;
      bookingMsg.className = 'form-msg success';
      bookingMsg.style.display = 'block';
      bookingForm.reset();
    } else {
      bookingMsg.textContent = '❌ ' + json.message;
      bookingMsg.className = 'form-msg error';
      bookingMsg.style.display = 'block';
    }
  } catch {
    bookingMsg.textContent = '❌ Could not connect. Please call us directly at +91 83277 80795.';
    bookingMsg.className = 'form-msg error';
    bookingMsg.style.display = 'block';
  }

  btn.disabled = false;
  btn.textContent = 'Confirm Appointment';
});

// ─── Contact form ────────────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
const contactMsg  = document.getElementById('contact-msg');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  const data = Object.fromEntries(new FormData(contactForm));

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.success) {
      contactMsg.textContent = '✅ ' + json.message;
      contactMsg.className = 'form-msg success';
      contactMsg.style.display = 'block';
      contactForm.reset();
    } else {
      contactMsg.textContent = '❌ ' + json.message;
      contactMsg.className = 'form-msg error';
      contactMsg.style.display = 'block';
    }
  } catch {
    contactMsg.textContent = '❌ Could not connect. Please call +91 83277 80795.';
    contactMsg.className = 'form-msg error';
    contactMsg.style.display = 'block';
  }

  btn.disabled = false;
  btn.textContent = 'Send Message';
});

// ─── Add reveal class to static sections ────────────────────────
document.querySelectorAll('.section-header, .about__inner > *, .booking__info, .contact__block, .why__card, .about__pillar').forEach((el, i) => {
  el.classList.add('reveal');
  el.dataset.delay = Math.min(i * 60, 300);
  revealObserver.observe(el);
});
