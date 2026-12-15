// Barcelona Alimenta · dashboard (Grupo 8, Gestión de Proyectos UAB 2026/27)
// Datos: Open Data BCN (CC BY 4.0). Indicadores calculados con scripts/preparar_datos.py
(async function () {
  const [geo, rows, pts] = await Promise.all([
    fetch('data/barrios.geojson').then(r => r.json()),
    fetch('data/indicadores_barrios.json').then(r => r.json()),
    fetch('data/puntos_alimentacion.json').then(r => r.json())
  ]);
  const byCode = new Map(rows.map(r => [r.codigo, r]));
  const fmt = (n, d = 0) => n.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
  const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

  const ORANGE = ['#FBE7D6', '#F5C29A', '#E9925A', '#C8651F', '#8A3F0E'];
  const GREEN = ['#EAF2EA', '#BFDCC4', '#86BD93', '#4A8E5F', '#245A38'];
  const SLATE = ['#EEF1F5', '#C9D3E0', '#9AAAC2', '#66799A', '#3B4A66'];
  const IND = {
    prioridad: { label: 'Índice de prioridad', unit: '0–100', colors: ORANGE, d: 1, worseHigh: true,
      help: 'Más alto = más lejos de un mercado, menos puntos por habitante y menos renta.' },
    puntos_10k: { label: 'Puntos por 10.000 hab.', unit: 'puntos', colors: GREEN, d: 2, worseHigh: false, zero: true,
      help: 'Mercados municipales, huertos urbanos y ferias alimentarias dentro del barrio.' },
    dist_mercado_km: { label: 'Distancia al mercado más cercano', unit: 'km', colors: ORANGE, d: 2, worseHigh: true,
      help: 'En línea recta desde el centro del barrio al mercado municipal más cercano.' },
    renta: { label: 'Renta disponible por persona', unit: '€/año', colors: SLATE, d: 0, worseHigh: false,
      help: 'Media de las secciones censales del barrio (2023).' }
  };
  const med = Object.fromEntries(Object.keys(IND).map(k => [k, median(rows.map(r => r[k]))]));

  function breaks(k) {
    let v = rows.map(r => r[k]);
    if (IND[k].zero) v = v.filter(x => x > 0);
    v.sort((a, b) => a - b);
    return [1, 2, 3, 4].map(i => v[Math.floor(i * v.length / 5)]);
  }
  function color(k, val) {
    if (IND[k].zero && val === 0) return '#F7D2B6';
    const b = breaks(k); let i = 0; while (i < 4 && val >= b[i]) i++;
    return IND[k].colors[i];
  }
  function intervention(r) {
    if (r.dist_mercado_km >= 1) return ['Mercado itinerante semanal', ''];
    if (r.huertos === 0 && r.poblacion >= 10000) return ['Huerto comunitario con compostaje', 'h'];
    return ['Punto de venta de circuito corto', 'c'];
  }

  // KPIs
  const total = pts.length, sin = rows.filter(r => r.puntos === 0), popSin = sin.reduce((a, r) => a + r.poblacion, 0);
  const popTot = rows.reduce((a, r) => a + r.poblacion, 0), lejos = rows.filter(r => r.dist_mercado_km >= 1);
  const c = t => pts.filter(p => p.tipo === t).length;
  document.getElementById('kpis').innerHTML = [
    [fmt(total), `puntos de alimentación de proximidad (${c('mercat')} mercados, ${c('hort')} huertos, ${c('fira')} ferias)`, ''],
    [`${sin.length} de 73`, 'barrios sin ningún punto dentro de sus límites', 'warn'],
    [`${fmt(100 * popSin / popTot, 0)} %`, `de la población vive en esos barrios (${fmt(popSin)} personas)`, 'warn'],
    [`${lejos.length}`, 'barrios a 1 km o más del mercado municipal más cercano', 'warn']
  ].map(([v, l, cl]) => `<div class="kpi"><div class="v ${cl}">${v}</div><div class="l">${l}</div></div>`).join('');

  // Mapa
  const map = L.map('map', { zoomSnap: 0.25, zoomDelta: 0.5, wheelPxPerZoomLevel: 120, scrollWheelZoom: true, minZoom: 11, maxZoom: 17,
    maxBounds: [[41.25, 1.95], [41.55, 2.35]], maxBoundsViscosity: 0.8 }).setView([41.395, 2.165], 12.25);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Mapa base © Esri, HERE, Garmin, © OpenStreetMap', maxZoom: 17, maxNativeZoom: 16 }).addTo(map);
  let current = 'prioridad', selected = null;
  const layer = L.geoJSON(geo, {
    style: f => ({ weight: 1, color: '#FFFDF7', fillOpacity: .85, fillColor: color(current, byCode.get(f.properties.codigo)[current]) }),
    onEachFeature: (f, l) => {
      const r = byCode.get(f.properties.codigo);
      l.bindTooltip(() => `<b>${r.barrio}</b><br>${IND[current].label}: ${fmt(r[current], IND[current].d)} ${IND[current].unit === '0–100' ? '' : IND[current].unit}`, { sticky: true });
      l.on('click', () => select(r.codigo));
    }
  }).addTo(map);
  const cityBounds = layer.getBounds();
  map.fitBounds(cityBounds, { padding: [10, 10] });

  // Nombres de barrio: aparecen al acercarse
  const nameLabels = L.layerGroup();
  layer.eachLayer(l => {
    const r = byCode.get(l.feature.properties.codigo);
    nameLabels.addLayer(L.marker(l.getBounds().getCenter(), { interactive: false, keyboard: false,
      icon: L.divIcon({ className: 'blabel', html: `<span>${r.barrio}</span>`, iconSize: null }) }));
  });
  const syncLabels = () => map.getZoom() >= 13.5 ? nameLabels.addTo(map) : map.removeLayer(nameLabels);
  map.on('zoomend', syncLabels);

  // Ampliar / reducir el mapa
  const box = document.getElementById('mapbox'), bExp = document.getElementById('btn-expand');
  function setExpanded(on) {
    box.classList.toggle('expanded', on); document.body.classList.toggle('noscroll', on); document.body.classList.toggle('mapexp', on);
    bExp.setAttribute('aria-pressed', on); bExp.textContent = on ? '✕ Cerrar mapa ampliado' : '⤢ Ampliar mapa';
    setTimeout(() => { map.invalidateSize(); }, 60);
  }
  bExp.addEventListener('click', () => setExpanded(!box.classList.contains('expanded')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('expanded')) setExpanded(false); });
  document.getElementById('btn-reset').addEventListener('click', () => map.flyToBounds(cityBounds, { padding: [10, 10], duration: .6 }));
  const zoomTo = code => layer.eachLayer(l => { if (l.feature.properties.codigo === code) map.flyToBounds(l.getBounds(), { maxZoom: 15, padding: [30, 30], duration: .6 }); });

  // Ir a un barrio
  const sel = document.getElementById('goto');
  sel.innerHTML += [...rows].sort((a, b) => a.barrio.localeCompare(b.barrio, 'es')).map(r => `<option value="${r.codigo}">${r.barrio} (${r.distrito_nombre})</option>`).join('');
  sel.addEventListener('change', () => { if (sel.value) { select(+sel.value); zoomTo(+sel.value); } });
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 17, maxNativeZoom: 16, pane: 'shadowPane' }).addTo(map);

  const PCOL = { mercat: '#1F2A1E', hort: '#3E9C5A', fira: '#E07A2F' };
  const PNAME = { mercat: 'Mercado municipal', hort: 'Huerto urbano', fira: 'Feria alimentaria' };
  const groups = {};
  for (const t of Object.keys(PCOL)) {
    groups[t] = L.layerGroup(pts.filter(p => p.tipo === t).map(p => L.circleMarker([p.lat, p.lon], {
      radius: t === 'mercat' ? 6 : 5, color: '#FFFFFF', weight: 2, fillColor: PCOL[t], fillOpacity: 1 })
      .bindTooltip(`<b>${p.nombre}</b><br>${PNAME[t]} · ${byCode.get(p.barri).barrio}`))).addTo(map);
  }
  document.querySelectorAll('.layers input').forEach(i => i.addEventListener('change', () => {
    i.checked ? groups[i.dataset.t].addTo(map) : map.removeLayer(groups[i.dataset.t]);
  }));

  // Selector de indicador + leyenda
  const seg = document.getElementById('ind');
  seg.innerHTML = Object.entries(IND).map(([k, o]) => `<button role="radio" aria-checked="${k === current}" data-k="${k}">${o.label}</button>`).join('');
  seg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    current = b.dataset.k;
    seg.querySelectorAll('button').forEach(x => x.setAttribute('aria-checked', x === b));
    layer.setStyle(f => ({ fillColor: color(current, byCode.get(f.properties.codigo)[current]) }));
    legend();
  });
  function legend() {
    const o = IND[current], b = breaks(current), d = o.d;
    const lab = [`menos de ${fmt(b[0], d)}`, `${fmt(b[0], d)} – ${fmt(b[1], d)}`, `${fmt(b[1], d)} – ${fmt(b[2], d)}`, `${fmt(b[2], d)} – ${fmt(b[3], d)}`, `${fmt(b[3], d)} o más`];
    let h = `<div class="t">${o.label} (${o.unit})</div>`;
    if (o.zero) h += `<div class="r"><span class="c" style="background:#F7D2B6"></span>0 · ningún punto en el barrio</div>`;
    h += lab.map((l, i) => `<div class="r"><span class="c" style="background:${o.colors[i]}"></span>${l}</div>`).join('');
    h += `<p class="hint" style="margin-top:8px">${o.help} Mediana de la ciudad: ${fmt(med[current], d)}.</p>`;
    document.getElementById('legend').innerHTML = h;
  }
  legend();

  // Ficha de barrio
  const panel = document.getElementById('panel');
  panel.innerHTML = `<h3>Elige un barrio</h3><p class="empty">Pulsa en el mapa, en la tabla o en el gráfico para ver sus indicadores comparados con la mediana de Barcelona.</p>`;
  function cmp(k, v) {
    const m = med[k]; if (v === m) return '<span class="cmp">igual que la mediana</span>';
    const worse = IND[k].worseHigh ? v > m : v < m;
    return `<span class="cmp ${worse ? 'bad' : 'good'}">${v > m ? 'por encima' : 'por debajo'} de la mediana (${fmt(m, IND[k].d)})</span>`;
  }
  function select(code) {
    const r = byCode.get(code); selected = code;
    layer.eachLayer(l => {
      const on = l.feature.properties.codigo === code, el = l.getElement && l.getElement();
      l.setStyle({ weight: on ? 3.5 : 1, color: '#FFFDF7' });
      if (el) el.classList.toggle('sel', on);
      if (on) l.bringToFront();
    });
    Object.values(groups).forEach(g => g.eachLayer(m => m.bringToFront()));
    const list = pts.filter(p => p.barri === code);
    const [iv] = intervention(r);
    panel.innerHTML = `<h3>${r.barrio}</h3><p class="d">${r.distrito_nombre} · ${fmt(r.poblacion)} habitantes (2026)</p>
      <div class="grid">
        <div class="m"><div class="v">${fmt(r.puntos_10k, 2)}</div><div class="l">puntos por 10.000 hab.</div>${cmp('puntos_10k', r.puntos_10k)}</div>
        <div class="m"><div class="v">${fmt(r.dist_mercado_km, 2)} km</div><div class="l">al mercado más cercano</div>${cmp('dist_mercado_km', r.dist_mercado_km)}</div>
        <div class="m"><div class="v">${fmt(r.renta)} €</div><div class="l">renta por persona</div>${cmp('renta', r.renta)}</div>
        <div class="m"><div class="v">${r.mercados} · ${r.huertos} · ${r.ferias}</div><div class="l">mercados · huertos · ferias</div></div>
      </div>
      <div class="prio">Prioridad <b>${fmt(r.prioridad, 1)}</b> / 100 · puesto ${r.rank_prioridad} de 73<br><span style="font-size:13px">Propuesta: ${iv}</span></div>
      <p class="d" style="margin-top:12px">Mercado municipal más cercano: <b>${r.mercado_cercano}</b></p>
      ${list.length ? `<ul>${list.map(p => `<li>${p.nombre} <span style="color:#4A5246">(${PNAME[p.tipo].toLowerCase()})</span></li>`).join('')}</ul>` : '<p class="d">No hay ningún punto de alimentación de proximidad dentro del barrio.</p>'}`;
  }

  // Ranking prioritarios
  const top = [...rows].sort((a, b) => a.rank_prioridad - b.rank_prioridad).slice(0, 10);
  document.querySelector('#rank tbody').innerHTML = top.map(r => {
    const [iv, cl] = intervention(r);
    return `<tr data-c="${r.codigo}"><td>${r.rank_prioridad}</td><td><b>${r.barrio}</b></td><td>${r.distrito_nombre}</td><td class="n">${fmt(r.poblacion)}</td><td class="n">${fmt(r.puntos_10k, 2)}</td><td class="n">${fmt(r.dist_mercado_km, 2)} km</td><td class="n">${fmt(r.renta)} €</td><td><span class="tag ${cl}">${iv}</span></td></tr>`;
  }).join('');

  // Tabla completa
  let sortK = 'prioridad', dir = -1;
  function drawAll() {
    const s = [...rows].sort((a, b) => (a[sortK] > b[sortK] ? 1 : a[sortK] < b[sortK] ? -1 : 0) * dir);
    document.querySelector('#all tbody').innerHTML = s.map(r => `<tr data-c="${r.codigo}"><td>${r.barrio}</td><td>${r.distrito_nombre}</td><td class="n">${fmt(r.poblacion)}</td><td class="n">${r.mercados}</td><td class="n">${r.huertos}</td><td class="n">${r.ferias}</td><td class="n">${fmt(r.puntos_10k, 2)}</td><td class="n">${fmt(r.dist_mercado_km, 2)}</td><td class="n">${fmt(r.renta)}</td><td class="n">${fmt(r.prioridad, 1)}</td></tr>`).join('');
    document.querySelectorAll('#all th').forEach(th => { th.setAttribute('aria-sort', th.dataset.k === sortK ? (dir > 0 ? 'ascending' : 'descending') : 'none'); });
  }
  document.querySelectorAll('#all th').forEach(th => th.addEventListener('click', () => {
    dir = sortK === th.dataset.k ? -dir : (th.dataset.k === 'barrio' || th.dataset.k === 'distrito_nombre' ? 1 : -1); sortK = th.dataset.k; drawAll();
  }));
  drawAll();
  document.querySelectorAll('#rank tbody, #all tbody').forEach(tb => tb.addEventListener('click', e => {
    const tr = e.target.closest('tr'); if (!tr) return;
    const code = +tr.dataset.c; select(code);
    zoomTo(code);
    document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));

  // Dispersión renta vs distancia
  const W = 1000, H = 440, m = { l: 56, r: 140, t: 14, b: 48 };
  const xs = rows.map(r => r.renta), ys = rows.map(r => r.dist_mercado_km);
  const x0 = 10000, x1 = Math.ceil(Math.max(...xs) / 10000) * 10000, y1 = Math.ceil(Math.max(...ys) * 2) / 2;
  const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), Y = v => H - m.b - v / y1 * (H - m.t - m.b);
  const topSet = new Set(top.map(r => r.codigo));
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de dispersión: renta por persona frente a distancia al mercado más cercano, un punto por barrio">`;
  for (let v = x0; v <= x1; v += 10000) svg += `<line x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H - m.b}" stroke="#E3DCC8"/><text x="${X(v)}" y="${H - m.b + 18}" font-size="12" text-anchor="middle" fill="#4A5246">${v / 1000}k €</text>`;
  for (let v = 0; v <= y1 + 1e-9; v += 0.5) svg += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#E3DCC8"/><text x="${m.l - 8}" y="${Y(v) + 4}" font-size="12" text-anchor="end" fill="#4A5246">${fmt(v, 1)}</text>`;
  svg += `<text x="${(W + m.l) / 2}" y="${H - 8}" font-size="12" text-anchor="middle" fill="#1F2A1E" font-weight="700">Renta disponible por persona</text>`;
  svg += `<text transform="translate(14 ${(H - m.b) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="#1F2A1E" font-weight="700">km al mercado más cercano</text>`;
  const placed = []; let labels = '';
  for (const r of [...rows].sort((a, b) => topSet.has(a.codigo) - topSet.has(b.codigo) || a.rank_prioridad - b.rank_prioridad)) {
    const t = topSet.has(r.codigo);
    svg += `<circle data-c="${r.codigo}" cx="${X(r.renta)}" cy="${Y(r.dist_mercado_km)}" r="${t ? 7 : 5}" fill="${t ? '#E07A2F' : '#2F6B45'}" fill-opacity="${t ? 1 : .55}" stroke="#FFFDF7" stroke-width="1.5" style="cursor:pointer"><title>${r.barrio}: ${fmt(r.renta)} €, ${fmt(r.dist_mercado_km, 2)} km</title></circle>`;
    if (t) {
      const lx = X(r.renta) + 9, ly = Y(r.dist_mercado_km) + 4;
      if (!placed.some(([a, b]) => Math.abs(b - ly) < 14 && Math.abs(a - lx) < 120)) { placed.push([lx, ly]); labels += `<text x="${lx}" y="${ly}" font-size="12" fill="#1F2A1E" stroke="#FFFDF7" stroke-width="3" paint-order="stroke">${r.barrio}</text>`; }
    }
  }
  svg += labels + '</svg>';
  const sc = document.getElementById('scatter'); sc.innerHTML = svg;
  sc.addEventListener('click', e => { const c = e.target.closest('circle'); if (c) { select(+c.dataset.c); document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' }); } });

  // Abre con el barrio más prioritario
  select(top[0].codigo);
})();
