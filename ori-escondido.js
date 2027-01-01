/* ORI escondido: 6 stickers repartidos por el sitio.
   Para apagarlo: en index.html, ORIGEN_OPCIONES, pon ori_escondido:false */
(()=>{
if(window.ORIGEN_OPCIONES?.ori_escondido===false)return;
const app=document.querySelector('#app');if(!app)return;
/* [clave, ruta, seccion, posicion desde la derecha, sticker, frase, pista] */
const E=[
['inicio',/^#?\/?$/,'.section.soft','8%',0,'¡Hola! Qué buena vista tienes.','Uno te da la bienvenida en el inicio.'],
['explorar',/^#\/explorar$/,'.pagehero','7%',1,'¡Por aquí! Siempre hay un lugar nuevo.','Uno señala el camino donde se exploran los destinos.'],
['volcanes',/^#\/volcanes$/,'.pagehero','9%',2,'¡Uy! Pensé que ese volcán se movía.','Uno anda asustado entre volcanes.'],
['viaje',/^#\/mi-viaje$/,'.section.soft','8%',3,'Según mi mapa, falta una parada más.','Uno revisa su mapa donde se arman las rutas.'],
['guia',/^#\/lugar\/.+/,'.pro-guide-section','6%',4,'¿Mar o montaña? Nunca sé decidir.','Uno se quedó pensando al final de la guía de un destino.'],
['fotos',/^#\/creditos$/,'.section','8%',5,'¡Sonríe! Esta va para el álbum.','Uno saca fotos cerca de los créditos, abajo en la página.']];
const KEY='origen_ori_escondido_v1';
let H=[];try{const v=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(v))H=v.filter(k=>E.some(e=>e[0]===k))}catch{}
const st=document.createElement('style');
st.textContent='.ori-esc{position:absolute;bottom:0;width:85px;height:56px;padding:0;border:0;background:none;overflow:hidden;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent}.ori-stk{display:block;width:85px;height:96px;background:url("assets/ori-stickers.webp?v=1") 0 0/600% 100% no-repeat}.ori-esc .ori-stk{transform:translateY(16px);transition:transform .35s cubic-bezier(.3,1.5,.6,1)}.ori-esc:hover .ori-stk,.ori-esc.si .ori-stk{transform:translateY(3px)}.ori-esc:focus-visible{outline:3px solid #2d7198;outline-offset:2px;border-radius:10px}.ori-aviso{position:fixed;left:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:12px;width:min(370px,calc(100vw - 112px));box-sizing:border-box;padding:12px 40px 12px 12px;background:#f4f1e8;color:#0f2a44;border:2px solid #123d32;border-radius:18px;box-shadow:0 14px 36px #08201d40;font-size:.86rem;line-height:1.4;animation:oriSube .4s ease}.ori-aviso .ori-stk{flex:none}.ori-aviso b{display:block;font-size:1rem}.ori-aviso small{display:block;margin-top:5px;color:#3c5548;font-size:.78rem}.ori-aviso button{position:absolute;top:2px;right:2px;width:40px;height:40px;border:0;background:none;color:#0f2a44;font-size:1.3rem;cursor:pointer}@keyframes oriSube{from{transform:translateY(24px);opacity:0}}@media(max-width:600px){.ori-aviso{left:10px;bottom:14px;gap:8px;padding-right:34px}.ori-aviso .ori-stk{width:62px;height:70px}}@media(prefers-reduced-motion:reduce){.ori-esc .ori-stk{transition:none}.ori-aviso{animation:none}}@media print{.ori-esc,.ori-aviso{display:none}}';
document.head.append(st);
const stk=n=>'<span class="ori-stk" aria-hidden="true" style="background-position:'+n*20+'% 0"></span>';
const caja=document.createElement('div');caja.setAttribute('role','status');document.body.append(caja);let t=0;
function aviso(e,nuevo){
 clearTimeout(t);const q=E.length-H.length,sig=E.find(x=>!H.includes(x[0]));
 caja.innerHTML='<div class="ori-aviso">'+stk(e[4])+'<div><b>'+(q?(nuevo?'¡Encontraste a ORI! ':'Ya me habías visto 😄 ')+H.length+' de '+E.length:'¡Los encontraste a todos! 🎉')+'</b>'+e[5]+'<small>'+(q?'Pista: '+sig[6]:'Eres de los nuestros. Cuéntanos en Instagram: @tuorigen.cl')+'</small></div><button type="button" aria-label="Cerrar">×</button></div>';
 caja.querySelector('button').onclick=()=>{caja.innerHTML=''};t=setTimeout(()=>{caja.innerHTML=''},q?9000:15000);
}
function poner(){
 const h=location.hash.split('?')[0],e=E.find(x=>x[1].test(h));if(!e)return;
 const s=app.querySelector(e[2]);if(!s||s.querySelector(':scope>.ori-esc'))return;
 if(getComputedStyle(s).position==='static')s.style.position='relative';
 const b=document.createElement('button');b.type='button';b.className='ori-esc'+(H.includes(e[0])?' si':'');b.style.right=e[3];b.setAttribute('aria-label','ORI escondido');b.innerHTML=stk(e[4]);
 b.onclick=()=>{const nuevo=!H.includes(e[0]);if(nuevo){H.push(e[0]);try{localStorage.setItem(KEY,JSON.stringify(H))}catch{}}b.classList.add('si');aviso(e,nuevo)};
 s.append(b);
}
let f=0;const ver=()=>{cancelAnimationFrame(f);f=requestAnimationFrame(poner)};
new MutationObserver(ver).observe(app,{childList:true});addEventListener('hashchange',()=>{caja.innerHTML='';setTimeout(ver,60)});ver();
})();
