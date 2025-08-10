// script.js - small interactions (menu + smooth scroll + contact demo)

const menuBtn = document.getElementById('menuBtn');
menuBtn?.addEventListener('click', () => {
  document.body.classList.toggle('menu-open');
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile menu after click
      if(document.body.classList.contains('menu-open')){
        document.body.classList.remove('menu-open');
      }
    }
  });
});

// Contact form demo (no backend) — will show a success message
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    setTimeout(() => {
      btn.textContent = 'Sent ✓';
      form.reset();
      setTimeout(()=> {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }, 1800);
    }, 1100);
  });
}
