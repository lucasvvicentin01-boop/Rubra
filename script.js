/* ═══════════════════════════════════════════
   RUBRA — script.js
   Interactivity, Charts, Animations
   ═══════════════════════════════════════════ */

'use strict';

/* ══════════ NAVBAR ══════════ */
const navbar   = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.getElementById('nav-links');
const allNavLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  highlightNav();
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

function highlightNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  allNavLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}

/* ══════════ AOS — Animate on Scroll ══════════ */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('aos-animate');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}

/* ══════════ TABS — Ciência ══════════ */
function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels  = document.querySelectorAll('.tab-panel');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      buttons.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-' + target).classList.add('active');
    });
  });
}

/* ══════════ FAQ ACCORDION ══════════ */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ══════════ COUNTER ANIMATION ══════════ */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = 16;
  const increment = target / (duration / step);
  let current = 0;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, step);
}

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

/* ══════════ FORM ══════════ */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit-btn');
  const success = document.getElementById('form-success');
  btn.textContent = 'Enviando...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Enviado!';
    success.hidden = false;
    e.target.reset();
  }, 1400);
}
window.handleFormSubmit = handleFormSubmit;

/* ══════════ CHART.JS DEFAULTS ══════════ */
Chart.defaults.color = '#8888a8';
Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

const RED    = '#e74c3c';
const RED2   = 'rgba(231,76,60,0.2)';
const GREEN  = '#27ae60';
const GREEN2 = 'rgba(39,174,96,0.2)';
const BLUE   = '#2980b9';
const BLUE2  = 'rgba(41,128,185,0.2)';
const GOLD   = '#d4a843';
const GOLD2  = 'rgba(212,168,67,0.2)';

/* ── Gráfico Nutricional ── */
function initNutriChart() {
  const ctx = document.getElementById('nutriChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Proteína', 'Ferro', 'B12', 'Ômega-3', 'Gordura Sat.', 'Colesterol'],
      datasets: [
        {
          label: 'RUBRA Cultivada',
          data: [88, 75, 90, 85, 30, 40],
          backgroundColor: 'rgba(231,76,60,0.15)',
          borderColor: RED,
          borderWidth: 2,
          pointBackgroundColor: RED,
          pointRadius: 5,
        },
        {
          label: 'Bovina Convencional',
          data: [80, 70, 72, 30, 70, 80],
          backgroundColor: 'rgba(136,136,168,0.08)',
          borderColor: 'rgba(136,136,168,0.5)',
          borderWidth: 1.5,
          pointBackgroundColor: '#8888a8',
          pointRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      scales: {
        r: {
          min: 0, max: 100,
          ticks: { display: false },
          grid: { color: 'rgba(255,255,255,0.06)' },
          angleLines: { color: 'rgba(255,255,255,0.06)' },
          pointLabels: { font: { size: 11 }, color: '#8888a8' }
        }
      },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        tooltip: {
          backgroundColor: '#13131f',
          borderColor: 'rgba(231,76,60,0.3)',
          borderWidth: 1,
        }
      }
    }
  });
}

/* ── Gráfico CO₂ ── */
function initCO2Chart() {
  const ctx = document.getElementById('co2Chart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bovina Conv.', 'Suína', 'Frango', 'RUBRA'],
      datasets: [{
        data: [27, 12, 6.9, 1.1],
        backgroundColor: [
          'rgba(136,136,168,0.4)',
          'rgba(136,136,168,0.3)',
          'rgba(136,136,168,0.2)',
          'rgba(231,76,60,0.6)',
        ],
        borderColor: ['#8888a8','#8888a8','#8888a8', RED],
        borderWidth: [1,1,1,2],
        borderRadius: 6,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#13131f',
          borderColor: 'rgba(231,76,60,0.3)',
          borderWidth: 1,
          callbacks: { label: ctx => ` ${ctx.raw} kg CO₂ / kg` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.06)' } },
        y: { grid: { display: false } }
      }
    }
  });
}

/* ── Gráfico Água ── */
function initAguaChart() {
  const ctx = document.getElementById('aguaChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Bovina Conv.', 'Suína', 'Frango', 'RUBRA'],
      datasets: [{
        data: [15400, 5900, 4300, 2772],
        backgroundColor: [
          'rgba(136,136,168,0.4)',
          'rgba(136,136,168,0.3)',
          'rgba(136,136,168,0.2)',
          'rgba(41,128,185,0.6)',
        ],
        borderColor: ['#8888a8','#8888a8','#8888a8', BLUE],
        borderWidth: [1,1,1,2],
        borderRadius: 6,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#13131f',
          borderColor: 'rgba(41,128,185,0.3)',
          borderWidth: 1,
          callbacks: { label: ctx => ` ${ctx.raw.toLocaleString('pt-BR')} L / kg` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.06)' } },
        y: { grid: { display: false } }
      }
    }
  });
}

/* ── Gráfico Solo ── */
function initSoloChart() {
  const ctx = document.getElementById('soloChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Bovina Conv.', 'RUBRA'],
      datasets: [{
        data: [164, 1.7],
        backgroundColor: ['rgba(136,136,168,0.3)', 'rgba(39,174,96,0.6)'],
        borderColor: ['#8888a8', GREEN],
        borderWidth: [1, 2],
        hoverOffset: 8,
      }]
    },
    options: {
      responsive: true,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { boxWidth: 12, padding: 16 }
        },
        tooltip: {
          backgroundColor: '#13131f',
          borderColor: 'rgba(39,174,96,0.3)',
          borderWidth: 1,
          callbacks: { label: ctx => ` ${ctx.raw} m² / kg` }
        }
      }
    }
  });
}

/* ── Gráfico Mercado ── */
function initMercadoChart() {
  const ctx = document.getElementById('mercadoChart');
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['2020','2021','2022','2023','2024','2025','2026','2027','2028','2029','2030'],
      datasets: [
        {
          label: 'Mercado Global (bi USD)',
          data: [0.2, 0.4, 0.7, 1.2, 2.0, 3.5, 5.5, 8.5, 13.0, 19.0, 25.0],
          borderColor: RED,
          backgroundColor: 'rgba(231,76,60,0.08)',
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: RED,
          pointRadius: 4,
          pointHoverRadius: 7,
        },
        {
          label: 'Brasil (bi USD)',
          data: [0, 0, 0.02, 0.05, 0.1, 0.2, 0.4, 0.75, 1.2, 1.9, 2.8],
          borderColor: GOLD,
          backgroundColor: 'rgba(212,168,67,0.05)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: GOLD,
          pointRadius: 4,
          pointHoverRadius: 7,
          borderDash: [5,3],
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 12, padding: 16 } },
        tooltip: {
          backgroundColor: '#13131f',
          borderColor: 'rgba(231,76,60,0.3)',
          borderWidth: 1,
          callbacks: { label: ctx => ` US$ ${ctx.raw}B` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' } },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { callback: v => 'US$' + v + 'B' }
        }
      }
    }
  });
}

/* ══════════ FLUXOGRAMA — hover tooltip ══════════ */
function initFluxograma() {
  const nodes = document.querySelectorAll('.fluxo-node');
  const tooltips = {
    'fluxo-node-1': 'Biópsia indolor de células musculares bovinas',
    'fluxo-node-2': 'Proliferação celular em meio de cultivo estéril',
    'fluxo-node-3': 'Expansão em biorreator de perfusão contínua',
    'fluxo-node-4': 'Organização 3D em arcabouço biodegradável',
    'fluxo-node-5': 'Maturação e controle de qualidade multietapas',
    'fluxo-node-6': 'Embalagem em atmosfera modificada, sem conservantes',
  };

  nodes.forEach(node => {
    const tip = tooltips[node.id];
    if (!tip) return;

    const tooltip = document.createElement('div');
    tooltip.className = 'fluxo-tooltip';
    tooltip.textContent = tip;
    tooltip.style.cssText = `
      position:absolute; bottom:110%; left:50%; transform:translateX(-50%);
      background:#13131f; border:1px solid rgba(231,76,60,0.3);
      color:#eeeef4; font-size:0.72rem; padding:0.5rem 0.85rem;
      border-radius:8px; white-space:nowrap; pointer-events:none;
      opacity:0; transition:opacity 0.2s; z-index:10;
      box-shadow:0 4px 16px rgba(0,0,0,0.5);
    `;
    node.style.position = 'relative';
    node.appendChild(tooltip);

    node.addEventListener('mouseenter', () => { tooltip.style.opacity = '1'; });
    node.addEventListener('mouseleave', () => { tooltip.style.opacity = '0'; });
  });
}

/* ══════════ SECTION BG ALTERNATION (subtle) ══════════ */
function addParticles() {
  const hero = document.querySelector('.hero-section');
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position:absolute;
      width:${Math.random()*3+1}px;
      height:${Math.random()*3+1}px;
      background:rgba(231,76,60,${Math.random()*0.3+0.1});
      border-radius:50%;
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: floatDot ${Math.random()*8+6}s ease-in-out infinite alternate;
      animation-delay: ${Math.random()*-8}s;
      pointer-events:none;
    `;
    hero.appendChild(dot);
  }

  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatDot {
      0%   { transform: translate(0,0) scale(1); opacity:0.3; }
      100% { transform: translate(${Math.random()*40-20}px,${Math.random()*40-20}px) scale(1.5); opacity:0.8; }
    }
  `;
  document.head.appendChild(style);
}

/* ══════════ LAZY CHART INIT (only when visible) ══════════ */
function initChartsLazy() {
  const chartsToInit = {
    'nutriChart':    initNutriChart,
    'co2Chart':      initCO2Chart,
    'aguaChart':     initAguaChart,
    'soloChart':     initSoloChart,
    'mercadoChart':  initMercadoChart,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fn = chartsToInit[e.target.id];
        if (fn) { fn(); delete chartsToInit[e.target.id]; }
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  Object.keys(chartsToInit).forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* ══════════ SMOOTH SECTION TRANSITIONS ══════════ */
function initSmoothSections() {
  const sections = document.querySelectorAll('.section');
  const sObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
      }
    });
  }, { threshold: 0.05 });
  sections.forEach(s => {
    s.style.transition = 'opacity 0.5s ease';
    sObserver.observe(s);
  });
}

/* ══════════ FLUXOGRAMA NODE ANIMATION (sequential) ══════════ */
function initFluxoAnimation() {
  const nodes = document.querySelectorAll('.fluxo-node');
  const fluxo = document.getElementById('fluxograma');
  if (!fluxo) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      nodes.forEach((node, i) => {
        setTimeout(() => {
          node.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease';
          node.style.borderColor = 'rgba(231,76,60,0.6)';
          node.style.boxShadow = '0 0 16px rgba(231,76,60,0.2)';
          setTimeout(() => {
            node.style.borderColor = '';
            node.style.boxShadow = '';
          }, 800);
        }, i * 300);
      });
      observer.unobserve(fluxo);
    }
  }, { threshold: 0.3 });
  observer.observe(fluxo);
}

/* ══════════ CICLO DIAGRAM ANIMATION ══════════ */
function initCicloAnimation() {
  const cicloNodes = document.querySelectorAll('.ciclo-node');
  const cicloCenter = document.getElementById('ciclo-center');
  if (!cicloCenter) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      cicloNodes.forEach((node, i) => {
        node.style.opacity = '0';
        node.style.transform = node.classList.contains('cn-top') ? 'translateX(-50%) translateY(-20px)' :
                               node.classList.contains('cn-bottom') ? 'translateX(-50%) translateY(20px)' :
                               node.classList.contains('cn-right') ? 'translateY(-50%) translateX(20px)' :
                               'translateY(-50%) translateX(-20px)';
        setTimeout(() => {
          node.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          node.style.opacity = '1';
          node.style.transform = node.classList.contains('cn-top') ? 'translateX(-50%)' :
                                 node.classList.contains('cn-bottom') ? 'translateX(-50%)' :
                                 node.classList.contains('cn-right') ? 'translateY(-50%)' :
                                 'translateY(-50%)';
        }, i * 200 + 300);
      });
      observer.unobserve(cicloCenter);
    }
  }, { threshold: 0.4 });
  observer.observe(cicloCenter);
}

/* ══════════ MERCADO STATS REVEAL ══════════ */
function initMercadoStats() {
  const grid = document.querySelector('.mercado-stats-grid');
  if (!grid) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.mstat-card').forEach((card, i) => {
        setTimeout(() => {
          card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 120);
      });
      observer.unobserve(grid);
    }
  }, { threshold: 0.2 });

  document.querySelectorAll('.mstat-card').forEach(c => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(20px)';
  });
  observer.observe(grid);
}

/* ══════════ SCROLL PROGRESS BAR ══════════ */
function initScrollProgress() {
  const bar = document.createElement('div');
  bar.style.cssText = `
    position:fixed; top:0; left:0; height:2px; width:0%;
    background:linear-gradient(90deg,#8b0000,#e74c3c,#d4a843);
    z-index:9999; transition:width 0.1s linear; pointer-events:none;
  `;
  document.body.appendChild(bar);

  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  });
}

/* ══════════ HOVER GLOW on section cards ══════════ */
function initCardGlow() {
  document.querySelectorAll('.etapa-card, .biorref-card, .mstat-card, .missao-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(192,57,43,0.08), var(--clr-surface) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

/* ══════════ TYPED HERO SUBTITLE ══════════ */
function initTyped() {
  const el = document.querySelector('.hero-subtitle');
  if (!el) return;
  // Just add a subtle cursor blink to the badge
  const badge = document.querySelector('.hero-badge span');
  if (badge) {
    setInterval(() => {
      badge.style.opacity = badge.style.opacity === '0.6' ? '1' : '0.6';
    }, 1200);
  }
}

/* ══════════ INIT ALL ══════════ */
document.addEventListener('DOMContentLoaded', () => {
  initAOS();
  initTabs();
  initFAQ();
  initCounters();
  initChartsLazy();
  initFluxograma();
  initFluxoAnimation();
  initCicloAnimation();
  initMercadoStats();
  initScrollProgress();
  initCardGlow();
  initTyped();
  addParticles();
  initSmoothSections();

  // Force highlight on load
  highlightNav();
});
