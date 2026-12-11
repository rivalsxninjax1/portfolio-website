document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Mobile menu ---------- */
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const setOpen = (open) => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
  };
  toggle?.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });

  /* ---------- Highlight the section in view ---------- */
  const links = [...document.querySelectorAll('.nav a')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.remove('active'));
      byId.get(entry.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

  /* ---------- Contact form (Web3Forms) ---------- */
  const form = document.querySelector('.form');
  const status = document.querySelector('.form-status');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending…';
    status.className = 'form-status';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Send failed');
      status.textContent = 'Message sent. I will reply by email.';
      status.className = 'form-status ok';
      form.reset();
    } catch (err) {
      status.textContent = 'The message did not send. Please email sabinynwa@gmail.com instead.';
      status.className = 'form-status err';
    }
  });
});
