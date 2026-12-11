document.querySelector('#year').textContent = String(new Date().getFullYear());

// Reveal sections as they scroll in; anything already on screen at load is never hidden.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    let index = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      el.style.transitionDelay = `${index++ * 70}ms`;
      el.classList.add('is-visible');
      el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
      observer.unobserve(el);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.section-heading, .about > *, .project, .experience > div:first-child, .experience-list article, .toolkit-grid > div, .contact-inner > *').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    observer.observe(el);
  });
}
