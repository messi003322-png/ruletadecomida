const fs=require('fs');
const path=require('path');
const OUT=path.join(process.cwd(),'dist');
const SITE='https://www.ruletadecomida.es';
const ALLOWED=new Set(["/","/alcala-de-henares/brunch/","/algeciras/desayuno/","/alicante/brunch/tostadas-con-tomate/","/almuerzo/","/badajoz/ensaladas/","/barakaldo/brunch/","/barcelona/","/bocadillos/","/cadiz/","/cena/","/ceuta/","/comer/barcelona/cena/garbanzos-con-espinacas/a-domicilio/","/comer/bilbao/cena/pasta-al-pesto/para-llevar/","/comer/cadiz/cena/ensalada-de-pollo/barato/","/comer/cadiz/cena/gazpacho/barato/","/comer/gandia/almuerzo/pasta-al-pesto/para-llevar/","/comer/gijon/cena/sandwich-vegetal/a-domicilio/","/comer/madrid/almuerzo/pollo-a-la-plancha/cerca/","/comer/madrid/merienda/fruta-cortada/rapido/","/comer/oviedo/almuerzo/fruta-cortada/saludable/","/comer/salamanca/desayuno/tostada-de-jamon/saludable/","/comer/tarragona/desayuno/paella-de-verduras/calidad-precio/","/comer/torrejon-de-ardoz/desayuno/bowl-de-fruta/calidad-precio/","/coruna/","/crepes/","/elche/","/fuenlabrada/hamburguesa/","/glovo/barcelona/","/glovo/burgos/","/glovo/cartagena/","/granada/","/granada/brunch/","/guia/bocadillos/aviles/","/guia/burritos/las-rozas/","/guia/crepes/torrelavega/","/guia/ensaladas/salamanca/","/guia/paella/cordoba/","/guia/paella/oviedo/","/guia/paella/vinaros/","/guia/pizza/ceuta/","/guia/pizza/santiago-de-compostela/","/guia/ramen/barakaldo/","/guia/ramen/getafe/","/guia/ramen/sabadell/","/guia/sushi/ceuta/","/guia/tapas/alza/","/guia/tapas/vinaros/","/guia/tortilla-de-patata/aviles/","/guia/tortilla-de-patata/marbella/","/guia/tortilla-de-patata/mostoles/","/helados/","/huelva/","/huelva/brunch/tostada-de-aguacate/","/jerez/","/las-arte/noche/","/las-rozas/brunch/","/mataro/","/melilla/brunch/","/mostoles/brunch/","/mostoles/brunch/huevos-benedictinos/","/murcia/","/murcia/cena/gazpacho/","/ourense/brunch/bowl-de-yogur/","/oviedo/merienda/","/oviedo/merienda/bowl-de-fruta/","/parla/brunch/","/pizza/","/recursos/","/reus/brunch/huevos-benedictinos/","/sabadell/","/salamanca/brunch/","/salamanca/brunch/bowl-de-yogur/","/san-sebastian-de-los-reyes/brunch/","/santa-coloma/brunch/","/santa-coloma/brunch/tostada-de-aguacate/","/santander/brunch/","/sevilla/","/tacos/","/tarragona/cena/menu-del-dia-casero/","/telde/brunch/","/terrassa/brunch/cafe-con-bolleria/","/terrassa/brunch/huevos-benedictinos/","/terrassa/brunch/salmon-ahumado/","/torrelavega/","/vigo/","/vitoria/sushi/","/waffles/"]);
function walk(dir,cb){
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const f=path.join(dir,e.name);
    if(e.isDirectory()) walk(f,cb);
    else if(e.name.toLowerCase().endsWith('.html')) cb(f);
  }
}
function routeFor(file){
  const rel=path.relative(OUT,file).split(path.sep).join('/');
  if(rel==='index.html') return '/';
  if(rel.endsWith('/index.html')) return '/'+rel.slice(0,-11)+'/';
  return '/'+rel.slice(0,-5)+'/';
}
if(!fs.existsSync(path.join(OUT,'index.html'))) throw new Error('No existe la portada de Ruleta de Comida.');
const files=[];
walk(OUT,f=>files.push(f));
const kept=new Set();
let removed=0;
for(const file of files){
  const route=routeFor(file);
  if(ALLOWED.has(route)) kept.add(route);
  else { fs.unlinkSync(file); removed++; }
}

// Retira de las páginas conservadas cualquier enlace interno cuyo destino
// no esté realmente publicado. Así no se muestran enlaces que acabarían en 404.
let brokenInternalLinksRemoved=0;
for (const file of files) {
  const route=routeFor(file);
  if (!kept.has(route)) continue;
  let html=fs.readFileSync(file,'utf8');
  html=html.replace(new RegExp('<a\\\\b([^>]*?)href=(["'])(.*?)\\\\2([^>]*)>([\\\\s\\\\S]*?)<\\\\/a>','gi'),(full,before,quote,href,after,inner)=>{\n    try {\n      if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href)) return full;\n      const target=new URL(href,new URL(route,SITE));\n      if (!['ruletadecomida.es','www.ruletadecomida.es'].includes(target.hostname)) return full;\n      const pathname=decodeURIComponent(target.pathname);\n      if (/\\\\.[a-z0-9]{2,6}$/i.test(pathname)) return full;\n      const targetRoute=pathname==='/'?'/':pathname.replace(/\\\\/?$/,'/');\n      if (kept.has(targetRoute)) return full;\n      brokenInternalLinksRemoved++;\n      return inner;\n    } catch { return full; }\n  });
  fs.writeFileSync(file,html,'utf8');
}
console.log('[GSC curation] Enlaces internos a rutas no publicadas retirados: '+brokenInternalLinksRemoved);

const missing=[...ALLOWED].filter(r=>!kept.has(r));
const urls=[...kept].sort().map(r=>'<url><loc>'+SITE+(r==='/'?'/':r)+'</loc></url>');
fs.writeFileSync(path.join(OUT,'sitemap.xml'),[
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>'
].join('\n'),'utf8');
fs.writeFileSync(path.join(OUT,'robots.txt'),[
  'User-agent: *',
  'Allow: /',
  'Sitemap: '+SITE+'/sitemap.xml'
].join('\n')+'\n','utf8');
fs.writeFileSync(path.join(OUT,'gsc-restoration-report.json'),JSON.stringify({kept:[...kept].sort(),removedHtmlFiles:removed,missingRoutes:missing},null,2));
console.log('[GSC curation] HTML conservados: '+kept.size+'; eliminados: '+removed+'; rutas no encontradas: '+missing.length);
if(missing.length) console.log('[GSC curation] Missing: '+missing.join(', '));
if(!kept.has('/')) throw new Error('La portada no quedó en la selección.');
