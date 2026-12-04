// Interactive Nepal map: grey districts, names only where we have projects, blue markers with info bubble.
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
    return `<text x="${x + 15}" y="${y + 5}" class="district-label">${name}</text>`;
  }).join('');
  box.innerHTML = `<svg viewBox="-10 -10 ${M.w + 20} ${M.h + 20}" role="img" aria-label="Map of Nepal showing project locations">
    <g class="districts">${districts}</g><g>${labels}</g><g class="markers"></g></svg>
    <div class="map-bubble" role="status" aria-live="polite" hidden></div>`;

  const markers = box.querySelector('.markers');
  const bubble = box.querySelector('.map-bubble');
  let openDot = null;

  const show = (dot, p) => {
    if (openDot && openDot !== dot) openDot.classList.remove('open');
    openDot = dot;
    dot.classList.add('open');
    bubble.innerHTML = `<strong>${p.name}</strong><span>${p.location}</span><span>District: ${p.district}</span>`;
    bubble.hidden = false;
    const r = dot.getBoundingClientRect(), b = box.getBoundingClientRect();
    bubble.style.left = `${r.left - b.left + r.width / 2}px`;
    bubble.style.top = `${r.top - b.top}px`;
  };
  const hide = dot => {
    dot.classList.remove('open');
    if (openDot === dot) { openDot = null; bubble.hidden = true; }
  };

  PROJECTS.forEach(p => {
    const [x, y] = xy(p.lon, p.lat);
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'marker');
    g.setAttribute('transform', `translate(${x} ${y})`);
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${p.name}, ${p.location}, ${p.district} district`);
    g.innerHTML = '<circle class="bloom" r="9"/><circle class="dot" r="9"/>';
    g.addEventListener('pointerenter', () => show(g, p));
    g.addEventListener('pointerleave', e => e.pointerType === 'mouse' && hide(g));
    g.addEventListener('focus', () => show(g, p));
    g.addEventListener('blur', () => hide(g));
    g.addEventListener('click', e => { e.stopPropagation(); show(g, p); });
    markers.appendChild(g);
  });
  // Touch: tapping elsewhere closes the bubble.
  document.addEventListener('click', () => openDot && hide(openDot));
  window.addEventListener('resize', () => openDot && hide(openDot));
})();
