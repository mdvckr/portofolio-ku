/* ═══════════════════════════════════════════════
   PROJECT DATA
═══════════════════════════════════════════════ */
const projects = [
  {
    id: "Website Sibantu",
    img: "assets/img/project-1.png",
    gallery: ["assets/img/project-1.png", "assets/img/project-1-login.png", "assets/img/project-1-campags.png"],
    title: "Website Sibantu",
    desc: "Halaman landing page produk sinematik yang dirancang dengan pendekatan visual elegan dan interaksi murni berbasis CSS serta JavaScript standar.",
    overview: "Si Bantu hadir sebagai solusi berbasis teknologi untuk memperkuat solidaritas sosial di Indonesia. Kami menyediakan wadah yang aman dan transparan bagi individu maupun komunitas yang membutuhkan bantuan agar dapat terhubung secara langsung dengan sumber daya, donatur, serta relawan yang tepat. Melalui ekosistem yang terintegrasi, Si Bantu tidak hanya berfokus pada penyaluran bantuan jangka pendek, tetapi juga mendorong terciptanya gerakan kepedulian sosial yang berkelanjutan, merata, dan berdampak luas bagi masyarakat di seluruh pelosok nusantara.",
    year: "2024", role: "FRONT-END, BACK-END",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Live site", href: "https://example.com" },
      { label: "Source", href: "https://github.com/EvilAekt/website_sibantu" },
    ],
  },
  {
    id: "Brand Lustreco",
    img: "assets/img/project-2.png",
    gallery: ["assets/img/project-2.png", "assets/img/project-2-login.png", "assets/img/project-2-shop.png"],
    title: "Lustreco",
    desc: "Lustreco adalah platform e-commerce modern berbasis web yang berfokus pada penjualan produk fesyen pria dan streetwear (seperti hoodie, t-shirt, dan pants). Website ini dirancang dengan gaya minimalis, elegan, dan user-friendly.",
    overview: "Lustreco adalah proyek pengembangan situs web e-commerce fashion yang dirancang untuk memberikan pengalaman berbelanja online yang mulus dan bergaya bagi konsumen muda. Mengusung estetika desain minimalis dengan dominasi warna monokrom, platform ini memudahkan pengguna dalam menjelajahi produk streetwear, melakukan filter pencarian berdasarkan kategori, serta mengelola akun dan transaksi secara mandiri.",
    year: "2025", role: "BACK-END, FRONT-END",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Live site", href: "https://lustreco.gamer.gd" },
      { label: "Source", href: "https://github.com/mdvckr/Lustreco_" },
    ],
  },
  {
    id: "Design Aplikasi Bank Sampah",
    img: "assets/img/project-3.png",
    gallery: ["assets/img/project-3.png"],
    title: "Design Aplikasi Bank Sampah",
    desc: "Desain landing page web yang interaktif dan ramah lingkungan untuk mempromosikan aplikasi seluler Bank Sampah.",
    overview: "Bank Sampah Landing Page adalah halaman promosi aplikasi yang dirancang untuk memperkenalkan pengelolaan sampah digital. Mengusung skema warna gradasi hijau yang segar, situs ini bertujuan untuk mengedukasi dan mengajak masyarakat mengelola sampah rumah tangga dengan mudah, mengubahnya menjadi rupiah dan poin, serta berpartisipasi langsung dalam menjaga kelestarian lingkungan di Indonesia.",
    year: "2024", role: "UI/UX DESIGNER",
    stack: ["Figma"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Mockup", href: "https://www.figma.com/design/VOI3sTDqKAo9iWuC3IXYOj/Bank-Sampah?node-id=1-2&t=OFeLN7Tprs51OuKh-1" }
    ],
  },
  {
    id: "Design Website Burger",
    img: "assets/img/project-4.png",
    gallery: ["assets/img/project-4.png", "assets/img/project-4-burger.png", "assets/img/project-4-about.png"],
    title: "Design Website Burger",
    desc: "Desain landing page web untuk restoran burger dengan estetika modern dan user-friendly.",
    overview: "Landing page interaktif untuk restoran burger yang menampilkan menu lengkap, promosi spesial, dan fitur pemesanan online.",
    year: "2024", role: "UI/UX DESIGNER",
    stack: ["Figma"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Mockup", href: "https://www.figma.com/design/ETOF3NHM9TnIFZ0IuJ6abo/24.02.1155?node-id=0-1&t=TZAvPSDfGfFHesLR-1" }
    ],
  },
  {
    id: "Pengaduan Masyarakat",
    img: "assets/img/project-5.png",
    gallery: ["assets/img/project-5.png", "assets/img/project-5-login.png", "assets/img/project-5-dashboard.png"],
    title: "Pengaduan Masyarakat Sumberarum Berbasis Web",
    desc: "E-Lapor Sumberarum adalah platform digital layanan pengaduan masyarakat resmi untuk tingkat Kalurahan Sumberarum. Website ini dirancang untuk menjembatani komunikasi antara warga dan perangkat kelurahan secara transparan, cepat, dan terstruktur.",
    overview: "E-Lapor Sumberarum adalah proyek pengembangan sistem layanan pengaduan warga berbasis web yang bertujuan untuk meningkatkan transparansi dan kecepatan pelayanan publik di tingkat kelurahan. Sistem ini dilengkapi dengan portal informasi publik, alur pelaporan yang mudah, halaman autentikasi warga dan admin, serta dasbor manajemen interaktif untuk memantau status penanganan masalah secara real-time.",
    year: "2026", role: "BACK-END & FRONT-END",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind", "CSS"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Live site", href: "https://example.com" },
      { label: "Source", href: "https://github.com/mdvckr/sumberarum" },
    ],
  },
  {
    id: "Website Hot Wheels",
    img: "assets/img/project-6.png",
    gallery: ["assets/img/project-6.png", "assets/img/project-6-landing.png"],
    title: "Website Hot Wheels",
    desc: "Sebuah antarmuka frontend e-commerce bertema retro-pixel dengan estetika gelap (dark mode) yang dirancang khusus untuk para kolektor mainan diecast Hot Wheels.",
    overview: "Hot Wheels Collector Store adalah proyek pengembangan antarmuka web e-commerce interaktif yang berfokus pada komunitas kolektor mainan diecast. Menggunakan gaya visual bertema pixel-art dengan palet warna gelap yang maskulin dan aksen merah-kuning, platform ini menghadirkan pengalaman jelajah (browsing) yang imersif untuk produk-produk mobil langka, penjelajahan kategori produk, serta informasi keunggulan layanan toko.",
    year: "2024", role: "DESIGN & FRONT-END",
    stack: ["Laravel", "PHP", "Tailwind"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Source", href: "https://github.com/mdvckr/Hot-Wheels" },
    ],
  },
  {
    id: "Aplikasi TrifHub",
    img: "assets/img/project-7.png",
    gallery: ["assets/img/project-7.png"],
    title: "Aplikasi TrifHub",
    desc: "Platform digital yang mempertemukan pembeli dan penjual untuk melakukan transaksi jual-beli barang bekas layak pakai (pre-loved / thrift) secara mudah, aman, dan efisien.",
    overview: "ThriftHub adalah aplikasi berbasis mobile yang dikembangkan untuk memfasilitasi tren fashion berkelanjutan (sustainable fashion) melalui jual-beli barang thrift. Aplikasi ini dirancang dengan antarmuka yang ramah pengguna (user-friendly) dan navigasi yang intuitif untuk memberikan pengalaman berbelanja serta berbisnis daring yang optimal.",
    year: "2024", role: "DESIGN, BACK-END & FRONT-END",
    stack: ["Flutter", "Dart", "Firebase", "Figma", "PostgreSQL"],
    links: [
      { label: "Lihat Selengkapnya", href: "#", isModal: true },
      { label: "Source", href: "https://github.com/mdvckr/TrifHub" },
    ],
  },
];

/* ═══════════════════════════════════════════════
   CONTACT DATA
═══════════════════════════════════════════════ */
const contactItems = [
  { icon: 'mail', label: 'Email', text: 'riskek038@gmail.com', href: 'mailto:riskek038@gmail.com' },
  { icon: 'phone', label: 'WhatsApp', text: '+62 831-9728-6745', href: 'https://wa.me/6283197286745' },
  { icon: 'inst', label: 'Instagram', text: '@wndfck_', href: 'https://instagram.com/wndfck_' },
  { icon: 'code', label: 'GitHub', text: 'github.com/mdvckr', href: 'https://github.com/mdvckr' },
  { icon: 'pin', label: 'Location', text: 'Sleman, Yogyakarta', href: null },
];

const icons = {
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 6 10-6"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  inst: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  code: '<path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
};

function svgIcon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name] || ''}</svg>`;
}

/* ═══════════════════════════════════════════════
   PRELOADER — GSAP Timeline
═══════════════════════════════════════════════ */
function initPreloader() {
  const preloader = document.querySelector('.preloader');
  const bar = document.querySelector('.preloader-bar');
  const pct = document.querySelector('.preloader-percent');

  if (!preloader || !bar || typeof gsap === 'undefined') return;

  let progress = { val: 0 };
  const tl = gsap.timeline();

  // Animate the loading bar counter
  tl.to(progress, {
    val: 100,
    duration: 2.2,
    ease: 'power2.out',
    onUpdate() {
      const v = Math.round(progress.val);
      bar.style.width = v + '%';
      if (pct) pct.textContent = v + '%';
    },
    onComplete() {
      // After bar fills → fade out preloader
      gsap.to(preloader, {
        opacity: 0,
        scale: 0.94,
        duration: 0.8,
        ease: 'power3.in',
        onComplete() {
          preloader.style.display = 'none';
          // Trigger hero reveal
          revealHero();
        }
      });
    }
  });
}

/* ═══════════════════════════════════════════════
   HERO REVEAL — GSAP Timeline
═══════════════════════════════════════════════ */
function revealHero() {
  if (typeof gsap === 'undefined') {
    initScroll();
    return;
  }

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete: () => {
      gsap.set('.hero-eyebrow, .hero-line, .hero-sub, .hero-cta, .scroll-indicator', { clearProps: 'opacity,transform,filter' });
      // Btn-hire pulse glow after reveal completes
      gsap.to('.btn-hire', {
        boxShadow: '0 0 50px -8px rgba(0,240,255,0.7)',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });
    }
  });

  tl.fromTo('.hero-eyebrow', { opacity: 0, y: 24, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 })
    .fromTo('.hero-line', { opacity: 0, y: 60, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, stagger: 0.14 }, '-=0.4')
    .fromTo('.hero-sub', { opacity: 0, y: 32, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 }, '-=0.6')
    .fromTo('.hero-cta', { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, '-=0.5')
    .fromTo('.hero-spline', { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 1.6, ease: 'power2.out' }, '-=1.2')
    .fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 0.38, duration: 0.6 }, '-=0.3')
    .call(() => { initScroll(); });

  // Floating orbs perpetual animation
  gsap.to('.glow-orb', {
    y: -22,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'power1.inOut',
    stagger: 0.7,
  });
}

/* ═══════════════════════════════════════════════
   RENDER PROJECTS
═══════════════════════════════════════════════ */
function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects.map((p, i) => {
    const gallery = p.gallery.map(g => g.startsWith('/') ? g.slice(1) : g);
    const safeId = p.id.replace(/'/g, "\\'");
    return `
      <article class="project-card" data-id="${p.id}">
        <div class="project-img-wrap" onclick="if(!event.target.closest('.slider-arrow,.slide-dots')) openProjectModal('${safeId}')">
          <div class="project-img-slider" data-current-slide="0">
            <div class="project-slides">
              ${gallery.map((g, si) => `
                <img src="${g}" alt="${p.title} ${si + 1}" class="project-slide-img ${si === 0 ? 'active' : ''}" loading="lazy"/>
              `).join('')}
            </div>
            ${gallery.length > 1 ? `
              <button class="slider-arrow prev-slide-btn" onclick="changeSlide(event,-1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button class="slider-arrow next-slide-btn" onclick="changeSlide(event,1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
              </button>
              <div class="slide-dots">
                ${gallery.map((_, di) => `<span class="slide-dot ${di === 0 ? 'active' : ''}" onclick="setSlide(event,${di})"></span>`).join('')}
              </div>
            ` : ''}
          </div>
          <div class="project-img-overlay"></div>
        </div>
        <div class="project-info">
          <div class="project-text-content">
            <h3 class="project-title" onclick="openProjectModal('${safeId}')">${p.title}</h3>
            <p class="project-desc">${p.desc}</p>
            <button class="read-more-inline-btn" onclick="toggleReadMore(event, this)">Lihat Selengkapnya &rarr;</button>
          </div>
          <div class="project-tags">
            ${p.stack.map(t => `<span class="project-tag-pill">${t}</span>`).join('')}
          </div>
          <div class="project-actions-row">
            <button class="project-action-btn primary-case-btn" onclick="openProjectModal('${safeId}')">
              <span>View case</span>
              <svg class="project-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
              </svg>
            </button>
            ${p.links.filter(l => !l.isModal).map(l => `
              <a href="${l.href}" target="_blank" rel="noopener" class="project-action-btn">
                <span>${l.label}</span>
                <svg class="project-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
            `).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  // 3D Tilt
  grid.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (e.target.closest('.slider-arrow,.slide-dots')) { card.style.transform = ''; return; }
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
}

/* ═══════════════════════════════════════════════
   PROJECT READ MORE & MODAL FUNCTIONS
═══════════════════════════════════════════════ */
window.toggleReadMore = function (e, btn) {
  e.stopPropagation();
  const textContent = btn.closest('.project-text-content');
  if (!textContent) return;
  const desc = textContent.querySelector('.project-desc');
  if (!desc) return;

  desc.classList.toggle('expanded');
  if (desc.classList.contains('expanded')) {
    btn.innerHTML = 'Sembunyikan &uarr;';
  } else {
    btn.innerHTML = 'Lihat Selengkapnya &rarr;';
  }
};

window.openLightbox = function (src) {
  const lb = document.getElementById('imageLightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = src;
  lb.classList.add('active');
};

window.closeLightbox = function () {
  const lb = document.getElementById('imageLightbox');
  if (lb) lb.classList.remove('active');
};

// Close lightbox on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeProjectModal();
  }
});

window.openProjectModal = function (id) {
  const p = projects.find(item => item.id === id);
  if (!p) return;

  const modal = document.getElementById('projectModal');
  const body = document.getElementById('modalBody');
  const headerTitle = document.getElementById('detailHeaderTitle');
  if (!modal || !body) return;

  if (headerTitle) headerTitle.textContent = p.title;

  const gallery = p.gallery.map(g => g.startsWith('/') ? g.slice(1) : g);

  body.innerHTML = `
    <!-- Detail Page Hero / Top Gallery Slider -->
    <div class="detail-hero-wrap">
      <div class="detail-zoom-hint">🔍 Klik gambar untuk layar penuh</div>
      <div class="project-img-slider modal-slider" data-current-slide="0">
        <div class="project-slides">
          ${gallery.map((g, si) => `
            <img src="${g}" alt="${p.title} ${si + 1}" class="project-slide-img ${si === 0 ? 'active' : ''}" onclick="openLightbox('${g}')" />
          `).join('')}
        </div>
        ${gallery.length > 1 ? `
          <button class="slider-arrow prev-slide-btn" onclick="changeSlide(event,-1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button class="slider-arrow next-slide-btn" onclick="changeSlide(event,1)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <div class="slide-dots">
            ${gallery.map((_, di) => `<span class="slide-dot ${di === 0 ? 'active' : ''}" onclick="setSlide(event,${di})"></span>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>

    <!-- Full Content Container -->
    <div class="detail-content-container">
      <div class="detail-meta-bar">
        <div class="detail-meta-item">
          <span class="detail-meta-label">ROLE</span>
          <span class="detail-meta-val">${p.role || 'FRONT-END, BACK-END'}</span>
        </div>
        <div class="detail-meta-item">
          <span class="detail-meta-label">YEAR</span>
          <span class="detail-meta-val">${p.year || '2024'}</span>
        </div>
        <div class="detail-meta-item">
          <span class="detail-meta-label">TECH STACK</span>
          <div class="project-tags">
            ${p.stack.map(t => `<span class="project-tag-pill">${t}</span>`).join('')}
          </div>
        </div>
      </div>

      <h1 class="detail-project-title">${p.title}</h1>
      
      <div class="detail-overview-card">
        <h3 class="detail-section-subtitle">Deskripsi & Overview Lengkap</h3>
        <p style="margin-bottom: 12px; font-weight: 500; color: rgba(255,255,255,0.9);">${p.desc}</p>
        ${p.overview && p.overview !== p.desc ? `<p style="line-height: 1.8; color: rgba(255,255,255,0.75);">${p.overview}</p>` : ''}
      </div>

      <!-- Action Buttons -->
      <div class="detail-actions-row">
        ${p.links.filter(l => !l.isModal).map(l => `
          <a href="${l.href}" target="_blank" rel="noopener" class="project-action-btn ${l.label.toLowerCase().includes('live') ? 'primary-case-btn' : ''}">
            <span>${l.label}</span>
            <svg class="project-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        `).join('')}
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  if (window._locoScroll) window._locoScroll.stop();
  const modalGallery = body.querySelector('.detail-hero-wrap');
  if (modalGallery) enableSliderSwipe(modalGallery);
};

window.closeProjectModal = function () {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (window._locoScroll) window._locoScroll.start();
  }
};

// Close modal on Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProjectModal();
});

/* ═══════════════════════════════════════════════
   SLIDER CONTROLS
═══════════════════════════════════════════════ */
window.changeSlide = function (e, dir) {
  e.stopPropagation();
  const slider = e.currentTarget.closest('.project-img-slider');
  const slides = slider.querySelectorAll('.project-slide-img');
  const dots = slider.querySelectorAll('.slide-dot');
  let cur = parseInt(slider.getAttribute('data-current-slide') || '0');
  slides[cur].classList.remove('active');
  if (dots[cur]) dots[cur].classList.remove('active');
  cur = (cur + dir + slides.length) % slides.length;
  slides[cur].classList.add('active');
  if (dots[cur]) dots[cur].classList.add('active');
  slider.setAttribute('data-current-slide', cur);
};

window.setSlide = function (e, idx) {
  e.stopPropagation();
  const slider = e.currentTarget.closest('.project-img-slider');
  const slides = slider.querySelectorAll('.project-slide-img');
  const dots = slider.querySelectorAll('.slide-dot');
  let cur = parseInt(slider.getAttribute('data-current-slide') || '0');
  slides[cur].classList.remove('active');
  if (dots[cur]) dots[cur].classList.remove('active');
  slides[idx].classList.add('active');
  if (dots[idx]) dots[idx].classList.add('active');
  slider.setAttribute('data-current-slide', idx);
};

// Add touch swipe and mouse drag functionality to sliders
function enableSliderSwipe(container) {
  let startX = 0;
  let isDragging = false;

  container.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  container.addEventListener('touchend', e => {
    if (!isDragging) return;
    isDragging = false;
    const diffX = e.changedTouches[0].clientX - startX;
    if (Math.abs(diffX) > 40) {
      const slider = container.querySelector('.project-img-slider') || container;
      const fakeEvent = { stopPropagation: () => { }, currentTarget: slider };
      if (diffX < 0) {
        window.changeSlide(fakeEvent, 1);
      } else {
        window.changeSlide(fakeEvent, -1);
      }
    }
  }, { passive: true });
}

/* ═══════════════════════════════════════════════
   RENDER CONTACT ITEMS
═══════════════════════════════════════════════ */
function renderContact() {
  const container = document.getElementById('contactList');
  if (!container) return;
  container.innerHTML = contactItems.map((item, i) => {
    const inner = `
      <div class="contact-icon">${svgIcon(item.icon)}</div>
      <div>
        <p style="font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.3);margin-bottom:2px">${item.label}</p>
        <span class="contact-text">${item.text}</span>
      </div>`;
    return item.href
      ? `<a href="${item.href}" target="_blank" rel="noopener" class="contact-row" style="text-decoration:none;transition-delay:${i * .08}s">${inner}</a>`
      : `<div class="contact-row" style="transition-delay:${i * .08}s">${inner}</div>`;
  }).join('');
}

/* ═══════════════════════════════════════════════
   LOCOMOTIVE SCROLL + GSAP ScrollTrigger PROXY
═══════════════════════════════════════════════ */
function initScroll() {
  if (typeof LocomotiveScroll === 'undefined' || typeof ScrollTrigger === 'undefined') {
    setupFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector('#js-scroll'),
    smooth: true,
    multiplier: 0.9,
    class: 'is-inview',
  });

  // Sync locomotive scroll with ScrollTrigger
  locoScroll.on('scroll', ScrollTrigger.update);

  ScrollTrigger.scrollerProxy('#js-scroll', {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, { duration: 0, disableLerp: true })
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    pinType: document.querySelector('#js-scroll').style.transform ? 'transform' : 'fixed',
  });

  ScrollTrigger.addEventListener('refresh', () => locoScroll.update());
  ScrollTrigger.refresh();

  // Scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    locoScroll.on('scroll', ({ scroll, limit }) => {
      const pct = (scroll.y / limit.y) * 100;
      progressBar.style.width = pct + '%';
    });
  }

  // Nav active, scrolled, and hide-on-scroll
  const nav = document.getElementById('mainNav');
  const navLinks = nav ? nav.querySelectorAll('.nav-link') : [];
  let lastScrollY = 0;
  locoScroll.on('scroll', ({ scroll }) => {
    if (!nav) return;
    nav.classList.toggle('scrolled', scroll.y > 60);
    const isScrollingDown = scroll.y > lastScrollY && scroll.y > 80;
    const isScrollingUp = scroll.y < lastScrollY;
    nav.classList.toggle('hidden', isScrollingDown);
    if (isScrollingUp) nav.classList.remove('hidden');
    lastScrollY = scroll.y;
  });

  // Scroll-triggered stagger animations
  const aboutLeft = document.querySelector('.about-left');
  if (aboutLeft) {
    gsap.from('.about-left', {
      x: -60, opacity: 0, filter: 'blur(10px)', duration: 1,
      scrollTrigger: {
        trigger: '.about-section',
        scroller: '#js-scroll',
        start: 'top 75%',
        toggleActions: 'play none none none',
      }
    });
  }

  gsap.from('.about-right', {
    x: 60, opacity: 0, filter: 'blur(10px)', duration: 1,
    scrollTrigger: {
      trigger: '.about-section',
      scroller: '#js-scroll',
      start: 'top 75%',
      toggleActions: 'play none none none',
    }
  });

  // Tech cards stagger
  gsap.from('.tech-card', {
    y: 30, opacity: 0, scale: 0.9,
    duration: 0.6, stagger: 0.07,
    scrollTrigger: {
      trigger: '.tech-grid',
      scroller: '#js-scroll',
      start: 'top 80%',
    }
  });

  // Project cards stagger
  gsap.from('.project-card', {
    y: 60, opacity: 0, scale: 0.95,
    duration: 0.8, stagger: 0.12,
    scrollTrigger: {
      trigger: '#projects',
      scroller: '#js-scroll',
      start: 'top 70%',
    }
  });

  // Contact left section animation
  gsap.from('.contact-left', {
    x: -50, opacity: 0, filter: 'blur(8px)',
    duration: 0.9,
    clearProps: 'all',
    scrollTrigger: {
      trigger: '.contact',
      scroller: '#js-scroll',
      start: 'top 95%',
    }
  });

  // Contact form fade in
  gsap.from('.contact-form', {
    x: 50, opacity: 0, filter: 'blur(8px)',
    duration: 0.9,
    clearProps: 'all',
    scrollTrigger: {
      trigger: '.contact',
      scroller: '#js-scroll',
      start: 'top 95%',
    }
  });

  // Footer slide up
  gsap.from('.footer-content', {
    y: 50, opacity: 0, filter: 'blur(8px)', duration: 1,
    clearProps: 'all',
    scrollTrigger: {
      trigger: '.footer',
      scroller: '#js-scroll',
      start: 'top 98%',
    }
  });

  window._locoScroll = locoScroll;

  // Recalculate heights once images and dynamic content are loaded
  setTimeout(() => {
    locoScroll.update();
    ScrollTrigger.refresh();
  }, 500);
  setTimeout(() => {
    locoScroll.update();
    ScrollTrigger.refresh();
  }, 1500);
}

/* ═══════════════════════════════════════════════
   FALLBACK: IntersectionObserver (no Locomotive)
═══════════════════════════════════════════════ */
function setupFallback() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.project-card, .tech-card, .contact-row, .profile-card-mini, .reveal-item').forEach(el => observer.observe(el));

  const nav = document.getElementById('mainNav');
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
    if (progressBar) {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      progressBar.style.width = pct + '%';
    }
  }, { passive: true });
}

/* ═══════════════════════════════════════════════
   CURSOR
═══════════════════════════════════════════════ */
function setupCursor() {
  const glow = document.getElementById('cursor-glow');
  const dot = document.getElementById('cursor-dot');
  if (!glow || !dot) return;

  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let gx = mx, gy = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
  });

  (function loop() {
    gx += (mx - gx) * 0.06;
    gy += (my - gy) * 0.06;
    glow.style.transform = `translate(calc(${gx}px - 50%), calc(${gy}px - 50%))`;
    requestAnimationFrame(loop);
  })();
}

/* ═══════════════════════════════════════════════
   SMOOTH SCROLL (anchor links)
═══════════════════════════════════════════════ */
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      if (window._locoScroll) {
        window._locoScroll.scrollTo(target, { offset: -80 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      // Close tray if open
      document.querySelector('.nav-tray')?.classList.remove('open');
      document.querySelector('.menu-toggle')?.classList.remove('open');
    });
  });
}

/* ═══════════════════════════════════════════════
   NAV: Hamburger Toggle
═══════════════════════════════════════════════ */
function setupHamburger() {
  const toggle = document.querySelector('.menu-toggle');
  const tray = document.querySelector('.nav-tray');
  if (!toggle || !tray) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    tray.classList.toggle('open');
  });

  // Close on tray link click
  tray.querySelectorAll('.tray-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      tray.classList.remove('open');
    });
  });
}

/* ═══════════════════════════════════════════════
   MAGNETIC BUTTONS
═══════════════════════════════════════════════ */
function setupMagnetic() {
  document.querySelectorAll('.magnetic-btn, .nav-btn-hire, .btn-hire').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

/* ═══════════════════════════════════════════════
   CONTACT FORM — Submit Animation
═══════════════════════════════════════════════ */
function setupContactForm() {
  const form = document.getElementById('contactForm');
  const btn = form?.querySelector('.submit-btn');
  if (!form || !btn) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const span = btn.querySelector('span');
    const orig = span ? span.textContent : 'Send Message';

    if (typeof gsap !== 'undefined') {
      gsap.timeline()
        .to(btn, { scale: 0.94, duration: 0.12 })
        .to(btn, { scale: 1.06, duration: 0.18, ease: 'back.out(3)' })
        .to(btn, { scale: 1, duration: 0.2 });
    }

    if (span) span.textContent = 'Sending...';
    btn.disabled = true;

    try {
      const formData = new FormData(form);
      const res = await fetch('https://formsubmit.co/ajax/riskek038@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (res.ok) {
        if (span) span.textContent = 'Sent! ✓';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        form.reset();
      } else {
        if (span) span.textContent = 'Error! Try again';
        btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
      }
    } catch (err) {
      if (span) span.textContent = 'Error! Try again';
      btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
    }

    setTimeout(() => {
      if (span) span.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 3500);
  });
}

/* ═══════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  renderContact();
  setupCursor();
  setupSmoothScroll();
  setupHamburger();
  setupMagnetic();
  setupContactForm();

  // Preloader runs first; revealHero() & initScroll() are called inside it
  initPreloader();
});