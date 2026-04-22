// script.js
// Simple JS for navigation, smooth scrolling, form handling and reveal animations.

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if(menuToggle){
  menuToggle.addEventListener('click', ()=>{
    nav.classList.toggle('open');
    // Toggle aria-expanded for accessibility
    const expanded = nav.classList.contains('open');
    menuToggle.setAttribute('aria-expanded', expanded);
  });
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth',block:'start'});
      // Close mobile nav after click
      if(nav.classList.contains('open')) nav.classList.remove('open');
    }
  });
});

// Simple reveal on scroll using IntersectionObserver
const reveals = document.querySelectorAll('.section, .project-card, .skill-card, .about-grid, .hero-content');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      entry.target.classList.add('reveal');
    }
  });
},{threshold:0.08});
reveals.forEach(r=>io.observe(r));

// Contact form handling (client-side only)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
if(form){
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(!name || !email || !message){
      formMsg.textContent = 'Please fill all fields.';
      return;
    }

    // For a beginner-friendly portfolio, use mailto as a simple fallback.
    const subject = encodeURIComponent('Portfolio contact from ' + name);
    const body = encodeURIComponent(message + '\n\n---\n' + name + ' (' + email + ')');
    window.location.href = `mailto:prasad@example.com?subject=${subject}&body=${body}`;
    formMsg.textContent = 'Opening your email client...';
    setTimeout(()=>{ form.reset(); formMsg.textContent = ''; }, 1200);
  });
}

// Progress bar animation: set width from CSS variable (helps when JS loads after CSS)
document.querySelectorAll('.progress span').forEach(el=>{
  const w = getComputedStyle(el).getPropertyValue('--w') || '50%';
  // reflow to animate
  setTimeout(()=> el.style.width = w.trim(), 120);
});

// End of script
