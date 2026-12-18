(function () {
  const { PROJECTS, EXPERIENCES, LOCATIONS } = window.PORTFOLIO_DATA;

  /* ── THEME TOGGLE (LIGHT / DARK) ── */
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = theme === 'dark' ? 'Dark' : 'Light';
    localStorage.setItem('ny-portfolio-theme', theme);
    if (window._refreshMapTheme) window._refreshMapTheme();
  }

  applyTheme(localStorage.getItem('ny-portfolio-theme') || 'light');
  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  /* ── JS-RENDERED PROJECT CARDS & FILTERS ── */
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  function renderProjects(filter = 'ALL') {
    if (!projectsGrid) return;
    const list = filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter(p => (p.disciplines || []).includes(filter));

    projectsGrid.innerHTML = list.map(p => `
      <article class="project-card" tabindex="0" data-project="${p.id}">
        <div class="project-card-media">
          <img src="${p.cardImg}" alt="${p.title}" loading="lazy" decoding="async" />
          <span class="card-year-badge">${p.year}</span>
        </div>
        <div class="project-card-body">
          <div class="project-card-tag">${p.tag}</div>
          <h3 class="project-card-title">${p.title}</h3>
          <p class="project-card-desc">${p.overview.replace(/<[^>]+>/g, '')}</p>
          <div class="project-card-footer">
            <span class="project-card-tech">${p.cardTech || ''}</span>
            <span class="blueprint-link">Blueprint →</span>
          </div>
        </div>
      </article>
    `).join('');

    projectsGrid.querySelectorAll('.project-card').forEach(card => {
      const p = PROJECTS.find(x => x.id === card.dataset.project);
      if (!p) return;
      card.addEventListener('click', () => openModal(p));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p); }
      });
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.filter);
    });
  });

  renderProjects('ALL');

  /* ── EXPERIENCE TABS & SLIDESHOWS ── */
  const expTabsEl = document.getElementById('exp-tabs');
  const expPanelsEl = document.getElementById('exp-panels');

  if (expTabsEl && expPanelsEl) {
    expTabsEl.innerHTML = EXPERIENCES.map((e, i) => `
      <button class="exp-tab${i === 0 ? ' active' : ''}" type="button" data-idx="${i}">
        <span class="exp-tab-year">${e.year}</span>
        <span class="exp-tab-company">${e.company}</span>
      </button>
    `).join('');

    expPanelsEl.innerHTML = EXPERIENCES.map((e, i) => {
      const slidesHtml = e.slides && e.slides.length ? `
        <div class="exp-slideshow" data-slideshow>
          <div class="exp-slides-track-wrap">
            <div class="exp-slides-track">
              ${e.slides.map(s => `<div class="exp-slide"><img src="${s.src}" alt="${s.alt}" loading="lazy" decoding="async" /></div>`).join('')}
            </div>
          </div>
          <div class="exp-slide-controls">
            <button class="exp-slide-btn prev" type="button" aria-label="Previous slide">‹</button>
            <button class="exp-slide-btn next" type="button" aria-label="Next slide">›</button>
            <div class="exp-slide-dots"></div>
            <span class="exp-slide-counter">1 / ${e.slides.length}</span>
          </div>
        </div>` : '';

      return `
        <div class="exp-panel${i === 0 ? ' active' : ''}" data-idx="${i}">
          <div>
            <div class="exp-panel-role">${e.role}</div>
            <div class="exp-panel-sub"><span>${e.company}</span><span>${e.year}</span></div>
          </div>
          <div class="exp-panel-desc"><ul>${e.bullets.map(b => `<li>${b}</li>`).join('')}</ul></div>
          ${slidesHtml}
        </div>`;
    }).join('');

    expTabsEl.querySelectorAll('.exp-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const idx = tab.dataset.idx;
        expTabsEl.querySelectorAll('.exp-tab').forEach(t => t.classList.toggle('active', t.dataset.idx === idx));
        expPanelsEl.querySelectorAll('.exp-panel').forEach(p => p.classList.toggle('active', p.dataset.idx === idx));
      });
    });

    expPanelsEl.querySelectorAll('[data-slideshow]').forEach(ss => {
      const track = ss.querySelector('.exp-slides-track');
      const slides = ss.querySelectorAll('.exp-slide');
      const dotsEl = ss.querySelector('.exp-slide-dots');
      const counter = ss.querySelector('.exp-slide-counter');
      let cur = 0;

      slides.forEach((_, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.className = 'exp-slide-dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => go(i));
        dotsEl.appendChild(d);
      });

      function go(i) {
        cur = (i + slides.length) % slides.length;
        track.style.transform = `translateX(-${cur * 100}%)`;
        dotsEl.querySelectorAll('.exp-slide-dot').forEach((d, idx) => d.classList.toggle('active', idx === cur));
        counter.textContent = `${cur + 1} / ${slides.length}`;
      }

      ss.querySelector('.prev').addEventListener('click', () => go(cur - 1));
      ss.querySelector('.next').addEventListener('click', () => go(cur + 1));
    });
  }

  /* ── STL VIEWER ── */
  let _stlViewer = null;
  class STLViewer {
    constructor(canvas, container) {
      this.canvas = canvas;
      this.container = container;
      this.mesh = null;
      this.wireframe = false;
      this.flatShade = false;
      this.orbit = { theta: 45, phi: 28, radius: 5, panX: 0, panY: 0 };
      this.dragging = false;
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setClearColor(0x0e0c0c, 1);
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 2000);
      this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      const key = new THREE.DirectionalLight(0xffffff, 0.9);
      key.position.set(2, 3, 2);
      this.scene.add(key);
      this._ro = new ResizeObserver(() => this._resize());
      this._ro.observe(container);
      this._resize();
      this._bind();
      const loop = () => {
        this.rafId = requestAnimationFrame(loop);
        if (!this.dragging && this.mesh) this.orbit.theta += 0.12;
        const { theta, phi, radius, panX, panY } = this.orbit;
        const t = THREE.MathUtils.degToRad(theta), p = THREE.MathUtils.degToRad(phi);
        this.camera.position.set(panX + radius * Math.cos(p) * Math.sin(t), panY + radius * Math.sin(p), radius * Math.cos(p) * Math.cos(t));
        this.camera.lookAt(panX, panY, 0);
        this.renderer.render(this.scene, this.camera);
      };
      loop();
    }
    _resize() {
      const w = this.container.clientWidth, h = this.container.clientHeight;
      if (!w || !h) return;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }
    _bind() {
      const onDown = e => { this.dragging = true; this.lastX = e.clientX; this.lastY = e.clientY; };
      const onMove = e => {
        if (!this.dragging) return;
        this.orbit.theta -= (e.clientX - this.lastX) * 0.4;
        this.orbit.phi = Math.max(-89, Math.min(89, this.orbit.phi + (e.clientY - this.lastY) * 0.4));
        this.lastX = e.clientX; this.lastY = e.clientY;
      };
      const onUp = () => { this.dragging = false; };
      const onWheel = e => { e.preventDefault(); this.orbit.radius *= Math.exp(e.deltaY * 0.0015); };
      this.canvas.addEventListener('mousedown', onDown);
      this.canvas.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      this._cleanup = () => {
        this.canvas.removeEventListener('mousedown', onDown);
        this.canvas.removeEventListener('wheel', onWheel);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
    }
    load(url, color) {
      return fetch(url).then(r => { if (!r.ok) throw new Error(); return r.arrayBuffer(); }).then(buf => {
        const view = new DataView(buf);
        const n = view.getUint32(80, true);
        const pos = new Float32Array(n * 9), norm = new Float32Array(n * 9);
        let o = 84;
        for (let i = 0; i < n; i++) {
          const nx = view.getFloat32(o, true), ny = view.getFloat32(o + 4, true), nz = view.getFloat32(o + 8, true);
          o += 12;
          for (let v = 0; v < 3; v++) {
            const vi = i * 9 + v * 3;
            pos[vi] = view.getFloat32(o, true); pos[vi + 1] = view.getFloat32(o + 4, true); pos[vi + 2] = view.getFloat32(o + 8, true);
            norm[vi] = nx; norm[vi + 1] = ny; norm[vi + 2] = nz; o += 12;
          }
          o += 2;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
        geo.center(); geo.computeBoundingSphere();
        this.orbit.radius = geo.boundingSphere.radius * 3;
        this.mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.25 }));
        this.mesh.rotation.x = -Math.PI / 2;
        this.scene.add(this.mesh);
        return n;
      });
    }
    destroy() { cancelAnimationFrame(this.rafId); this._ro.disconnect(); this._cleanup(); this.renderer.dispose(); }
  }

  /* ── PROJECT MODAL & LIGHTBOX ── */
  const backdrop = document.getElementById('project-modal-backdrop');
  const modal = document.getElementById('project-modal');
  const lbEl = document.getElementById('modal-lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbPh = document.getElementById('lb-placeholder');
  const lbCap = document.getElementById('lb-caption');
  const lbCounter = document.getElementById('lb-counter');
  let _lbItems = [], _lbIndex = 0;

  function lbRender() {
    const item = _lbItems[_lbIndex];
    lbCounter.textContent = `${_lbIndex + 1} / ${_lbItems.length}`;
    document.getElementById('lb-prev').disabled = _lbIndex === 0;
    document.getElementById('lb-next').disabled = _lbIndex === _lbItems.length - 1;
    lbCap.textContent = item.label || '';
    if (item.src) {
      lbImg.decoding = 'async';
      lbImg.src = item.src;
      lbImg.alt = item.label || '';
      lbImg.style.display = 'block';
      lbPh.style.display = 'none';
    } else {
      lbImg.style.display = 'none';
      lbPh.style.display = 'flex';
      document.getElementById('lb-ph-label').textContent = (item.label || '').toUpperCase();
    }
  }

  function lbOpen(idx, items) { _lbItems = items; _lbIndex = idx; lbRender(); lbEl.classList.add('open'); }
  function lbNav(dir) { _lbIndex = Math.max(0, Math.min(_lbItems.length - 1, _lbIndex + dir)); lbRender(); }

  document.getElementById('lb-prev').addEventListener('click', () => lbNav(-1));
  document.getElementById('lb-next').addEventListener('click', () => lbNav(1));
  document.getElementById('lb-close').addEventListener('click', () => lbEl.classList.remove('open'));
  lbEl.addEventListener('click', e => { if (e.target === lbEl) lbEl.classList.remove('open'); });

  function openModal(p) {
    const prevHero = document.getElementById('modal-hero-img');
    if (prevHero) prevHero.remove();
    if (p.heroImg) {
      const img = document.createElement('img');
      img.id = 'modal-hero-img';
      img.className = 'modal-hero-img';
      img.src = p.heroImg;
      img.alt = p.title;
      img.style.objectPosition = p.heroImgPosition || 'center center';
      document.getElementById('modal-hero').prepend(img);
    }

    document.getElementById('modal-tag-text').textContent = p.tag;
    document.getElementById('modal-title-text').textContent = p.title;

    // Vertically left-aligned Date / Members / Role
    const meta = p.meta || {};
    document.getElementById('modal-meta').innerHTML = `
      <div class="modal-meta-line"><span class="modal-meta-key">Date:</span><span>${meta.date || p.year || '—'}</span></div>
      <div class="modal-meta-line"><span class="modal-meta-key">Members:</span><span>${meta.members || '—'}</span></div>
      <div class="modal-meta-line"><span class="modal-meta-key">Role:</span><span>${meta.role || '—'}</span></div>
    `;

    document.getElementById('modal-overview').innerHTML = p.overview;
    document.getElementById('modal-motivation').innerHTML = p.motivation;

    // STL
    const stlWrap = document.getElementById('modal-stl-wrap');
    if (_stlViewer) { _stlViewer.destroy(); _stlViewer = null; }
    if (p.stlPath && typeof THREE !== 'undefined') {
      stlWrap.style.display = 'block';
      document.getElementById('stl-overlay').style.display = 'flex';
      _stlViewer = new STLViewer(document.getElementById('stl-canvas'), document.getElementById('stl-viewer-container'));
      _stlViewer.load(p.stlPath, p.stlColor || '#a51232')
        .then(count => {
          document.getElementById('stl-overlay').style.display = 'none';
          document.getElementById('stl-controls').style.display = 'flex';
          document.getElementById('stl-info').style.display = 'block';
          document.getElementById('stl-info').textContent = `${count.toLocaleString()} tris`;
        })
        .catch(() => { document.getElementById('stl-overlay').innerHTML = `<span>Could not load ${p.stlPath}</span>`; });
    } else {
      stlWrap.style.display = 'none';
    }

    // Gallery (no caption bar inside border)
    const imgWrap = document.getElementById('modal-images-wrap');
    const imgEl = document.getElementById('modal-images');
    if (p.images && p.images.length) {
      imgEl.innerHTML = p.images.map((im, i) => `
        <div class="modal-gallery-tile" data-i="${i}">
          <img src="${im.src}" alt="${im.label || p.title}" loading="lazy" decoding="async" />
        </div>
      `).join('');
      imgEl.querySelectorAll('.modal-gallery-tile').forEach(tile => {
        tile.addEventListener('click', () => lbOpen(+tile.dataset.i, p.images));
      });
      imgWrap.style.display = 'block';
    } else {
      imgWrap.style.display = 'none';
    }

    // Video
    const vidWrap = document.getElementById('modal-video-wrap');
    const vidEl = document.getElementById('modal-video');
    if (p.video && p.video.id) {
      vidEl.innerHTML = `<iframe src="${p.video.id}" allowfullscreen loading="lazy" title="${p.title} video"></iframe>`;
      vidWrap.style.display = 'block';
    } else {
      vidEl.innerHTML = '';
      vidWrap.style.display = 'none';
    }

    // Extra sections
    const extraEl = document.getElementById('modal-extra-sections');
    if (p.sections && p.sections.length) {
      extraEl.innerHTML = p.sections.map((s, si) => `
        <div class="modal-divider"></div>
        <div class="modal-section-label">${s.label}</div>
        ${s.img ? `<img class="modal-section-img" src="${s.img}" alt="${s.imgCaption || s.label}" loading="lazy" decoding="async" data-si="${si}" />` : ''}
        <p class="modal-text">${s.body}</p>
      `).join('');
      extraEl.querySelectorAll('.modal-section-img').forEach(im => {
        const s = p.sections[+im.dataset.si];
        im.addEventListener('click', () => lbOpen(0, [{ src: s.img, label: s.imgCaption || s.label }]));
      });
    } else {
      extraEl.innerHTML = '';
    }

    // Tags
    const tagsWrap = document.getElementById('modal-tags-wrap');
    if (p.tags && p.tags.length) {
      document.getElementById('modal-tags').innerHTML = p.tags.map(t => `<span class="modal-tag">${t}</span>`).join('');
      tagsWrap.style.display = 'block';
    } else {
      tagsWrap.style.display = 'none';
    }

    // Links
    const linksWrap = document.getElementById('modal-links-wrap');
    if (p.links && p.links.length) {
      document.getElementById('modal-links').innerHTML = p.links.map(l =>
        `<a class="modal-link-btn${l.primary ? ' primary' : ''}" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`
      ).join('');
      linksWrap.style.display = 'block';
    } else {
      linksWrap.style.display = 'none';
    }

    modal.scrollTop = 0;
    backdrop.classList.add('open');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    backdrop.classList.remove('open');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (_stlViewer) { _stlViewer.destroy(); _stlViewer = null; }
  }

  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    const link = e.target.closest('.modal-cross-link');
    if (!link) return;
    e.preventDefault();
    const target = PROJECTS.find(x => x.id === link.dataset.target);
    if (target) openModal(target);
  });

  document.addEventListener('keydown', e => {
    if (lbEl.classList.contains('open')) {
      if (e.key === 'ArrowRight') lbNav(1);
      if (e.key === 'ArrowLeft') lbNav(-1);
      if (e.key === 'Escape') lbEl.classList.remove('open');
      return;
    }
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  /* ── D3 INTERACTIVE WORLD MAP (THEME-AWARE) ── */
  const outer = document.getElementById('mapOuter');
  const svgEl = document.getElementById('map-d3-svg');
  const tooltip = document.getElementById('map-tooltip');

  if (outer && svgEl && typeof d3 !== 'undefined' && typeof topojson !== 'undefined') {
    const livedLocs = LOCATIONS.filter(l => l.type === 'lived');
    const visitedLocs = LOCATIONS.filter(l => l.type === 'visited');
    document.getElementById('map-loc-count').textContent = `${livedLocs.length} LIVED · ${visitedLocs.length} VISITED`;

    const buildPills = arr => arr.map(l => `<span class="ticker-pill"><span class="ticker-dot ${l.type}"></span>${l.name}</span>`).join('');
    document.getElementById('locTickerLived').innerHTML = buildPills([...livedLocs, ...livedLocs, ...livedLocs]);
    document.getElementById('locTickerVisited').innerHTML = buildPills([...visitedLocs, ...visitedLocs]);

    const W = 960, H = 480;
    const svg = d3.select(svgEl).attr('viewBox', `0 0 ${W} ${H}`);
    const mapG = svg.append('g');
    const projection = d3.geoMercator().scale(W / (2.15 * Math.PI)).center([0, 26]).translate([W / 2, H / 2]);
    const pathGen = d3.geoPath().projection(projection);

    const zoom = d3.zoom().scaleExtent([0.8, 10]).on('zoom', ev => {
      mapG.attr('transform', ev.transform);
      document.getElementById('mapZoomLabel').textContent = `ZOOM ${ev.transform.k.toFixed(1)}×`;
    });
    svg.call(zoom);

    document.getElementById('mapZoomIn').addEventListener('click', () => svg.transition().call(zoom.scaleBy, 1.5));
    document.getElementById('mapZoomOut').addEventListener('click', () => svg.transition().call(zoom.scaleBy, 0.67));
    document.getElementById('mapReset').addEventListener('click', () => svg.transition().call(zoom.transform, d3.zoomIdentity));

    let countryPaths = null;
    window._refreshMapTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      if (countryPaths) {
        countryPaths.attr('fill', cs.getPropertyValue('--map-land').trim())
          .attr('stroke', cs.getPropertyValue('--map-border').trim());
      }
      mapG.selectAll('.pin-lived').attr('fill', cs.getPropertyValue('--accent-2').trim());
      mapG.selectAll('.pin-visited').attr('fill', cs.getPropertyValue('--amber').trim());
    };

    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then(r => r.json())
      .then(world => {
        const cs = getComputedStyle(document.documentElement);
        const countries = topojson.feature(world, world.objects.countries);
        countryPaths = mapG.selectAll('path')
          .data(countries.features)
          .enter()
          .append('path')
          .attr('d', pathGen)
          .attr('fill', cs.getPropertyValue('--map-land').trim())
          .attr('stroke', cs.getPropertyValue('--map-border').trim())
          .attr('stroke-width', 0.6);

        LOCATIONS.forEach(loc => {
          const coords = projection([loc.lon, loc.lat]);
          if (!coords) return;
          const isLived = loc.type === 'lived';
          mapG.append('circle')
            .attr('class', isLived ? 'pin-lived' : 'pin-visited')
            .attr('cx', coords[0])
            .attr('cy', coords[1])
            .attr('r', isLived ? 5.5 : 3.8)
            .attr('fill', cs.getPropertyValue(isLived ? '--accent-2' : '--amber').trim())
            .attr('stroke', '#fff')
            .attr('stroke-width', 1.2)
            .style('cursor', 'pointer')
            .on('mouseenter', function () {
              const t = d3.zoomTransform(svgEl);
              const rect = outer.getBoundingClientRect();
              tooltip.innerHTML = `<div style="font-weight:600;font-size:0.82rem;">${loc.name}</div><div style="font-size:0.7rem;color:var(--muted);">${loc.note}</div>`;
              tooltip.style.left = `${(t.applyX(coords[0]) / W) * rect.width}px`;
              tooltip.style.top = `${(t.applyY(coords[1]) / H) * rect.height - 12}px`;
              tooltip.style.opacity = '1';
            })
            .on('mouseleave', () => { tooltip.style.opacity = '0'; });
        });
      });
  }
})();