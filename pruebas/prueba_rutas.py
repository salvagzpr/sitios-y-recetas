"""Rutas con trazado, con datos inventados: python3 prueba_rutas.py carpeta_leaflet carpeta_capturas [ruta.json]"""
import json,sys,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
lib=Path(sys.argv[1]);cap=Path(sys.argv[2]);cap.mkdir(exist_ok=True);raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/sitios-y-recetas/';G='https://script.google.com/macros/s/PRUEBA/exec';K='a'*40;err=[]
# Ejemplo de la documentación de Google: tres puntos en California
r0=json.load(open(sys.argv[3])) if len(sys.argv)>3 else {'id':'r','n':'Ruta larga','gr':'ruta','cat':'Ruta en coche','dir':'De aquí allí','lat':'38.5','lng':'-120.2','est':'Por visitar','nota':'1. Recto\n2. Derecha','maps':'https://www.google.com/maps/dir/?api=1&origin=a&destination=b','ruta':'_p~iF~ps|U_ulLnnqC_mqNvxq`@'}
H={'veces':[],'recetas':[],'sitios':[r0,{'id':'b','n':'Parque Grande','gr':'verde','cat':'Parque','dir':'Sevilla','lat':'37.374','lng':'-5.988','est':'Por visitar'},{'id':'m','n':'Ruta rota','gr':'ruta','cat':'Ruta en coche','lat':'37.3','lng':'-6','est':'Por visitar','ruta':'~~~~'}]}
def red(r):
    u=r.request.url;j=lambda o:r.fulfill(json=o,headers={'access-control-allow-origin':'*'})
    if u.startswith(O):
        p=raiz/(U.unquote(U.urlparse(u).path).split('/sitios-y-recetas/')[1] or 'index.html');return r.fulfill(path=p) if p.exists() else r.fulfill(status=404)
    if 'leaflet' in u:return r.fulfill(path=lib/('leaflet.js' if '.js' in u else 'leaflet.css'))
    if u.startswith(G):
        q=json.loads(r.request.post_data)
        if q['op']=='lote':H['sitios']=[c['d'] if c['id']==x['id'] else x for x in H['sitios'] for c in [next((c for c in q['c'] if c['id']==x['id'] and c['d']),{'id':None})]]
        return j({'ok':True,'r':H if q['op']=='todo' else None})
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for w,h in((390,800),(1200,760)):
        c=b.new_context(viewport={'width':w,'height':h},locale='es-ES',service_workers='block');c.route('**/*',red);g=c.new_page();g.on('pageerror',lambda x:err.append(str(x)))
        g.goto(O+'#enlace='+U.quote(G+'|'+K,safe=''));g.wait_for_selector('.bar');g.wait_for_timeout(900);g.evaluate("Cielo.pinta(new Date('2027-05-10T12:00'))")
        assert g.evaluate('S.todas().map(s=>linea(s).length)').count(0)==2;L=g.evaluate(f'linea(S.una({json.dumps(r0["id"])}))')
        if len(sys.argv)<4:assert L==[[38.5,-120.2],[40.7,-120.95],[43.252,-126.453]],L
        g.locator('.banderola',has_text='Rutas').evaluate('b=>b.click()');g.wait_for_timeout(900);assert g.locator('#mapa path.leaflet-interactive').count()==2;assert g.evaluate(f'linea(S.una({json.dumps(r0["id"])})).every(x=>mapa.getBounds().contains(x))');g.screenshot(path=cap/f'R1-{w}.png')
        g.locator('.bar',has_text=r0['n']).or_(g.locator(f'.bar[aria-label*="{r0["n"]}"]')).first.evaluate('b=>b.click()');g.wait_for_timeout(500);assert g.locator('.tarjeta').count()==0;g.screenshot(path=cap/f'R2-{w}.png')
        g.locator('#dlg [data-ru]').click();g.wait_for_timeout(1300);assert not g.evaluate('D.open') and g.evaluate(f'linea(S.una({json.dumps(r0["id"])})).every(x=>mapa.getBounds().contains(x))');g.screenshot(path=cap/f'R3-{w}.png')
        g.evaluate(f'etiqueta({json.dumps(r0["id"])})');g.wait_for_timeout(300);assert g.locator('#etiqueta a').get_attribute('href')==r0['maps'];g.screenshot(path=cap/f'R4-{w}.png');g.locator('#etiqueta [data-mas]').click();g.wait_for_timeout(300);g.locator('#dlg [data-ed]').click();g.locator('#dlg [data-g]').last.click();g.wait_for_timeout(1500);assert next(x for x in H['sitios'] if x['id']==r0['id'])['ruta']==r0['ruta'] # editar no pierde el trazado
        assert g.evaluate('document.documentElement.scrollWidth<=innerWidth')
assert not err,err;print('rutas correctas')
