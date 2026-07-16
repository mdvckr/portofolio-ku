const projects = [
  {
    id: '01',
    name: 'BENGKEL MEKANIK MOBIL',
    type: 'INTERNSHIP · 2022',
    image: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'MEKANIK\nMONTIR',
    desc: 'Mendiagnosa kerusakan mesin, komunikasi pelanggan, dan kerja tim.',
  },
  {
    id: '02',
    name: 'PERTAMBANGAN',
    type: 'PENCATATAN KENDARAAN · 2020–2024',
    image: 'assets/pertambangan.png',
    label: 'LOGGING\nSYSTEM',
    desc: 'Verifikasi identitas kendaraan, pengawasan antrean, koordinasi tim.',
  },
  {
    id: '03',
    name: 'DEPOT AIR GALON',
    type: 'KARYAWAN ISI ULANG · 2023–2024',
    image: 'https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'LAYANAN\nPELANGGAN',
    desc: 'Pelayanan pelanggan langsung, prosedur kebersihan, kontrol kualitas.',
  },
  {
    id: '04',
    name: 'BEBEK RAKYAT',
    type: 'FREELANCE · 2026–2026',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600',
    label: 'FRONTLINE',
    desc: 'Memberikan pelayanan terbaik kepada pelanggan, mengelola pesanan, dan memastikan kebersihan area.',
  },
  {
    id: '05',
    name: 'BENGKEL MOTOR',
    type: 'FREELANCE · 2025–Sekarang',
    image: 'assets/bengkel-motor.png',
    label: 'MEKANIK\nMOTOR',
    desc: 'Melakukan perawatan rutin, perbaikan sepeda motor, serta memastikan kendaraan beroperasi secara optimal.',
  },
];

const skills = [
  'HTML', 'CSS', 'JAVASCRIPT', 'PHP',
  'MYSQL', 'LARAVEL', 'FIGMA', 'AUTOCAD',
  'MS EXCEL', 'MS WORD', 'CODING', 'TEAMWORK',
  'CRITICAL THINKING', 'NEGOTIATION',
];

const myPersonalProjects = [
  {
    name: 'Website Pelayanan Masyarakat',
    tech: 'Laravel & MySQL',
    desc: 'Platform pengaduan masyarakat terkait lingkungan di sekitar.'
  },
  {
    name: 'Sistem Manajemen Inventaris UMKM',
    tech: 'Flutter & NextJS',
    desc: 'Aplikasi pencatatan stok barang masuk untuk gudang toko.'
  },
  {
    name: 'UI/UX Aplikasi Mobile',
    tech: 'Figma',
    desc: 'Desain antarmuka aplikasi Bank Sampah dengan animasi prototipe.'
  }
];

const processSteps = [
  { num: '01', icon: 'search', title: 'ANALISIS', desc: 'Memahami masalah secara mendalam sebelum bertindak.' },
  { num: '02', icon: 'bulb',   title: 'IDEASI',   desc: 'Merancang solusi kreatif dan inovatif.' },
  { num: '03', icon: 'code',   title: 'CODING',   desc: 'Membangun aplikasi yang fungsional dan responsif.' },
  { num: '04', icon: 'pen',    title: 'DESAIN',   desc: 'Antarmuka yang intuitif dan menarik secara visual.' },
  { num: '05', icon: 'send',   title: 'DELIVER',  desc: 'Menyelesaikan proyek tepat waktu, kualitas terbaik.' },
];

const contactItems = [
  { icon: 'mail',  label: 'Email',     text: 'riskek038@gmail.com',           href: 'mailto:riskek038@gmail.com' },
  { icon: 'phone', label: 'WhatsApp',  text: '+62 838-2529-0201',             href: 'https://wa.me/6283825290201' },
  { icon: 'inst',  label: 'Instagram', text: '@wndfck_',                      href: 'https://instagram.com/wndfck_' },
  { icon: 'code',  label: 'GitHub',    text: 'github.com/mdvckr',             href: 'https://github.com/mdvckr' },
  { icon: 'pin',   label: 'Alamat',    text: 'Sleman, Yogyakarta',            href: null },
];

/* ── SVG ICONS ─────────────────────────────────────────────── */
const icons = {
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>',
  bulb:   '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  pen:    '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>',
  code:   '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  send:   '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>',
  mail:   '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/>',
  phone:  '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  inst:   '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  pin:    '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  globe:  '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
};

function svgIcon(name, size = 24) {
  return `<svg viewBox="0 0 ${size} ${size}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ''}</svg>`;
}

/* ── RENDER ─────────────────────────────────────────────────── */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  grid.innerHTML = projects.map((p, i) => `
    <article class="project-card" style="transition-delay:${i * 0.12}s" data-id="${p.id}">
      <div class="project-img-wrap">
        <img src="${p.image}" alt="${p.name}" class="project-img" loading="lazy" />
        <div class="project-img-overlay"></div>
        <div class="project-label">${p.label}</div>
      </div>
      <div class="project-info">
        <div>
          <span class="project-id">${p.id}</span>
          <span class="project-name">${p.name}</span>
          <p class="project-type">${p.type}</p>
        </div>
        <svg class="icon-sm project-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    </article>
  `).join('');

  /* 3D Tilt on cards */
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function renderSkills() {
  const container = document.getElementById('skillsTags');
  if (!container) return;
  container.innerHTML = skills.map((s, i) => `
    <span class="skill-tag" style="transition-delay:${i * 0.04}s">${s}</span>
  `).join('');
}

function renderMyProjects() {
  const container = document.getElementById('myProjectsList');
  if (!container) return;
  container.innerHTML = myPersonalProjects.map((p, i) => `
    <div class="edu-item reveal-item" style="transition-delay:${i * 0.1}s">
      <div class="edu-row">
        <p class="edu-degree">${p.name}</p>
        <span class="edu-year">${p.tech}</span>
      </div>
      <p class="edu-school">${p.desc}</p>
    </div>
  `).join('');
}

function renderProcess() {
  const container = document.getElementById('processList');
  if (!container) return;
  container.innerHTML = processSteps.map((step, i) => `
    <div class="process-step" style="transition-delay:${i * 0.1}s">
      <div class="process-left">
        <span class="process-num">${step.num}</span>
        <div class="process-icon-circle">${svgIcon(step.icon)}</div>
      </div>
      <div class="process-content">
        <p class="process-title">${step.title}</p>
        <p class="process-desc">${step.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderContact() {
  const container = document.getElementById('contactList');
  if (!container) return;
  container.innerHTML = contactItems.map((item, i) => {
    const inner = `
      <div class="contact-icon">${svgIcon(item.icon)}</div>
      <div>
        <p style="font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:2px">${item.label}</p>
        <span class="contact-text">${item.text}</span>
      </div>`;
    return item.href
      ? `<a href="${item.href}" target="_blank" rel="noopener" class="contact-row" style="text-decoration:none;transition-delay:${i*0.1}s">${inner}</a>`
      : `<div class="contact-row" style="transition-delay:${i*0.1}s">${inner}</div>`;
  }).join('');
}

/* ── PAGE LOADER ─────────────────────────────────────────── */
function setupLoader() {
  const loader = document.getElementById('page-loader');
  const fill   = document.getElementById('loaderFill');
  if (!loader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) { progress = 100; clearInterval(interval); }
    if (fill) fill.style.width = progress + '%';
    if (progress === 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        startHeroCounters();
      }, 300);
    }
  }, 80);
}

/* ── CURSOR GLOW ─────────────────────────────────────────── */
function setupCursor() {
  const glow = document.getElementById('cursor-glow');
  const dot  = document.getElementById('cursor-dot');
  if (!glow || !dot) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let glowX = mx, glowY = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
  });

  /* Smooth lag for glow */
  (function animateGlow() {
    glowX += (mx - glowX) * 0.06;
    glowY += (my - glowY) * 0.06;
    glow.style.transform = `translate(calc(${glowX}px - 50%), calc(${glowY}px - 50%))`;
    requestAnimationFrame(animateGlow);
  })();
}

/* ── SCROLL PROGRESS BAR ─────────────────────────────────── */
function setupScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  const update = () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrolled / max * 100) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
}

/* ── NAV SCROLL EFFECT ───────────────────────────────────── */
function setupNav() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  /* Active link highlight */
  const links = nav.querySelectorAll('.nav-link');
  const sections = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = '#' + s.id;
    });
    links.forEach(l => l.style.color = l.getAttribute('href') === current ? 'var(--white)' : '');
  }, { passive: true });
}

/* ── SMOOTH SCROLL ───────────────────────────────────────── */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ── SCROLL REVEAL (IntersectionObserver) ────────────────── */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  const selectors = [
    '.project-card',
    '.edu-item',
    '.skill-tag',
    '.process-step',
    '.quote-card',
    '.contact-row',
    '.profile-card-mini',
    '.reveal-item',
  ];

  document.querySelectorAll(selectors.join(',')).forEach(el => observer.observe(el));
}

/* ── STATS COUNTER ───────────────────────────────────────── */
function startHeroCounters() {
  const numbers = document.querySelectorAll('.stat-number[data-count]');
  numbers.forEach(el => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4); // ease-out quart
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
}

/* ── PARALLAX ON SCROLL ──────────────────────────────────── */
function setupParallax() {
  const photo  = document.getElementById('heroPhoto');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (photo)  photo.style.transform  = `translateY(${y * 0.22}px)`;
  }, { passive: true });
}

/* ── TEXT SCRAMBLE ───────────────────────────────────────── */
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&';
    this.update = this.update.bind(this);
  }
  setText(newText) {
    const len = newText.length;
    this.queue = [];
    for (let i = 0; i < len; i++) {
      const from = this.el.textContent[i] || '';
      const to = newText[i];
      const start = Math.floor(Math.random() * 6);
      const end   = start + Math.floor(Math.random() * 8) + 4;
      this.queue.push({ from, to, start, end });
    }
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
  }
  update() {
    let output = '';
    let complete = 0;
    this.queue.forEach(({ from, to, start, end }, i) => {
      if (this.frame >= end) { complete++; output += to; }
      else if (this.frame >= start) {
        output += `<span style="color:var(--red)">${this.chars[Math.floor(Math.random() * this.chars.length)]}</span>`;
      } else { output += from; }
    });
    this.el.innerHTML = output;
    if (complete < this.queue.length) {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }
}

function setupScramble() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.dataset.scramble || el.textContent;
        const fx = new TextScramble(el);
        fx.setText(text);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-scramble]').forEach(el => observer.observe(el));
}

/* ── MAGNETIC BUTTONS ────────────────────────────────────── */
function setupMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top  - r.height / 2;
      btn.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ── SCROLL HINT HIDE ────────────────────────────────────── */
function setupScrollHint() {
  const hint = document.getElementById('scrollHint');
  if (!hint) return;
  window.addEventListener('scroll', () => {
    hint.style.opacity = window.scrollY > 80 ? '0' : '1';
  }, { passive: true });
}

/* ── BUTTON HANDLERS ─────────────────────────────────────── */
function setupButtons() {
  const viewAll = document.getElementById('viewAllBtn');
  if (viewAll) {
    viewAll.addEventListener('click', () => {
      document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    });
  }

  const quotePlus = document.getElementById('quotePlusBtn');
  if (quotePlus) {
    quotePlus.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  const prevBtn = document.getElementById('prevProjectBtn');
  const nextBtn = document.getElementById('nextProjectBtn');
  const grid = document.getElementById('projectsGrid');
  
  if (prevBtn && nextBtn && grid) {
    const getScrollAmount = () => {
      const card = grid.querySelector('.project-card');
      return card ? card.offsetWidth + 16 : 300; // card width + gap
    };

    prevBtn.addEventListener('click', () => {
      grid.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      grid.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
  }
}

/* ── INIT ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  /* Render content first */
  renderProjects();
  renderSkills();
  renderMyProjects();
  renderProcess();
  renderContact();

  /* Setup animations */
  setupLoader();
  setupCursor();
  setupScrollProgress();
  setupNav();
  setupSmoothScroll();
  setupScrollReveal();
  setupParallax();
  setupScramble();
  setupMagneticButtons();
  setupScrollHint();
  setupButtons();
});