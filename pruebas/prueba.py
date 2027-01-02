"""Prueba de la página con servicios simulados: python3 prueba.py copia.json carpeta_leaflet carpeta_capturas"""
import json,sys,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
copia=json.load(open(sys.argv[1]));copia['sitios']=[{**x,'est':'Por visitar'} for x in copia['sitios'] if x.get('gr','comer')=='comer'];lib=Path(sys.argv[2]);cap=Path(sys.argv[3]);cap.mkdir(exist_ok=True);raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/sitios-y-recetas/';G='https://script.google.com/macros/s/PRUEBA/exec';K='a'*40
H={'veces':{},'sitios':{x['id']:x for x in copia['sitios']},'recetas':{x['id']:x for x in copia['recetas']}};err=[];E={'gemini':0,'clave':1,'osm':1}
def red(r):
    u=r.request.url;j=lambda o:r.fulfill(json=o,headers={'access-control-allow-origin':'*'})
    if u.startswith(O):
        f=raiz/(U.unquote(U.urlparse(u).path).split('/sitios-y-recetas/')[1] or 'index.html');return r.fulfill(path=f) if f.exists() else r.fulfill(status=404)
    if 'leaflet' in u:return r.fulfill(path=lib/('leaflet.js' if '.js' in u else 'leaflet.css'))
    if u.startswith(G):
        q=json.loads(r.request.post_data);op=q['op']
        if q['k']!=K or not E['clave']:return j({'ok':False,'error':'clave'})
        if op=='todo':return j({'ok':True,'r':{k:list(v.values()) for k,v in H.items()}})
        if op=='lote':
            for c in q['c']:
                if c['d']:H[q['h']][c['id']]=c['d']
                else:H[q['h']].pop(c['id'],None)
            return j({'ok':True})
        if op=='buscar':return j({'ok':True,'r':[{'n':'Solomillo al whisky','url':'https://x.es/1','fue':'Web X'}]})
        if op=='leer':return j({'ok':True,'r':{'n':'Solomillo al whisky','ing':['1.500 g de solomillo','1/2 vaso de whisky','2-3 ajos','Sal <b>'],'pas':['Salsa:','Dorar 10 minutos.','Reducir media hora.'],'rac':'4 personas','t':'30 min','fue':'Web X','url':'https://x.es/1','img':''}})
        if op=='gemini':E['gemini']=1;return j({'ok':True,'r':'guardada'})
        if op=='foto':return j({'ok':True,'r':{'n':'Tortilla de la abuela','ing':['3 patatas','2 huevos [?]'],'pas':['Freír.','Cuajar.'],'rac':'4','t':'','nota':'Margen: poca sal','fue':'','dudas':['Los huevos: 2 o 7']}} if E['gemini'] else {'ok':False,'error':'sin clave de Gemini'})
        if op=='datos':return j({'ok':True,'r':{'tel':'954111222','ano':'1965','fuen':'OpenStreetMap','ia':False,'fach':E.get('fach') or {'o':'ia','pared':'#ffffff','pl':1,'rot':{'t':'toldo','f':'#112233','l':'#ffffff'},'hueco':'"><img onerror=1>'}}})
        if op=='enlace':return j({'ok':True,'r':{'n':'Bar Nuevo','dir':'C. Feria, 1, 41003 Sevilla','maps':q['u']}})
    if 'photon' in u:return j({'features':[] if 'Nuevo' in U.unquote(u) else [{'geometry':{'coordinates':[-5.99,37.39]},'properties':{'name':'Sushi Uno','osm_key':'amenity','osm_value':'restaurant','street':'Calle Sol','housenumber':'3','city':'Sevilla'}}]}) if E['osm'] else r.abort()
    if 'wikipedia' in u:return j({})
    if 'overpass' in u:return j({'elements':[{'tags':{'name':'Otro','phone':'600000000'}},{'tags':{'name':'Bar Nuevo','phone':'+34 955 00 00 00; 1','opening_hours':'Mo-Fr 12:00-16:00'}}]})
    if 'nominatim' in u:return j([{'lat':'37.40','lon':'-5.991','category':'highway','type':'x'}])
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    def nueva(**k):
        c=b.new_context(**{'viewport':{'width':390,'height':800},'locale':'es-ES','timezone_id':'Europe/Madrid','service_workers':'block','permissions':['clipboard-read','clipboard-write'],**k});c.route('**/*',red);g=c.new_page();g.on('pageerror',lambda x:err.append(str(x)));return g
    g=nueva();s=lambda n:(g.wait_for_timeout(500),g.screenshot(path=cap/f'{n}.png'));ck=lambda t:g.locator('#dlg').get_by_role('button',name=t).first.click();ab=lambda:g.locator('#dlg').is_visible();LINK=O+'#enlace='+U.quote(G+'|'+K,safe='')
    ab_=g.locator('#dlg');lib_=lambda:g.wait_for_function("!document.querySelector('#dlg').open");ficha=lambda t:g.locator(f'.bar[aria-label*="{t}"]').first.evaluate('b=>b.click()')
    g.goto(O);assert g.get_by_text('Falta su enlace personal').is_visible();g.goto('about:blank');g.goto(LINK);g.wait_for_selector('.bar');g.locator('nav [data-v=comer]').click();g.wait_for_timeout(900);s('1-calle');assert '#' not in g.url
    n=len(copia['sitios']);assert g.locator('.bar').count()==n;assert g.evaluate("[...document.querySelectorAll('.pincho')].length+[...document.querySelectorAll('.monton u')].reduce((a,u)=>a+ +u.textContent,0)")==sum(1 for x in copia['sitios'] if x.get('lat'))
    # Del plano a la calle y a la ficha
    g.locator('.pincho').last.evaluate('b=>b.parentNode.click()');g.wait_for_timeout(900);assert g.locator('.bar.on').count()==1;g.locator('.pincho.on').evaluate('b=>b.parentNode.click()');assert ab();ck('Cerrar');lib_()
    prim=copia['sitios'][0]['n'];ficha(prim);ck('Ya he ido');g.locator('[data-p="4"]').click();g.fill('#o','Muy bueno');s('2-opinion')
    # Atrás con cambios sin guardar: avisa y no pierde nada
    g.go_back();g.wait_for_timeout(300);assert ab() and g.input_value('#o')=='Muy bueno' and g.get_by_text('Hay cambios sin guardar').is_visible();ck('Guardar');lib_();assert g.locator('.bar.abierto').count()==1
    g.locator('.banderola',has_text='Por visitar').click();g.wait_for_timeout(600);assert g.locator('.bar').count()==n-1;g.locator('.banderola',has_text='Todos').click();g.wait_for_timeout(600)
    g.locator('#anade').click();g.fill('#q','sushi sevilla');E['osm']=0;ck('Buscar');g.wait_for_selector('.err');assert 'no responde' in g.inner_text('.err');E['osm']=1;ck('Buscar');g.wait_for_selector('[data-i]');g.locator('[data-i]').click();assert g.input_value('#c')=='Sushi y asiático';ck('Guardar');lib_();assert g.locator('.bar').count()==n+1
    # Abrir otra ventana justo después de cerrar una no la cierra
    ficha(prim);g.evaluate("cierra();indiceSitios()");g.wait_for_timeout(400);assert ab();g.fill('#dlg #q','sushi uno');assert g.locator('.indice button').count()==1;g.go_back();g.wait_for_timeout(300);assert not ab()
    # Repetido, borrar y deshacer
    g.locator('#anade').click();g.fill('#q','sushi');ck('Buscar');g.locator('[data-i]').click();assert g.locator('.ojo').is_visible();ck('Verlo');ck('Editar');ck('Borrar');ck('Pulse otra vez');lib_();assert g.locator('.bar').count()==n;g.get_by_role('button',name='Deshacer').click();assert g.locator('.bar').count()==n+1
    # Sin posición: se coloca tocando el plano
    g.locator('#anade').click();ck('Escribirlo a mano');g.fill('#n','Sin sitio');g.locator('[data-g0=comer]').click();ck('Guardar');g.wait_for_selector('#coloca:not([hidden])');g.wait_for_timeout(600);s('3-colocar');g.mouse.click(150,300);g.wait_for_timeout(500);assert g.locator('#coloca').is_hidden()
    g.goto(O+'?ctitulo=Bar%20Nuevo&ctexto='+U.quote('Bar Nuevo https://maps.app.goo.gl/abc'));g.wait_for_selector('#dlg #n');assert g.input_value('#n')=='Bar Nuevo' and 'aproximada' in g.input_value('#o');ck('Guardar');g.wait_for_timeout(1500)
    x=[v for v in H['sitios'].values() if v['n']=='Bar Nuevo'][0];assert x['lat']=='37.400000' and x['maps'].endswith('abc');assert any(v['n']=='Sin sitio' and v['lat'] for v in H['sitios'].values());assert any(v.get('op')=='Muy bueno' and v['pts']=='4' for v in H['sitios'].values())
    assert x['tel']=='+34955000000' and x['ano']=='1965' and x['hor']=='lun-vie 12:00-16:00' and x['fuen']=='OpenStreetMap';ficha('Bar Nuevo');assert g.locator('.llama').get_attribute('href')=='tel:+34955000000' and g.get_by_text('955 000 000').is_visible() and g.get_by_text('Fachada aproximada').is_visible() and g.locator('img[onerror]').count()==0
    # La fachada aproximada se sustituye por una vista en foto, y la vista en foto no se toca
    E['fach']={'o':'foto','pared':'#c9ae8c','pis':['CvC','aBr','<x>'],'baj':'ept','rot':{'t':'cartel','f':'#112233','l':'#ffffff'}};g.evaluate("completa(S.todas().find(s=>s.n=='Bar Nuevo').id,1)");g.get_by_role('button',name='Ver fachada').click();lib_();g.wait_for_timeout(900);assert 'Bar Nuevo' in g.locator('.bar.on').get_attribute('aria-label') and g.locator('.bar.on [fill="#c9ae8c"]').count();s('3c-fachada')
    E['fach']['pared']='#ff0000';g.evaluate("completa(S.todas().find(s=>s.n=='Bar Nuevo').id,1)");g.wait_for_selector('text=ya está dibujada');assert g.locator('[fill="#ff0000"]').count()==0;ficha('Bar Nuevo');assert g.get_by_role('button',name='Buscar web').is_visible()
    ck('Editar');g.locator('details summary').click();g.fill('#hor','lun a vie: 12-16');s('3b-datos');ck('Guardar');lib_();ficha('Bar Nuevo');assert g.get_by_text('lun a vie: 12-16').is_visible();ck('Cerrar');lib_()
    g.locator('#sorteo').click();assert g.get_by_role('button',name='Entrar').is_visible()
    # Recetas
    g.locator('nav [data-v=comer]').click();g.wait_for_timeout(700);g.locator('#sitios [data-ir=recetas]').click();g.wait_for_timeout(900);assert g.locator('.plato').count()==len(copia['recetas']);s('4-mesa');g.locator('#anade').click();g.fill('#q','solomillo al whisky');ck('Buscar');g.locator('[data-i]').click();g.wait_for_selector('#i');ck('Guardar');g.wait_for_selector('#zi')
    g.locator('[data-in="3"]').check();g.locator('#dlg [data-k]').click();t=g.inner_text('#zi');assert '1875 g' in t and '½ vaso' not in t and 'Sal <b>' in t and g.locator('[data-in="3"]').is_checked(),t
    ck('Compartir lo que falta');g.wait_for_timeout(200);t=g.evaluate('navigator.clipboard.readText()');assert '1875 g' in t and 'Sal' not in t,t
    # Cocina
    g.locator('[data-coci]').click();assert g.get_by_text('Salsa 1').is_visible();ck('Poner 10 minutos');g.wait_for_timeout(1900);assert '9:5' in g.inner_text('#relojes');ck('Siguiente');ck('Poner media hora');s('5-cocina');assert g.locator('#relojes button').count()==2;ck('Terminado');g.get_by_role('button',name='Terminar',exact=True).click();g.wait_for_selector('#ca');g.go_back();lib_()
    g.locator('.plato',has_text='Solomillo').click();ck('Modificar');g.fill('#i','600 g de solomillo\nSal');ck('Guardar');assert g.get_by_role('button',name='Ver la receta original').is_visible()
    l=g.evaluate("(async()=>enlaceReceta(R.todas().find(r=>r.fue)))()");h=nueva();h.goto(l);h.wait_for_selector('#zi');assert '600 g' in h.inner_text('#zi') and h.locator('[data-gua]').count()==0 and h.locator('[data-coci]').count()==1;h.wait_for_timeout(500);h.screenshot(path=cap/'6-amigo.png')
    # Foto de un manuscrito, clave de Gemini y registro de veces
    im=Image.new('RGB',(3000,4000),'#f3ead2');ImageDraw.Draw(im).text((300,300),'Tortilla\n3 patatas\n2 huevos',fill='#223',font_size=220);im.save(cap/'manuscrito.jpg')
    g.goto(O+'?v=recetas');g.wait_for_selector('.plato');g.locator('#anade').click();ck('Leerla de un libro');g.locator('[data-fo]').nth(1).set_input_files([cap/'manuscrito.jpg']*2);g.wait_for_selector('[data-lee]');assert g.locator('.pags img').count()==2;g.locator('[data-qf]').first.click();s('7-foto')
    ck('Leer la receta');g.wait_for_selector('#gk');g.fill('#gk','A'*39);ck('Guardar y comprobar');g.wait_for_selector('[data-lee]');assert g.locator('.pags img').count()==1;ck('Leer la receta');g.wait_for_selector('#i');assert '2 huevos [?]' in g.input_value('#i') and g.get_by_text('Los huevos: 2 o 7').is_visible();s('8-lectura')
    g.fill('#fu','Cuaderno de la abuela');ck('Guardar');g.wait_for_selector('[data-hec]');ck('La he hecho');g.locator('[data-p="3"]').click();g.fill('#o','Muy densa');g.fill('#ca','Quitar un poco de patata');ck('Guardar');g.wait_for_selector('.posit')
    ck('Pasarlo a la receta');assert g.get_by_text('Cambio apuntado').is_visible();g.fill('#i','2 patatas\n2 huevos');ck('Guardar');g.wait_for_selector('#zi');assert g.locator('.posit').count()==0 and g.get_by_text('Ya en la receta').is_visible();g.locator('[data-ve]').click();assert g.locator('#he').is_checked();ck('Guardar');g.wait_for_timeout(1500)
    v=list(H['veces'].values())[0];assert v['cam']=='Quitar un poco de patata' and v['hecho']=='Sí' and v['pts']=='3';ck('Cerrar');lib_();assert g.get_by_text('hecha 1 vez').is_visible()
    g.locator('.plato',has_text='Tortilla de la abuela').click();ck('Modificar');ck('Borrar esta receta');ck('Pulse otra vez');g.wait_for_timeout(1500);assert not H['veces'];g.get_by_role('button',name='Deshacer').click();g.wait_for_timeout(1500);assert len(H['veces'])==1
    g.goto(O+'?ctexto='+U.quote('Mira https://x.es/1'));g.wait_for_selector('#dlg #i');assert '1.500 g' in g.input_value('#i')
    # Raciones
    for a,f,r in[('1.500 g de harina',2,'3000 g de harina'),('1/2 l',.5,'¼ l'),('1 1/2 kg',2,'3 kg'),('2-3 ajos',2,'4-6 ajos'),('2 o 3 ajos',2,'4 o 6 ajos'),('100 ml',1/3,'33 ml'),('1 huevo',1/3,'⅓ huevo'),('Sal',2,'Sal')]:
        assert g.evaluate('([a,f])=>escala(a,f)',[a,f])==r,(a,f,g.evaluate('([a,f])=>escala(a,f)',[a,f]))
    # Enlace caducado
    E['clave']=0;g.goto(O);g.wait_for_selector('#ep');assert g.get_by_text('ya no vale').is_visible();E['clave']=1
    e=nueva(viewport={'width':1200,'height':760},color_scheme='dark',reduced_motion='reduce');e.goto(LINK);e.wait_for_selector('.bar');e.wait_for_timeout(600);e.screenshot(path=cap/'9-ordenador.png');m=nueva(viewport={'width':320,'height':568});m.goto(LINK);m.wait_for_selector('.bar');m.wait_for_timeout(600);m.screenshot(path=cap/'10-pequeno.png')
    for q in(g,h,e,m):assert q.evaluate('document.documentElement.scrollWidth<=innerWidth')
assert not err,err;print('página correcta')
