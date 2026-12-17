/* ── MAIN ENTRY POINT ── */

import { DISCIPLINES, PROJECTS, EXPERIENCES, MAP_LOCATIONS } from '../data/portfolio-data.js';
import {
  renderDisciplineIndex,
  renderProjectCards,
  initDisciplineFilter,
  renderExperience,
  initInteractables,
} from './interactables.js';
import { initMap } from './map.js';

const THEME_STORAGE_KEY = 'ny_portfolio_theme_l5_d2';

function applyTheme(theme) {
  const normalized = theme === 'd2' ? 'd2' : 'l5';
  document.documentElement.setAttribute('data-theme', normalized);

  const btn   = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');
  if (btn) {
    btn.setAttribute('aria-checked', normalized === 'd2' ? 'true' : 'false');
  }
  if (label) {
    label.textContent = normalized === 'd2' ? 'D2 DARK' : 'L5 LIGHT';
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch (_) {}

  document.dispatchEvent(new CustomEvent('portfolio:themechange', { detail: { theme: normalized } }));
}

function initThemeToggle() {
  let saved = 'l5';
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'l5' || stored === 'd2') saved = stored;
  } catch (_) {}

  applyTheme(saved);

  const btn = document.getElementById('theme-toggle-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'l5';
    applyTheme(current === 'l5' ? 'd2' : 'l5');
  });
}

function initNavigationAndReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const sections = ['projects', 'about', 'experience', 'map-section', 'resume-cta'];
  const navLinks = document.querySelectorAll('.nav-links a[data-section]');
  const navEl    = document.getElementById('main-nav');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.dataset.section === e.target.id);
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  window.addEventListener('scroll', () => {
    navEl.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Initialize L5 Light / D2 Dark theme switch first so visuals match immediately */
  initThemeToggle();

  /* 2. Render dynamic content blocks from portfolio-data.js */
  renderDisciplineIndex(DISCIPLINES, 'ALL');
  renderProjectCards(PROJECTS);
  renderExperience(EXPERIENCES);

  /* 3. Initialize scroll animations, active nav tracking, and discipline filter */
  initNavigationAndReveal();
  initDisciplineFilter();

  /* 4. Initialize interactive components (modals, lightbox, tabs, slideshows, shortcuts) */
  initInteractables(PROJECTS);

  /* 5. Initialize interactive world map & location ticker */
  initMap(MAP_LOCATIONS);
});