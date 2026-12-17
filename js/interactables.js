/* ── PROJECT INDEX, MODAL, LIGHTBOX, EXPERIENCE TABS, SLIDESHOW & SHORTCUTS ── */

import { PROJECT_DISCIPLINES } from '../data/portfolio-data.js';
import { STLViewer } from './stl-viewer.js';

let activeFilter = 'ALL';
let allProjects = [];
let lightboxItems = [];
let lightboxIndex = 0;

const stlViewer = new STLViewer(
  'stl-viewer-container',
  'stl-canvas',
  'stl-overlay',
  'stl-controls',
  'stl-info',
  'stl-hint'
);

export function renderProjectCards(projects = []) {
  allProjects = projects;
  const filterBar = document.getElementById('project-filter-bar');
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  if (filterBar && !filterBar.childElementCount) {
    filterBar.innerHTML = PROJECT_DISCIPLINES.map((disc) => `
      <button class="filter-btn ${disc === activeFilter ? 'active' : ''}" type="button" data-filter="${disc}">${disc}</button>
    `).join('');

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterBar.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === activeFilter);
      });
      renderProjectCards(allProjects);
    });
  }

  const visible = activeFilter === 'ALL'
    ? projects
    : projects.filter((p) => p.discipline === activeFilter);

  grid.innerHTML = visible.map((p) => `
    <article class="project-card reveal visible" data-project="${p.id}" tabindex="0" role="button" aria-label="Open details for ${p.title}">
      <div class="media-slot">
        <img src="${p.cardImg || 'images/aboutme-00.jpg'}" alt="${p.title}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-missing')" />
        <div class="media-fallback">
          <span class="media-fallback-title">PROJECT PREVIEW</span>
          <code class="media-fallback-path">${p.cardImg || 'images/aboutme-00.jpg'}</code>
        </div>
      </div>
      <div class="project-card-body">
        <div class="project-card-top">
          <span>${p.index || ''} · ${p.discipline || ''}</span>
          <span>${p.year || ''}</span>
        </div>
        <h3 class="project-card-title">${p.title}</h3>
        <p class="project-card-summary">${p.summary || ''}</p>
        <div class="project-footer">
          <div class="project-card-tags">
            ${(p.tags || []).map((t) => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <span class="blueprint-link">Blueprint →</span>
        </div>
      </div>
    </article>
  `).join('');
}

export function renderExperience(experiences = []) {
  const tabsContainer = document.getElementById('exp-tabs');
  const panelsContainer = document.getElementById('exp-panels');
  if (!tabsContainer || !panelsContainer) return;

  tabsContainer.innerHTML = experiences.map((exp, idx) => `
    <button class="exp-tab ${idx === 0 ? 'active' : ''}" type="button" role="tab" aria-selected="${idx === 0}" data-exp-id="${exp.id}">
      <div class="exp-tab-role">${exp.tabLabel || exp.role}</div>
      <div class="exp-tab-org">${exp.tabOrg || exp.period || ''}</div>
    </button>
  `).join('');

  panelsContainer.innerHTML = experiences.map((exp, idx) => {
    const photos = Array.isArray(exp.photos) && exp.photos.length ? exp.photos : [];
    const slideshowHtml = photos.length ? `
      <div class="exp-slideshow" data-slideshow="${exp.id}">
        ${photos.map((ph, pIdx) => `
          <div class="exp-slide ${pIdx === 0 ? 'active' : ''}">
            <div class="media-slot">
              <img src="${ph.src}" alt="${ph.caption || exp.role}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-missing')" />
              <div class="media-fallback">
                <span class="media-fallback-title">FIELD PHOTO SLOT</span>
                <code class="media-fallback-path">${ph.src}</code>
              </div>
            </div>
            <div class="exp-slide-caption">
              <span>${ph.caption || ''}</span>
              <div class="exp-slide-controls">
                <button class="exp-slide-btn prev-slide" type="button" aria-label="Previous slide">‹</button>
                <span class="exp-slide-count">${pIdx + 1} / ${photos.length}</span>
                <button class="exp-slide-btn next-slide" type="button" aria-label="Next slide">›</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : '';

    return `
      <div class="exp-panel ${idx === 0 ? 'active' : ''}" id="panel-${exp.id}" role="tabpanel">
        <div class="exp-panel-header">
          <h3 class="exp-panel-title">${exp.role}</h3>
          <span class="exp-panel-period">${exp.period || ''}</span>
        </div>
        <ul class="exp-bullets">
          ${(exp.bullets || []).map((b) => `<li>${b}</li>`).join('')}
        </ul>
        ${slideshowHtml}
      </div>
    `;
  }).join('');

  tabsContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.exp-tab');
    if (!tab) return;
    const targetId = tab.dataset.expId;

    tabsContainer.querySelectorAll('.exp-tab').forEach((t) => {
      const isMatch = t === tab;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', String(isMatch));
    });

    panelsContainer.querySelectorAll('.exp-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${targetId}`);
    });
  });

  panelsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.exp-slide-btn');
    if (!btn) return;
    const box = btn.closest('.exp-slideshow');
    if (!box) return;
    const slides = [...box.querySelectorAll('.exp-slide')];
    if (slides.length <= 1) return;
    const currentIdx = slides.findIndex((s) => s.classList.contains('active'));
    const delta = btn.classList.contains('next-slide') ? 1 : -1;
    const nextIdx = (currentIdx + delta + slides.length) % slides.length;
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === nextIdx);
      const counter = s.querySelector('.exp-slide-count');
      if (counter) counter.textContent = `${nextIdx + 1} / ${slides.length}`;
    });
  });
}

export function openProjectModal(projectId) {
  const project = allProjects.find((p) => p.id === projectId);
  if (!project) return;

  const backdrop = document.getElementById('project-modal-backdrop');
  const modal = document.getElementById('project-modal');

  const tagEl = document.getElementById('modal-tag-text');
  const titleEl = document.getElementById('modal-title-text');
  const yearEl = document.getElementById('modal-year');
  const overviewEl = document.getElementById('modal-overview');
  const motivationEl = document.getElementById('modal-motivation');

  if (tagEl) tagEl.textContent = `${project.index || ''} · ${project.discipline || ''}`;
  if (titleEl) titleEl.textContent = project.title || '';
  if (yearEl) yearEl.textContent = project.year || '';
  if (overviewEl) overviewEl.textContent = project.summary || project.overview || '';
  if (motivationEl) motivationEl.textContent = project.motivation || '';

  const heroBg = document.getElementById('modal-hero-bg');
  if (heroBg) {
    heroBg.style.backgroundImage = `url('${project.cardImg || project.heroImg || 'images/aboutme-00.jpg'}')`;
  }

  const metaWrap = document.getElementById('modal-meta');
  if (metaWrap) {
    if (Array.isArray(project.meta) && project.meta.length) {
      metaWrap.style.display = 'flex';
      metaWrap.innerHTML = project.meta.map((m) => `
        <span class="tech-tag"><strong>${m.label}:</strong> ${m.value}</span>
      `).join('');
    } else {
      metaWrap.style.display = 'none';
      metaWrap.innerHTML = '';
    }
  }

  const extraWrap = document.getElementById('modal-extra-sections');
  if (extraWrap) {
    if (Array.isArray(project.sections) && project.sections.length) {
      extraWrap.innerHTML = project.sections.map((s) => {
        const imgBlock = s.img
          ? `<div class="modal-section-img-wrap"><img src="${s.img}" alt="${s.imgCaption || s.label || ''}" loading="lazy" decoding="async" style="object-position:${s.imgPosition || 'center center'};" />${s.imgCaption ? `<div class="modal-section-img-caption">${s.imgCaption}</div>` : ''}</div>`
          : '';
        return `<div style="margin-top:24px;"><div class="modal-divider"></div><div class="modal-section-label">${s.label || ''}</div>${imgBlock}<p class="modal-text">${s.body || ''}</p></div>`;
      }).join('');
    } else {
      extraWrap.innerHTML = '';
    }
  }

  const imagesWrap = document.getElementById('modal-images-wrap');
  const imagesGrid = document.getElementById('modal-images');
  const imgs = Array.isArray(project.images) && project.images.length ? project.images : [];
  if (imagesWrap && imagesGrid) {
    if (imgs.length) {
      imagesWrap.style.display = 'block';
      imagesGrid.innerHTML = imgs.map((img, i) => `
        <div class="modal-img-tile" data-lb-index="${i}">
          <div class="media-slot">
            <img src="${img.src}" alt="${img.label || project.title}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.classList.add('is-missing')" />
            <div class="media-fallback">
              <span class="media-fallback-title">GALLERY ASSET</span>
              <code class="media-fallback-path">${img.src}</code>
            </div>
          </div>
        </div>
      `).join('');

      lightboxItems = imgs;
      imagesGrid.querySelectorAll('.modal-img-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          openLightbox(Number(tile.dataset.lbIndex) || 0);
        });
      });
    } else {
      imagesWrap.style.display = 'none';
      imagesGrid.innerHTML = '';
      lightboxItems = [];
    }
  }

  const stlWrap = document.getElementById('modal-stl-wrap');
  if (stlWrap) {
    if (project.stlPath) {
      stlWrap.style.display = 'block';
      stlViewer.mount(project.stlPath);
    } else {
      stlWrap.style.display = 'none';
      stlViewer.dispose();
    }
  }

  const videoWrap = document.getElementById('modal-video-wrap');
  const videoEl = document.getElementById('modal-video');
  if (videoWrap && videoEl) {
    if (project.video) {
      const videoUrl = typeof project.video === 'string' ? project.video : (project.video.id || project.video.src || '');
      if (videoUrl) {
        videoWrap.style.display = 'block';
        videoEl.innerHTML = `<iframe src="${videoUrl}" style="width:100%; aspect-ratio:16/9; border:0; border-radius:8px;" allowfullscreen></iframe>`;
      } else {
        videoWrap.style.display = 'none';
        videoEl.innerHTML = '';
      }
    } else {
      videoWrap.style.display = 'none';
      videoEl.innerHTML = '';
    }
  }

  const tagsWrap = document.getElementById('modal-tags-wrap');
  const tagsEl = document.getElementById('modal-tags');
  if (tagsWrap && tagsEl) {
    if (Array.isArray(project.tags) && project.tags.length) {
      tagsWrap.style.display = 'block';
      tagsEl.innerHTML = project.tags.map((t) => `<span class="tech-tag">${t}</span>`).join('');
    } else {
      tagsWrap.style.display = 'none';
      tagsEl.innerHTML = '';
    }
  }

  const linksWrap = document.getElementById('modal-links-wrap');
  const linksEl = document.getElementById('modal-links');
  if (linksWrap && linksEl) {
    if (Array.isArray(project.links) && project.links.length) {
      linksWrap.style.display = 'block';
      linksEl.innerHTML = project.links.map((l) => {
        const href = l.url || l.href || '#';
        return `<a class="modal-link-btn" href="${href}" target="_blank" rel="noopener">${l.label} ↗</a>`;
      }).join('');
    } else {
      linksWrap.style.display = 'none';
      linksEl.innerHTML = '';
    }
  }

  if (modal) modal.scrollTop = 0;
  backdrop?.classList.add('open');
  modal?.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal?.focus();
}

export function closeProjectModal() {
  document.getElementById('project-modal-backdrop')?.classList.remove('open');
  document.getElementById('project-modal')?.classList.remove('open');
  document.body.style.overflow = '';
  stlViewer.dispose();
}

function openLightbox(idx) {
  if (!lightboxItems.length) return;
  lightboxIndex = ((idx % lightboxItems.length) + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  const lb = document.getElementById('modal-lightbox');
  const imgEl = document.getElementById('lb-img');
  const phEl = document.getElementById('lb-placeholder');
  const phLabel = document.getElementById('lb-ph-label');
  const capEl = document.getElementById('lb-caption');
  const countEl = document.getElementById('lb-counter');

  if (imgEl) imgEl.style.display = 'none';
  if (phEl) phEl.style.display = 'block';
  if (phLabel) phLabel.textContent = item.src || '';

  if (imgEl) {
    imgEl.decoding = 'async';
    imgEl.onload = () => {
      imgEl.style.display = 'inline-block';
      if (phEl) phEl.style.display = 'none';
    };
    imgEl.onerror = () => {
      imgEl.style.display = 'none';
      if (phEl) phEl.style.display = 'block';
    };
    imgEl.src = item.src || '';
  }

  if (capEl) capEl.textContent = item.label || '';
  if (countEl) countEl.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  lb?.classList.add('open');
}

function closeLightbox() {
  document.getElementById('modal-lightbox')?.classList.remove('open');
}

export function initInteractables(projects = []) {
  allProjects = projects;

  const grid = document.getElementById('projects-grid');
  grid?.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (card?.dataset.project) {
      openProjectModal(card.dataset.project);
    }
  });

  grid?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.project-card');
      if (card?.dataset.project) {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    }
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', closeProjectModal);
  document.getElementById('project-modal-backdrop')?.addEventListener('click', closeProjectModal);

  document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lb-prev')?.addEventListener('click', () => openLightbox(lightboxIndex - 1));
  document.getElementById('lb-next')?.addEventListener('click', () => openLightbox(lightboxIndex + 1));

  // Theme Toggle (L5 Light <-> D2 Dark)
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const applyTheme = (theme) => {
    const normalized = theme === 'd2-dark' ? 'd2-dark' : 'l5-light';
    document.documentElement.setAttribute('data-theme', normalized);
    if (themeLabel) {
      themeLabel.textContent = normalized === 'd2-dark' ? 'D2 Dark' : 'L5 Light';
    }
    try {
      localStorage.setItem('ny-portfolio-theme', normalized);
    } catch (_) {}
  };

  let savedTheme = 'l5-light';
  try {
    savedTheme = localStorage.getItem('ny-portfolio-theme') || 'l5-light';
  } catch (_) {}
  applyTheme(savedTheme);

  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'd2-dark' ? 'l5-light' : 'd2-dark');
  });

  // Keyboard shortcuts
  const toast = document.getElementById('shortcut-toast');
  const shortcutMap = {
    '1': 'projects',
    '2': 'about',
    '3': 'experience',
    '4': 'map-section',
    '5': 'education'
  };

  let toastTimer = null;
  const showToast = () => {
    if (!toast) return;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  document.addEventListener('keydown', (e) => {
    const targetTag = e.target && e.target.tagName;
    if (targetTag && ['INPUT', 'TEXTAREA', 'SELECT'].includes(targetTag)) return;

    const lbOpen = document.getElementById('modal-lightbox')?.classList.contains('open');
    const modalOpen = document.getElementById('project-modal')?.classList.contains('open');

    if (e.key === 'Escape') {
      if (lbOpen) {
        closeLightbox();
      } else if (modalOpen) {
        closeProjectModal();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (lbOpen) {
      if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
      return;
    }

    if (!modalOpen) {
      if (shortcutMap[e.key]) {
        document.getElementById(shortcutMap[e.key])?.scrollIntoView({ behavior: 'smooth' });
        showToast();
      } else if (e.key.toLowerCase() === 'r') {
        const resumeHref = document.getElementById('resumeBtn')?.getAttribute('href');
        if (resumeHref) window.open(resumeHref, '_blank', 'noopener');
        showToast();
      }
    }
  });
}