/* ── D3 + TOPOJSON INTERACTIVE WORLD MAP & LOCATION TICKER ── */

export function initMap(locations = []) {
  const outer = document.getElementById('mapOuter');
  const svgEl = document.getElementById('map-d3-svg');
  const tooltip = document.getElementById('map-tooltip');
  const countEl = document.getElementById('map-loc-count');
  const zoomLabel = document.getElementById('mapZoomLabel');
  const livedTrack = document.getElementById('locTickerLived');
  const visitedTrack = document.getElementById('locTickerVisited');

  if (!outer || !svgEl || !window.d3 || !window.topojson) return;

  const VISITED_LABEL_ZOOM = 2.2;

  const livedCount = locations.filter((l) => l.type === 'lived').length;
  const visitedCount = locations.filter((l) => l.type === 'visited').length;
  if (countEl) countEl.textContent = `${livedCount} LIVED · ${visitedCount} VISITED`;

  const svg = window.d3.select(svgEl);
  const width = outer.clientWidth || 960;
  const height = outer.clientHeight || 460;
  svg.attr('viewBox', `0 0 ${width} ${height}`);

  const mapGroup = svg.append('g').attr('class', 'map-zoom-layer');

  const projection = window.d3.geoNaturalEarth1()
    .scale(width / 5.4)
    .translate([width / 2, height / 1.85]);

  const path = window.d3.geoPath().projection(projection);

  const updatePinScalesAndLabels = (k) => {
    const markerScale = 1 / Math.sqrt(k);
    mapGroup.selectAll('.map-pin-marker').each(function () {
      const el = window.d3.select(this);
      const baseX = Number(el.attr('data-x'));
      const baseY = Number(el.attr('data-y'));
      el.attr('transform', `translate(${baseX}, ${baseY}) scale(${markerScale})`);
    });

    mapGroup.selectAll('.map-pin-label-visited')
      .classed('zoom-visible', k >= VISITED_LABEL_ZOOM);
  };

  const zoomBehavior = window.d3.zoom()
    .scaleExtent([1, 10])
    .translateExtent([[0, 0], [width, height]])
    .on('zoom', (event) => {
      mapGroup.attr('transform', event.transform);
      const k = event.transform.k;
      if (zoomLabel) zoomLabel.textContent = `ZOOM ${k.toFixed(1)}×`;
      updatePinScalesAndLabels(k);
    });

  svg.call(zoomBehavior)
    .on('wheel.zoom', function (event) {
      event.preventDefault();
    }, { passive: false });

  document.getElementById('mapZoomIn')?.addEventListener('click', () => {
    svg.transition().duration(220).call(zoomBehavior.scaleBy, 1.5);
  });

  document.getElementById('mapZoomOut')?.addEventListener('click', () => {
    svg.transition().duration(220).call(zoomBehavior.scaleBy, 0.67);
  });

  document.getElementById('mapReset')?.addEventListener('click', () => {
    svg.transition().duration(300).call(zoomBehavior.transform, window.d3.zoomIdentity);
  });

  const graticule = window.d3.geoGraticule10();
  mapGroup.append('path')
    .datum(graticule)
    .attr('class', 'map-graticule')
    .attr('d', path);

  window.d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
    .then((world) => {
      const countries = window.topojson.feature(world, world.objects.countries);
      mapGroup.insert('g', ':first-child')
        .attr('class', 'countries-group')
        .selectAll('path')
        .data(countries.features)
        .join('path')
        .attr('class', 'map-country')
        .attr('d', path);
    })
    .catch(() => {});

  const pinsLayer = mapGroup.append('g').attr('class', 'pins-layer');

  const showTooltip = (event, loc) => {
    if (!tooltip) return;
    tooltip.innerHTML = `
      <div style="font-weight:600; color:var(--text); margin-bottom:2px;">${loc.name}</div>
      <div style="color:var(--accent); font-size:0.66rem; text-transform:uppercase; margin-bottom:4px;">${loc.type}</div>
      <div style="color:var(--text-muted); font-size:0.7rem; line-height:1.4;">${loc.note || ''}</div>
    `;
    tooltip.style.left = `${Math.min(window.innerWidth - 260, event.clientX + 14)}px`;
    tooltip.style.top = `${Math.max(12, event.clientY - 14)}px`;
    tooltip.classList.add('visible');
  };

  const hideTooltip = () => {
    tooltip?.classList.remove('visible');
  };

  // Teardrop pin path with tip anchored at (0, 0)
  const PIN_PATH = 'M 0 0 C -2.2 -4.2 -7.2 -8.4 -7.2 -13.2 A 7.2 7.2 0 1 1 7.2 -13.2 C 7.2 -8.4 2.2 -4.2 0 0 Z';

  // Render visited first, then lived on top so lived pins stay easy to spot
  const orderedLocations = [
    ...locations.filter((l) => l.type !== 'lived'),
    ...locations.filter((l) => l.type === 'lived')
  ];

  orderedLocations.forEach((loc) => {
    if (typeof loc.lon !== 'number' || typeof loc.lat !== 'number') return;
    const projected = projection([loc.lon, loc.lat]);
    if (!projected) return;
    const [cx, cy] = projected;
    const isLived = loc.type === 'lived';

    const g = pinsLayer.append('g')
      .attr('class', 'map-pin-group');

    const pulse = g.append('circle')
      .attr('class', 'map-pulse-ring')
      .attr('cx', cx)
      .attr('cy', cy - 11)
      .attr('r', 5)
      .style('opacity', 0);

    const triggerPulse = () => {
      pulse.interrupt()
        .attr('r', 5)
        .style('opacity', 0.85)
        .transition()
        .duration(850)
        .attr('r', 17)
        .style('opacity', 0);
    };

    const marker = g.append('g')
      .attr('class', 'map-pin-marker')
      .attr('data-x', cx)
      .attr('data-y', cy)
      .attr('transform', `translate(${cx}, ${cy}) scale(1)`);

    marker.append('path')
      .attr('d', PIN_PATH)
      .attr('class', isLived ? 'map-pin-lived' : 'map-pin-visited');

    marker.append('circle')
      .attr('cx', 0)
      .attr('cy', -13.2)
      .attr('r', 2.3)
      .attr('class', 'map-pin-core');

    const label = g.append('text')
      .attr('class', isLived ? 'map-pin-label map-pin-label-lived' : 'map-pin-label map-pin-label-visited')
      .attr('x', cx + 8)
      .attr('y', cy - 10)
      .text(loc.name.split(',')[0]);

    const onEnter = function (event) {
      triggerPulse();
      showTooltip(event, loc);
      if (!isLived) label.classed('hover-visible', true);
    };

    const onLeave = function () {
      hideTooltip();
      if (!isLived) label.classed('hover-visible', false);
    };

    marker
      .on('mouseenter', onEnter)
      .on('mousemove', function (event) {
        showTooltip(event, loc);
      })
      .on('mouseleave', onLeave)
      .on('click', function (event) {
        triggerPulse();
        showTooltip(event, loc);
        if (!isLived) label.classed('hover-visible', true);
      });
  });

  updatePinScalesAndLabels(1);

  const buildTickerRow = (container, items) => {
    if (!container || !items.length) return;
    const doubled = [...items, ...items];
    container.innerHTML = doubled.map((loc) => `
      <span class="loc-pill" data-lon="${loc.lon}" data-lat="${loc.lat}">
        <span class="${loc.type === 'lived' ? 'legend-dot-lived' : 'legend-dot-visited'}"></span>
        <span>${loc.name}</span>
      </span>
    `).join('');

    container.querySelectorAll('.loc-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const lon = Number(pill.dataset.lon);
        const lat = Number(pill.dataset.lat);
        const pt = projection([lon, lat]);
        if (!pt) return;
        const scale = 3.0;
        const tx = width / 2 - pt[0] * scale;
        const ty = height / 2 - pt[1] * scale;
        svg.transition()
          .duration(550)
          .call(zoomBehavior.transform, window.d3.zoomIdentity.translate(tx, ty).scale(scale));
      });
    });
  };

  buildTickerRow(livedTrack, locations.filter((l) => l.type === 'lived'));
  buildTickerRow(visitedTrack, locations.filter((l) => l.type === 'visited'));
}