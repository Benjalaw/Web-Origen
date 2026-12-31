/* ORI: chat de ORIGEN. Un solo motor: entiende la pregunta, busca en el catalogo y responde. */
(()=>{
const N=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const E=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const has=(n,w)=>(' '+n+' ').includes(' '+w+' ');
const up=s=>E(s[0].toUpperCase()+s.slice(1));
const MAIL='contacto@tuorigenchile.cl',KEY='origen_ori_memory_v1';
const T=window.ORI_TRAVEL||{cities:{},places:{},special:{}};
const SERV=window.ORI_SERVICE_HELPER;
const S={ent:null,region:'',zone:'',interest:'',pool:[],seen:0,topic:''};

/* Memoria: solo en este navegador */
let M={};try{M=JSON.parse(localStorage.getItem(KEY))||{}}catch{}
M={homeCity:M.homeCity||'',interests:Array.isArray(M.interests)?M.interests:[]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch{}};

/* Localidades sin ficha propia: [nombre, region, lat, lon, descripcion] */
const TOWNS=[
['Tomé','Biobío',-36.617,-72.957,'Ciudad costera de historia textil, con playas en la bahía y Dichato muy cerca.'],
['Dichato','Biobío',-36.546,-72.932,'Balneario de aguas tranquilas en la comuna de Tomé.'],
['Penco','Biobío',-36.741,-72.995,'Aquí se fundó originalmente Concepción, en 1550. Conserva el fuerte La Planchada y una larga tradición de loza.'],
['Coronel','Biobío',-37.030,-73.158,'Ciudad del Golfo de Arauco marcada por la historia del carbón y la mina de Schwager.'],
['Arauco','Biobío',-37.246,-73.317,'Comuna costera de playas largas, en el golfo que lleva su nombre.'],
['Lebu','Biobío',-37.608,-73.653,'Capital de la provincia de Arauco, conocida por su playa y la caverna de Benavides.'],
['Cañete','Biobío',-37.801,-73.396,'Ciudad histórica en territorio mapuche, ligada a Lautaro y al fuerte Tucapel. Es puerta de entrada al lago Lanalhue.'],
['Santa Juana','Biobío',-37.173,-72.937,'Comuna junto al río Biobío, nacida en torno al fuerte Santa Juana de Guadalcázar.'],
['Nacimiento','Biobío',-37.502,-72.673,'Ciudad nacida como fuerte en la antigua frontera del Biobío.'],
['Yumbel','Biobío',-37.097,-72.562,'Recibe cada 20 de enero a miles de peregrinos por la fiesta de San Sebastián.'],
['San Rosendo','Biobío',-37.266,-72.719,'Pueblo ferroviario en la unión de los ríos Laja y Biobío.'],
['Mulchén','Biobío',-37.719,-72.241,'Ciudad entre ríos, en el sur de la provincia de Biobío.'],
['Ninhue','Ñuble',-36.401,-72.397,'Tierra natal de Arturo Prat, en el Valle del Itata. Se puede visitar la hacienda San Agustín de Puñual.'],
['San Carlos','Ñuble',-36.425,-71.958,'Ciudad del valle de Ñuble, de tradición campesina y vinculada a Violeta Parra.'],
['Quirihue','Ñuble',-36.284,-72.541,'Pueblo del Valle del Itata, camino a la costa de Cobquecura.'],
['Coelemu','Ñuble',-36.488,-72.703,'Comuna viñatera del Valle del Itata.'],
['Yungay','Ñuble',-37.119,-72.019,'Comuna precordillerana, cerca de saltos de agua y bosques.'],
['Chanco','Maule',-35.734,-72.533,'Pueblo patrimonial de casas de adobe, famoso por su queso.'],
['Capitán Pastene','La Araucanía',-38.193,-72.999,'Pueblo fundado por familias italianas, conocido por sus prosciuttos y pastas.'],
['Angol','La Araucanía',-37.795,-72.716,'Acceso habitual al Parque Nacional Nahuelbuta.'],
['Santa Cruz','O’Higgins',-34.639,-71.365,'Corazón del Valle de Colchagua y de sus viñas.'],
['Ancud','Los Lagos',-41.870,-73.829,'Ciudad del norte de Chiloé, con fuertes españoles y pingüineras cercanas.'],
['Frutillar','Los Lagos',-41.126,-73.060,'Ciudad de herencia alemana junto al lago Llanquihue, sede del Teatro del Lago.'],
['Puerto Octay','Los Lagos',-40.973,-72.884,'Pueblo patrimonial a orillas del lago Llanquihue.'],
['Puerto Aysén','Aysén',-45.403,-72.692,'Ciudad de fiordos y ríos, cerca de Puerto Chacabuco.']];

const REG=[['Arica y Parinacota','arica y parinacota|parinacota','norte','Arica'],['Tarapacá','tarapaca','norte','Iquique'],['Antofagasta','region de antofagasta','norte','San Pedro de Atacama'],['Atacama','atacama|region de atacama','norte','Copiapó'],['Coquimbo','region de coquimbo','norte','La Serena'],['Valparaíso','region de valparaiso|quinta region','centro','Valparaíso'],['Metropolitana','metropolitana|region metropolitana','centro','Santiago'],['O’Higgins','o higgins|ohiggins|sexta region','centro','Rancagua'],['Maule','maule','centro','Talca'],['Ñuble','nuble','centro','Chillán'],['Biobío','biobio|bio bio|octava region','centro','Concepción'],['La Araucanía','araucania|la araucania|novena region','sur','Temuco'],['Los Ríos','los rios','sur','Valdivia'],['Los Lagos','los lagos|decima region','sur','Puerto Varas'],['Aysén','aysen|aisen','austral','Coyhaique'],['Magallanes','magallanes','austral','Punta Arenas']];
const ZONE={norte:'norte|nortino|desierto',centro:'centro|zona central',sur:'sur',austral:'patagonia|austral|extremo sur|fin del mundo'};
const ZNAME={norte:'el norte',centro:'la zona central',sur:'el sur',austral:'la Patagonia'};

/* Intereses: [palabras que escribe la gente, etiquetas o textos del catalogo] */
const INT={
 termas:['termas|terma|termal|termales|aguas calientes','termas|termal'],
 vino:['vino|vinos|vina|vinas|enoturismo|vinedo|vinedos','vino|vinas|vina|vitivinicola'],
 playa:['playa|playas|balneario|banarse|sol','playa|playas|balneario'],
 surf:['surf|surfear|olas','surf|olas'],
 costa:['costa|mar|oceano|isla|islas|buceo|caleta','costa|islas|buceo'],
 nieve:['nieve|ski|esqui|esquiar|snowboard|nevar','nieve|ski|snowboard'],
 trekking:['trekking|senderismo|sendero|senderos|caminar|caminata|cerros|hiking|montanismo','trekking|senderismo'],
 aventura:['aventura|rafting|kayak|escalada|adrenalina|parapente|canopy','aventura|rafting|kayak|escalada'],
 fauna:['fauna|animales|pinguino|pinguinos|ballena|ballenas|delfines|aves|flamencos|pumas|guanacos','fauna|pinguinos|ballenas|aves|flamencos'],
 glaciares:['glaciar|glaciares|hielo|ventisquero','glaciares|glaciar'],
 lagos:['lago|lagos|laguna|lagunas','lagos|lago|laguna|lagunas'],
 cascadas:['cascada|cascadas|salto|saltos|catarata|cataratas','saltos|salto|cascada|cascadas|tazas'],
 bosques:['bosque|bosques|araucarias|alerces|arboles|parque nacional|parques nacionales|naturaleza','bosques|naturaleza'],
 volcanes:['volcan|volcanes','volcanes|volcan'],
 cultura:['cultura|cultural|museo|museos|historia|historico|patrimonio|arqueologia|iglesias|mapuche|pueblos|pueblo','cultura|patrimonio|historia|arqueologia|turismo indigena'],
 gastronomía:['gastronomia|gastronomico|mariscos|comida tipica|cerveza|pisco|empanada|empanadas|curanto','gastronomia|cerveza'],
 astronomía:['astronomia|estrellas|observatorio|observatorios|astronomico','astronomia'],
 camping:['camping|acampar|carpa|campamento','camping'],
 familia:['familia|familiar|ninos|ninas|hijos|hijas|guaguas','familia'],
 fotografía:['fotos|fotografia|mirador|miradores|paisajes','fotografia']};
const interest=n=>{for(const k in INT)if(INT[k][0].split('|').some(w=>has(n,w)))return k;return''};
const region=n=>(REG.find(r=>r[1].split('|').some(a=>has(n,a)))||[])[0]||'';
const zone=n=>Object.keys(ZONE).find(z=>ZONE[z].split('|').some(a=>has(n,a)))||'';
const zoneOf=r=>REG.filter(x=>N(r).includes(N(x[0]))).map(x=>x[2]);

/* Lugares con nombre: destinos, volcanes, ciudades y localidades */
const GEN=new Set(['termas','laguna salina','capital','norte','sur','navidad','colonia','achao','galletue','nuble','patagonia','lautaro','san pedro','maipo','orca','cay','fui','reclus']);
const EXTRA={'rapa-nui':'isla de pascua|pascua|moai|moais','torres-paine':'torres del paine|las torres|paine','san-pedro-atacama':'san pedro|san pedro atacama','general-carrera':'capillas de marmol|catedral de marmol|puerto rio tranquilo','tatio':'geiseres|geiser','lota-patrimonial':'lota','pinguino-humboldt':'punta de choros|isla damas','cajon-maipo':'cajon del maipo','salto-laja':'salto del laja|saltos del laja','humberstone':'salitreras|oficina salitrera','chillan-cultura':'','santiago-capital':'','rancagua-patrimonial':'','petrohue':'petrohue|lago todos los santos','isla-magdalena':'isla magdalena','robinson-crusoe':'robinson crusoe','peninsula-hualpen':'peninsula de hualpen','laguna-laja':'laguna del laja','vina-mar':'','valparaiso':'','valdivia':'','tierra-fuego':'tierra del fuego','volcan-osorno':'volcan osorno','navidad':'','putre-jurasi':'termas de jurasi','termas-chillan':'termas de chillan','antartica-chilena':'antartica|antartida'};
let G=[];
function build(){
 G=[];const add=(e,al)=>{al=[...new Set(al.map(N))].filter(a=>a.length>2&&!GEN.has(a));if(al.length)G.push({...e,al})};
 (window.P||[]).forEach(p=>{const c=T.places?.[p.id]||{},b=N(p.name).replace(/^(parque nacional|reserva nacional|reserva|monumento natural|santuario de la naturaleza|parque|playa|sector) /,'');
  const parts=p.name.split(/ y |, /).length>1&&!/^(Ruta|Circuito)/.test(p.name)?p.name.split(/ y |, /):[];
  add({k:'place',name:p.name,region:p.region,lat:c.lat,lon:c.lon,p,href:'#/lugar/'+p.id},[p.name,b,...parts,...(EXTRA[p.id]||'').split('|')])});
 (typeof V==='undefined'?[]:V).forEach(v=>{const m=window.getVolcanoTourism?getVolcanoTourism(v):{},c=T.cities?.[(m.base||'').split('/')[0].trim()]||{};if(v.name==='Isla de Pascua')return;
  add({k:'volcano',name:/^(Volc|Nevado|Isla|Laguna|Cord|Grupo|Monte|Cerro)/.test(v.name)?v.name:'Volcán '+v.name,region:v.region,lat:c.lat,lon:c.lon,v,m,href:'#/volcan/'+v.rank},[v.name,'volcan '+v.name,...v.name.split(' - ').flatMap(x=>['volcan '+x])])});
 Object.entries(T.cities||{}).forEach(([name,c])=>add({k:'city',name,region:c.region,lat:c.lat,lon:c.lon},[name,...(c.aliases||[]).filter(a=>!/chiloe|tierra del fuego|cajon|queulat|huilo|alto biobio|rapa|pascua|juan fernandez|nevados|punta de lobos/.test(N(a)))]));
 TOWNS.forEach(([name,r,lat,lon,d])=>add({k:'town',name,region:r,lat,lon,d},[name]));
}
/* Menciones: gana la frase mas larga; no se superponen */
function mentions(n){
 const s=' '+n+' ',h=[];G.forEach(g=>g.al.forEach(a=>{let i=s.indexOf(' '+a+' ');if(i>=0)h.push({i,l:a.length,g})}));
 h.sort((a,b)=>b.l-a.l);const out=[];
 h.forEach(x=>{const o=out.find(y=>x.i<y.i+y.l&&y.i<x.i+x.l);if(!o)out.push({i:x.i,l:x.l,c:[x.g]});else if(o.i===x.i&&o.l===x.l&&!o.c.includes(x.g))o.c.push(x.g)});
 return out.sort((a,b)=>a.i-b.i)}
const pick=(c,order)=>[...c].sort((a,b)=>order.indexOf(a.k)-order.indexOf(b.k))[0];

/* Errores de tipeo: corrige solo hacia nombres y palabras conocidas */
let VOC=null;
const COMMON=new Set('para como donde cuando cuanto quiero puedo puede lugar lugares viaje viajar viajes hacer tengo tiene tienen dias mejor cerca desde hasta entre sobre ayuda gracias llegar visitar conocer recomienda recomiendame recomiendas algun alguna algunos bonito bonitos lindo lindos barato baratos economico persona personas semana finde verano invierno otono primavera enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre chile chileno pagina correo cuenta clima tiempo tours tour ropa auto camioneta ciudad region gratis pareja amigos amigas solo sola favor mucho mucha menos hacia salir tambien ahora hola buenas dormir comer hotel hoteles cabana cabanas restaurante restaurantes bares cafes ruta rutas temporada epoca peligroso seguro dificil facil romantico tranquilo demora distancia itinerario organiza planifica saber sirve sirven busco buscar gusta gustan vivo viven pasar parte partes todo todos otra otro otras otros ideas'.split(' '));
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
function fix(n){
 if(!VOC){VOC=new Set();G.forEach(g=>g.al.forEach(a=>a.split(' ').forEach(w=>w.length>4&&VOC.add(w))));Object.values(INT).forEach(v=>v[0].split(/[| ]/).forEach(w=>w.length>4&&VOC.add(w)))}
 return n.replace(/\bsn pedro\b/g,'san pedro').replace(/\b(q|k)\b/g,'que').replace(/\bxq\b/g,'por que').split(' ').map(w=>{
  if(w.length<5||VOC.has(w)||COMMON.has(w)||/\d/.test(w))return w;let b=w,d=w.length>7?3:2;
  VOC.forEach(x=>{if(x[0]===w[0]){const e=lev(w,x);if(e<d){d=e;b=x}}});return b}).join(' ')}

/* Distancias */
const km=(a,b)=>{const t=x=>x*Math.PI/180,h=Math.sin(t(b.lat-a.lat)/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(t(b.lon-a.lon)/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const isl=x=>x.lon<-76||x.lat<-54.5;
const sea=b=>/rapa|hanga/i.test(b.name)?'Se llega solo en avión desde Santiago, en un vuelo de unas 5 horas. Hay requisitos especiales de ingreso a la isla: revísalos antes de comprar.':/ant.rtica/i.test(b.name)?'Se visita en vuelos o cruceros que salen principalmente desde Punta Arenas, con operadores autorizados.':/navarino/i.test(b.name)?'Se llega a Puerto Williams en avión o barcaza desde Punta Arenas.':'Se llega en avioneta desde Santiago o en barco desde Valparaíso, con cupos limitados.';
function near(e,max,int){return e.lat==null?[]:G.filter(g=>g.k==='place'&&g.lat!=null&&g.name!==e.name&&isl(g)===isl(e)&&(!int||tagged(g,int))).map(g=>({g,d:km(e,g)})).filter(x=>x.d<max).sort((a,b)=>a.d-b.d)}
const SPOT={ballenas:'chanaral-aceituno pinguino-humboldt',ballena:'chanaral-aceituno pinguino-humboldt',delfines:'chanaral-aceituno pinguino-humboldt',pinguinos:'isla-magdalena pinguino-humboldt',pinguino:'isla-magdalena pinguino-humboldt',flamencos:'salar-atacama salar-surire salar-huasco nevado-tres-cruces'};
const txt=g=>N([g.name,...(g.p?.interests||[]),...(g.p?.idealFor||[]),g.p?.lead].join(' '));
const tagged=(g,i)=>INT[i][1].split('|').some(w=>has(txt(g),w));

/* Piezas de respuesta */
const chips=(...a)=>'<div class="ori-chips">'+a.filter(Boolean).map(x=>'<button type="button" data-ask="'+E(x)+'">'+E(x)+'</button>').join('')+'</div>';
const go=(h,t)=>'<a class="ori-map-link" href="'+E(h)+'"'+(/^http/.test(h)?' target="_blank" rel="noopener"':'')+'>'+t+'</a>';
const card=(g,x)=>'<div class="ori-result">'+(g.p?.image?'<img src="'+E(g.p.image)+'" alt="" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'">':'<span></span>')+'<div><strong>'+E(g.name)+'</strong><span>'+E(x||g.region)+'</span><a href="'+g.href+'">Abrir guía →</a></div></div>';
const cards=a=>'<div class="ori-result-list">'+a.map(x=>x.g?card(x.g,x.g.region+' · a unos '+Math.max(5,Math.round(x.d*1.25/5)*5)+' km'):card(x)).join('')+'</div>';
const row=(b,t)=>t?'<div class="ori-trip-sub"><b>'+b+'</b><span>'+E(t)+'</span></div>':'';
const trip=(k,h,b)=>'<div class="ori-trip"><span class="ori-trip-kicker">'+k+'</span><h4>'+E(h)+'</h4>'+b+'</div>';
const note=t=>'<div class="ori-trip-note">'+t+'</div>';
const RISK='Antes de subir a un volcán revisa la alerta vigente en <a href="https://www.sernageomin.cl" target="_blank" rel="noopener">SERNAGEOMIN</a> y ve con guías autorizados.';

function about(e){
 S.ent=e;S.region=e.region;S.topic='about';
 if(e.k==='place'){S.pool=near(e,200).map(x=>x.g);S.seen=0;return trip('Guía rápida',e.name,'<p>'+E(e.p.lead)+(e.p.story&&!N(e.p.story).startsWith(N(e.p.lead).slice(0,40))?' '+E(e.p.story):'')+'</p>'+row('Mejor época',e.p.bestSeason)+row('Cómo llegar',e.p.access)+row('Exigencia',e.p.difficulty)+go(e.href,'Abrir guía completa →'))+chips('Qué hay cerca de '+e.name,'Clima en '+e.name,'Cómo llego a '+e.name)}
 if(e.k==='volcano')return trip('Guía volcánica',e.name,'<p>'+E(e.m.summary||e.v.history)+'</p>'+row('Base sugerida',e.m.base)+row('Acceso',e.m.access)+note(RISK)+go(e.href,'Abrir guía completa →'));
 const nr=near(e,130),l=nr.slice(0,4);S.pool=nr.map(x=>x.g);S.seen=4;
 return '<b>'+E(e.name)+'</b> está en la región de '+E(e.region)+'. '+(e.d?E(e.d)+' Todavía no tiene ficha propia en ORIGEN.':'')+(l.length?'<br><br>Esto es lo más cercano que tengo:'+cards(l):'')+chips('Dónde comer en '+e.name,'Clima en '+e.name,'3 días en '+e.name)}

function list(n,o){ /* o: region, zone, interest, season */
 let a=G.filter(g=>g.k==='place'&&(!o.region||N(g.region).includes(N(o.region)))&&(!o.zone||zoneOf(g.region).includes(o.zone)));
 const total=a.length;if(o.interest)a=a.filter(g=>tagged(g,o.interest));
 const w=n.split(' ').filter(x=>x.length>4&&!COMMON.has(x));
 a=a.map((g,i)=>{const t=txt(g);const sp=n.split(' ').some(x=>SPOT[x]&&SPOT[x].split(' ').includes(g.p.id));return{g,s:(sp?40:0)+w.filter(x=>has(t+' '+N((g.p.facts||[]).join(' ')+' '+g.p.story),x)).length*7+(o.interest&&(g.p.interests||[]).some(x=>INT[o.interest][1].split('|').includes(N(x)))?4:0)-i*.01}}).sort((x,y)=>y.s-x.s).map(x=>x.g);
 if(!o.region){const seen={},p=[],q=[];a.forEach(g=>{seen[g.region]?q.push(g):p.push(g);seen[g.region]=1});a=[...p,...q]}
 return a}
function show(n,o){
 S.region=o.region||'';S.zone=o.zone||'';S.interest=o.interest||'';S.ent=null;S.topic='list';
 const a=list(n,o),where=o.region?'en <b>'+E(o.region)+'</b>':o.zone?'en <b>'+ZNAME[o.zone]+'</b>':'en Chile';
 const wine=o.interest==='vino'&&/Biob|Ñuble/.test(o.region)?'El <b>'+(o.region==='Ñuble'?'Valle del Itata':'Valle del Biobío')+'</b> es zona viñatera, aunque todavía no tiene ficha en ORIGEN. ':'';
 if(!a.length){const b=o.region||o.zone?list(n,{interest:o.interest}):[];S.pool=b;S.seen=3;return wine+(b.length?(wine?'':'No tengo <b>'+E(o.interest)+'</b> '+where+' en el catálogo. ')+'Mira estas opciones en otras regiones:'+cards(b.slice(0,3)):'Todavía no tengo destinos con ese detalle '+where+'.')+chips(o.region?'Qué ver en '+o.region:'Recomiéndame algo','Otras opciones')}
 S.pool=a;S.seen=4;
 return wine+(o.interest?'Para <b>'+E(o.interest)+'</b> '+where+', te recomiendo:':'Lo que yo miraría '+where+':')+cards(a.slice(0,4))+chips(a.length>4?'Otras opciones':'',o.region?'4 días en '+o.region:'')}

function route(a,b,n){
 S.ent=b;S.region=b.region;const sp=T.special||{};
 if(a.lat==null||b.lat==null)return'No tengo la ubicación exacta de uno de esos puntos. Prueba con la ciudad más cercana.';
 const maps='https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(a.name+', Chile')+'&destination='+encodeURIComponent(b.name+', Chile');
 if(isl(a)||isl(b))return trip('Traslado',a.name+' → '+b.name,'<p>'+sea(isl(b)?b:a)+'</p>'+note('Confirma vuelos, requisitos de ingreso y disponibilidad antes de comprar.'));
 const d=km(a,b);if(d<4)return'<b>'+E(a.name)+'</b> y <b>'+E(b.name)+'</b> están prácticamente en el mismo lugar.'+(b.href?go(b.href,'Abrir guía →'):'');
 const far=/Ays|Magall/.test(a.region+b.region),f=Math.max(d<40?1.35:d<160?1.25:1.18,far?1.35:0),k=Math.round(d*f/5)*5,h=k/(k<70?45:k<250?65:far?62:80),hh=Math.floor(h),mm=Math.round((h-hh)*6)*10;
 const t=(hh?hh+' h ':'')+(mm&&mm<60?mm+' min':'');
 return trip('Ruta estimada',a.name+' → '+b.name,'<div class="ori-metrics"><div><b>≈ '+k.toLocaleString('es-CL')+' km</b><span>por carretera</span></div><div><b>≈ '+t+'</b><span>en auto, sin paradas</span></div></div>'+(h>9?'<p>Es un tramo largo: conviene dividirlo en dos días o combinarlo con un vuelo.</p>':'')+(sp[b.name]||sp[a.name]?'<p>'+E(sp[b.name]||sp[a.name])+'</p>':'')+(/\bbus\b/.test(n)?'<p>En bus suele tomar más tiempo. Revisa horarios en el terminal o en la web de las empresas.</p>':'')+go(maps,'Ver la ruta en Google Maps ↗')+note('Cálculo aproximado. Confirma tráfico, cierres y barcazas antes de salir.'))+chips('Qué ver en '+b.name,'Clima en '+b.name)}

function plan(n,e,o,d){
 let a;if(e&&e.lat!=null){a=near(e,d>4?260:170,o.interest).map(x=>x.g);if(e.k==='place')a.unshift(e)}else a=list(n,o);
 if(!a.length)return'';const base=e?(e.k==='place'?e.name:e.name):(REG.find(r=>r[0]===o.region)||[])[3];
 const c=G.find(g=>g.k==='city'&&g.name===base);
 if(!e&&c)a=[...a].filter(g=>g.lat!=null).sort((x,y)=>km(c,x)-km(c,y));
 a=a.slice(0,Math.min(d,7));S.ent=e;S.region=e?.region||o.region;
 return trip('Itinerario',d+(d>1?' días':' día')+' en '+(e?.name||o.region||ZNAME[o.zone]),(base?'<p>Usaría <b>'+E(base)+'</b> como base'+(o.interest?', con foco en <b>'+E(o.interest)+'</b>':'')+'.</p>':'')+'<div class="ori-itinerary">'+a.map((g,i)=>'<div class="ori-day"><span>Día '+(i+1)+'</span><strong>'+E(g.name)+'</strong><p>'+E(g.p.lead)+'</p><a href="'+g.href+'">Ver guía →</a></div>').join('')+'</div>'+(d>a.length?'<p>Los días restantes déjalos para descansar, los traslados o repetir lo que más te guste.</p>':'')+go('#/mi-viaje','Armarlo en Mi Viaje →')+note('Es una propuesta por cercanía. Ajústala según clima, reservas y traslados.'))}

/* Clima en vivo (Open-Meteo): solo se envian las coordenadas del destino */
const WX=c=>c===0?'despejado':c<3?'parcialmente nublado':c===3?'nublado':c<50?'con niebla':c<58?'con llovizna':c<68||c>79&&c<83?'con lluvia':c<78||c>84&&c<87?'con nieve':'con tormenta';
async function weather(e){
 S.ent=e;if(e.lat==null)return'No tengo la ubicación exacta de '+E(e.name)+' para consultar el clima.';
 try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+e.lat+'&longitude='+e.lon+'&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=3'),j=await r.json(),c=j.current,d=j.daily;
  return trip('Clima ahora',e.name,'<div class="ori-metrics"><div><b>'+Math.round(c.temperature_2m)+'°</b><span>'+WX(c.weather_code)+'</span></div><div><b>'+Math.round(c.wind_speed_10m)+' km/h</b><span>viento</span></div></div>'+['Hoy','Mañana','Pasado mañana'].map((t,i)=>row(t,Math.round(d.temperature_2m_min[i])+'° a '+Math.round(d.temperature_2m_max[i])+'° · '+(d.precipitation_probability_max[i]??0)+' % de probabilidad de lluvia o nieve')).join('')+note('Fuente: Open-Meteo. En montaña el tiempo cambia rápido; confirma en la Dirección Meteorológica.'))
 }catch{return'No pude consultar el clima ahora. Intenta en un momento o revisa <a href="https://www.meteochile.gob.cl" target="_blank" rel="noopener">Meteochile</a>.'}}

const SEASON={verano:'verano|enero|febrero|diciembre|vacaciones de verano',otoño:'otono|marzo|abril|mayo',invierno:'invierno|junio|julio|agosto|vacaciones de invierno',primavera:'primavera|septiembre|octubre|noviembre|fiestas patrias'};
const STIP={verano:['Es la mejor ventana para la Patagonia, los lagos del sur y la costa. Reserva con tiempo, porque es temporada alta.',{interest:'lagos'}],otoño:['Ideal para bosques de colores, viñas y termas, con menos gente.',{interest:'vino'}],invierno:['Buen momento para nieve y termas, y también para el desierto. En la Patagonia hay accesos cerrados.',{interest:'nieve'}],primavera:['Buena época para el norte, los valles y los bosques, con temperaturas suaves.',{zone:'norte'}]};
const season=n=>Object.keys(SEASON).find(s=>SEASON[s].split('|').some(w=>has(n,w)))||'';

function services(n,e){
 const ty=SERV?.typeFromText(n)||'',lab={hotel:'Dónde dormir',restaurant:'Dónde comer',bar:'Bares',cafe:'Cafés',experience:'Experiencias'}[ty]||'Servicios',opt={hotel:'alojamientos',restaurant:'restaurantes',bar:'bares',cafe:'cafés',experience:'experiencias'}[ty]||'servicios';
 if(!e)return'¿En qué ciudad? Dime, por ejemplo, <b>“'+lab.toLowerCase()+' en Valdivia”</b>.'+chips(...['Concepción','Pucón','Puerto Varas'].map(c=>lab+' en '+c));
 S.ent=e;S.topic='services';const near1=c=>{const g=G.find(x=>x.al.includes(N(c))&&x.lat!=null);return g&&e.lat!=null?km(e,g):1e9};
 let city=SERV?.findCity(N(e.name))||'',extra='';let l=city?SERV.find(city,ty):[];
 if(!l.length&&SERV){const c=SERV.cities().map(x=>[x,near1(x)]).filter(x=>x[1]<90&&SERV.find(x[0],ty).length).sort((a,b)=>a[1]-b[1])[0];if(c){extra='En <b>'+E(e.name)+'</b> todavía no tengo '+opt+'. Lo más cercano está en <b>'+E(c[0])+'</b>:<br><br>';city=c[0];l=SERV.find(city,ty)}}
 const g='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(({hotel:'alojamiento',restaurant:'restaurantes',bar:'bares',cafe:'cafeterías',experience:'panoramas'}[ty]||'turismo')+' en '+e.name+', Chile');
 if(!l.length)return'Todavía no tengo '+opt+' en <b>'+E(e.name)+'</b>. Puedes buscar ahí directamente:<br>'+go(g,'Buscar en Google Maps ↗');
 return extra+trip('Servicios en '+E(city),lab,(/barat|econom/.test(n)?'<p>No manejo precios, así que compara antes de reservar.</p>':'')+l.slice(0,4).map(x=>'<div class="ori-trip-sub"><b>'+E(x.name)+'</b><span>'+E(x.why)+'</span>'+(x.source?'<a href="'+E(x.source)+'" target="_blank" rel="noopener">Ver fuente ↗</a>':'')+'</div>').join('')+go('#/servicios?city='+encodeURIComponent(city)+(ty?'&type='+ty:''),'Ver todos →')+note('ORIGEN no hace reservas. Confirma precios y horarios con cada lugar.'))}

/* Preguntas sobre ORIGEN y conversacion */
const IG='<a href="https://instagram.com/tuorigen.cl" target="_blank" rel="noopener"><b>@tuorigen.cl</b></a>',ML='<a href="mailto:'+MAIL+'"><b>'+MAIL+'</b></a>';
const FAQ=[
[/\b(where|what|how|best|places|visit|travel|onde|melhor|quero|viagem)\b/,()=>'For now I only answer in <b>Spanish</b>, but you can try a place name, such as “Chiloé” or “Torres del Paine”.'],
[/\b(emergencia|accidente|me perdi|perdido|rescate|herido|auxilio)\b/,()=>'<b>Si es una emergencia, llama ahora:</b><br>131 Ambulancia · 132 Bomberos · 133 Carabineros<br>137 Rescate marítimo · 130 Incendios forestales (CONAF)'],
[/\bpasaporte\b(?!.*\b(isla|rapa|pais|extranj|entrar)\b)/,()=>'El <b>Pasaporte ORIGEN</b> no está disponible por ahora. Puedes guardar lugares en <a href="#/favoritos"><b>Favoritos</b></a> y armar tu ruta en <a href="#/mi-viaje"><b>Mi Viaje</b></a>.'],
[/\b(tour|tours|excursion guiada|paquete|paquetes|agencia)\b/,()=>'Por ahora ORIGEN <b>no vende tours</b>. Puedo ayudarte a elegir el destino, armar la ruta y encontrar servicios. Las novedades se anuncian en '+IG+'.'+chips('Recomiéndame algo','4 días en Los Lagos')],
[/\b(tienda|polera|poleras|stickers|merch|venden|gorro|gorros)\b/,()=>'La <b>tienda ORIGEN</b> está en preparación. Avisaremos en '+IG+' cuando abra.'],
[/\b(whatsapp|wsp|telefono|numero|correo|email|mail|contacto|contactar|contactarlos|sugerencia|reclamo)\b/,()=>'Puedes escribir a '+ML+' o por Instagram a '+IG+'. Por ahora no tenemos WhatsApp.'],
[/\b(instagram|insta|facebook|tiktok|youtube|redes sociales)\b/,()=>'Estamos en Instagram como '+IG+', con historias, rutas y destinos de Chile.'],
[/\b(crear|creo|crearme|abrir|abro|hacer|hago|registrar|registrarme|registro|iniciar|eliminar|borrar|olvide)\b.*\b(cuenta|sesion|contrasena|clave|registrarme)\b|\bmi cuenta\b|\bregistrarme\b/,n=>/elimin|borrar/.test(n)?'Para eliminar tu cuenta, escribe a '+ML+' desde el correo con que te registraste.':'Entra a <a href="#/cuenta"><b>Cuenta</b></a>, completa tu nombre, correo y contraseña, y confirma con el enlace que te llegará. Si no lo ves, revisa spam. Con tu cuenta se sincronizan tus favoritos y tu ruta.'],
[/\b(privacidad|mis datos|datos personales)\b/,()=>'Aquí está todo explicado: <a href="#/privacidad"><b>Política de privacidad</b></a>. Para dudas, escribe a '+ML+'.'],
[/\b(que es origen|quienes son|quien esta detras|quien hizo|quien creo|de que trata)\b/,()=>'<b>ORIGEN</b> es una guía turística de Chile. Reúne destinos, volcanes, servicios y un planificador para armar tu ruta. Su lema es “Descubre tu destino desde su ORIGEN”.'],
[/\b(quien eres|como te llamas|que eres|eres (un )?(robot|ia|humano|real|bot))\b|\binteligencia artificial\b/,()=>'Soy <b>ORI</b>, el guardián viajero de ORIGEN 🏔️. Soy un asistente automático: respondo con el catálogo de esta página, así que a veces me equivoco. Si pasa, prueba con otras palabras.'],
[/\b(que puedes hacer|que sabes|como funcionas|ayuda|ayudame|como te uso)\b/,()=>'Puedo recomendarte destinos, calcular rutas, armar itinerarios, decirte la mejor época o el clima, y buscar dónde dormir o comer. Prueba con:'+chips('Termas en el sur','De Santiago a Pucón','3 días en Concepción','Clima en Puerto Varas')],
[/\b(reservar|reserva|reservas)\b(?! (nacional|huilo|natural))/,()=>'No hago reservas. Puedo mostrarte opciones y llevarte a su fuente para que reserves directo con ellos.'+chips('Dónde dormir en Pucón')],
[/\b(chiste|broma)\b/,()=>'¿Qué le dijo un volcán a otro? “¿Me haces un favor? Estoy que exploto” 🌋'],
[/^(muchas |mil )?(gracias|vale|genial|bacan|perfecto|buenisimo|excelente)( ori| muchas| por todo| por la ayuda)*$/,()=>'¡De nada! 🌿 Cuando quieras seguimos planeando.'],
[/^(chao|adios|hasta luego|nos vemos|bye)\b/,()=>'¡Buen viaje! 👋 Acá estaré con la mochila lista.'],
[/\b(como estas|todo bien|que tal)\b/,()=>'¡Con la mochila lista! 🎒 ¿Qué viaje tienes en mente?'],
[/\b(no me sirve|no sirve|no entiendes|mala respuesta|no era eso|eso no|equivocad[oa]|pesimo|inutil)\b/,()=>'Perdón, no te entendí bien. Dime <b>dónde</b> quieres ir y <b>qué</b> te gustaría hacer, por ejemplo “playas en Coquimbo”. También puedes contarnos qué falló en '+ML+'.'+chips('Recomiéndame algo','Qué puedes hacer')]];

function tools(n,e){
 const A=window.ORIGEN_TRIP;if(!A)return'';
 if(/\b(presupuesto|costo|cuanto)\b.*\bmi viaje\b|\bmi presupuesto\b/.test(n)){const b=A.trip().length&&A.budget(A.settings(),A.trip());return b?'Tu viaje suma cerca de <b>$'+Math.round(b.total).toLocaleString('es-CL')+'</b>, unos <b>$'+Math.round(b.per).toLocaleString('es-CL')+'</b> por persona.'+go('#/mi-viaje','Ajustar presupuesto →'):'Tu viaje está vacío. Agrega paradas y te estimo el presupuesto.'+go('#/mi-viaje','Abrir Mi Viaje →')}
 if(e?.p&&/\b(agrega|agregar|anade|suma)\b/.test(n))return(A.addToTrip(A.placeItem(e.p))?'Agregué <b>'+E(e.name)+'</b> a Mi Viaje.':'<b>'+E(e.name)+'</b> ya está en Mi Viaje.')+go('#/mi-viaje','Ver mi ruta →');
 if(e?.p&&/\b(guarda|guardar|favorito)\b/.test(n))return A.toggleFavorite(A.placeItem(e.p))?'Guardé <b>'+E(e.name)+'</b> en tus favoritos ♥':'Quité <b>'+E(e.name)+'</b> de tus favoritos.';
 if(/\b(mi viaje|mi ruta|mi itinerario)\b/.test(n)){const t=A.trip().length;return(t?'Tienes <b>'+t+'</b> '+(t>1?'paradas':'parada')+' en tu ruta.':'Tu ruta está vacía.')+go('#/mi-viaje','Abrir Mi Viaje →')}
 if(/\b(favoritos|guardados)\b/.test(n)){const f=A.favorites().length;return(f?'Tienes <b>'+f+'</b> '+(f>1?'favoritos':'favorito')+'.':'Todavía no tienes favoritos. Usa ♡ Guardar en cada guía.')+go('#/favoritos','Ver favoritos →')}
 return''}

function pack(z,s){return({norte:'En el norte hay sol fuerte de día y frío de noche: bloqueador, sombrero, abrigo y mucha agua. Sobre los 3.000 m sube de a poco por la altura.',austral:'En la Patagonia vístete por capas: primera capa, polar y cortaviento impermeable. Suma guantes, gorro y calzado firme, <b>incluso en verano</b>: el viento es muy fuerte.',sur:'En el sur lleva impermeable y calzado que resista la lluvia todo el año, y un abrigo para la noche.',centro:'En la zona central basta ropa cómoda por capas. Para cordillera suma abrigo, y para la costa un cortaviento.'})[z||'centro']}

async function answer(q){
 if(!G.length)build();
 let n=N(q);if(!n)return'Cuéntame qué viaje tienes en mente.';
 const raw=n;n=fix(n.replace(/^(hola+|holi|holis|buenas( tardes| noches)?|buenos dias|hey|oye|ori)( ori)?\b ?/,''));
 if(!n)return'¡Hola! 👋 Soy <b>ORI</b>. ¿Qué parte de Chile te gustaría conocer?'+chips('Recomiéndame algo','Playas','Termas en el sur','Qué puedes hacer');
 /* memoria */
 if(/\bque (recuerdas|sabes) de mi\b/.test(n))return M.homeCity||M.interests.length?'En este navegador recuerdo: '+[M.homeCity&&'que viajas desde <b>'+E(M.homeCity)+'</b>',M.interests.length&&'que te interesa <b>'+E(M.interests.join(', '))+'</b>'].filter(Boolean).join(' y ')+'. Di “olvida todo” para borrarlo.':'Todavía nada. Puedes decirme “vivo en Concepción y me gusta el trekking”.';
 if(/\b(olvida|borra) (todo|mi memoria|lo que sabes)\b/.test(n)){M={homeCity:'',interests:[]};save();return'Listo, borré lo que recordaba en este navegador.'}

 const ms=mentions(n),wantV=/\bvolcan(es)?\b/.test(n);
 let ents=ms.map(m=>pick(m.c,wantV?['volcano','place','town','city']:['place','town','city','volcano']));
 const rest=(' '+n+' ').split('').map((c,i)=>ms.some(m=>i>m.i&&i<=m.i+m.l)?' ':c).join('').replace(/ +/g,' ').trim(),R=region(n),Z=zone(rest),I=interest(rest),D=+((n.match(/\b(\d{1,2}) (dias?|noches?)\b/)||[])[1]||0)||(/\bfin de semana\b|\bfinde\b/.test(n)?2:/\buna semana\b/.test(n)?7:0);
 let home=null;const hm=n.match(/\b(vivo en|soy de|estoy en|salgo desde|salgo de|viajo desde|desde)\b/);
 if(hm&&ents.length){const i=hm.index,m=ms.find(x=>x.i>i);if(m&&!/^(desde)$/.test(hm[1])||m&&ents.length===1&&hm[1]==='desde'){home=pick(m.c,['city','town','place','volcano']);M.homeCity=home.name;ents=ents.filter((_,k)=>ms[k]!==m);save()}}
 if(/\b(me gusta|me gustan|me encanta|prefiero)\b/.test(n)&&I&&!M.interests.includes(I)){M.interests.push(I);save()}
 const hc=home||(M.homeCity&&G.find(g=>(g.k==='city'||g.k==='town')&&g.name===M.homeCity));
 let e=ents[ents.length-1]||null;
 const short=n.split(' ').length<=7,ref=/\b(ahi|alla|alli|ese|esa|eso|este|mismo)\b/.test(n)||short,ctx=e||(ref&&!R&&!Z?S.ent:null);

 for(const [re,f] of FAQ)if(re.test(n)&&!(ents.length&&/tour|reserv/.test(re.source)&&/\breserva\b/.test(n)))return f(n);
 const tl=tools(n,ctx);if(tl)return tl;

 if(/\b(otra|otras|otro|otros|mas) (opcion|opciones|lugar|lugares|ideas|alternativas?)\b|^(otra|otras|otro|otros|mas|que mas)$/.test(n)&&S.pool.length){const a=S.pool.slice(S.seen,S.seen+4);if(!a.length)return'Ya te mostré todo lo que tengo de eso. ¿Probamos con otra región u otra actividad?'+chips('Recomiéndame algo');S.seen+=4;return'Aquí van más:'+cards(a)+(S.pool.length>S.seen?chips('Otras opciones'):'')}

 if(/\b(clima|pronostico|temperatura|llueve|lloviendo|va a llover|frio hace|calor hace|tiempo hace)\b/.test(n)){const c=ctx||(R&&G.find(g=>g.k==='city'&&g.name===REG.find(r=>r[0]===R)[3]));return c?weather(c):'¿De qué lugar? Por ejemplo, <b>“clima en Puerto Varas”</b>.'+chips('Clima en Concepción','Clima en San Pedro de Atacama')}

 if(/\b(comer|cenar|almorzar|almuerzo|restaurante|restaurantes|picada|picadas|dormir|alojar|alojarme|alojamiento|hotel|hoteles|hostal|hostales|cabana|cabanas|bar|bares|cafe|cafes|cafeteria|cafeterias|desayunar|comida|donde como|almuerzos)\b/.test(n)){const m=ms[ms.length-1],c=m?pick(m.c,['city','town','place','volcano']):ctx||(R&&G.find(g=>g.k==='city'&&g.name===REG.find(r=>r[0]===R)[3]));return services(n,c)}

 /* rutas */
 const rt=/\b(como (llego|llegar|se llega|voy|ir)|cuanto (se )?(demora|tarda|hay)|distancia|kilometros|km|a que distancia|queda lejos|ruta)\b/.test(n),pair=/\b(de|desde|entre)\b.*\b(a|hasta|hacia|y)\b/.test(n)||ms.length===2&&/^ ?(a|hasta|hacia) ?$/.test(n.slice(ms[0].i+ms[0].l,ms[1].i));
 if(ms.length>=2&&(rt||pair)&&!D){const o=['city','town','place','volcano'],a=pick(ms[0].c,o),b=pick(ms[ms.length-1].c,o);if(a.name!==b.name)return route(a,b,n)}
 if(/\b(como (llego|llegar|se llega|voy|ir)|cuanto (se )?(demora|tarda)|queda lejos|4x4|acceso|necesito (auto|camioneta)|llegar a)\b/.test(n)&&ctx){
  if(ctx.lat!=null&&isl(ctx)){S.ent=ctx;return trip('Cómo llegar',ctx.name,'<p>'+sea(ctx)+'</p>'+note('Confirma vuelos, requisitos y disponibilidad antes de comprar.')+(ctx.href?go(ctx.href,'Abrir guía →'):''))}
  if(hc&&hc.name!==ctx.name&&!/4x4|camioneta/.test(n))return route(hc,ctx,n);
  S.ent=ctx;const ac=ctx.p?.access||ctx.m?.access;return trip('Cómo llegar',ctx.name,'<p>'+E(ac||'Está en la región de '+ctx.region+'.')+'</p>'+(/4x4|camioneta/.test(n)?note('Si dudas del camino, pregunta en CONAF o en la oficina de turismo local antes de salir.'):'')+(ctx.href?go(ctx.href,'Abrir guía →'):''))+'Dime desde dónde sales y calculo la ruta, por ejemplo <b>“desde Santiago”</b>.'}
 if(home&&!e&&S.ent&&!D&&S.ent.name!==home.name&&/^(desde|salgo)/.test(n))return route(home,S.ent,n);

 if(/\bvolcan(es)?\b/.test(n)&&!ents.length){
  if(/\bmas alto\b/.test(n)){const o=G.find(g=>g.v?.name==='Ojos del Salado');return'El más alto es el <b>Ojos del Salado</b>, en Atacama, con unos 6.890 metros. Es también el volcán más alto del mundo.'+(o?go(o.href,'Abrir guía →'):'')}
  if(/\b(peligroso|peligrosos|activo|activos|riesgo)\b/.test(n))return'En el ranking de riesgo de SERNAGEOMIN, los primeros son <b>'+V.slice(0,3).map(v=>E(v.name)).join(', ')+'</b>.'+go('#/volcanes','Ver los '+V.length+' volcanes →')+note(RISK);
  if(/\bcuantos\b/.test(n))return'ORIGEN reúne <b>'+V.length+' volcanes</b>, ordenados por riesgo específico.'+go('#/volcanes','Ver volcanes →');
  const v=G.filter(g=>g.k==='volcano'&&(!R||N(g.region).includes(N(R)))&&(!Z||zoneOf(g.region).includes(Z))).slice(0,5);if(v.length)return'Volcanes '+(R?'en <b>'+E(R)+'</b>':Z?'en <b>'+ZNAME[Z]+'</b>':'para empezar')+':<br>'+v.map(g=>'• <a href="'+g.href+'"><b>'+E(g.name)+'</b></a> · '+E(g.region)).join('<br>')+go('#/volcanes','Ver todos →')+note(RISK)}

 const SE=season(n);
 if((/\b(cuando|mejor epoca|que epoca|temporada|que mes|mejor mes|mejor momento)\b/.test(n)||SE&&(e||/^y /.test(n)&&!I&&!R&&!Z))&&ctx&&!D){S.ent=ctx;const b=ctx.p?.bestSeason;if(b)return trip('Mejor época',ctx.name,'<p>'+E(b)+'</p>'+(SE==='invierno'&&/Ays|Magall/.test(ctx.region)?note('En invierno los días son muy cortos y algunos accesos cierran.'):'')+go(ctx.href,'Abrir guía →'))+chips('Clima en '+ctx.name);const z=zoneOf(ctx.region)[0];if(SE==='invierno')return'En invierno, en <b>'+E(ctx.name)+'</b> '+({norte:'los días son soleados y las noches muy frías.',centro:'hace frío y llueve por períodos: es buen momento para termas, nieve, museos y buena mesa.',sur:'llueve seguido y los días son cortos: aprovecha termas, nieve y gastronomía.',austral:'hay nieve, pocas horas de luz y algunos accesos cerrados.'})[z];return'Para <b>'+E(ctx.name)+'</b>, '+({norte:'se puede ir todo el año; en el altiplano evita enero y febrero por las lluvias.',centro:'la primavera y el otoño son muy agradables, y el verano es mejor para la costa.',sur:'de noviembre a marzo hay mejor clima; en invierno manda la lluvia.',austral:'lo mejor es de octubre a abril.'})[z]}

 if(/\b(peligroso|peligro|seguro|segura|dificil|dificultad|exigente|facil|subir|ascender|puedo ir con|ir con ninos|con ninos|con guagua)\b/.test(n)&&ctx&&(ctx.p||ctx.v)){S.ent=ctx;const kid=/ninos|ninas|guagua|hijos/.test(n);
  if(ctx.v)return trip('Antes de subir',ctx.name,'<p>'+E(ctx.m.access||'')+'. Es un volcán: el ascenso requiere equipo, buena condición física y guía autorizado.</p>'+note(RISK)+go(ctx.href,'Abrir guía →'));
  return trip(kid?'Con niñas y niños':'Exigencia',ctx.name,'<p>'+E(ctx.p.difficulty)+'</p>'+(kid?'<p>'+(tagged(ctx,'familia')?'Está entre los destinos recomendados para familias. ':'')+'Elige los recorridos más cortos, lleva abrigo y agua, y revisa el pronóstico.</p>':'')+go(ctx.href,'Abrir guía →'))+chips('Mejor época para '+ctx.name)}

 if(/\b(ropa|llevar|llevo|empacar|equipaje|mochila)\b/.test(n))return pack(Z||(ctx?zoneOf(ctx.region)[0]:R?zoneOf(R)[0]:''))+' <a href="#/checklist"><b>Ver checklist →</b></a>';

 if(/\b(cuanto (cuesta|sale|vale|saldria)|precio|precios|presupuesto|caro|entrada|entradas)\b/.test(n))return'No manejo precios actualizados'+(ctx?' de <b>'+E(ctx.name)+'</b>':'')+'. Lo que más pesa suele ser el traslado, el alojamiento y, en parques, la entrada (se compra en <a href="https://www.pasesparques.cl" target="_blank" rel="noopener">pasesparques.cl</a>). En <b>Mi Viaje</b> puedes estimar el total con tus propios valores.'+go('#/mi-viaje','Calcular mi viaje →')+(ctx?chips('Dónde dormir en '+ctx.name,'Cómo llego a '+ctx.name):'');
 if(/\b(gratis|gratuito|gratuitos|sin pagar|barato|baratos|economico|economicos)\b/.test(n)){const o={region:R,zone:R?'':Z,interest:I||(R||Z?'':'playa')};return'No tengo precios por destino, pero las playas, los miradores y los centros históricos suelen ser de acceso libre. '+show(n,o)}

 /* itinerarios */
 if(D||/\b(itinerario|planifica|planificame|organiza|arma un viaje|armame)\b/.test(n)){const d=Math.min(D||3,14),t=e||(!R&&!Z&&home)||(!R&&!Z?S.ent||hc:null);if(t||R||Z){const p=plan(n,t,{region:R,zone:R?'':Z,interest:I},d)||plan(n,t,{region:R,zone:R?'':Z},d);if(p)return p}
  return'¡Vamos! ¿En qué zona, o desde qué ciudad sales?'+chips(d+' días en Los Lagos',d+' días en Concepción',d+' días en San Pedro de Atacama')}

 if(ctx&&(/\b(cerca|cercano|cercanos|alrededor|alrededores|cercanias)\b/.test(n))){S.ent=ctx;const a=near(ctx,200,I),b=a.length?a:near(ctx,200);if(b.length)return(a.length?(I?'<b>'+up(I)+'</b> cerca':'Cerca')+' de <b>'+E(ctx.name)+'</b>:':'No tengo '+E(I)+' tan cerca de <b>'+E(ctx.name)+'</b>, pero sí esto:')+cards(b.slice(0,4))}
 if(/\bcerca\b/.test(n)&&!e){if(hc){const a=near(hc,200,I);if(a.length)return'Cerca de <b>'+E(hc.name)+'</b>:'+cards(a.slice(0,4))}return'¿Cerca de qué ciudad? También puedes usar <a href="#/cerca"><b>Cerca de mí</b></a>.'}

 /* actividad + lugar, lugar, region, actividad */
 if(ms.length===2&&/^ ?(o|y|vs|versus|u) ?$/.test(n.slice(ms[0].i+ms[0].l,ms[1].i))){const two=ms.map(m=>pick(m.c,['place','town','city','volcano']));S.ent=two[1];return'Dos buenas opciones. Compara sus guías:'+two.map(g=>g.p?cards([g])+'<p>'+E(g.p.lead)+'</p>':'<p><b>'+E(g.name)+'</b>: '+E(g.d||g.region)+'</p>').join('')+chips('De '+two[0].name+' a '+two[1].name)}
 if(e){if(I&&(e.k==='city'||e.k==='town')&&!(I==='volcanes'&&wantV)){const a=near(e,170,I);S.ent=e;if(a.length)return(e.d?E(e.d)+'<br><br>':'')+'<b>'+up(I)+'</b> cerca de <b>'+E(e.name)+'</b>:'+cards(a.slice(0,4))}
  return about(e)}
 if(/\b(romantico|romantica|pareja|luna de miel|aniversario)\b/.test(n)&&!I){const ids=['valle-elqui','frutillar-octay','puyuhuapi','colchagua','termas-conaripe','valparaiso'].map(i=>G.find(g=>g.p?.id===i)).filter(g=>g&&(!R||N(g.region).includes(N(R)))&&(!Z||zoneOf(g.region).includes(Z)));if(ids.length){S.pool=ids;S.seen=4;return'Para ir en pareja, elegiría lugares tranquilos y con buen paisaje:'+cards(ids.slice(0,4))+chips('Otras opciones')}}
 if(home&&!R&&!Z){const a=near(home,220,I);if(a.length)return(I?'<b>'+up(I)+'</b> cerca':'Cerca')+' de <b>'+E(home.name)+'</b>:'+cards(a.slice(0,4))+chips('3 días en '+home.name)}
 if(R||Z||I)return(SE&&!R&&!Z?STIP[SE][0]+'<br><br>':'')+show(n,{region:R,zone:R?'':Z,interest:Z==='norte'&&I==='volcanes'?'volcanes':I});
 if(SE)return STIP[SE][0]+'<br><br>'+show(n,STIP[SE][1]);
 if(/\b(recomienda|recomiendame|recomiendas|recomendacion|sugiere|sugiereme|sorprendeme|donde (puedo )?(ir|voy|viajar)|a donde|lugares|destinos|que visitar|que hacer|descubrir|algo|viajar|viaje|vacaciones|conocer chile|ideas)\b/.test(n)){
  const fav=M.interests[0],a=fav?list(n,{interest:fav}):['chiloe','san-pedro-atacama','lota-patrimonial','torres-paine','valle-elqui','huilo-huilo','cobquecura','conguillio'].map(i=>G.find(g=>g.p?.id===i)).filter(Boolean);
  S.pool=a;S.seen=4;S.ent=null;return(fav?'Como te gusta <b>'+E(fav)+'</b>, mira estos:':'Para empezar, cuatro lugares muy distintos entre sí:')+cards(a.slice(0,4))+'¿Prefieres algo en particular?'+chips('Playas','Termas en el sur','Trekking','Otras opciones')}

 /* ultimo recurso: buscar las palabras en el catalogo */
 const w=n.split(' ').filter(x=>x.length>4&&!COMMON.has(x)),f=w.length?G.filter(g=>g.k==='place'&&w.every(x=>has(txt(g)+' '+N(g.p.story+' '+(g.p.facts||[]).join(' ')),x))):[];
 if(f.length){S.pool=f;S.seen=4;return'Esto es lo que encontré:'+cards(f.slice(0,4))}
 return'No tengo una buena respuesta para eso. Solo sé de <b>viajes por Chile</b> y de esta página. Prueba con un lugar, una actividad o una ruta:'+chips('Qué ver en Valparaíso','Playas','De Santiago a Pucón','Recomiéndame algo')}

/* Interfaz */
function mount(){
 if(document.querySelector('#ori-chat'))return;
 const st=document.createElement('style');st.textContent='.ori-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.ori-chips button{border:1px solid #123d32;background:#fff;color:#123d32;border-radius:999px;padding:8px 12px;font:inherit;font-size:.78rem;font-weight:700;cursor:pointer}.ori-chips button:hover,.ori-chips button:focus-visible{background:#123d32;color:#fff}.ori-msg.typing{opacity:.6}.ori-result>span:empty{display:none}';document.head.append(st);
 document.body.insertAdjacentHTML('beforeend','<button class="ori-launcher" id="ori-launcher" aria-label="Abrir chat con ORI" aria-expanded="false"><img src="assets/ori-chat.svg" alt=""><span class="ori-badge">ORI</span></button><section class="ori-chat" id="ori-chat" aria-label="Chat con ORI" aria-hidden="true"><div class="ori-chat-head"><img src="assets/ori-chat.svg" alt=""><div class="ori-chat-title"><strong>ORI</strong><span>Tu guía de viaje por Chile</span></div><button class="ori-close" id="ori-close" aria-label="Cerrar chat">×</button></div><div class="ori-messages" id="ori-messages" role="log" aria-live="polite"></div><form class="ori-form" id="ori-form"><input id="ori-input" autocomplete="off" maxlength="200" aria-label="Escribe tu pregunta" placeholder="Ej. 3 días en Concepción…"><button>Enviar</button></form><div class="ori-note">ORI es automático y puede equivocarse. Confirma horarios, precios y accesos antes de viajar.</div></section>');
 const $=s=>document.querySelector(s),chat=$('#ori-chat'),input=$('#ori-input'),box=$('#ori-messages'),btn=$('#ori-launcher');
 const msg=(h,t)=>{const d=document.createElement('div');d.className='ori-msg '+t;d.innerHTML=h;box.append(d);box.scrollTop=t==='user'?box.scrollHeight:Math.max(0,d.offsetTop-box.offsetTop-60);return d};
 const open=()=>{chat.classList.add('open');chat.setAttribute('aria-hidden','false');btn.setAttribute('aria-expanded','true');if(!box.children.length)msg('¡Hola! Soy <b>ORI</b> 🏔️ Dime un lugar, una actividad o una ruta y te ayudo a planear tu viaje.'+chips('Recomiéndame algo','Playas','De Santiago a Pucón','3 días en Concepción'),'bot');if(matchMedia('(hover:hover)').matches)input.focus()};
 const close=()=>{chat.classList.remove('open');chat.setAttribute('aria-hidden','true');btn.setAttribute('aria-expanded','false')};
 const ask=async q=>{q=q.trim();if(!q)return;msg(E(q),'user');input.value='';const w=msg('Buscando…','bot typing');let r;try{r=await answer(q)}catch(e){console.error(e);r='Algo falló al buscar eso. ¿Puedes decirlo de otra forma?'}w.remove();msg(r,'bot')};
 btn.onclick=()=>chat.classList.contains('open')?close():open();$('#ori-close').onclick=close;
 $('#ori-form').onsubmit=e=>{e.preventDefault();ask(input.value)};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(b)ask(b.dataset.ask)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&chat.classList.contains('open')){close();btn.focus()}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
