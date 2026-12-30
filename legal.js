/* Paginas legales y creditos de fotos de ORIGEN */
(()=>{
const MAIL='contacto@tuorigenchile.cl',EMP='Tu Origen SpA',FECHA='30 de diciembre de 2026';
const m='<a href="mailto:'+MAIL+'">'+MAIL+'</a>';
const h=(t,...p)=>'<h2>'+t+'</h2>'+p.map(x=>x.startsWith('<ul')?x:'<p>'+x+'</p>').join('');
const ul=(...i)=>'<ul>'+i.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
const PAGES={
'#/privacidad':['Política de privacidad','Qué datos usa ORIGEN, para qué y cómo puedes controlarlos.',()=>
 h('1. Responsable','El responsable de tus datos es <strong>'+EMP+'</strong>, que opera ORIGEN en tuorigenchile.cl (Chile). Para dudas o solicitudes sobre tus datos escribe a '+m+'.')
+h('2. Qué datos usamos',ul(
 '<strong>Si creas una cuenta:</strong> nombre, correo, contraseña (se guarda cifrada y no podemos verla), tu preferencia sobre recibir novedades, y los favoritos, rutas y ajustes de viaje que guardes.',
 '<strong>Si navegas sin cuenta:</strong> no te pedimos datos. Tus favoritos, rutas, perfil de viaje, checklist, notas y estadísticas quedan guardados solo en tu navegador.',
 '<strong>Ubicación:</strong> solo si la autorizas en «Cerca de mí». Se usa en ese momento para ordenar destinos y no la guardamos.',
 '<strong>Datos técnicos:</strong> como en cualquier sitio, los servicios que lo hacen funcionar reciben tu dirección IP y datos de tu navegador.'))
+h('3. Para qué los usamos',ul('Crear y mantener tu cuenta, y sincronizar lo que guardas.','Enviarte correos necesarios, como confirmar tu cuenta o cambiar tu contraseña.','Enviarte novedades de ORIGEN, solo si lo aceptaste. Puedes desactivarlo en tu cuenta.','Mantener el sitio seguro y funcionando.'),'Tratamos tus datos para darte el servicio que pides y, en el caso de las novedades y la ubicación, con tu consentimiento, que puedes retirar cuando quieras. No vendemos tus datos.')
+h('4. Servicios externos','Para funcionar, el sitio usa proveedores que pueden tratar datos fuera de Chile:',ul('<strong>Supabase:</strong> cuentas y base de datos, en servidores de Estados Unidos.','<strong>Cloudflare:</strong> alojamiento y seguridad del sitio. También mide las visitas de forma anónima, sin cookies ni perfiles, para saber qué páginas se usan más.','<strong>Wikimedia y Wikipedia:</strong> fotos de los destinos.','<strong>jsDelivr:</strong> entrega de un componente técnico del sitio.','<strong>Open-Meteo:</strong> pronóstico del tiempo. Recibe las coordenadas del destino consultado, no tu ubicación.'),'También hay enlaces a otros sitios, como Instagram, Google Maps, SERNATUR o CONAF, que tienen sus propias políticas.')
+h('5. Cookies y almacenamiento','No usamos cookies de publicidad ni de seguimiento. Usamos el almacenamiento de tu navegador para recordar tu idioma, tu sesión y lo que guardas. Puedes borrarlo desde la configuración del navegador.')
+h('6. Cuánto tiempo los guardamos','Conservamos los datos de tu cuenta mientras la tengas activa. Si pides eliminarla, borraremos tus datos, salvo los que la ley nos obligue a conservar.')
+h('7. Tus derechos','Puedes pedir acceso a tus datos, corregirlos, eliminarlos, oponerte a su uso, solicitar su bloqueo o recibir una copia. Escribe a '+m+' desde el correo de tu cuenta. Es gratis y responderemos dentro de los plazos legales. Si no quedas conforme, puedes reclamar ante la autoridad de protección de datos de Chile.')
+h('8. Menores de edad','Las niñas y niños menores de 14 años necesitan la autorización de su madre, padre o representante legal para crear una cuenta. Si crees que alguien se registró sin esa autorización, escríbenos y la eliminaremos.')
+h('9. Seguridad y cambios','La conexión del sitio es cifrada y cada usuario solo puede acceder a lo que guarda en su propia cuenta. Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.')],
'#/terminos':['Términos de uso','Las reglas básicas para usar ORIGEN.',()=>
 h('1. Quiénes somos','ORIGEN es una guía y planificador de viajes por Chile operado por <strong>'+EMP+'</strong>. Contacto: '+m+'. Al usar el sitio aceptas estos términos.')
+h('2. Qué ofrece el sitio','Información turística y herramientas gratuitas para planificar viajes. Por ahora ORIGEN no vende tours, reservas ni productos en este sitio. Las secciones marcadas como «Próximamente» todavía no están disponibles.')
+h('3. Información de referencia','Los tiempos, distancias, presupuestos, accesos y condiciones son aproximados y pueden cambiar. Antes de viajar, confirma horarios, cierres, permisos, clima y alertas en las fuentes oficiales, como SENAPRED, SERNAGEOMIN, CONAF y la Dirección Meteorológica.','La montaña, los volcanes, el mar y los ríos tienen riesgos. Evalúa tu preparación y, cuando corresponda, contrata guías autorizados. En una emergencia, llama a los servicios de emergencia: ORIGEN no los reemplaza.')
+h('4. Servicios de terceros','Los hoteles, restaurantes y operadores que aparecen son independientes de ORIGEN. Que aparezcan no garantiza su calidad, precio ni disponibilidad. Lo que contrates con ellos es un acuerdo directo entre ustedes.')
+h('5. Tu cuenta','Entrega datos verdaderos y cuida tu contraseña. Puedes pedir la eliminación de tu cuenta cuando quieras. Podemos suspender cuentas que se usen para dañar el sitio, suplantar a otras personas o infringir la ley.')
+h('6. Contenidos','Los textos propios, el logo y el personaje ORI pertenecen a ORIGEN o a sus titulares y no se pueden usar con fines comerciales sin autorización. Las fotos de los destinos son de sus autores y se usan bajo sus propias licencias: revisa los <a href="#/creditos">créditos de fotos</a>.')
+h('7. Responsabilidad','Trabajamos para que la información sea correcta y el sitio esté disponible, pero no podemos garantizar que esté siempre libre de errores o interrupciones. Nada de lo indicado aquí limita los derechos que la ley chilena te reconoce como consumidor.')
+h('8. Cambios y ley aplicable','Podemos actualizar estos términos y publicaremos aquí la nueva versión con su fecha. Se rigen por las leyes de Chile.')],
'#/creditos':['Créditos de fotos','Autores y licencias de las fotos de destinos y volcanes.',()=>'<p>Las fotos provienen de Wikimedia Commons y Wikipedia, y pertenecen a sus autores. En el sitio pueden verse recortadas o con filtros de color. Si eres autor de una foto y quieres corregir algo, escribe a '+m+'.</p><p id="cred-status" role="status">Cargando créditos…</p><ul id="cred-list" class="cred-list"></ul>']
};
const css=document.createElement('style');
css.textContent='.legal{max-width:800px}.legal h2{font-size:1.25rem;margin:30px 0 8px}.legal p,.legal li{line-height:1.65}.legal li{margin:6px 0}.legal a,.legal-ok a,.footer-legal a{text-decoration:underline}.cred-list{list-style:none;padding:0}.cred-list li{padding:10px 0;border-bottom:1px solid #dfe8e3;overflow-wrap:anywhere}.footer-legal{display:block;margin-top:10px}.footer-legal a{display:inline-block;padding:6px 14px 6px 0}';
document.head.append(css);
const app=document.querySelector('#app');
function file(url){try{const u=new URL(url);if(!/(^|\.)wikimedia\.org$/.test(u.hostname))return null;
 const s=u.pathname.split('/').map(decodeURIComponent);let i=s.findIndex(x=>/^Special:(Redirect|FilePath)$/i.test(x));
 if(i>=0)return s[s[i+1]==='file'?i+2:i+1].replace(/_/g,' ');
 if(!s.includes('commons'))return null;i=s.indexOf('thumb');return (i>=0?s[i+3]:s[s.length-1]).replace(/_/g,' ')}catch{return null}}
const plain=x=>new DOMParser().parseFromString(String(x||''),'text/html').body.textContent.replace(/\s+/g,' ').trim();
async function credits(){
 const uses=new Map(),add=(name,url)=>{const f=file(url);if(f){if(!uses.has(f))uses.set(f,new Set());uses.get(f).add(name)}};
 (window.P||[]).forEach(p=>add(p.name,p.image));Object.entries(window.VIMG||{}).forEach(([n,u])=>add('Volcán '+n.replace(/^Volcán /,''),u));
 const files=[...uses.keys()],info=new Map();
 for(let i=0;i<files.length;i+=40){try{
  const r=await fetch('https://commons.wikimedia.org/w/api.php?origin=*&action=query&format=json&redirects=1&prop=imageinfo&iiprop=extmetadata|url&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl&titles='+encodeURIComponent(files.slice(i,i+40).map(f=>'File:'+f).join('|')));
  const q=(await r.json()).query||{},map={};[...(q.normalized||[]),...(q.redirects||[])].forEach(x=>map[x.from]=x.to);
  const by={};Object.values(q.pages||{}).forEach(p=>{if(p.imageinfo)by[p.title]=p.imageinfo[0]});
  files.slice(i,i+40).forEach(f=>{let t='File:'+f;for(let k=0;k<3&&map[t];k++)t=map[t];if(by[t])info.set(f,by[t])});
 }catch{}}
 const list=document.querySelector('#cred-list'),st=document.querySelector('#cred-status');if(!list)return;
 const link=(t,u)=>{const a=document.createElement('a');a.textContent=t;a.href=u;a.target='_blank';a.rel='noopener';return a};
 files.map(f=>[[...uses.get(f)].join(', '),f]).sort((a,b)=>a[0].localeCompare(b[0],'es')).forEach(([names,f])=>{
  const x=info.get(f)?.extmetadata||{},li=document.createElement('li'),b=document.createElement('strong');b.textContent=names;
  const lic=plain(x.LicenseShortName?.value),lu=x.LicenseUrl?.value;
  li.append(b,' · ',link(f,'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(f.replace(/ /g,'_'))),' · '+(plain(x.Artist?.value)||'autor en la ficha')+' · ');
  li.append(lic&&/^https?:\/\//.test(lu||'')?link(lic,lu):(lic||'licencia en la ficha'));list.append(li)});
 st.textContent=files.length+' fotos. El nombre de cada archivo abre su ficha original.';st.dataset.info=info.size;
}
function apply(){
 const r=location.hash.split('?')[0],p=PAGES[r];
 if(p&&app.querySelector('[data-legal]')?.dataset.legal!==r){
  document.title=p[0]+' | ORIGEN';
  app.innerHTML='<section class="pagehero suite-hero" data-legal="'+r+'"><div class="wrap"><span class="tag">ORIGEN</span><h1>'+p[0]+'</h1><p>'+p[1]+'</p></div></section><section class="section"><div class="wrap legal">'+(r==='#/creditos'?'':'<p><small>Última actualización: '+FECHA+'</small></p>')+p[2]()+'</div></section>';
  scrollTo(0,0);if(r==='#/creditos')credits();
 }
 const b=app.querySelector('#auth-signup .auth-submit');
 if(b&&!app.querySelector('.legal-ok')){const l=document.createElement('label');l.className='auth-check legal-ok';l.innerHTML='<input type="checkbox" required><span>Acepto los <a href="#/terminos" target="_blank">términos de uso</a> y la <a href="#/privacidad" target="_blank">política de privacidad</a>.</span>';b.before(l)}
}
new MutationObserver(apply).observe(app,{childList:true,subtree:true});
addEventListener('hashchange',apply);apply();
})();
