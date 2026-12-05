// Interactive Nepal map: grey districts, names only where we have projects, blue markers that link to each project.
(function () {
  const box = document.getElementById('nepal-map');
  if (!box) return;
  const M = window.NEPAL_MAP;
  const xy = (lon, lat) => [(lon - M.minLon) * M.kx * M.k, (M.maxLat - lat) * M.k];
  const active = new Set(PROJECTS.map(p => p.district));
  const ns = 'http://www.w3.org/2000/svg';

  const districts = M.districts.map(d => `<path d="${d.d}" class="district${active.has(d.name) ? ' has-project' : ''}"><title>${d.name}</title></path>`).join('');
  // Label sits right of the district's first marker so dots never cover names.
  const labels = [...active].map(name => {
    const p = PROJECTS.find(p => p.district === name);
    const [x, y] = xy(p.lon, p.lat);
    return `<text x="${x + 15}" y="${y + 5}" class="district-label" aria-hidden="true">${name}</text>`;
  }).join('');
  const href = p => `project.html?id=${encodeURIComponent(p.id)}`;
  // The list is the small-screen (and screen reader) way in; markers are tiny on phones.
  box.innerHTML = `<svg viewBox="-10 -10 ${M.w + 20} ${M.h + 20}" role="group" aria-label="Map of Nepal showing project locations">
    <g class="districts" aria-hidden="true">${districts}</g><g>${labels}</g><g class="markers"></g></svg>
    <div class="map-bubble" aria-hidden="true" hidden></div>
    <ul class="map-list d-lg-none">${PROJECTS.map(p => `<li><a href="${href(p)}"><strong>${p.name}</strong><span>${p.location}<br>${p.category}</span></a></li>`).join('')}</ul>`;
  const facts = document.getElementById('map-facts');
  if (facts) facts.textContent = `${PROJECTS.length} project${PROJECTS.length === 1 ? '' : 's'} in ${active.size} district${active.size === 1 ? '' : 's'}`;

  const svg = box.querySelector('svg');
  const markers = box.querySelector('.markers');
  const bubble = box.querySelector('.map-bubble');
  let openDot = null;

  const show = (dot, p) => {
    if (openDot && openDot !== dot) openDot.classList.remove('open');
    openDot = dot;
    dot.classList.add('open');
    bubble.innerHTML = `<strong>${p.name}</strong><span>${p.location}</span><span>${p.category}</span>`;
    bubble.hidden = false;
    const r = dot.querySelector('.dot').getBoundingClientRect(), b = box.getBoundingClientRect();
    bubble.style.left = `${r.left - b.left + r.width / 2}px`;
    bubble.style.top = `${r.top - b.top}px`;
  };
  const hide = () => {
    if (!openDot) return;
    openDot.classList.remove('open');
    openDot = null;
    bubble.hidden = true;
  };

  const pts = PROJECTS.map(p => xy(p.lon, p.lat));
  // Half the distance to the nearest other marker, so enlarged tap areas never overlap.
  const room = pts.map(([x, y], i) => Math.min(...pts.filter((_, j) => j !== i).map(([a, b]) => Math.hypot(a - x, b - y))) / 2);
  const hits = PROJECTS.map((p, i) => {
    const [x, y] = pts[i];
    const a = document.createElementNS(ns, 'a');
    a.setAttribute('class', 'marker');
    a.setAttribute('href', href(p));
    a.setAttribute('transform', `translate(${x} ${y})`);
    a.setAttribute('aria-label', `${p.name}, ${p.location}, ${p.category}`);
    a.innerHTML = '<circle class="hit" r="9"/><circle class="bloom" r="9"/><circle class="dot" r="9"/><circle class="ring" r="15"/>';
    a.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show(a, p));
    a.addEventListener('pointerleave', e => e.pointerType === 'mouse' && hide());
    a.addEventListener('focus', () => show(a, p));
    a.addEventListener('blur', hide);
    markers.appendChild(a);
    return a.querySelector('.hit');
  });
  // Tap targets: aim for 44px on screen, in SVG units, capped by the room around each marker.
  const sizeHits = () => {
    const unitsPerPx = (M.w + 20) / (svg.getBoundingClientRect().width || 1);
    hits.forEach((c, i) => c.setAttribute('r', Math.max(9, Math.min(22 * unitsPerPx, room[i]))));
  };
  sizeHits();
  window.addEventListener('resize', () => { hide(); sizeHits(); });
  document.addEventListener('keydown', e => e.key === 'Escape' && hide());
})();
