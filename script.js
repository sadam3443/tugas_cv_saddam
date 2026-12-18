(() => {
  const nav = document.getElementById('navigation');
  const menuToggle = document.querySelector('.menu-toggle');
  const links = [...document.querySelectorAll('.nav-link')];
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }
  menuToggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) setMenu(false);
  });
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  let pending = false;
  function updateActiveSection() {
    const offset = window.innerHeight * 0.33;
    let index = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= offset) index = i;
    });
    if (window.scrollY > 100 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) index = sections.length - 1;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === index);
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    pending = false;
  }
  function scheduleUpdate() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateActiveSection);
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateActiveSection();

  const portrait = document.getElementById('portrait-image');
  const stage = document.getElementById('portrait-stage');
  function showPortrait() {
    if (portrait.naturalWidth > 0) stage.classList.add('has-portrait');
  }
  portrait.addEventListener('load', showPortrait);
  portrait.addEventListener('error', () => {
    stage.classList.remove('has-portrait');
    portrait.hidden = true;
  });
  if (portrait.complete) {
    if (portrait.naturalWidth) showPortrait();
    else portrait.hidden = true;
  }

  const copy = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  const email = 'muhammadafi88@gmail.com';
  copy.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      status.textContent = 'Alamat email berhasil disalin.';
    } catch {
      const field = document.createElement('textarea');
      field.value = email;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      field.remove();
      copy.focus();
      status.textContent = copied ? 'Alamat email berhasil disalin.' : 'Salin alamat email secara manual: ' + email;
    }
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const items = document.querySelectorAll('.about-grid, .experience-header, .experience-grid, .education-row, .contact-grid');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold: 0.06});
  document.documentElement.classList.add('motion-ready');
  items.forEach(item => {
    if (item.getBoundingClientRect().top > innerHeight) {
      item.classList.add('reveal');
      observer.observe(item);
    }
  });
})();
