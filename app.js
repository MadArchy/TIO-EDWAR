const WA_NUMBER = '573134969614'; // Configura el número oficial con código de país (solo dígitos), sin + ni espacios.
const whatsappReady = /^[1-9]\d{7,14}$/.test(WA_NUMBER);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
const revealEls = [...document.querySelectorAll('.reveal')];
if ('IntersectionObserver' in window && !reduce) {
 const observer = new IntersectionObserver(entries => entries.forEach(e => {if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}), {threshold:.12});
 revealEls.forEach(el => observer.observe(el));
} else revealEls.forEach(el=>el.classList.add('visible'));
const hero = document.querySelector('.hero');
if (!reduce && matchMedia('(pointer:fine)').matches) {
 hero.addEventListener('pointermove',e=>{const box=hero.getBoundingClientRect();const px=(e.clientX-box.left)/box.width;const py=(e.clientY-box.top)/box.height;hero.style.setProperty('--hx',(px*100).toFixed(1)+'%');hero.style.setProperty('--hy',(py*100).toFixed(1)+'%');hero.style.setProperty('--hero-x',((px-0.5)*18)+'px');hero.style.setProperty('--hero-y',((py-0.5)*12)+'px')});
 hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--hero-x','0px');hero.style.setProperty('--hero-y','0px');hero.style.setProperty('--hx','26%');hero.style.setProperty('--hy','46%')});
}
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{let opened=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(opened));menu.setAttribute('aria-label',opened?'Cerrar menú':'Abrir menú')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú')}));
const dialog=document.querySelector('#request'),form=document.querySelector('#request-form'),result=document.querySelector('#result'),message=document.querySelector('#message'),feedback=document.querySelector('#feedback');
let trigger;
if (whatsappReady) document.querySelector('.form-note').textContent='Revisa el mensaje y abre WhatsApp para enviarlo al número oficial.';
function showForm(){result.hidden=true;form.hidden=false;feedback.textContent=''}
document.querySelectorAll('[data-request]').forEach(btn=>btn.addEventListener('click',()=>{trigger=btn;showForm();if(btn.dataset.service)form.elements.service.value=btn.dataset.service;dialog.showModal();form.elements.name.focus()}));
dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>trigger?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close()}});
form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);message.value='Hola, Digital Inverter. Quiero solicitar un servicio técnico.\n\nNombre: '+data.get('name').trim()+'\nServicio: '+data.get('service')+'\nMarca/modelo: '+(data.get('model').trim()||'Por confirmar')+'\nFalla: '+data.get('problem').trim();form.hidden=true;result.hidden=false;message.focus();if(whatsappReady){const link=document.createElement('a');link.className='btn';link.target='_blank';link.rel='noopener';link.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(message.value);link.textContent='Abrir WhatsApp';result.querySelector('.wa-link')?.remove();link.classList.add('wa-link');result.prepend(link)}});
document.querySelector('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);feedback.textContent='Solicitud copiada. No se ha enviado todavía.'}catch{message.focus();message.select();try{if(document.execCommand('copy')){feedback.textContent='Solicitud copiada. No se ha enviado todavía.';return}}catch{}feedback.textContent='Selecciona y copia manualmente el mensaje.'}});
document.querySelector('#edit').addEventListener('click',()=>{showForm();form.elements.name.focus()});

// Scroll progress bar, header state, and dynamic social dock (centered -> right on scroll)
const headerEl = document.querySelector('.header');
const socialDock = document.querySelector('#social-dock');
function onScrollUI() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  document.documentElement.style.setProperty('--scroll', progress.toFixed(4));
  headerEl?.classList.toggle('scrolled', window.scrollY > 30);
  socialDock?.classList.toggle('docked', window.scrollY > 140);
}
window.addEventListener('scroll', onScrollUI, { passive: true });
window.addEventListener('resize', onScrollUI, { passive: true });
onScrollUI();

// Lightweight Reels video modal (loads MP4/WebM only when clicked)
const reelModal = document.querySelector('#reel-modal');
const reelStage = document.querySelector('#reel-stage');
const reelTitle = document.querySelector('#reel-modal-title');
const reelCta = document.querySelector('#reel-cta');
let reelTrigger;
function closeReel() {
  const vid = reelStage?.querySelector('video');
  if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); }
  if (reelStage) reelStage.innerHTML = '';
  reelModal?.close();
}
document.querySelectorAll('[data-reel]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!reelModal || !reelStage) return;
    reelTrigger = btn;
    const id = btn.dataset.reel;
    reelTitle.textContent = btn.dataset.title || 'Trabajo real';
    reelStage.innerHTML = `<video controls autoplay playsinline preload="metadata" poster="assets/videos/${id}.webp"><source src="assets/videos/${id}.mp4" type="video/mp4"><source src="assets/videos/${id}.webm" type="video/webm">Tu navegador no soporta video HTML5.</video>`;
    reelModal.showModal();
  });
});
reelModal?.querySelector('.close')?.addEventListener('click', closeReel);
reelModal?.addEventListener('close', () => {
  const vid = reelStage?.querySelector('video');
  if (vid) { vid.pause(); }
  if (reelStage) reelStage.innerHTML = '';
  reelTrigger?.focus();
});
reelModal?.addEventListener('click', e => {
  if (e.target === reelModal) {
    const r = reelModal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeReel();
  }
});
reelCta?.addEventListener('click', () => {
  const title = reelTitle?.textContent || '';
  closeReel();
  showForm();
  form.elements.problem.value = title ? `Vi el video "${title}" y necesito un servicio similar.` : '';
  dialog.showModal();
  form.elements.name.focus();
});

// Cinematic 3-depth frost bokeh & light motes in Hero (GPU-light, pauses off-screen & honors reduced motion)
const frostCanvas = document.querySelector('#frost-canvas');
if (frostCanvas && !reduce) {
  const ctx = frostCanvas.getContext('2d');
  let particles = [], rafId = 0, heroVisible = true, tick = 0;
  function resizeFrost() {
    const rect = frostCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    frostCanvas.width = Math.max(1, Math.floor(rect.width * dpr));
    frostCanvas.height = Math.max(1, Math.floor(rect.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = rect.width < 650 ? 22 : 42;
    particles = Array.from({ length: count }, (_, idx) => {
      const bokeh = idx < Math.floor(count * 0.28);
      return {
        x: Math.random() * rect.width * (bokeh ? 0.65 : 1),
        y: Math.random() * rect.height,
        r: bokeh ? (5 + Math.random() * 11) : (1.1 + Math.random() * 2.4),
        vx: (Math.random() - 0.5) * (bokeh ? 0.18 : 0.32),
        vy: -(bokeh ? 0.12 : 0.22) - Math.random() * 0.38,
        a: bokeh ? (0.08 + Math.random() * 0.14) : (0.28 + Math.random() * 0.45),
        phase: Math.random() * Math.PI * 2,
        bokeh
      };
    });
  }
  function drawFrost() {
    if (!heroVisible) { rafId = 0; return; }
    tick += 0.015;
    const w = frostCanvas.clientWidth, h = frostCanvas.clientHeight;
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx + Math.sin(tick + p.phase) * 0.18;
      p.y += p.vy;
      if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w * (p.bokeh ? 0.68 : 1); }
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;
      const pulse = p.a * (0.72 + 0.28 * Math.sin(tick * 1.6 + p.phase));
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * (p.bokeh ? 2.4 : 2.2));
      grad.addColorStop(0, `rgba(215, 248, 255, ${pulse})`);
      grad.addColorStop(0.45, `rgba(50, 215, 251, ${pulse * 0.65})`);
      grad.addColorStop(1, 'rgba(50, 215, 251, 0)');
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }
    rafId = requestAnimationFrame(drawFrost);
  }
  resizeFrost();
  window.addEventListener('resize', resizeFrost, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      heroVisible = entries[0]?.isIntersecting ?? true;
      if (heroVisible && !rafId) drawFrost();
    }, { threshold: 0.05 }).observe(hero);
  }
  drawFrost();
}

// Cinematic scroll parallax + 3D card tilt & specular spotlight (desktop fine pointer)
if (!reduce) {
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (hero && sy < window.innerHeight * 1.2) {
      hero.style.setProperty('--hero-scroll', (sy * 0.12).toFixed(1) + 'px');
    }
  }, { passive: true });
}
if (!reduce && matchMedia('(pointer:fine)').matches) {
  document.querySelectorAll('.service, .reel-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      const rx = ((0.5 - py) * 7).toFixed(2);
      const ry = ((px - 0.5) * 7).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}
