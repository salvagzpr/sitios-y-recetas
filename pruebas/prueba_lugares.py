"""Prueba de los lugares que no son de comer, con servicios simulados: python3 prueba_lugares.py carpeta_leaflet carpeta_capturas"""
import json,sys,re,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
lib=Path(sys.argv[1]);cap=Path(sys.argv[2]);cap.mkdir(exist_ok=True);raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/sitios-y-recetas/';G='https://script.google.com/macros/s/PRUEBA/exec';K='a'*40;err=[];pedidos=[]
f=lambda i,n,gr,cat,lat,lng,**k:{'id':i,'n':n,'cat':cat,'dir':'Sevilla','lat':str(lat),'lng':str(lng),'est':'Por visitar',**({'gr':gr} if gr else {}),**k}
H={'veces':{},'recetas':{},'sitios':{x['id']:x for x in[f('a','Bar Uno','','Tradicional y tapas',37.386,-5.998),f('b','Parque Grande','verde','Parque',37.374,-5.988),f('c','Hotel Sol','hotel','Hotel',37.3862,-5.9979,web='https://hotel.es'),f('d','Pueblo Lejano','pueblo','Pueblo',44.246,3.924),f('e','Castillo Alto','monum','Castillo',37.47,-5.633,est='Visitado',pts='5',op='Vale la pena',img='https://malo.es/x.jpg')]}}
PH={'Alhambra':('tourism','attraction','Granada',-3.5881,37.1761),'Ronda':('place','town','',-5.1613,36.7423),'Cabo':('highway','residential','',0,0)}
def red(r):
    u=r.request.url;j=lambda o:r.fulfill(json=o,headers={'access-control-allow-origin':'*'})
    if u.startswith(O):
        p=raiz/(U.unquote(U.urlparse(u).path).split('/sitios-y-recetas/')[1] or 'index.html');return r.fulfill(path=p) if p.exists() else r.fulfill(status=404)
    if 'leaflet' in u:return r.fulfill(path=lib/('leaflet.js' if '.js' in u else 'leaflet.css'))
    if u.startswith(G):
        q=json.loads(r.request.post_data);op=q['op'];pedidos.append(op)
        if op=='todo':return j({'ok':True,'r':{k:list(v.values()) for k,v in H.items()}})
        if op=='lote':
            for c in q['c']:
                if c['d']:H[q['h']][c['id']]=c['d']
                else:H[q['h']].pop(c['id'],None)
            return j({'ok':True})
        if op=='enlace':return j({'ok':True,'r':{'n':'Mercadillo del Jueves','dir':'C. Feria, 41003 Sevilla','lat':'37.3975','lng':'-5.9912','maps':q['u']}})
        if op=='datos':return j({'ok':True,'r':{'tel':'954111222','ano':'1965','fach':{'o':'foto','pared':'#ffffff','rot':{'f':'#112233'}},'fuen':'su web','ia':True}})
    if 'photon' in u:
        q=U.unquote_plus(u.split('&q=')[1]);return j({'features':[{'geometry':{'coordinates':[b,a]},'properties':{'name':n,'osm_key':k,'osm_value':v,'city':c,'state':'Andalucía','country':'España'}} for n,(k,v,c,b,a) in PH.items() if n in q]})
    if 'wikipedia.org' in u:
        q=U.parse_qs(U.urlparse(u).query)['gsrsearch'][0]
        if 'Alhambra' in q and '//es.' in u:return j({'query':{'pages':{'1':{'index':1,'title':'Alhambra','fullurl':'https://es.wikipedia.org/wiki/Alhambra','extract':'La Alhambra es un <b>complejo</b> monumental.','thumbnail':{'source':"https://thumb.wikimedia.org/x/500px-l'a.jpg"},'coordinates':[{'lat':37.1769,'lon':-3.5897}]},'2':{'index':0,'title':'Alhambra (Ciudad Real)','fullurl':'https://es.wikipedia.org/wiki/Otra','coordinates':[{'lat':38.9,'lon':-3.05}]}}}})
        return j({'batchcomplete':''})
    if 'overpass' in u:return j({'elements':[]})
    if 'nominatim' in u:return j([])
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def nueva(**k):
        c=b.new_context(**{'viewport':{'width':390,'height':800},'locale':'es-ES','timezone_id':'Europe/Madrid','service_workers':'block',**k});c.route('**/*',red);g=c.new_page();g.on('pageerror',lambda x:err.append(str(x)));return g
    g=nueva();s=lambda n:(g.wait_for_timeout(500),g.screenshot(path=cap/f'L{n}.png'));ck=lambda t:g.locator('#dlg').get_by_role('button',name=t).first.click();lib_=lambda:g.wait_for_function("!document.querySelector('#dlg').open");LINK=O+'#enlace='+U.quote(G+'|'+K,safe='')
    bar=lambda t:g.locator(f'.bar[aria-label*="{t}"]');filtro=lambda t:(g.locator('.banderola',has_text=t).first.evaluate('b=>b.click()'),g.wait_for_timeout(600));total=lambda:g.evaluate("[...document.querySelectorAll('.pincho')].length+[...document.querySelectorAll('.monton u')].reduce((a,u)=>a+ +u.textContent,0)")
    g.goto(LINK);g.wait_for_selector('.bar');g.wait_for_timeout(700)
    # El mapa reúne todo; lo antiguo, sin ámbito, cuenta como comer
    assert g.locator('.bar').count()==5 and total()==5 and g.locator('.banderola',has_text='Comer 1').count()==1;s('1-mapa')
    filtro('Hoteles');assert g.locator('.bar').count()==1 and total()==1;g.locator('.pincho').evaluate('b=>b.parentNode.click()');n=g.locator('#etiqueta');assert 'Hotel Sol' in n.inner_text() and n.get_by_role('link',name='Web').get_attribute('href')=='https://hotel.es' and 'google.com/maps' in n.get_by_role('link',name='Google Maps').get_attribute('href');s('2-etiqueta');n.get_by_role('button',name='Más').click();assert g.get_by_role('heading',name='Hotel Sol').is_visible() and g.locator('.postal.dibujo svg').count();ck('Cerrar');lib_()
    filtro('Todo');assert n.is_hidden() and g.locator('.bar').count()==5;assert g.evaluate("mapa.getBounds().contains([44.246,3.924])&&mapa.getBounds().contains([37.374,-5.988])")
    # Montón: al tocarlo se acerca hasta separar
    assert g.locator('.monton').count()>=1;g.locator('.monton').first.evaluate('b=>b.parentNode.click()');g.wait_for_timeout(900);assert total()==5
    filtro('Descubiertos');assert g.locator('.bar').count()==1;filtro('Descubiertos');assert g.locator('.bar').count()==5
    # Una foto que no sea de Wikimedia no se carga
    bar('Castillo Alto').evaluate('b=>b.click()');assert g.locator('.postal img').count()==0 and g.get_by_text('Vale la pena').is_visible();ck('Cerrar');lib_()
    # Alta desde el buscador: ámbito, tipo, foto y descripción solos; no hay consulta al script para un monumento
    antes=pedidos.count('datos');g.click('#anade');g.fill('#q','Alhambra');ck('Buscar');g.wait_for_selector('[data-i]');assert 'Monumento · Granada' in g.inner_text('#res');g.locator('[data-i]').click();assert g.locator('[data-g0=monum]').get_attribute('aria-pressed')=='true' and g.input_value('#c')=='Monumento';s('3-alta');ck('Guardar');lib_();g.wait_for_timeout(1500)
    x=[v for v in H['sitios'].values() if v['n']=='Alhambra'][0];assert x['gr']=='monum' and x['wiki'].endswith('/Alhambra') and x['img'].startswith('https://thumb') and x['dato']=='La Alhambra es un <b>complejo</b> monumental.',x;assert pedidos.count('datos')==antes
    bar('Alhambra').evaluate('b=>b.click()');assert g.locator('.postal img').get_attribute('src')==x['img'] and g.locator('.tarjeta b',has_text='complejo').count()==0 and g.get_by_role('link',name='Wikipedia',exact=True).is_visible();s('4-ficha');ck('Editar');g.locator('[data-g0=museo]').click();assert g.input_value('#c')=='Museo';ck('Guardar');lib_();assert g.locator('.banderola',has_text='Museos 1').count()
    g.click('#anade');g.fill('#q','Ronda');ck('Buscar');g.wait_for_selector('[data-i]');assert 'Pueblo · Andalucía, España' in g.inner_text('#res');g.locator('[data-i]').click();ck('Guardar');lib_()
    g.click('#anade');g.fill('#q','Cabo');ck('Buscar');g.wait_for_selector('#res .err')
    g.fill('#q','Ronda Alcalá');ck('Buscar');g.wait_for_selector('#res .ojo')
    # A mano y sin pista: hay que decir qué es
    ck('Escribirlo a mano');g.fill('#n','Algo');ck('Guardar');assert g.get_by_text('Elija qué es').is_visible();g.locator('[data-g0=otro]').click();ck('Guardar');g.wait_for_selector('#coloca:not([hidden])');g.wait_for_timeout(600);g.mouse.click(90,200);g.wait_for_timeout(400);assert g.locator('#coloca').is_hidden()
    # Sin colocar: aparece en la lista al momento
    n=g.locator('.bar').count();g.click('#anade');ck('Escribirlo a mano');g.fill('#n','Sin sitio');g.locator('[data-g0=verde]').click();ck('Guardar');g.wait_for_selector('#nocol');g.wait_for_timeout(500);g.click('#nocol');g.wait_for_timeout(300);assert g.locator('.bar').count()==n+1 and g.locator('.bar[aria-label*="Sin sitio"] .acera').inner_text()=='Sin colocar'
    # Compartido desde Google Maps
    g.goto(O+'?ctexto='+U.quote('Mercadillo https://maps.app.goo.gl/abc'));g.wait_for_selector('#dlg #n');assert g.locator('[data-g0=mercado]').get_attribute('aria-pressed')=='true';ck('Guardar');lib_()
    # Un hotel sí pide datos al script, y una fachada de bar no se le cuela
    bar('Hotel Sol').evaluate('b=>b.click()');ck('Buscar');g.wait_for_timeout(900);x=H['sitios']['c'];g.wait_for_timeout(900);x=H['sitios']['c'];assert x.get('tel')=='954111222' and not x.get('fach') and not x.get('ano'),x;ck('Cerrar');lib_()
    # Mismo nombre y distinta cosa: no vale
    assert g.evaluate("[['iglesia','san','nicolas'],['mirador','san','nicolas'],['alhambra']].map(t=>otraCosa(t,['mirador','san','nicolas']))")==[True,False,False]
    assert g.evaluate("[['Église Saint-Nicolas','Mirador de San Nicolás'],['Château de Ronda','Castillo de Ronda'],['Parque de atracciones Isla','Isla']].map(([a,b])=>otroAmbito(a,b))")==[True,False,False] and g.evaluate("adivinaGrupo('Parque de atracciones Isla').gr")=='ocio' and g.evaluate("['Ronda Alcalá','Barrio Alto','Cala Salada','Río Huesna'].map(n=>adivinaGrupo(n).gr||'')")==['','','playa','campo']
    # Solo mapa, y se recuerda
    g.click('#amplia');g.wait_for_timeout(600);assert g.locator('#calle').is_hidden();s('5-solo-mapa');g.goto(O);g.wait_for_selector('.banderola');assert g.locator('body.amplio').count()==1;g.click('#amplia');g.wait_for_timeout(500)
    # Comer: solo bares; un museo dado de alta allí lleva al mapa
    n=g.locator('.bar').count();g.locator('nav [data-v=comer]').click();g.wait_for_timeout(900);assert g.locator('.bar').count()==1 and g.locator('#titulo').inner_text().endswith('Bares');g.locator('#sitios [data-ir]').click();g.wait_for_timeout(800);assert g.locator('#recetas').is_visible();g.locator('nav [data-v=sitios]').click();g.wait_for_timeout(700);g.locator('nav [data-v=comer]').click();g.wait_for_timeout(700);assert g.locator('#recetas').is_visible();g.locator('nav [data-v=sitios]').click();g.wait_for_timeout(700);assert g.locator('.bar').count()==n
    for w,h in((320,568),(360,740),(1200,760),(1229,476),(800,360)):
        m=nueva(viewport={'width':w,'height':h});m.goto(LINK);m.wait_for_selector('.bar');m.evaluate("Cielo.pinta(new Date('2027-05-10T12:00'))");m.wait_for_timeout(600);m.screenshot(path=cap/f'L9-{w}.png');assert m.evaluate('document.documentElement.scrollWidth<=innerWidth')
        m.locator('nav [data-v=comer]').click();m.wait_for_timeout(700);assert m.evaluate("[...document.querySelectorAll('#sitios .rotulos button')].filter(b=>b.offsetWidth).every(b=>b.getBoundingClientRect().right<=innerWidth)"),w
assert not err,err;print('lugares correctos')
