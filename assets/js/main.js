/* ============================================
   CA-ADS UTFPR PATO BRANCO — main.js
   ============================================ */

/* ── NAV ACTIVE + HAMBURGER ─────────────────── */
(function () {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });

  // close on link click (mobile)
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    });
  });

  // active section highlight
  const sections = document.querySelectorAll('section[id], div[id]');
  const navAs    = document.querySelectorAll('.nav-links a[href^="#"]');

  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAs.forEach(a => a.classList.remove('active'));
        const target = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (target) target.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => spy.observe(s));
})();

/* ── SCROLL FADE-UP ─────────────────────────── */
(function () {
  const els = document.querySelectorAll('.fade-up');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), 80);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 5) * 0.07}s`;
    obs.observe(el);
  });
})();

/* ── CALENDAR ───────────────────────────────── */
(function () {
  const MONTHS = [
    'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
    'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
  ];

  /* ─────────────────────────────────────────────
     EVENTOS — Edite aqui para atualizar o calendário
     Formato: 'YYYY-M-D' (mês sem zero à esquerda)
     ───────────────────────────────────────────── */
  const EVENT_DAYS = {
    '2026-4-2':  true,
    '2026-4-10': true,
    '2026-4-16': true,
    '2026-4-28': true,
    '2026-5-2':  true,
    '2026-5-10': true,
    '2026-5-16': true,
    '2026-5-28': true,
  };

  let cur = new Date();
  cur.setDate(1);

  const monthEl = document.getElementById('calMonth');
  const daysEl  = document.getElementById('calDays');

  function render() {
    const y = cur.getFullYear(), m = cur.getMonth();
    monthEl.textContent = `${MONTHS[m]} ${y}`;

    const first     = new Date(y, m, 1).getDay();
    const total     = new Date(y, m + 1, 0).getDate();
    const prevTotal = new Date(y, m, 0).getDate();
    const today     = new Date();
    let html = '';

    for (let i = 0; i < first; i++) {
      html += `<div class="cal-d other">${prevTotal - first + 1 + i}</div>`;
    }
    for (let d = 1; d <= total; d++) {
      const isToday = today.getFullYear()===y && today.getMonth()===m && today.getDate()===d;
      const hasEv   = EVENT_DAYS[`${y}-${m}-${d}`];
      let cls = 'cal-d';
      if (isToday) cls += ' today';
      if (hasEv)   cls += ' has-ev';
      html += `<div class="${cls}">${d}</div>`;
    }
    const cells = first + total;
    const rem   = cells % 7 === 0 ? 0 : 7 - (cells % 7);
    for (let d = 1; d <= rem; d++) html += `<div class="cal-d other">${d}</div>`;

    daysEl.innerHTML = html;
  }

  document.getElementById('calPrev').addEventListener('click', () => {
    cur.setMonth(cur.getMonth() - 1); render();
  });
  document.getElementById('calNext').addEventListener('click', () => {
    cur.setMonth(cur.getMonth() + 1); render();
  });

  render();
})();

/* ── TICKER DUPLICATE (seamless loop) ───────── */
(function () {
  const track = document.querySelector('.ticker-track');
  if (!track) return;
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
})();
