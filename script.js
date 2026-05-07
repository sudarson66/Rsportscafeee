// Loading screen
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loading').classList.add('done');
  }, 1800);
});

// Custom cursor
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    follower.style.left = e.clientX + 'px';
    follower.style.top = e.clientY + 'px';
  }, 80);
});

// Navbar scroll
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// Particles
const container = document.getElementById('particles');
for (let i = 0; i < 25; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.cssText = `
      left: ${Math.random()*100}%;
      --dur: ${4 + Math.random()*6}s;
      --drift: ${(Math.random()-0.5)*100}px;
      animation-delay: ${Math.random()*8}s;
      width: ${1 + Math.random()*3}px;
      height: ${1 + Math.random()*3}px;
    `;
  container.appendChild(p);
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealEls.forEach(el => observer.observe(el));

// Menu tabs
const menuItems = document.querySelectorAll('.menu-item');
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    const category = this.textContent.toLowerCase().replace(' ', '-');
    menuItems.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Reservation form
function handleReservation(btn) {
  const original = btn.innerHTML;
  const form = document.querySelector('#reservation');
  const values = Array.from(form.querySelectorAll('input, select, textarea'));
  const name = values[0]?.value || 'Guest';
  const phone = values[1]?.value || 'Not provided';
  const date = values[2]?.value || 'Any available date';
  const time = values[3]?.value || 'Any available time';
  const guests = values[4]?.value || 'Not specified';
  const occasion = values[5]?.value || 'General reservation';
  const requests = values[6]?.value || 'No special requests';
  const message = encodeURIComponent(
    `Hello R Sports & Cafe! I would like to reserve a table.%0AName: ${name}%0APhone: ${phone}%0ADate: ${date}%0ATime: ${time}%0AGuests: ${guests}%0AOccasion: ${occasion}%0ASpecial requests: ${requests}`
  );
  const whatsappUrl = `https://wa.me/919486812326?text=${message}`;

  btn.innerHTML = '⏳ Processing...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '✅ Confirmed!';
    btn.style.background = '#2d6a4f';
    const toast = document.getElementById('toast');
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    window.open(whatsappUrl, '_blank');
    setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
      btn.innerHTML = original;
      btn.disabled = false;
      btn.style.background = '';
    }, 4000);
  }, 1500);
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  });
});
