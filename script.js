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
  document.querySelectorAll('.section-heading, .about-copy, .timeline, .timeline-item, .project, .toolkit-grid > div, .contact-inner > *').forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Nav: highlight the link of the section in view; the indicator slides between links.
const nav = document.querySelector('#navigation');
const indicator = nav && nav.querySelector('.nav-indicator');
if (nav && indicator && 'IntersectionObserver' in window) {
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  let current = null;
  const place = (link) => {
    links.forEach((a) => (a === link ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current')));
    current = link;
    // The dark contact pill marks itself; no highlight behind it.
    if (!link || link.classList.contains('nav-contact') || !link.offsetWidth) {
      indicator.style.opacity = '0';
      return;
    }
    const firstShow = indicator.style.opacity !== '1';
    if (firstShow) indicator.style.transition = 'none'; // appear in place instead of sliding in from the left edge
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    indicator.style.width = `${link.offsetWidth}px`;
    if (firstShow) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
    indicator.style.opacity = '1';
  };
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      place(links.find((a) => a.hash === `#${entry.target.id}`) || null);
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id]').forEach((section) => spy.observe(section));
  window.addEventListener('resize', () => place(current));
  // Link widths change with the language, so the highlight has to be re-measured.
  document.addEventListener('langchange', () => place(current));
}
