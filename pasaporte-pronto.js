/* Pasaporte ORIGEN en modo "Próximamente".
   Para activarlo: en index.html cambia pasaporte-pronto.js por pasaporte.js */
(()=>{
/* Oculto por completo si ORIGEN_OPCIONES.pasaporte es false (index.html) */
if(window.ORIGEN_OPCIONES?.pasaporte===false){
 const s=document.createElement('style');s.textContent='.visited-btn,a[href^="#/pasaporte"]{display:none!important}';document.head.append(s);
 const salir=()=>{if(location.hash.startsWith('#/pasaporte'))location.replace('#/')};
 addEventListener('hashchange',salir);salir();return;
}
const T={
 es:['Próximamente','Pasaporte ORIGEN','Estamos preparando un pasaporte para registrar los lugares que visitas y convertir cada viaje en un sello.','Mientras tanto, explora Chile y arma tu próxima ruta.','Explorar destinos','Armar mi viaje'],
 en:['Coming soon','ORIGEN Passport','We are preparing a passport to record the places you visit and turn every trip into a stamp.','In the meantime, explore Chile and plan your next route.','Explore destinations','Plan my trip'],
 pt:['Em breve','Passaporte ORIGEN','Estamos preparando um passaporte para registrar os lugares que você visita e transformar cada viagem em um carimbo.','Enquanto isso, explore o Chile e monte sua próxima rota.','Explorar destinos','Montar minha viagem']
};
const lang=()=>{try{return T[JSON.parse(localStorage.getItem('origen_lang_v1'))]||T.es}catch{return T.es}};
const css=document.createElement('style');
css.textContent='.visited-btn{display:none!important}.pronto-tag{margin-left:6px;font-size:.62rem;font-weight:800;padding:2px 7px;border-radius:999px;background:#c9f56b;color:#123d32;white-space:nowrap}';
document.head.append(css);
const app=document.querySelector('#app');
function tag(el){if(el&&!el.querySelector('.pronto-tag')){const s=document.createElement('span');s.className='pronto-tag';s.textContent=lang()[0];el.append(s)}}
function apply(){
 const t=lang(),h=location.hash.split('?')[0];
 tag(document.querySelector('#nav .nav-passport'));
 if(h==='#/pasaporte'&&!app.querySelector('[data-pronto]')){
  document.title=t[1]+' | ORIGEN';
  app.innerHTML=`<section class="pagehero suite-hero" data-pronto><div class="wrap"><span class="tag">${t[0]}</span><h1>${t[1]}</h1><p>${t[2]}</p></div></section><section class="section"><div class="wrap"><p>${t[3]}</p><div class="suite-actions"><a class="suite-btn" href="#/explorar">${t[4]}</a><a class="suite-btn light" href="#/mi-viaje">${t[5]}</a></div></div></section>`;
 }
 if(h==='#/centro'){
  const c=app.querySelector('.suite-card[href="#/pasaporte"]');
  if(c&&!c.querySelector('.pronto-tag')){tag(c.querySelector('h3'));const p=c.querySelector('p');if(p)p.textContent=t[2]}
 }
}
new MutationObserver(apply).observe(app,{childList:true,subtree:true});
const nav=document.querySelector('#nav');if(nav)new MutationObserver(apply).observe(nav,{childList:true,subtree:true,characterData:true});
addEventListener('hashchange',apply);apply();
})();
