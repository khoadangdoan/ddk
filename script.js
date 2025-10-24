// Dark neon utilities: transitions + reveal + contact mock
document.addEventListener('DOMContentLoaded', function(){
  // set years
  document.querySelectorAll('#yearp').forEach(el => el.textContent = new Date().getFullYear());

  // page nav transition
  document.querySelectorAll('a.nav-link, a.logo, .btn, .link-more').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(!href || href.startsWith('#') || href.startsWith('mailto:') || href === window.location.pathname) return;
      e.preventDefault();
      startTransition(()=>{ window.location = href; });
    });
  });

  function startTransition(cb){
    const layer = document.getElementById('page-transition');
    layer.style.opacity = '1';
    layer.style.background = 'linear-gradient(180deg, rgba(8,10,18,0.0), rgba(2,6,23,0.95))';
    setTimeout(cb, 360);
  }

  // Reveal on scroll
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting) en.target.classList.add('visible');
    });
  }, {threshold:0.12});
  document.querySelectorAll('.reveal, .neon-panel, .project-card').forEach(el=>obs.observe(el));

  // contact form (mock)
  window.submitForm = function(e){
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = 'Đang gửi...';
    setTimeout(()=>{ status.textContent = 'Cảm ơn! Tin nhắn đã gửi.'; e.target.reset(); }, 900);
    return false;
  };

  // tiny parallax for hero illustration
  const hero = document.querySelector('.hero-right');
  if(hero){
    hero.addEventListener('mousemove', function(ev){
      const r = hero.getBoundingClientRect();
      const x = (ev.clientX - r.left - r.width/2)/30;
      const y = (ev.clientY - r.top - r.height/2)/30;
      hero.style.transform = `translate3d(${x}px,${y}px,0)`;
    });
    hero.addEventListener('mouseleave', ()=> hero.style.transform = '');
  }
});
