// Portfolio interactions — production build.
// The old localhost FastAPI health probe was removed because it generated a
// browser-console/network error on the public Netlify site.

const filterButtons = document.querySelectorAll(".filters button[data-f]");
const projectCards = document.querySelectorAll(".featured-grid article[data-cat]");

const FEATURED_LIMIT = 8;
const featuredToggle = document.querySelector(".fp-toggle");
let showAllFeatured = false;
let currentFilterButton = null;

function filterProjects(selectedButton) {
  currentFilterButton = selectedButton;
  const selectedCategory = selectedButton.dataset.f;
  filterButtons.forEach((button) => {
    const isActive = button === selectedButton;
    button.classList.toggle("on", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  let matched = 0;
  projectCards.forEach((card) => {
    const categories = (card.dataset.cat || "").trim().split(/\s+/);
    const matches = selectedCategory === "all" || categories.includes(selectedCategory);
    if (matches) matched += 1;
    const overLimit = matches && !showAllFeatured && matched > FEATURED_LIMIT;
    card.style.display = matches && !overLimit ? "" : "none";
  });
  if (featuredToggle) {
    featuredToggle.parentElement.hidden = matched <= FEATURED_LIMIT;
    featuredToggle.setAttribute("aria-expanded", String(showAllFeatured));
    featuredToggle.querySelector("span").textContent = showAllFeatured ? "Show fewer projects" : `Show all ${matched} projects`;
    featuredToggle.classList.toggle("is-open", showAllFeatured);
  }
}

filterButtons.forEach((button) => button.addEventListener("click", () => filterProjects(button)));
if (featuredToggle) featuredToggle.addEventListener("click", () => {
  showAllFeatured = !showAllFeatured;
  if (currentFilterButton) filterProjects(currentFilterButton);
  if (!showAllFeatured) document.getElementById("projects").scrollIntoView({ behavior: "smooth", block: "start" });
});
const initialFilter = document.querySelector(".filters button.on[data-f]") || filterButtons[0];
if (initialFilter) filterProjects(initialFilter);

// Prevent accidental rapid duplicate submissions while keeping native HTML
// validation and Netlify Forms behavior intact.
const contactForm = document.querySelector("form.contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    if (!contactForm.checkValidity()) return;
    const submitButton = contactForm.querySelector(".form-submit");
    if (!submitButton) return;
    if (submitButton.dataset.submitting === "true") {
      event.preventDefault();
      return;
    }
    submitButton.dataset.submitting = "true";
    submitButton.disabled = true;
    submitButton.setAttribute("aria-disabled", "true");
    submitButton.innerHTML = '<i class="fa-regular fa-paper-plane"></i>&nbsp; Sending…';
  });
}

// Lightweight, accessible entrance animations. No animation library or extra requests.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const targets = document.querySelectorAll('.stats, .profile-strip, .projects-section, .featured-grid article, .bottom-grid, .certs-section, .certs-section article, .capstone-featured-heading, .capstone-featured-grid article, .contact > h2, .contact-panel');
  if (!targets.length) return;
  // Start observing before enabling reveal styles to avoid hiding content on unsupported browsers.
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-visible');
        observer.unobserve(entry.target);
      }
    }
  }, {threshold:0.08, rootMargin:'0px 0px 35px 0px'});
  targets.forEach((el, index) => {
    el.classList.add('motion-reveal');
    if (el.matches('.featured-grid article, .capstone-featured-grid article')) el.style.setProperty('--reveal-delay', `${(index % 3) * 75}ms`);
    observer.observe(el);
  });
  document.documentElement.classList.add('motion-ready');
  // Make above-the-fold content immediately visible.
  requestAnimationFrame(() => {
    targets.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('motion-visible');
    });
  });
  reducedMotion.addEventListener?.('change', (event) => {
    if (event.matches) {document.documentElement.classList.remove('motion-ready');observer.disconnect();}
  });
})();

// Decorative particle network. Canvas is capped for battery/performance and is non-interactive.
(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || !('requestAnimationFrame' in window)) return;
  const canvas = document.createElement('canvas');
  canvas.id = 'neon-particles'; canvas.setAttribute('aria-hidden','true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d', {alpha:true});
  if (!ctx) { canvas.remove(); return; }
  let width=0,height=0,points=[],frame=0,raf=0,active=true;
  const small=window.matchMedia('(max-width:700px)');
  function resize(){
    const dpr=Math.min(window.devicePixelRatio||1,1.5);
    width=window.innerWidth;height=window.innerHeight;
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(small.matches?17:43,Math.max(12,Math.floor(width*height/25000)));
    points=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.24,vy:(Math.random()-.5)*.24,r:Math.random()*1.4+.65}));
  }
  function draw(){
    if (!active) return;
    ctx.clearRect(0,0,width,height);
    for(let i=0;i<points.length;i++){
      const p=points[i];p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=i%3===0?'rgba(201,188,163,.65)':'rgba(187,168,129,.65)';ctx.fill();
      if(!small.matches){for(let j=i+1;j<points.length;j++){
        const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
        if(d<130*130){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(172,111,233,${(1-d/(130*130))*.14})`;ctx.lineWidth=.6;ctx.stroke();}
      }}
    }
    raf=requestAnimationFrame(draw);
  }
  resize();draw();
  window.addEventListener('resize',resize,{passive:true});
  document.addEventListener('visibilitychange',()=>{active=!document.hidden;if(active){cancelAnimationFrame(raf);draw()}else cancelAnimationFrame(raf)});
  motion.addEventListener?.('change',e=>{if(e.matches){active=false;cancelAnimationFrame(raf);canvas.remove()}});
})();

// Animated heading accent and pointer-follow glow, limited to hover-capable devices.
(() => {
  document.querySelectorAll('.projects-section h2,.certs-section h2,.capstone-featured-heading h2,.contact h2,.bottom-grid h2').forEach(h=>h.classList.add('neon-heading'));
  if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  document.querySelectorAll('.featured-grid article,.capstone-featured-grid article,.certs-section article').forEach(card=>{
    card.classList.add('neon-lit-card');
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty('--mx',`${e.clientX-r.left}px`);
      card.style.setProperty('--my',`${e.clientY-r.top}px`);
    },{passive:true});
  });
})();

// Highlight the nav link for the section currently in view.
(() => {
  const links = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
  const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!links.length || !targets.length) return;
  let ticking = false;
  function update() {
    ticking = false;
    const line = window.innerHeight * 0.32;
    let current = targets[0];
    targets.forEach((t) => { if (t.getBoundingClientRect().top <= line) current = t; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = targets[targets.length - 1];
    links.forEach((a) => {
      const on = a.getAttribute('href') === '#' + current.id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// Count up the numbers in the stats strip once it scrolls into view.
(() => {
  const nodes = [...document.querySelectorAll('.stats b')].filter((b) => /^\d+/.test(b.textContent.trim()));
  if (!nodes.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = nodes.map((b) => {
    const text = b.textContent.trim();
    const m = text.match(/^(\d+)(.*)$/);
    return { b, target: Number(m[1]), rest: m[2] };
  });
  if (reduce || !('IntersectionObserver' in window)) return;
  items.forEach((it) => { it.b.textContent = '0' + it.rest; });
  const run = () => {
    const start = performance.now(), dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 3);
      items.forEach((it) => { it.b.textContent = Math.round(it.target * e) + it.rest; });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    if (entries.some((en) => en.isIntersecting)) { io.disconnect(); run(); }
  }, { threshold: 0.4 });
  io.observe(document.querySelector('.stats'));
})();

// Light / dark (champagne) theme switch. The choice is remembered in this browser.
(() => {
  const btn = document.querySelector('.theme-toggle');
  const dark = document.getElementById('css-dark');
  const light = document.getElementById('css-light');
  if (!btn || !dark || !light) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  function apply(theme, save) {
    const isLight = theme === 'light';
    light.media = isLight ? 'all' : 'not all';
    dark.media = isLight ? 'not all' : 'all';
    document.documentElement.setAttribute('data-theme', theme);
    if (meta) meta.setAttribute('content', isLight ? '#fbf6f9' : '#1a1220');
    btn.setAttribute('aria-pressed', String(isLight));
    btn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    btn.querySelector('.tt-label').textContent = isLight ? 'Dark' : 'Light';
    if (save) { try { localStorage.setItem('ya-theme', theme); } catch (e) { /* storage blocked: still switches */ } }
  }
  apply(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.classList.add('theme-switching');
    apply(next, true);
    setTimeout(() => document.documentElement.classList.remove('theme-switching'), 350);
  });
})();
