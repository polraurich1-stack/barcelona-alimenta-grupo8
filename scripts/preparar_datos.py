"""Barcelona Alimenta · preparación de datos del dashboard (Grupo 8, Gestión de Proyectos UAB 2026/27).

Descarga los datasets de Open Data BCN (CC BY 4.0) y genera los ficheros de data/:
  barrios.geojson, indicadores_barrios.json, indicadores_barrios.csv, puntos_alimentacion.json

Uso:   pip install shapely
       python scripts/preparar_datos.py            # descarga de la API y escribe en data/
       python scripts/preparar_datos.py --cache c  # guarda/reutiliza las descargas en la carpeta c
"""
import json, math, sys, os, collections, statistics, urllib.request, urllib.parse, argparse
from shapely.geometry import shape, Point, mapping
ap = argparse.ArgumentParser(); ap.add_argument('--cache'); ap.add_argument('--out', default=os.path.join(os.path.dirname(__file__), '..', 'data'))
A = ap.parse_args(); OUT = A.out
API = 'https://opendata-ajuntament.barcelona.cat/data/api/action/'
SOURCES = {  # recurso del datastore de Open Data BCN
  'mercats': ('datastore_search', {'resource_id': '9caf3470-f325-4079-9884-8bc819104884', 'limit': 5000}),   # Mercats municipals
  'horts':   ('datastore_search', {'resource_id': '47f5bed1-d962-468c-88d0-c4e75c7c5662', 'limit': 5000}),   # Horts urbans
  'fires':   ('datastore_search_sql', {'sql': 'SELECT * FROM "2e123ea9-1819-46cf-a545-be61151fa97d" WHERE "secondary_filters_name"=\'Mercats i fires al carrer\''}),
  'padro':   ('datastore_search', {'resource_id': '3057b89d-9713-4001-8f07-a6fb122a152b', 'limit': 10000}),  # Padró 2026 per sexe i secció censal
  'renda':   ('datastore_search', {'resource_id': 'f18e28ed-dcee-4904-b350-52088201a7a0', 'limit': 10000}),  # Renda disponible 2023 per secció censal
}
BARRIS_URL = 'https://raw.githubusercontent.com/martgnz/bcn-geodata/master/barris/barris.geojson'
def get(url, name):
    if A.cache and os.path.exists(os.path.join(A.cache, name)): return json.load(open(os.path.join(A.cache, name)))
    with urllib.request.urlopen(url, timeout=60) as r: d = json.load(r)
    if A.cache: os.makedirs(A.cache, exist_ok=True); json.dump(d, open(os.path.join(A.cache, name), 'w'))
    return d
def recs(f):
    action, params = SOURCES[f]
    return get(API + action + '?' + urllib.parse.urlencode(params), f + '.json')['result']['records']
g = get(BARRIS_URL, 'barris.geojson')
barris = []
for f in g['features']:
    p = f['properties']; geom = shape(f['geometry'])
    barris.append({'code': int(p['BARRI']), 'name': p['NOM'], 'district': int(p['DISTRICTE']), 'geom': geom})
def which(lat, lon):
    pt = Point(lon, lat)
    for b in barris:
        if b['geom'].contains(pt): return b['code']
    return min(barris, key=lambda b: b['geom'].distance(pt))['code']
NONFOOD = {'Mercat Dominical de Sant Antoni', 'Mercat Encants Barcelona - Fira de Bellcaire', 'Mercat Encants de Sant Antoni', 'Mercat de les Flors *Les Rambles'}
FOODFAIRS = {'Fira Tradicional de Productes Naturals de la Plaça Sagrada Família', "Fira d'Embotits Artesanals *Plaça de Sarrià",
  'Fira de Productes Tradicionals Catalans *Plaça del Pi', "Fira del Col·lectiu d'Artesans d'Alimentació *Plaça del Pi",
  'Mercat de Pagès de Sants-Les Corts', 'Mercat de la Terra Slow Food Barcelona'}
pts = {}
for tipo, f, keep in [('mercat', 'mercats', lambda n: n not in NONFOOD), ('hort', 'horts', lambda n: True), ('fira', 'fires', lambda n: n in FOODFAIRS)]:
    for r in recs(f):
        if not keep(r['name']): continue
        lat, lon = float(r['geo_epgs_4326_lat']), float(r['geo_epgs_4326_lon'])
        k = (tipo, r['name'].strip(), round(lat, 5), round(lon, 5))
        if k in pts: continue
        addr = (r.get('addresses_road_name') or '') + (' ' + str(r['addresses_start_street_number']) if r.get('addresses_start_street_number') else '')
        pts[k] = {'tipo': tipo, 'nombre': r['name'].replace(' *', ' · ').strip(), 'lat': round(lat, 6), 'lon': round(lon, 6), 'direccion': addr.strip(), 'barri': which(lat, lon)}
pts = list(pts.values())
pop = collections.Counter(); 
for r in recs('padro'): pop[int(r['Codi_Barri'])] += float(r['Valor'])
ren = collections.defaultdict(list)
for r in recs('renda'): ren[int(r['Codi_Barri'])].append(float(r['Import_Euros']))
mk = [p for p in pts if p['tipo'] == 'mercat']
def hav(a, b, c, d):
    R = 6371; p1, p2 = math.radians(a), math.radians(c); dp = p2 - p1; dl = math.radians(d - b)
    return 2 * R * math.asin(math.sqrt(math.sin(dp/2)**2 + math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2))
rows = []
for b in barris:
    c = b['geom'].representative_point() if not b['geom'].centroid.within(b['geom']) else b['geom'].centroid
    cnt = collections.Counter(p['tipo'] for p in pts if p['barri'] == b['code'])
    n = sum(cnt.values()); P = int(pop[b['code']])
    near = min(mk, key=lambda m: hav(c.y, c.x, m['lat'], m['lon'])); d = hav(c.y, c.x, near['lat'], near['lon'])
    rows.append({'codigo': b['code'], 'barrio': b['name'], 'distrito': b['district'], 'poblacion': P,
      'renta': round(statistics.mean(ren[b['code']])), 'mercados': cnt['mercat'], 'huertos': cnt['hort'], 'ferias': cnt['fira'],
      'puntos': n, 'puntos_10k': round(n / P * 1e4, 2), 'dist_mercado_km': round(d, 2), 'mercado_cercano': near['nombre']})
def pct(vals, v): return 100 * sum(x < v for x in vals) / (len(vals) - 1)
dists = [r['dist_mercado_km'] for r in rows]; rents = [r['renta'] for r in rows]; dens = [r['puntos_10k'] for r in rows]
for r in rows:
    r['prioridad'] = round((pct(dists, r['dist_mercado_km']) + (100 - pct(rents, r['renta'])) + (100 - pct(dens, r['puntos_10k']))) / 3, 1)
order = sorted(rows, key=lambda r: -r['prioridad'])
for i, r in enumerate(order): r['rank_prioridad'] = i + 1
rows.sort(key=lambda r: r['codigo'])
DN = {1:'Ciutat Vella',2:'Eixample',3:'Sants-Montjuïc',4:'Les Corts',5:'Sarrià-Sant Gervasi',6:'Gràcia',7:'Horta-Guinardó',8:'Nou Barris',9:'Sant Andreu',10:'Sant Martí'}
for r in rows: r['distrito_nombre'] = DN[r['distrito']]
feats = []
for b in barris:
    geom = b['geom'].simplify(0.00012, preserve_topology=True)
    gj = json.loads(json.dumps(mapping(geom)), parse_float=lambda s: round(float(s), 5))
    feats.append({'type': 'Feature', 'properties': {'codigo': b['code'], 'barrio': b['name']}, 'geometry': gj})
json.dump({'type': 'FeatureCollection', 'features': feats}, open(f"{OUT}/barrios.geojson", 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(rows, open(f"{OUT}/indicadores_barrios.json", 'w'), ensure_ascii=False, indent=1)
json.dump(pts, open(f"{OUT}/puntos_alimentacion.json", 'w'), ensure_ascii=False, indent=1)
import csv
with open(f"{OUT}/indicadores_barrios.csv", 'w', newline='') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)
print('puntos', collections.Counter(p['tipo'] for p in pts), 'pob', sum(r['poblacion'] for r in rows), 'barrios sin puntos', sum(r['puntos']==0 for r in rows))
for r in order[:10]: print(r['rank_prioridad'], r['barrio'], r['poblacion'], r['renta'], r['puntos'], r['puntos_10k'], r['dist_mercado_km'], r['prioridad'])
