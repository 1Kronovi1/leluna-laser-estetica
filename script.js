/* ============================================================
   Le Luna — script.js
   ============================================================ */
(() => {
  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  const loaderCount = document.getElementById('loader-count');
  const loaderBar = document.getElementById('loader-bar');
  let v = 0;
  const tick = setInterval(() => {
    v += Math.random() * 14 + 6;
    if (v >= 100) {
      v = 100;
      loaderCount.textContent = '100';
      loaderBar.style.width = '100%';
      clearInterval(tick);
      setTimeout(() => loader.classList.add('done'), 600);
    } else {
      loaderCount.textContent = String(Math.floor(v)).padStart(3, '0');
      loaderBar.style.width = v + '%';
    }
  }, 140);

  /* ---------- YEAR ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- NAV scroll state + burger ---------- */
  const nav = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const sheet = document.getElementById('sheet');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-open');
    sheet.classList.toggle('is-open');
  });
  sheet.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('is-open');
    sheet.classList.remove('is-open');
  }));

  /* ---------- CURSOR ---------- */
  const ring = document.getElementById('cursor-ring');
  const dot = document.getElementById('cursor-dot');
  if (!matchMedia('(pointer: coarse)').matches) {
    let x = innerWidth/2, y = innerHeight/2, rx = x, ry = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
    addEventListener('mouseover', (e) => {
      const t = e.target;
      ring.classList.toggle('is-hover', !!t.closest("a, button, [data-cursor='hover']"));
    });
    const loop = () => {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- REVEAL ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const d = e.target.dataset.delay;
        if (d) e.target.style.transitionDelay = d + 'ms';
        e.target.classList.add('in-view');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal-up, .reveal-mask, [data-reveal]').forEach(el => io.observe(el));

  /* ---------- HERO parallax ---------- */
  const heroMedia = document.getElementById('hero-media');
  if (heroMedia) {
    addEventListener('scroll', () => {
      heroMedia.style.transform = `translateY(${-window.scrollY * 0.1}px)`;
    }, { passive: true });
  }

  /* ---------- MARQUEE ---------- */
  const words = ['Laser', 'Estética', 'Skincare', 'Bem-estar', 'Luxo', 'Cuidado', 'Tecnologia', 'Le Luna'];
  const track = document.getElementById('marquee-track');
  const buildRow = () => words.map(w => `<span class="marquee__item"><em>${w}</em><span class="dot"></span></span>`).join('');
  track.innerHTML = buildRow() + buildRow() + buildRow() + buildRow();

  /* ---------- PROCEDURES ---------- */
  const procs = [
    { num: '01', title: 'Laser de alta performance', desc: 'Depilação definitiva, rejuvenescimento e tratamento vascular com tecnologia de última geração.', img: 'assets/proc-laser.jpg', tag: 'Depilação · Rejuvenescimento' },
    { num: '02', title: 'Protocolos faciais', desc: 'Limpeza profunda, peelings e bioestimuladores conduzidos com leitura individual da pele.', img: 'assets/proc-facial.jpg', tag: 'Facial · Skincare' },
    { num: '03', title: 'Corpo & contorno', desc: 'Tecnologias combinadas para firmeza, modelagem e redução de medidas.', img: 'assets/proc-body.jpg', tag: 'Corporal · Modelagem' },
    { num: '04', title: 'Skincare clínico', desc: 'Microagulhamento, microinfusão e ativos prescritos sob protocolo personalizado.', img: 'assets/proc-skin.jpg', tag: 'Tratamentos · Skincare' },
  ];
  const procsGrid = document.getElementById('procs-grid');
  procsGrid.innerHTML = procs.map((it, i) => `
    <article class="proc reveal-up" data-delay="${i * 80}">
      <div class="proc__frame">
        <div class="img-wrap"><img src="${it.img}" alt="${it.title}" loading="lazy" /></div>
        <span class="proc__tag">${it.tag}</span>
        <span class="proc__num">${it.num}</span>
      </div>
      <div class="proc__body">
        <div>
          <h3>${it.title}</h3>
          <p>${it.desc}</p>
        </div>
        <a href="#contato" class="proc__arrow" data-cursor="hover" aria-label="Saiba mais">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>
      </div>
    </article>
  `).join('');
  procsGrid.querySelectorAll('.reveal-up').forEach(el => io.observe(el));

  /* ---------- TECH ---------- */
  const stack = [
    { k: 'Laser ICE Diodo', d: 'Conforto térmico avançado para sessões mais longas.' },
    { k: 'Luz Intensa Pulsada', d: 'Tratamento de manchas, vasos e rejuvenescimento.' },
    { k: 'Radiofrequência Microagulhada', d: 'Estímulo profundo de colágeno.' },
    { k: 'Ultrassom Microfocado', d: 'Lifting não invasivo de alta precisão.' },
  ];
  const techList = document.getElementById('tech-list');
  techList.innerHTML = stack.map((s, i) => `
    <li class="tech__item reveal-up" data-delay="${i * 70}">
      <div>
        <p class="num">0${i + 1}</p>
        <h3>${s.k}</h3>
        <p>${s.d}</p>
      </div>
      <span class="pulse"></span>
    </li>
  `).join('');
  techList.querySelectorAll('.reveal-up').forEach(el => io.observe(el));

  const techMedia = document.getElementById('tech-media');
  if (techMedia) {
    addEventListener('scroll', () => {
      const r = techMedia.getBoundingClientRect();
      const p = 1 - Math.min(1, Math.max(0, r.top / innerHeight));
      techMedia.style.transform = `translateY(${p * -40}px)`;
    }, { passive: true });
  }

  /* ---------- TESTIMONIALS ---------- */
  const items = [
    { q: 'Cada sessão é um ritual. Sai com a sensação de ter sido cuidada de verdade, e os resultados falam por si.', n: 'Beatriz Vianna', r: 'Cliente desde 2020' },
    { q: 'A direção clínica é impecável. Já experimentei muitas clínicas, nenhuma com o requinte e a técnica da Le Luna.', n: 'Marina Costa', r: 'Cliente desde 2018' },
    { q: 'Atendimento delicado, ambiente impecável e protocolos que realmente funcionam. Virei fã.', n: 'Helena Aragão', r: 'Cliente desde 2022' },
  ];
  const stage = document.getElementById('testi-stage');
  const tnav = document.getElementById('testi-nav');
  stage.innerHTML = items.map((t, i) => `
    <blockquote class="testi__slide${i === 0 ? ' is-active' : ''}">
      <p><span>“</span>${t.q}<span>”</span></p>
      <footer><span class="line"></span> ${t.n} <em>· ${t.r}</em></footer>
    </blockquote>
  `).join('');
  tnav.innerHTML = items.map((_, i) => `
    <button data-i="${i}" class="${i === 0 ? 'is-active' : ''}">
      <span class="bar"></span> 0${i + 1}
    </button>
  `).join('');
  let active = 0;
  const setActive = (i) => {
    active = i;
    stage.querySelectorAll('.testi__slide').forEach((el, idx) => el.classList.toggle('is-active', idx === i));
    tnav.querySelectorAll('button').forEach((el, idx) => el.classList.toggle('is-active', idx === i));
  };
  tnav.querySelectorAll('button').forEach(b => b.addEventListener('click', () => setActive(+b.dataset.i)));
  setInterval(() => setActive((active + 1) % items.length), 6500);

  /* ---------- DIFFERENTIALS ---------- */
  const diffs = [
    { t: 'Diagnóstico individual', d: 'Cada protocolo começa com uma leitura completa da sua pele e história.', p: 'M12 2v20M2 12h20' },
    { t: 'Equipe especializada', d: 'Profissionais formados em estética avançada e medicina estética.', p: 'M4 4l16 16M20 4L4 20' },
    { t: 'Ambiente premium', d: 'Espaço pensado como um refúgio sensorial, do recepcionar ao despedir.', p: 'M12 2a10 10 0 100 20 10 10 0 000-20zM12 2v20M2 12h20' },
    { t: 'Tecnologia certificada', d: 'Equipamentos de última geração com selos Anvisa e FDA.', p: 'M12 2l3 7 7 .5-5.5 4.5L18 22l-6-4-6 4 1.5-8L2 9.5 9 9z' },
    { t: 'Acompanhamento contínuo', d: 'Você é acompanhada antes, durante e depois de cada protocolo.', p: 'M2 12c4-6 16-6 20 0-4 6-16 6-20 0zM12 8a4 4 0 100 8 4 4 0 000-8z' },
    { t: 'Confidencialidade absoluta', d: 'Discrição e privacidade são parte essencial do nosso cuidado.', p: 'M6 3v18M18 3v18M3 6h18M3 18h18' },
  ];
  const diffsGrid = document.getElementById('diffs-grid');
  diffsGrid.innerHTML = diffs.map((d, i) => `
    <li class="diff reveal-up" data-delay="${i * 60}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="${d.p}"/></svg>
      <h3>${d.t}</h3>
      <p>${d.d}</p>
    </li>
  `).join('');
  diffsGrid.querySelectorAll('.reveal-up').forEach(el => io.observe(el));
})();
