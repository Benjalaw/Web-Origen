/* Portada: foto rotativa. Para cambiar los lugares, edita LUGARES: [id del destino, nombre corto] */
(()=>{
const LUGARES=[['base-torres','Torres del Paine'],['tatio','Géiseres del Tatio'],['chiloe','Chiloé'],['salto-laja','Saltos del Laja'],['lago-chungara','Lago Chungará'],['conguillio','Conguillío'],['lota-patrimonial','Lota'],['portada','La Portada'],['huilo-huilo','Huilo Huilo'],['queulat','Ventisquero Colgante']];
const SEGUNDOS=6,app=document.querySelector('#app');if(!app)return;
const lista=LUGARES.map(([id,n])=>{const p=(window.P||[]).find(x=>x.id===id);return p&&p.image?{id,n,img:p.image,reg:p.region,c:window.ORI_TRAVEL?.places?.[id]}:null}).filter(Boolean);
if(lista.length<2)return;
const gr=v=>{const a=Math.abs(v);let g=Math.floor(a),m=Math.round((a-g)*60);if(m===60){g++;m=0}return g+'°'+String(m).padStart(2,'0')+'′'};
const coord=c=>c?gr(c.lat)+' S / '+gr(c.lon)+' O':'';
const st=document.createElement('style');
st.textContent='.future-hero .art{isolation:isolate;overflow:hidden}.hero-foto{position:absolute;inset:0;z-index:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1.1s ease}.hero-foto.on{opacity:1}.future-hero .art::before{z-index:1}.future-hero .hero-location,.future-hero .art-label{z-index:2}.future-hero .art-label .visual-link{max-width:calc(100% - 124px);min-height:36px}.hero-ctrl{position:absolute;right:12px;bottom:14px;display:flex;gap:4px}.hero-ctrl button{width:36px;height:36px;border-radius:50%;border:1px solid #ffffff66;background:#102d30b3;color:#fff;display:grid;place-items:center;padding:0;cursor:pointer}.hero-ctrl button:hover{background:#c8f87b;color:#102d30}.hero-ctrl button:focus-visible{outline:3px solid #c8f87b;outline-offset:2px}.hero-ctrl svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}@media(max-width:600px){.future-hero .hero-location small{display:none}}@media(prefers-reduced-motion:reduce){.hero-foto{transition:none}}';
document.head.append(st);
const IC={a:'<path d="M15 5l-7 7 7 7"/>',s:'<path d="M9 5l7 7-7 7"/>',p:'<path d="M9 6v12M15 6v12"/>',r:'<path d="M8 5l11 7-11 7z"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
let reloj=0;
function montar(art){
 art.dataset.rotativo='1';clearInterval(reloj);
 let i=0,turno=0,pausa=matchMedia('(prefers-reduced-motion: reduce)').matches||!!navigator.connection?.saveData,encima=false,ultimo=Date.now();
 const lugar=art.querySelector('.hero-location span:nth-child(2)'),co=art.querySelector('.hero-location small'),link=art.querySelector('.visual-link'),label=art.querySelector('.art-label');
 if(!lugar||!link||!label)return;
 const capas=[0,1].map(()=>{const d=document.createElement('div');d.className='hero-foto';art.prepend(d);return d});let cual=0;
 const textos=x=>{lugar.textContent=(x.id==='base-torres'?'Patagonia':x.reg)+' · Chile';if(co)co.textContent=coord(x.c);link.textContent='Descubre '+x.n;link.setAttribute('href','#/lugar/'+x.id)};
 const ir=(n,salto)=>{const t=++turno,k=(n+lista.length)%lista.length,x=lista[k],im=new Image();ultimo=Date.now();
  im.onload=()=>{if(t!==turno||!art.isConnected)return;const c=capas[cual^=1];c.style.backgroundImage='url("'+x.img+'")';void c.offsetWidth;c.classList.add('on');capas[cual^1].classList.remove('on');textos(x);i=k;ultimo=Date.now()};
  im.onerror=()=>{if(t!==turno)return;const s=(salto||0)+1;if(s<lista.length){const d=n<i?-1:1;i=k;ir(k+d,s)}};
  im.referrerPolicy='no-referrer-when-downgrade';im.src=x.img};
 const ctrl=document.createElement('div');ctrl.className='hero-ctrl';ctrl.setAttribute('role','group');ctrl.setAttribute('aria-label','Fotos de la portada');
 ctrl.innerHTML='<button type="button" aria-label="Foto anterior">'+svg('a')+'</button><button type="button"></button><button type="button" aria-label="Foto siguiente">'+svg('s')+'</button>';
 const [ant,pau,sig]=ctrl.children,pinta=()=>{pau.innerHTML=svg(pausa?'r':'p');pau.setAttribute('aria-label',pausa?'Reanudar fotos':'Pausar fotos')};pinta();
 ant.onclick=()=>ir(i-1);sig.onclick=()=>ir(i+1);pau.onclick=()=>{pausa=!pausa;ultimo=Date.now();pinta()};
 label.append(ctrl);textos(lista[0]);
 art.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')encima=true});art.addEventListener('pointerleave',()=>{encima=false;ultimo=Date.now()});
 reloj=setInterval(()=>{if(!art.isConnected)return clearInterval(reloj);if(pausa||encima||document.hidden||art.querySelector(':focus-visible')){ultimo=Date.now();return}if(Date.now()-ultimo>=SEGUNDOS*1000)ir(i+1)},500);
}
const ver=()=>{const a=app.querySelector('.future-hero .art');if(a&&!a.dataset.rotativo)montar(a)};
new MutationObserver(ver).observe(app,{childList:true});ver();
})();
