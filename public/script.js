(() => {
  'use strict';
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open menu');
    }));
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = String(new Date().getFullYear()));
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    }), {threshold: .12, rootMargin: '0px 0px -24px 0px'});
    items.forEach(item => io.observe(item));
  } else items.forEach(item => item.classList.add('visible'));
  const form = document.getElementById('projectForm');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    const serviceSelect = document.getElementById('service');
    if (service && serviceSelect) {
      const option = [...serviceSelect.options].find(o => o.text.toLowerCase() === service.toLowerCase());
      if (option) serviceSelect.value = option.value;
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const serviceName = String(data.get('service') || '').trim();
      const budget = String(data.get('budget') || 'Not decided').trim();
      const timeline = String(data.get('timeline') || 'Flexible').trim();
      const brief = String(data.get('brief') || '').trim();
      const message = [
        'Hello DN STUDIOS, I would like to discuss a project.', '',
        `Name: ${name}`, `Email: ${email}`, `Service: ${serviceName}`,
        `Budget: ${budget}`, `Timeline: ${timeline}`, '', 'Project brief:', brief,
        '', 'Sent from dnstudios.site'
      ].join('\n');
      const url = `https://wa.me/918780692285?text=${encodeURIComponent(message)}`;
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) window.location.href = url;
    });
  }
})();
