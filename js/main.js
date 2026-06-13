document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('reveal-on');
  const burger = document.querySelector('.burger');
  const links  = document.querySelector('.nav-links');
  if (burger && links) {
    burger.addEventListener('click', () => { burger.classList.toggle('open'); links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('open'); links.classList.remove('open'); }));
  }
  const page = document.body.dataset.page;
  if (page) document.querySelectorAll('.nav-links a[data-link]').forEach(a => { if (a.dataset.link === page) a.classList.add('active'); });
  const items = document.querySelectorAll('.reveal, .level');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in-view'); obs.unobserve(e.target); } }), { threshold:0.08, rootMargin:'0px 0px -8% 0px' });
    items.forEach(el => obs.observe(el));
    setTimeout(() => items.forEach(el => el.classList.add('in-view')), 3000);
  } else items.forEach(el => el.classList.add('in-view'));
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
});
