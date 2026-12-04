import { CONTACT, STATS_CURRENT, STATS_PREVIOUS, SCHOOLS, GALLERY, GALLERY_CREDIT } from './site-config.js';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id) => document.getElementById(id);

function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/* ---------------- Header: solid on scroll + mobile menu ---------------- */
function initHeader() {
  const header = $('lp-header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const btn = $('lp-menu-btn');
  const menu = $('lp-mobile-menu');
  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    menu.hidden = !open;
    header.classList.toggle('is-menu-open', open);
  };
  btn.addEventListener('click', () => setOpen(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) setOpen(false); });
}

/* ---------------- Hero slideshow (berganti otomatis, bisa dijeda) ---------------- */
function initHeroSlides() {
  const slides = [...document.querySelectorAll('.lp-hero-slide')];
  if (slides.length < 2) return;
  const dotsWrap = $('hero-dots');
  const caption = $('hero-caption');
  const pauseBtn = $('hero-pause');
  let index = 0;
  let paused = reduceMotion;
  let timer = null;

  const load = (slide) => {
    slide.querySelectorAll('[data-srcset]').forEach((el) => { el.srcset = el.dataset.srcset; el.removeAttribute('data-srcset'); });
    slide.querySelectorAll('img[data-src]').forEach((img) => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
  };
  dotsWrap.innerHTML = slides.map((_, i) => `<button type="button" class="lp-hero-dot" aria-label="Foto ${i + 1} dari ${slides.length}" data-index="${i}" data-testid="hero-slide-dot-${i}"></button>`).join('');
  const dots = [...dotsWrap.children];

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    load(slides[index]);
    load(slides[(index + 1) % slides.length]);
    slides.forEach((s, n) => {
      s.classList.toggle('is-active', n === index);
      s.setAttribute('aria-hidden', String(n !== index));
    });
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
    caption.textContent = slides[index].dataset.caption || '';
  };
  const restart = () => {
    clearInterval(timer);
    if (!paused) timer = setInterval(() => { if (!document.hidden) show(index + 1); }, 6500);
  };
  const renderPause = () => {
    pauseBtn.classList.toggle('is-paused', paused);
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute('aria-label', paused ? 'Putar pergantian foto' : 'Jeda pergantian foto');
  };
  dotsWrap.addEventListener('click', (e) => {
    const d = e.target.closest('.lp-hero-dot');
    if (!d) return;
    show(Number(d.dataset.index));
    restart();
  });
  pauseBtn.addEventListener('click', () => { paused = !paused; renderPause(); restart(); });

  // Muat foto ke-2 setelah halaman selesai dimuat agar foto pertama tetap cepat.
  window.addEventListener('load', () => load(slides[1]), { once: true });
  show(0);
  renderPause();
  restart();
}

/* ---------------- Stats ---------------- */
function renderStatRow(el, items) {
  el.innerHTML = items.map((it, i) => `
    <div class="lp-stat" data-testid="stat-item-${i}">
      <p class="lp-stat-label">${esc(it.label)}</p>
      <p class="lp-stat-value">${esc(it.value)}</p>
    </div>`).join('');
}
function initStats() {
  $('stats-current-title').textContent = STATS_CURRENT.title;
  renderStatRow($('stats-current'), STATS_CURRENT.items.map((it) => ({ ...it, value: it.value === '{schools}' ? String(SCHOOLS.length) : it.value })));
  $('stats-current-source').textContent = STATS_CURRENT.source;

  $('stats-prev-title').textContent = STATS_PREVIOUS.title;
  renderStatRow($('stats-prev'), STATS_PREVIOUS.items);
  $('stats-prev-source').innerHTML = STATS_PREVIOUS.sourceUrl
    ? `<a href="${esc(STATS_PREVIOUS.sourceUrl)}" target="_blank" rel="noopener">${esc(STATS_PREVIOUS.source)}</a>`
    : esc(STATS_PREVIOUS.source);
}

/* ---------------- Schools carousel ---------------- */
function initSchools() {
  const track = $('schools-track');
  const toggle = $('schools-toggle');
  const toggleLabel = $('schools-toggle-label');
  $('schools-summary').textContent =
    `${SCHOOLS.length} nama sekolah dari arsip dokumentasi kunjungan reguler Gen 14, 14 Juli – 13 Agustus 2026.`;

  track.innerHTML = SCHOOLS.map((s, i) => `
    <li class="lp-school" data-testid="school-item-${i}">
      <span class="lp-school-date">${esc(s.date)}</span>
      <span class="lp-school-name">${esc(s.name)}</span>
    </li>`).join('');

  const step = () => {
    const first = track.querySelector('.lp-school');
    if (!first) return 300;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };
  const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const go = (dir) => {
    if (dir > 0 && atEnd()) {
      track.scrollTo({ left: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    } else {
      track.scrollBy({ left: dir * step() * 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };
  $('schools-prev').addEventListener('click', () => { go(-1); });
  $('schools-next').addEventListener('click', () => { go(1); });

  // Auto-geser pelan; jeda otomatis saat disentuh/hover/fokus, dan bisa dijeda manual.
  let userPaused = reduceMotion;
  let hoverPaused = false;
  let timer = null;
  const render = () => {
    toggle.setAttribute('aria-pressed', String(userPaused));
    toggle.classList.toggle('is-paused', userPaused);
    toggleLabel.textContent = userPaused ? 'Putar' : 'Jeda';
    toggle.setAttribute('aria-label', userPaused ? 'Putar carousel otomatis' : 'Jeda carousel otomatis');
  };
  const tick = () => {
    if (!userPaused && !hoverPaused && !document.hidden) {
      track.scrollBy({ left: step(), behavior: 'smooth' });
      if (atEnd()) setTimeout(() => track.scrollTo({ left: 0, behavior: 'smooth' }), 1800);
    }
  };
  const start = () => { clearInterval(timer); timer = setInterval(tick, 3200); };
  toggle.addEventListener('click', () => { userPaused = !userPaused; render(); });
  ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => track.addEventListener(ev, () => { hoverPaused = true; }, { passive: true }));
  ['mouseleave', 'focusout'].forEach((ev) => track.addEventListener(ev, () => { hoverPaused = false; }));
  track.addEventListener('touchend', () => { setTimeout(() => { hoverPaused = false; }, 4000); }, { passive: true });
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  render();
  start();
}

/* ---------------- Gallery + lightbox ---------------- */
function initGallery() {
  const grid = $('gallery-grid');
  grid.innerHTML = GALLERY.map((g, i) => `
    <figure class="lp-shot lp-shot-${esc(g.size || 'normal')}" data-reveal>
      <button type="button" class="lp-shot-btn" data-index="${i}" aria-label="Perbesar foto: ${esc(g.caption)}" data-testid="gallery-item-${i}">
        <img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy" decoding="async" />
      </button>
      <figcaption><span>${esc(g.caption)}</span><span class="lp-shot-date">${esc(g.date)}</span></figcaption>
    </figure>`).join('');
  $('gallery-credit').textContent = GALLERY_CREDIT;
  $('gallery-ig-link').href = CONTACT.instagram.url;

  // Fallback bila foto gagal dimuat: tampilkan keterangan, bukan ikon rusak.
  grid.querySelectorAll('img').forEach((img) => img.addEventListener('error', () => {
    img.closest('.lp-shot')?.classList.add('is-broken');
  }));

  const dlg = $('lp-lightbox');
  const img = $('lp-lightbox-img');
  const cap = $('lp-lightbox-caption');
  let index = 0;
  const show = (i) => {
    index = (i + GALLERY.length) % GALLERY.length;
    const g = GALLERY[index];
    img.src = g.src;
    img.alt = g.alt;
    cap.textContent = `${g.caption} — ${g.date}`;
  };
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.lp-shot-btn');
    if (!btn) return;
    show(Number(btn.dataset.index));
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  });
  $('lp-lightbox-prev').addEventListener('click', () => show(index - 1));
  $('lp-lightbox-next').addEventListener('click', () => show(index + 1));
  $('lp-lightbox-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
}

/* ---------------- Contact ---------------- */
const ICONS = {
  instagram: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.6c.3 2.9 2.6 5.3 5.5 5.9l1.2-1.2-1.8-1-1 .6a4 4 0 0 1-2.3-2.3l.6-1-1-1.8z" stroke-width="1.4"/></svg>',
  email: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>',
  map: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  arrow: '<svg class="lp-contact-arrow" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>'
};
function contactRow({ key, title, value, href, note }) {
  if (!href) {
    return `<li class="lp-contact-row is-pending" data-testid="contact-${key}">
      <span class="lp-contact-icon">${ICONS[key]}</span>
      <span class="lp-contact-text"><span class="lp-contact-title">${esc(title)}</span><span class="lp-contact-value">${esc(note)}</span></span>
    </li>`;
  }
  return `<li data-testid="contact-${key}">
    <a class="lp-contact-row" href="${esc(href)}" ${href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-testid="contact-${key}-link">
      <span class="lp-contact-icon">${ICONS[key]}</span>
      <span class="lp-contact-text"><span class="lp-contact-title">${esc(title)}</span><span class="lp-contact-value">${esc(value)}</span></span>
      ${ICONS.arrow}
    </a>
  </li>`;
}
function initContact() {
  const wa = CONTACT.whatsapp;
  const waNumber = String(wa.number || '').replace(/\D/g, '');
  const rows = [
    { key: 'whatsapp', title: 'WhatsApp', value: wa.label || `+${waNumber}`, href: waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(wa.message)}` : '', note: `Nomor resmi segera dicantumkan. Sementara, kirim DM ke Instagram ${CONTACT.instagram.handle}.` },
    { key: 'email', title: 'Email', value: CONTACT.email, href: CONTACT.email ? `mailto:${CONTACT.email}?subject=${encodeURIComponent('Permohonan Campus Visit UMN')}` : '', note: `Alamat resmi segera dicantumkan. Sementara, kirim DM ke Instagram ${CONTACT.instagram.handle}.` },
    { key: 'instagram', title: 'Instagram', value: CONTACT.instagram.handle, href: CONTACT.instagram.url },
    { key: 'map', title: 'Lokasi', value: CONTACT.address.text, href: CONTACT.address.mapsUrl }
  ];
  // Kanal yang aktif ditaruh paling atas.
  rows.sort((a, b) => Number(!a.href) - Number(!b.href));
  $('contact-list').innerHTML = rows.map(contactRow).join('');
}

/* ---------------- Visit request form ---------------- */
function localISODate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
function formatDateId(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function initVisitForm() {
  const form = $('visit-form');
  if (!form) return;
  const result = $('visit-result');
  const dateEl = $('vf-date');
  dateEl.min = localISODate(1);

  const fields = {
    school: { el: $('vf-school'), ok: (v) => v.trim().length >= 3 },
    contact: { el: $('vf-contact'), ok: (v) => v.trim().length >= 2 },
    phone: { el: $('vf-phone'), ok: (v) => /^[+0-9][0-9\s-]{7,17}$/.test(v.trim()) },
    count: { el: $('vf-count'), ok: (v) => Number(v) >= 1 && Number(v) <= 2000 },
    date: { el: dateEl, ok: (v) => Boolean(v) && v >= dateEl.min }
  };
  const showError = (key, bad) => {
    const f = fields[key];
    f.el.setAttribute('aria-invalid', String(bad));
    const err = $(`vf-${key}-error`);
    err.hidden = !bad;
    if (bad) f.el.setAttribute('aria-describedby', err.id); else f.el.removeAttribute('aria-describedby');
  };
  Object.entries(fields).forEach(([key, f]) => {
    f.el.addEventListener('input', () => { if (f.el.getAttribute('aria-invalid') === 'true') showError(key, !f.ok(f.el.value)); });
  });

  const buildMessage = (v) => [
    'Halo tim Campus Visit UMN,',
    '',
    `Kami dari ${v.school} ingin mengajukan kunjungan ke Universitas Multimedia Nusantara.`,
    '',
    `• Penanggung jawab: ${v.contact}`,
    `• Nomor kontak: ${v.phone}`,
    `• Perkiraan jumlah siswa: ${v.count} orang`,
    `• Tanggal yang diinginkan: ${formatDateId(v.date)}`,
    v.notes ? `• Catatan: ${v.notes}` : null,
    '',
    'Mohon informasi ketersediaan jadwal dan langkah selanjutnya. Terima kasih.'
  ].filter((l) => l !== null).join('\n');

  const copy = async (msg, btn) => {
    try {
      await navigator.clipboard.writeText(msg);
      btn.textContent = 'Pesan tersalin';
    } catch (_) {
      const range = document.createRange();
      range.selectNodeContents($('visit-result-message'));
      const sel = window.getSelection();
      sel.removeAllRanges(); sel.addRange(range);
      btn.textContent = 'Tekan salin pada teks yang ditandai';
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    Object.entries(fields).forEach(([key, f]) => {
      const bad = !f.ok(f.el.value);
      showError(key, bad);
      if (bad && !firstBad) firstBad = f.el;
    });
    if (firstBad) { firstBad.focus(); return; }

    const v = {
      school: fields.school.el.value.trim(),
      contact: fields.contact.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      count: String(Number(fields.count.el.value)),
      date: dateEl.value,
      notes: $('vf-notes').value.trim()
    };
    const msg = buildMessage(v);
    $('visit-result-message').textContent = msg;

    const waNumber = String(CONTACT.whatsapp.number || '').replace(/\D/g, '');
    const actions = [];
    if (waNumber) actions.push(`<a class="lp-btn lp-btn-gold" href="https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener" data-testid="visit-request-whatsapp-button">Kirim lewat WhatsApp</a>`);
    if (CONTACT.email) actions.push(`<a class="lp-btn lp-btn-navy" href="mailto:${esc(CONTACT.email)}?subject=${encodeURIComponent('Permohonan Campus Visit UMN — ' + v.school)}&body=${encodeURIComponent(msg)}" data-testid="visit-request-email-button">Kirim lewat email</a>`);
    actions.push(`<button type="button" class="lp-btn ${waNumber ? 'lp-btn-outline' : 'lp-btn-gold'}" id="visit-copy" data-testid="visit-request-copy-button">Salin pesan</button>`);
    actions.push(`<a class="lp-btn lp-btn-outline" href="https://ig.me/m/${CONTACT.instagram.handle.replace('@', '')}" target="_blank" rel="noopener" data-testid="visit-request-instagram-button">Buka DM Instagram</a>`);
    $('visit-result-actions').innerHTML = actions.join('');
    $('visit-result-note').textContent = waNumber
      ? 'Periksa lagi isinya, lalu kirim lewat WhatsApp. Pesan akan terbuka dengan teks sudah terisi.'
      : `Salin pesan ini lalu kirim lewat DM Instagram ${CONTACT.instagram.handle}. Tim akan membalas dari akun resmi.`;
    $('visit-copy').addEventListener('click', (ev) => copy(msg, ev.currentTarget));

    form.hidden = true;
    result.hidden = false;
    result.focus();
  });

  $('visit-result-edit').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    fields.school.el.focus();
  });
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

initHeader();
initHeroSlides();
initStats();
initSchools();
initGallery();
initContact();
initVisitForm();
document.documentElement.classList.add('js-reveal');
initReveal();
