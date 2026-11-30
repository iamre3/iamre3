/* =========================================================
   RE3 // SITE INTERACTIONS
   ========================================================= */

const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

/* ---------- Shared header / footer ---------- */
const NAV_ITEMS = [
  { page: 'index.html',     label: 'Home',     href: '/iamre3/index.html' },
  { page: 'projects.html',  label: 'Projects', href: '/iamre3/projects.html' },
  { page: 'blog.html',      label: 'Blog',     href: '/iamre3/blog.html' },
  { page: 'about.html',     label: 'About',    href: '/iamre3/about.html' },
  { page: 'contact.html',   label: 'Contact',  href: '/iamre3/contact.html' }
];

// Posts live in /posts/ and share the blog nav state
const ACTIVE_PAGE = location.pathname.indexOf('/posts/') !== -1 ? 'blog.html' : PAGE;

const headerHTML = `
<header class="site-header" id="header">
  <div class="header-inner">
    <a href="/iamre3/index.html" class="logo">RE<b>3</b></a>
    <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
    <nav class="nav" id="nav">
      ${NAV_ITEMS.map(i => `<a href="${i.href}" class="${ACTIVE_PAGE === i.page ? 'active' : ''}" data-page="${i.page}">${i.label}</a>`).join('')}
      <a href="https://github.com/iamre3" target="_blank" rel="noopener" class="nav-cta">GitHub ↗</a>
    </nav>
  </div>
</header>`;

const footerHTML = `
<footer class="site-footer">
  <div class="container footer-inner">
    <p>© ${new Date().getFullYear()} RE3 — BUILT IN THE TERMINAL, SHIPPED TO THE CLOUD.</p>
    <div class="footer-links">
      <a href="/iamre3/index.html">HOME</a>
      <a href="/iamre3/projects.html">PROJECTS</a>
      <a href="/iamre3/blog.html">BLOG</a>
      <a href="/iamre3/feed.xml">RSS</a>
      <a href="https://github.com/iamre3" target="_blank" rel="noopener">GITHUB</a>
    </div>
    <p class="footer-status"><span class="pulse-dot" style="display:inline-block;width:6px;height:6px;margin-right:7px"></span> ALL SYSTEMS ONLINE</p>
  </div>
</footer>`;

const mount = (id, html) => { const el = document.getElementById(id); if (el) el.outerHTML = html; };
mount('site-header', headerHTML);
mount('site-footer', footerHTML);

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

/* ---------- Scroll effects ---------- */
const header = document.getElementById('header');
const progress = document.getElementById('progress');
function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle('scrolled', y > 30);
  if (progress) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Cursor glow ---------- */
const glow = document.getElementById('cursor-glow');
if (glow && window.matchMedia('(hover: hover)').matches) {
  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, { passive: true });
}

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && reveals.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

/* ---------- Stat count-up ---------- */
document.querySelectorAll('.stat-num[data-count]').forEach(el => {
  const target = el.dataset.count;
  if (target === '∞') { el.textContent = '∞'; return; }
  const end = parseInt(target, 10);
  if (isNaN(end)) { el.textContent = target; return; }
  let n = 0;
  const step = () => {
    el.textContent = String(++n);
    if (n < end) setTimeout(step, 90);
  };
  setTimeout(step, 400);
});

/* ---------- Typing effect ---------- */
const typedEl = document.querySelector('.typed');
if (typedEl) {
  const phrases = ['developer', 'builder', 'tinkerer', 'problem solver'];
  let pi = 0, ci = 0, deleting = false;
  function type() {
    const word = phrases[pi];
    if (!deleting) {
      typedEl.textContent = word.slice(0, ++ci);
      if (ci === word.length) { deleting = true; return setTimeout(type, 1900); }
      setTimeout(type, 95);
    } else {
      typedEl.textContent = word.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
      setTimeout(type, 45);
    }
  }
  type();
}

/* ---------- Terminal boot sequence ---------- */
const term = document.getElementById('terminal-output');
if (term) {
  const lines = [
    { t: '<span class="prompt">re3@matrix</span><span class="out">:</span><span class="path">~/portfolio</span><span class="out">$ whoami</span>' },
    { t: '<span class="out">&gt; R33 — builder of things, breaker of assumptions.</span>', d: 260 },
    { t: '<span class="prompt">re3@matrix</span><span class="out">:</span><span class="path">~/portfolio</span><span class="out">$ cat mission.txt</span>', d: 260 },
    { t: '<span class="out">&gt; Ship fast. Learn faster. Leave the code better than I found it.</span>', d: 260 },
    { t: '<span class="prompt">re3@matrix</span><span class="out">:</span><span class="path">~/portfolio</span><span class="out">$ ls projects/</span>', d: 260 },
    { t: '<span class="ok">SONORA</span>  <span class="out">Project-miami</span>  <span class="ok">Ruby-Engine</span>', d: 260 },
    { t: '<span class="out">&gt; 3 projects loaded. 0 blockers.</span>', d: 260 },
    { t: '<span class="prompt">re3@matrix</span><span class="out">:</span><span class="path">~/portfolio</span><span class="out">$ <span class="cursor"></span></span>', d: 260 }
  ];
  let i = 0;
  function nextLine() {
    if (i >= lines.length) return;
    const div = document.createElement('span');
    div.className = 'line';
    div.innerHTML = lines[i].t;
    term.appendChild(div);
    i++;
    if (i < lines.length) setTimeout(nextLine, lines[i].d || 420);
  }
  setTimeout(nextLine, 500);
}

/* ---------- Particle network ---------- */
(function particles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, dots = [], raf;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((w * h) / 26000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.2 + 0.4
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const d of dots) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 229, 255, 0.45)';
      ctx.fill();
    }
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x, dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${(1 - dist / 130) * 0.11})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', () => { cancelAnimationFrame(raf); resize(); draw(); });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { cancelAnimationFrame(raf); draw(); }
  });
})();
