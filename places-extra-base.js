(()=>{
const SRC='https://chile.travel/buscador-global/?type=destinos';
const existing=new Set((window.P||[]).map(x=>x.id));
const xml=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[m]));
const art=(name,cat,region)=>'data:image/svg+xml;charset=UTF-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720"><rect width="1200" height="720" fill="#F2EAD6"/><path d="M0 540 245 300 430 470 655 180 910 455 1200 260V720H0Z" fill="#D5D8AE"/><path d="M0 615 280 420 455 540 690 310 965 560 1200 390" fill="none" stroke="#202B3D" stroke-width="18"/><circle cx="1030" cy="150" r="72" fill="#F3D9A0"/><text x="72" y="105" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#7D4E0A">ORIGEN · ${xml(cat.toUpperCase())}</text><text x="72" y="575" font-family="Arial,sans-serif" font-size="52" font-weight="700" fill="#202B3D">${xml(name)}</text><text x="72" y="630" font-family="Arial,sans-serif" font-size="28" fill="#57503F">${xml(region)}</text></svg>`);
const season={rutas:'Todo el año; revisa clima y condiciones de la ruta antes de salir.',costa:'Todo el año; primavera y verano suelen concentrar más servicios costeros.',bosques:'Todo el año, con barro, lluvia, nieve o cierres estacionales según el área protegida.',aventura:'Depende de la actividad y la temporada; confirma clima, accesos y operación local.'};
const difficulty={rutas:'Baja a media según el recorrido.',costa:'Baja a media según playas, senderos y actividades.',bosques:'Baja a alta según el sendero elegido.',aventura:'Variable según la actividad; algunas experiencias requieren guía o experiencia previa.'};
window.ORIGEN_EXTRA_PLACES=window.ORIGEN_EXTRA_PLACES||[];
window.ORIGEN_EXTRA_ADD=rows=>{for(const [id,name,cat,region,lead,tags,baseCity] of rows){
  if(existing.has(id))continue;const interests=tags.split(';'),placeholder=art(name,cat,region);
  window.P.push({id,name,cat,region,lead,story:lead+' Es una alternativa para ampliar una ruta por '+region+' y combinar paisaje, cultura y actividades según la temporada.',facts:[region,interests.slice(0,2).join(' · '),'Verifica condiciones y servicios antes de viajar'],source:SRC,sourceLabel:'Chile Travel — buscador oficial de destinos',image:placeholder,imageFallback:placeholder,imagePlaceholder:placeholder,imageQuery:`${name}, ${region}, Chile`,interests,bestSeason:season[cat],access:'Planifica el acceso desde '+baseCity+' y confirma rutas, horarios, reservas o permisos cuando corresponda.',difficulty:difficulty[cat],idealFor:interests.slice(0,4),baseCity});
  window.ORIGEN_EXTRA_PLACES.push({id,baseCity});existing.add(id);
}};
})();
