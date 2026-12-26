"""Prueba de la página con servicios simulados: python3 prueba.py copia.json carpeta_leaflet carpeta_capturas"""
import json,sys,urllib.parse as U
from pathlib import Path
from playwright.sync_api import sync_playwright
copia=json.load(open(sys.argv[1]));lib=Path(sys.argv[2]);cap=Path(sys.argv[3]);cap.mkdir(exist_ok=True);raiz=Path(__file__).parent.parent
O='https://salvagzpr.github.io/sitios-y-recetas/';G='https://script.google.com/macros/s/PRUEBA/exec';K='a'*40
CL={'g':0}
H={'veces':{},'sitios':{x['id']:x for x in copia['sitios']},'recetas':{x['id']:x for x in copia['recetas']}};err=[]
def red(r):
    u=r.request.url;j=lambda o:r.fulfill(json=o,headers={'access-control-allow-origin':'*'})
    if u.startswith(O):
        f=raiz/(U.urlparse(u).path.split('/sitios-y-recetas/')[1] or 'index.html');return r.fulfill(path=f) if f.exists() else r.fulfill(status=404)
    if 'leaflet' in u:return r.fulfill(path=lib/('leaflet.js' if '.js' in u else 'leaflet.css'))
    if u.startswith(G):
        q=json.loads(r.request.post_data);op=q['op']
        if q['k']!=K:return j({'ok':False,'error':'clave'})
        if op=='todo':return j({'ok':True,'r':{k:list(v.values()) for k,v in H.items()}})
        if op=='lote':
            for c in q['c']:
                if c['d']:H[q['h']][c['id']]=c['d']
                else:H[q['h']].pop(c['id'],None)
            return j({'ok':True})
        if op=='buscar':return j({'ok':True,'r':[{'n':'Solomillo al whisky','url':'https://x.es/1','fue':'Web X'}]})
        if op=='leer':return j({'ok':True,'r':{'n':'Solomillo al whisky','ing':['500 g de solomillo','1/2 vaso de whisky','2-3 ajos','Sal <b>'],'pas':['Dorar.','Reducir.'],'rac':'4 personas','t':'30 min','fue':'Web X','url':'https://x.es/1','img':''}})
        if op=='gemini':CL['g']=1;return j({'ok':True,'r':'guardada'})
        if op=='foto':return j({'ok':True,'r':{'n':'Tortilla de la abuela','ing':['3 patatas','2 huevos [?]'],'pas':['Freír.','Cuajar.'],'rac':'4','t':'','nota':'Margen: poca sal','fue':'','dudas':['Los huevos: 2 o 7']}} if CL['g'] else {'ok':False,'error':'sin clave de Gemini'})
        if op=='enlace':return j({'ok':True,'r':{'n':'Bar Nuevo','dir':'C. Feria, 1, 41003 Sevilla','maps':q['u']}})
    if 'photon' in u:return j({'features':[] if 'Nuevo' in U.unquote(u) else [{'geometry':{'coordinates':[-5.99,37.39]},'properties':{'name':'Sushi Uno','osm_key':'amenity','osm_value':'restaurant','street':'Calle Sol','housenumber':'3','city':'Sevilla'}}]})
    if 'nominatim' in u:return j([{'lat':'37.40','lon':'-5.991','category':'highway','type':'x'}])
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');c=b.new_context(viewport={'width':390,'height':800},locale='es-ES',service_workers='block',permissions=['clipboard-read','clipboard-write']);c.route('**/*',red);g=c.new_page();g.on('pageerror',lambda x:err.append(str(x)))
    s=lambda n:g.screenshot(path=cap/f'{n}.png');ck=lambda t:g.get_by_role('button',name=t).first.click()
    g.goto(O);assert g.get_by_text('Falta su enlace personal').is_visible();g.goto('about:blank');g.goto(O+'#enlace='+U.quote(G+'|'+K,safe=''));g.wait_for_selector('[data-s]');g.wait_for_timeout(600);s('1-sitios');assert '#' not in g.url
    n=len(copia['sitios']);assert g.locator('#ls [data-s]').count()==n;assert g.locator('.pin').count()==sum(1 for x in copia['sitios'] if x.get('lat'))
    g.locator('#ls [data-s]').first.click();s('2-sitio');ck('Ya he ido');g.locator('[data-p="4"]').click();g.fill('#o','Muy bueno');s('3-opinion');ck('Guardar');g.wait_for_timeout(300);assert not g.locator('#dlg').is_visible();assert g.locator('#ls [data-s]').count()==n-1
    ck('Añadir');g.fill('#q','sushi sevilla');ck('Buscar');g.wait_for_selector('[data-i]');s('4-buscar');g.locator('[data-i]').click();assert g.input_value('#c')=='Sushi y asiático';s('5-ficha');ck('Guardar');g.wait_for_timeout(300);assert g.locator('#ls [data-s]').count()==n
    # Sin posición: se coloca tocando el mapa.
    ck('Añadir');g.get_by_role('button',name='Escribirlo a mano').click();g.fill('#n','Sin sitio');ck('Guardar');g.wait_for_selector('#coloca:not([hidden])');g.mouse.click(150,250);g.wait_for_timeout(300);assert g.locator('#coloca').is_hidden()
    # Compartido desde Google Maps.
    g.goto(O+'?ctitulo=Bar%20Nuevo&ctexto='+U.quote('Bar Nuevo https://maps.app.goo.gl/abc'));g.wait_for_selector('#dlg #n');assert g.input_value('#n')=='Bar Nuevo';ck('Guardar');g.wait_for_timeout(1500)
    x=[v for v in H['sitios'].values() if v['n']=='Bar Nuevo'][0];assert x['lat']=='37.400000' and x['maps'].endswith('abc');assert any(v['n']=='Sin sitio' and v['lat'] for v in H['sitios'].values());assert any(v.get('op')=='Muy bueno' and v['pts']=='4' for v in H['sitios'].values())
    # Recetas
    g.locator('nav [data-v=recetas]').click();g.wait_for_timeout(300);s('6-recetas');ck('Añadir');g.fill('#q','solomillo al whisky');ck('Buscar');g.locator('[data-i]').click();g.wait_for_selector('#i');s('7-editar');ck('Guardar');g.wait_for_selector('#zi');g.locator('#dlg [data-k]').click();t=g.inner_text('#zi');assert '625 g' in t and '0,75 vaso' in t and 'Sal <b>' in t,t;s('8-receta')
    ck('Modificar');g.fill('#i','600 g de solomillo\nSal');ck('Guardar');assert g.get_by_role('button',name='Ver la receta original').is_visible()
    l=g.evaluate("(async()=>enlaceReceta(R.todas().find(r=>r.fue)))()");a=b.new_context(viewport={'width':390,'height':800},service_workers='block');a.route('**/*',red);h=a.new_page();h.on('pageerror',lambda x:err.append(str(x)));h.goto(l);h.wait_for_selector('#zi');assert '600 g' in h.inner_text('#zi') and h.locator('[data-gua]').count()==0;h.screenshot(path=cap/'9-amigo.png')
    g.go_back();g.wait_for_timeout(300);assert not g.locator('#dlg').is_visible();ids=[x['id'] for x in copia['recetas'] if len(x['ing'])>200];g.goto(O+'?id='+ids[0]);g.wait_for_selector('#zi');g.wait_for_timeout(300);s('10-propia')
    g.goto(O+'?ctexto='+U.quote('Mira https://x.es/1'));g.wait_for_selector('#dlg #i');assert '500 g' in g.input_value('#i')
    # Foto de un manuscrito, clave de Gemini y registro de veces
    from PIL import Image,ImageDraw
    im=Image.new('RGB',(3000,4000),'#f3ead2');ImageDraw.Draw(im).text((300,300),'Tortilla\n3 patatas\n2 huevos',fill='#223',font_size=220);im.save(cap/'manuscrito.jpg')
    g.goto(O+'?v=recetas');g.wait_for_selector('[data-r]');ck('Añadir');ck('Leerla de un libro');s('12-foto');g.locator('[data-fo]').nth(1).set_input_files([cap/'manuscrito.jpg']*2);g.wait_for_selector('[data-lee]');assert g.locator('.pags img').count()==2;g.locator('[data-qf]').first.click();g.wait_for_timeout(200);s('13-pagina')
    ck('Leer la receta');g.wait_for_selector('#gk');s('14-clave');g.fill('#gk','A'*39);ck('Guardar y comprobar');g.wait_for_selector('[data-lee]');assert g.locator('.pags img').count()==1;ck('Leer la receta');g.wait_for_selector('#i');assert '2 huevos [?]' in g.input_value('#i') and g.get_by_text('Los huevos: 2 o 7').is_visible();s('15-lectura')
    g.fill('#fu','Cuaderno de la abuela');ck('Guardar');g.wait_for_selector('[data-hec]');ck('La he hecho');g.locator('[data-p="3"]').click();g.fill('#o','Muy densa');g.fill('#ca','Quitar un poco de patata');s('16-apuntar');ck('Guardar');g.wait_for_selector('.prox');g.wait_for_timeout(300);s('17-proxima')
    ck('Pasarlo a la receta');assert g.get_by_text('Cambio apuntado').is_visible();g.fill('#i','2 patatas\n2 huevos');ck('Guardar');g.wait_for_selector('#zi');assert g.locator('.prox').count()==0 and g.get_by_text('Ya en la receta').is_visible();g.locator('[data-ve]').click();assert g.locator('#he').is_checked();ck('Guardar');g.wait_for_timeout(1500)
    v=list(H['veces'].values())[0];assert v['cam']=='Quitar un poco de patata' and v['hecho']=='Sí' and v['pts']=='3';g.locator('[data-com]').scroll_into_view_if_needed();s('18-historial');ck('Cerrar');g.wait_for_timeout(300);assert g.get_by_text('Hecha 1 vez').is_visible()
    g.locator('[data-r]',has_text='Tortilla de la abuela').click();ck('Modificar');ck('Borrar esta receta');ck('Pulse otra vez');g.wait_for_timeout(1500);assert not H['veces']
    e=b.new_context(viewport={'width':1200,'height':760},color_scheme='dark',service_workers='block');e.route('**/*',red);w=e.new_page();w.goto(O+'#enlace='+U.quote(G+'|'+K,safe=''));w.wait_for_selector('[data-s]');w.wait_for_timeout(600);w.screenshot(path=cap/'11-ordenador.png')
    for q in(g,h,w):assert q.evaluate('document.documentElement.scrollWidth<=innerWidth')
assert not err,err;print('página correcta')
