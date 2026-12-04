/* ============================================================
   TastePerú Drive · maqueta — lógica (datos de ejemplo, sin clientes reales)
   Pantallas por hash: #inicio #carpeta #archivo #buscar #asistente
   #equipo #almacenamiento #celular (+ #recientes #favoritos #compartidos #papelera)
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = n => n.toLocaleString('es-PE');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[-_.·›]/g, ' ');
const plural = (n, a, b) => `${fmt(n)} ${n === 1 ? a : b}`;
const GETUP = '../getup/index.html';

let semilla = 7;
const rnd = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
const pick = l => l[Math.floor(rnd() * l.length)];

/* ---------- áreas (una llama de la guarda por área) ---------- */
const R = {
  exp: {nombre:'Experiencias',   llama:'llama-lime',     suave:'#EAF6C9', color:'#A5E406', icono:'ti-chef-hat',     gb:13.6},
  mkt: {nombre:'Marketing',      llama:'llama-magenta',  suave:'#FDE4F4', color:'#F041B9', icono:'ti-speakerphone', gb:6.1},
  ope: {nombre:'Operaciones',    llama:'llama-naranja',  suave:'#FDE5D8', color:'#F86F29', icono:'ti-route',        gb:2.3},
  adm: {nombre:'Administrativo', llama:'llama-amarillo', suave:'#FDF3CF', color:'#F5CE3E', icono:'ti-file-invoice', gb:0.8},
  eqp: {nombre:'Equipo',         llama:'llama',          suave:'#EFE6D8', color:'#D6A672', icono:'ti-users-group',  gb:1.4},
};
const GB_TOTAL = 24.2;
const llamaSrc = id => `assets/marca/${R[id].llama}.png`;
const TIPOS = [
  {id:'todo',  nombre:'Todo',   icono:'ti-layout-grid'},
  {id:'foto',  nombre:'Fotos',  icono:'ti-photo'},
  {id:'video', nombre:'Videos', icono:'ti-video'},
  {id:'doc',   nombre:'Docs',   icono:'ti-file-text'},
];
const IDIOMA = {ES:'Español', EN:'Inglés', PT:'Portugués'};

/* ---------- equipo (nombres inventados) ---------- */
const EQ = {
  lucia:   {n:'Lucía Torres',     ini:'LT', c:'#F041B9', t:'#fff',    rol:'Administrador', mail:'lucia.torres@taste.test',   esp:['getup','taste'], areas:'Todas',                        acc:['Ahora','En línea']},
  rosa:    {n:'Rosa Quispe',      ini:'RQ', c:'#D6A672', t:'#fff',    rol:'Gerente',       mail:'rosa.quispe@taste.test',    esp:['taste'],         areas:'Todas',                        acc:['Hace 14 min','Web · Chrome']},
  diego:   {n:'Diego Mamani',     ini:'DM', c:'#A5E406', t:'#0A0A0A', rol:'Ventas',        mail:'diego.mamani@taste.test',   esp:['taste'],         areas:'Experiencias · Marketing',     acc:['Ahora','App · iPhone']},
  valeria: {n:'Valeria Chávez',   ini:'VC', c:'#E3D5C0', t:'#0A0A0A', rol:'Ventas',        mail:'valeria.chavez@taste.test', esp:['taste'],         areas:'Experiencias · Marketing',     acc:['Hace 2 h','App · Android']},
  mateo:   {n:'Mateo Paredes',    ini:'MP', c:'#F5CE3E', t:'#0A0A0A', rol:'Ventas',        mail:'mateo.paredes@taste.test',  esp:['taste'],         areas:'Experiencias · Marketing',     acc:['Hace 27 min','Web · Chrome']},
  renzo:   {n:'Renzo Villanueva', ini:'RV', c:'#F86F29', t:'#fff',    rol:'Guía',          mail:'renzo.villanueva@taste.test', esp:['taste'],       areas:'Experiencias · Operaciones',   acc:['Hace 12 min','App · Android']},
  camila:  {n:'Camila Rojas',     ini:'CR', c:'#7BAADE', t:'#fff',    rol:'Guía',          mail:'camila.rojas@taste.test',   esp:['taste'],         areas:'Experiencias · Operaciones',   acc:['Hace 50 min','App · iPhone']},
  andrea:  {n:'Andrea Salas',     ini:'AS', c:'#0A0A0A', t:'#A5E406', rol:'Ventas',        mail:'andrea.salas@taste.test',   esp:['getup','taste'], areas:'Experiencias · Marketing',     acc:['Aún no entra',''], invitada:true},
};
const persona = (k, cls = 'persona') => `<span class="${cls}" style="background:${EQ[k].c};color:${EQ[k].t}">${EQ[k].ini}</span>`;
const corto = k => EQ[k].n.split(' ')[0];

/* ============================================================
   Árbol de carpetas y archivos
   ============================================================ */
const CARP = {};
const ARCH = [];
let cid = 1, uid = 1;
function carpeta(o){
  const c = Object.assign({id:'f' + (cid++), padre:null, clase:'normal', borrado:false, comp:false, orden:cid,
    autor:pick(['rosa','diego','valeria','renzo']), min:Math.floor(1440 + rnd() * 1440 * 30)}, o);
  CARP[c.id] = c; return c;
}
function add(o){
  const a = Object.assign({id:uid++, fav:false, web:false, comp:false, borrado:false, tags:[], autor:pick(['rosa','diego','valeria','mateo']),
    min:Math.floor(300 + rnd() * 60 * 24 * 20), peso:(2.1 + rnd() * 4.6).toFixed(1) + ' MB'}, o);
  ARCH.push(a); return a;
}
const F = k => `assets/fotos/${k}.webp`;
const fc = (k, nombre, dims = '4032 × 3024') => ({nombre, tipo:'foto', modo:'cov', src:F(k), dims, autor:pick(['renzo','camila'])});
const fm = (src, nombre, modo = 'prod', dims = '2000 × 2000') => ({nombre, tipo:'foto', modo, src, dims, autor:'rosa', peso:(0.2 + rnd()).toFixed(1) + ' MB'});
const mp = nombre => ({nombre, tipo:'foto', modo:'mapa', dims:'1600 × 1200', autor:'renzo', peso:(0.6 + rnd()).toFixed(1) + ' MB'});
const vd = (src, nombre, dur, dims = '1080 × 1920') => ({nombre, tipo:'video', modo:'cov', src:src.includes('/') ? src : F(src), dur, dims, autor:pick(['camila','renzo','valeria']), peso:(40 + rnd() * 380).toFixed(0) + ' MB'});
const dc = (nombre, pags = 2, lang) => ({nombre, tipo:'doc', ext:nombre.split('.').pop(), pags, lang, autor:pick(['rosa','lucia']), peso:(0.2 + rnd() * 2.2).toFixed(1) + ' MB'});

for (const r in R) CARP[r] = {id:r, nombre:R[r].nombre, padre:null, clase:'area', borrado:false, orden:0, min:99999};
const sub = (padre, nombre, icono, o = {}) => carpeta(Object.assign({nombre, padre, icono}, o));
const poner = (carp, items) => items.forEach(it => add(Object.assign({carpeta:carp.id}, it)));
function tour(nombre, cortoT, idiomas, foto, items, o = {}){
  const c = carpeta(Object.assign({nombre, padre:'exp', clase:'tour', idiomas, foto, estado:foto ? 'Activa' : null, web:true}, o));
  const docs = idiomas.map(L => dc(`Itinerario · ${cortoT} · ${L}.pdf`, 3, L)).concat([dc(`Ficha del tour · ${cortoT}.pdf`, 2)]);
  items.concat(docs).forEach((it, i) => add(Object.assign({carpeta:c.id, web:it.tipo === 'foto' && i < 4, tags:[norm(cortoT).split(' ')[0], 'tour']}, it)));
  return c;
}

// ---- Experiencias: una carpeta por tour
tour('Clase de Cocina Peruana', 'Cooking class', ['ES','EN','PT'], 'h3-clase-cocina-87', [
  fc('h3-clase-cocina-87', 'Ceviche en vivo.jpg'), fc('clase-cocina', 'Grupo con mandiles.jpg'), fc('h3-clase-cocina-79', 'Certificados del grupo.jpg'),
  fc('h3-clase-cocina-15', 'Cacao en la mesa.jpg'), fc('h3-clase-cocina-69', 'Ingredientes andinos.jpg'), fc('cata-pisco', 'Pisco sour del final.jpg'),
  vd('h3-clase-cocina-87', 'Ceviche paso a paso.mp4', '0:48'), vd('clase-cocina', 'Clase completa · resumen.mp4', '2:36', '1920 × 1080'),
  dc('Receta · Ceviche y causa · EN.pdf', 4, 'EN'), dc('Lista de compras por grupo.xlsx', 3)]);
tour('Night Street Food Tour', 'Street food', ['ES','EN'], 'comida-callejera', [
  fc('comida-callejera', 'Probando el tamal.jpg'), fc('h2-mercado-61', 'Tamalera de la esquina.jpg'), fc('h2-mercado-33', 'Sánguche con salsa criolla.jpg'),
  vd('comida-callejera', 'Recorrido nocturno.mp4', '1:12'), dc('Paradas y horarios.xlsx', 2)]);
tour('Sabores de Surquillo', 'Surquillo', ['ES','EN'], 'mercado', [
  fc('mercado', 'Mercado N.° 1 · frutas.jpg'), fc('h2-mercado-22', 'Primera mordida.jpg'), fc('h2-mercado-23', 'Puesto de frutas.jpg'),
  fc('h2-mercado-47', 'Almuerzo en el mercado.jpg'), vd('mercado', 'Un día en el mercado.mp4', '0:58'), dc('Mapa del mercado.pdf', 1)]);
tour('Lima 50th Best Restaurants', '50 Best', ['ES','EN'], 'ruta50-02', [
  fc('ruta50-02', 'Chefs en acción.jpg'), fc('ruta50-01', 'Mesa de preparación.jpg'), fc('ruta50-03', 'Equipo de cocina.jpg'),
  fc('ruta50-08', 'Almuerzo en la terraza.jpg'), fc('ruta50-10', 'Pan con chicharrón.jpg'), fc('ruta50-11', 'Mercado con chefs.jpg'),
  vd('ruta50-09', 'Teaser 50 Best.mp4', '0:30', '1920 × 1080'), dc('Restaurantes de la ruta 2026.xlsx', 2)], {comp:true});
tour('La Ruta del Ceviche', 'Ruta del ceviche', ['ES','EN'], 'ruta50-04', [
  fc('ruta50-04', 'Ceviche de tres sabores.jpg'), fc('ruta50-05', 'Ceviche clásico.jpg'), fc('ruta50-06', 'Ceviche con camote.jpg'), fc('ruta50-07', 'Ceviche y chicharrón.jpg')]);
tour('Clase de Salsa y Piscos', 'Salsa y piscos', ['ES','EN'], 'salsa', [
  fc('salsa', 'Clase de salsa.jpg'), fc('cata-pisco', 'Brindis con pisco sour.jpg'), vd('salsa', 'Salsa en la terraza.mp4', '0:41')]);
tour('Full Day Gastro-Cultural Lima', 'Full day Lima', ['ES','EN','PT'], 'guia', [
  fc('guia', 'Guía en la Plaza Mayor.jpg'), fc('brindis-terraza', 'Brindis con vista al Centro.jpg'), fc('traslado', 'Grupo con bolsas Taste.jpg'),
  vd('traslado', 'Full day en 60 segundos.mp4', '1:00')]);
tour('Huariques y Tabernas de Antaño', 'Huariques', ['ES','EN'], null, []);

// ---- Marketing
const redes = sub('mkt', 'Redes sociales', 'ti-brand-instagram');
const ig = sub(redes.id, 'Instagram', 'ti-brand-instagram');
const tk = sub(redes.id, 'TikTok', 'ti-brand-tiktok');
poner(ig, [fc('ruta50-06', 'Post · Ceviche del Día del Cebiche.jpg', '1080 × 1350'), fc('h3-clase-cocina-79', 'Post · Certificados de la clase.jpg', '1080 × 1350'),
  fc('guia', 'Historia · Plaza Mayor.jpg', '1080 × 1920'), vd('comida-callejera', 'Reel · Food tour nocturno.mp4', '0:28')].map(o => ({...o, tags:['instagram','redes'], autor:'valeria'})));
ig.min = 120;
poner(tk, [vd('h2-mercado-22', 'Probando picarones.mp4', '0:19'), vd('mercado', 'Un día en el mercado · TikTok.mp4', '0:34')].map(o => ({...o, autor:'valeria'})));
poner(redes, [dc('Calendario de publicaciones · Dic.xlsx', 2)]);
const prensa = sub('mkt', 'Prensa', 'ti-news');
poner(prensa, [dc('Nota de prensa · Lima 50 Best · ES.pdf', 3, 'ES'), dc('Press kit · EN.pdf', 12, 'EN'), dc('Fotos para prensa.zip', 1), fc('ruta50-03', 'Foto oficial · chefs.jpg')]);
const resenas = sub('mkt', 'Reseñas', 'ti-star');
const ta = sub(resenas.id, 'TripAdvisor', 'ti-brand-tripadvisor');
const gg = sub(resenas.id, 'Google', 'ti-brand-google');
poner(ta, [fm('assets/marca/seal-tripadvisor-choice.png', 'Travelers Choice 2025.png'), fm('assets/marca/seal-tripadvisor-best.png', 'Best of the Best 2025.png'), dc('Reseñas destacadas · nov.pdf', 6, 'EN')]);
poner(gg, [dc('Reseñas de Google · nov.xlsx', 3), dc('Respuestas modelo · ES y EN.docx', 4)]);
const creadores = sub('mkt', 'Creadores de contenido', 'ti-video');
poner(creadores, [dc('Brief para creadores · EN.pdf', 5, 'EN'), dc('Acuerdo con creadores.docx', 3), dc('Creadores · seguimiento.xlsx', 2), vd('h2-mercado-33', 'Colab · Night food tour.mp4', '0:52')]);
const marca = sub('mkt', 'Marca', 'ti-palette');
poner(marca, [fm('assets/marca/logo05.png', 'Logo TastePerú · color.png'), fm('assets/marca/logo-circulo-negativo.png', 'Logo círculo · negativo.png'),
  fm('assets/marca/logo-landing-blanco.png', 'Logo blanco.png', 'osc'), fm('assets/marca/limo.png', 'Limo · llama con lentes.png'),
  fm('assets/marca/llama-lime.png', 'Llama · lima.png', 'prod pix'), fm('assets/marca/llama-magenta.png', 'Llama · magenta.png', 'prod pix'),
  fm('assets/marca/llama-naranja.png', 'Llama · naranja.png', 'prod pix'), fm('assets/marca/llama-amarillo.png', 'Llama · amarillo.png', 'prod pix'),
  fm('assets/marca/cenefa.svg', 'Cenefa andina.svg'), fm('assets/marca/chakana.png', 'Chakana.png'), fm('assets/marca/olla.png', 'Olla.png'),
  dc('Manual de marca.pdf', 28)]);

// ---- Operaciones
const guias = sub('ope', 'Guías', 'ti-id-badge-2');
poner(guias, [dc('Protocolo del guía · ES.pdf', 8, 'ES'), dc('Certificado DIRCETUR · Renzo V.pdf', 1), dc('Certificado DIRCETUR · Camila R.pdf', 1),
  dc('Primeros auxilios · certificados.pdf', 4), dc('Rol de guías · diciembre.xlsx', 2), fc('guia', 'Guía con grupo.jpg')]);
const prov = sub('ope', 'Proveedores', 'ti-building-store');
poner(sub(prov.id, 'Restaurantes', 'ti-tools-kitchen-2'), [dc('Convenio · restaurante en Barranco.pdf', 4), dc('Contactos de restaurantes.xlsx', 2)]);
poner(sub(prov.id, 'Mercados', 'ti-basket'), [dc('Puestos aliados · Surquillo.xlsx', 2), fc('h2-mercado-23', 'Puesto aliado · frutas.jpg')]);
poner(sub(prov.id, 'Transporte', 'ti-bus'), [dc('Contrato van · temporada alta.pdf', 6), dc('Traslados 2027.xlsx', 2)]);
const bol = sub('ope', 'Boletos y vouchers', 'ti-ticket');
poner(bol, [dc('Voucher · plantilla · ES.pdf', 1, 'ES'), dc('Voucher · plantilla · EN.pdf', 1, 'EN'), dc('Boleto con QR · modelo.pdf', 1)]);
const puntos = sub('ope', 'Puntos de encuentro', 'ti-map-pin');
poner(puntos, [mp('Parque Kennedy · Miraflores.png'), mp('Mercado N.° 1 · Surquillo.png'), mp('Plaza Mayor · Centro de Lima.png'),
  mp('Puente de los Suspiros · Barranco.png'), dc('Cómo llegar · EN.pdf', 2, 'EN')]);

// ---- Administrativo
poner(sub('adm', 'Contratos', 'ti-signature'), [dc('Contrato de servicios · agencia aliada.pdf', 7), dc('Contrato guía freelance · modelo.docx', 4), dc('Acuerdo de confidencialidad.docx', 2)]);
poner(sub('adm', 'Facturas', 'ti-receipt'), [dc('Facturas emitidas · noviembre.xlsx', 3), dc('Facturas recibidas · noviembre.xlsx', 2), dc('Resumen SUNAT · noviembre.pdf', 2)]);
poner(sub('adm', 'Reportes', 'ti-chart-bar'), [dc('Reservas por tour · noviembre.xlsx', 4), dc('Reporte mensual · noviembre.pdf', 9), dc('Ocupación por fecha · 2026.xlsx', 5)]);

// ---- Equipo
poner(sub('eqp', 'Capacitaciones', 'ti-school'), [dc('Inducción · nuevo guía.pdf', 14), dc('Atención al turista · EN.pdf', 10, 'EN'),
  dc('Seguridad alimentaria.pdf', 6), vd('guia', 'Inducción en 5 minutos.mp4', '5:04', '1920 × 1080')]);
poner(sub('eqp', 'Videos guía del CRM', 'ti-device-desktop'), [
  ['01-dashboard-admin', '01 · Dashboard.mp4', '1:42'], ['03-chats-admin', '02 · Chats.mp4', '2:15'], ['05-embudo', '03 · Embudo.mp4', '1:58'],
  ['06-entrenamiento-limo', '04 · Entrenar a Limo.mp4', '2:31'], ['08-catalogo', '05 · Catálogo.mp4', '1:36'], ['10-usuarios', '06 · Usuarios.mp4', '1:20'],
].map(([k, n, d]) => ({...vd(`assets/crm/${k}.webp`, n, d, '1920 × 1080'), autor:'lucia'})));

// lo más reciente, favoritos y compartidos
const porNombre = n => ARCH.find(a => a.nombre === n);
[['Ceviche en vivo.jpg',12,'renzo'],['Grupo con mandiles.jpg',13,'renzo'],['Certificados del grupo.jpg',14,'renzo'],['Itinerario · Cooking class · EN.pdf',35,'rosa'],
 ['Recorrido nocturno.mp4',50,'camila'],['Calendario de publicaciones · Dic.xlsx',90,'valeria'],['Tamalera de la esquina.jpg',140,'camila'],
 ['Rol de guías · diciembre.xlsx',200,'rosa'],['Chefs en acción.jpg',260,'renzo'],['Post · Ceviche del Día del Cebiche.jpg',300,'valeria']]
  .forEach(([n, m, au]) => { const a = porNombre(n); if (a){ a.min = m; a.autor = au; } });
['Itinerario · Cooking class · EN.pdf','Logo TastePerú · color.png','Ceviche de tres sabores.jpg','Manual de marca.pdf','Rol de guías · diciembre.xlsx','Chefs en acción.jpg']
  .forEach(n => { const a = porNombre(n); if (a) a.fav = true; });
['Press kit · EN.pdf','Brief para creadores · EN.pdf','Itinerario · Full day Lima · EN.pdf'].forEach(n => { const a = porNombre(n); if (a) a.comp = true; });

/* ============================================================
   Consultas
   ============================================================ */
const C = id => CARP[id];
function vivoC(id){ if (!C(id)) return false; for (let c = C(id); c; c = C(c.padre)) if (c.borrado) return false; return true; }
const vivoA = a => !a.borrado && vivoC(a.carpeta);
const vivos = () => ARCH.filter(vivoA);
const hijos = id => Object.values(CARP).filter(c => c.padre === id && !c.borrado);
const archivosDe = id => ARCH.filter(a => a.carpeta === id && !a.borrado);
function rutaDe(id){ const r = []; for (let c = C(id); c; c = C(c.padre)) r.unshift(c); return r; }
const areaDe = id => rutaDe(id)[0]?.id;
const porId = id => ARCH.find(a => a.id === id);
const idDe = nombre => Object.values(CARP).find(c => c.nombre === nombre)?.id;
function desc(id){ const out = []; const pila = [id]; while (pila.length){ const f = pila.pop(); hijos(f).forEach(h => { out.push(h.id); pila.push(h.id); }); } return out; }
function contar(id){
  const ids = new Set([id, ...desc(id)]);
  const n = {fotos:0, videos:0, docs:0, total:0, carpetas:ids.size - 1};
  ARCH.forEach(a => { if (!a.borrado && ids.has(a.carpeta)){ n.total++; a.tipo === 'foto' ? n.fotos++ : a.tipo === 'video' ? n.videos++ : n.docs++; } });
  return n;
}
function ultimaAct(id){ const ids = new Set([id, ...desc(id)]); let m = C(id).min; ARCH.forEach(a => { if (!a.borrado && ids.has(a.carpeta) && a.min < m) m = a.min; }); return m; }
function previas(id, cuantas = 3){ const l = []; for (const f of [id, ...desc(id)]) for (const a of archivosDe(f)) if (l.length < cuantas) l.push(a); return l; }
function portada(id){ for (const f of [id, ...desc(id)]){ const a = archivosDe(f).find(x => x.tipo !== 'doc' && x.src && x.modo === 'cov'); if (a) return a; } return null; }
function hijosOrdenados(id){
  const l = hijos(id);
  if (C(id).clase === 'area') return l.sort((a, b) => a.orden - b.orden);
  return l.sort((a, b) => (S.editando === a.id ? -1 : S.editando === b.id ? 1 : a.nombre.localeCompare(b.nombre, 'es')));
}
function partes(n){
  const p = [n.fotos && plural(n.fotos, 'foto', 'fotos'), n.videos && plural(n.videos, 'video', 'videos'), n.docs && plural(n.docs, 'doc', 'docs')].filter(Boolean);
  return p.join(' · ') || 'Vacía';
}
function resumen(c){
  const n = contar(c.id);
  if (c.clase === 'tour') return partes(n);
  const s = hijos(c.id).length;
  if (s) return plural(s, 'carpeta', 'carpetas') + (archivosDe(c.id).length ? ` · ${plural(archivosDe(c.id).length, 'archivo', 'archivos')}` : '');
  return n.total ? plural(n.total, 'archivo', 'archivos') : 'Vacía';
}
const iconoC = c => c.clase === 'area' ? R[c.id].icono : c.icono || (c.clase === 'tour' ? 'ti-chef-hat' : 'ti-folder');
function puedeMover(carga, destino){
  if (!C(destino)) return false;
  if (carga.tipo === 'arch') return carga.ids.some(id => porId(id).carpeta !== destino);
  const c = C(carga.id);
  return !!c && c.clase !== 'area' && destino !== carga.id && c.padre !== destino && !desc(carga.id).includes(destino);
}

/* ============================================================
   Estado
   ============================================================ */
const S = {vista:'inicio', fid:null, tipo:'todo', orden:'reciente', modo:'grilla', filtro:'', sel:new Set(), abierto:null, lista:[], clave:'', editando:null, editCab:false};
const hace = m => m < 1 ? 'ahora' : m < 60 ? `${m} min` : m < 1440 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} d`;
const porTiempo = l => l.sort((x, y) => x.min - y.min);
function ordenar(l){
  const peso = a => parseFloat(a.peso);
  if (S.orden === 'nombre') return l.sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
  if (S.orden === 'peso') return l.sort((x, y) => peso(y) - peso(x));
  return porTiempo(l);
}
const limoAv = (cls = '') => `<span class="limo-av ${cls}"><img src="assets/marca/limo-cara.png" alt=""></span>`;
const ceja = (t, cls = '') => `<p class="ceja ${cls}">${t}</p>`;
const llamaImg = (id, cls = '') => `<img class="pix ${cls}" src="${llamaSrc(id)}" alt="">`;
const DEF_CARP = () => idDe('Clase de Cocina Peruana');
const DEF_ARCH = () => porNombre('Ceviche en vivo.jpg').id;

/* ============================================================
   Piezas visuales
   ============================================================ */
const subida = a => a.subiendo != null ? `<div class="subida"><span class="anillo" style="--p:${a.subiendo}"></span><span class="pc">${Math.round(a.subiendo)}%</span></div>` : '';
function miniatura(a){
  if (a.tipo === 'doc'){
    const lineas = a.ext === 'xlsx' ? '<i></i>'.repeat(12) : a.ext === 'zip' ? '<i class="ti ti-file-zip"></i>' : '<i></i>'.repeat(5);
    return `<div class="mini doc"><div class="hoja ${a.ext}">${lineas}<span class="ext ${a.ext}">${a.ext.toUpperCase()}</span>${a.lang ? `<span class="lang ${a.lang}">${a.lang}</span>` : ''}</div>${subida(a)}</div>`;
  }
  if (a.modo === 'mapa') return `<div class="mini mapa-m"><span class="mapa"></span><span class="pin"></span>${subida(a)}</div>`;
  if (!a.src) return `<div class="mini sin"><i class="ti ti-movie"></i>${subida(a)}</div>`;
  const osc = a.modo === 'osc';
  return `<div class="mini ${a.tipo} ${osc ? 'osc' : ''}"><img class="${osc ? 'prod' : a.modo}" src="${a.src}" alt="" loading="lazy">
    ${a.tipo === 'video' ? `<span class="play"><i class="ti ti-player-play-filled"></i></span><span class="dur"><i class="ti ti-player-play-filled"></i>${a.dur}</span>` : ''}
    ${a.web && a.tipo !== 'video' ? `<span class="enweb" title="En la web"><i class="ti ti-world"></i></span>` : ''}${subida(a)}</div>`;
}
function tarjeta(a, i, conLugar){
  const meta = conLugar ? `<i class="ti ti-folder"></i><span class="t">${esc(C(a.carpeta).nombre)} · ${hace(a.min)}</span>` : `<span class="t">${a.peso} · ${hace(a.min)}</span>`;
  return `<article class="arch ${S.sel.has(a.id) ? 'sel' : ''}" data-id="${a.id}" tabindex="0" style="--i:${Math.min(i, 30)}">
    ${miniatura(a)}
    <button class="chk" data-a="sel" aria-label="Elegir"><span><i class="ti ti-check"></i></span></button>
    <button class="fav ${a.fav ? 'on' : ''}" data-a="fav" aria-label="Favorito"><span><i class="ti ti-star${a.fav ? '-filled' : ''}"></i></span></button>
    <div class="arch-pie"><p class="nombre" title="${esc(a.nombre)}">${esc(a.nombre)}</p><p class="meta">${a.min < 60 && a.subiendo == null ? '<span class="nuevo">Nuevo</span>' : ''}${meta}</p></div>
  </article>`;
}
function fila(a, i){
  return `<div class="fila-a ${S.sel.has(a.id) ? 'sel' : ''}" data-id="${a.id}" tabindex="0" style="--i:${Math.min(i, 30)}">
    <button class="chk" data-a="sel" aria-label="Elegir"><span><i class="ti ti-check"></i></span></button>
    ${miniatura(a)}
    <div class="c nm"><p class="nombre">${esc(a.nombre)}</p><p class="meta">${a.peso} · ${hace(a.min)}</p></div>
    <span class="c">${persona(a.autor)}${corto(a.autor)}</span>
    <span class="c">${a.lang ? a.lang : a.web ? '<i class="ti ti-world"></i>Web' : '—'}</span>
    <button class="fav ${a.fav ? 'on' : ''}" data-a="fav" aria-label="Favorito"><span><i class="ti ti-star${a.fav ? '-filled' : ''}"></i></span></button>
  </div>`;
}
const DOCIC = {pdf:'ti-file-type-pdf', xlsx:'ti-file-spreadsheet', docx:'ti-file-type-docx', zip:'ti-file-zip'};
function interiorCarpeta(c){
  if (c.clase === 'tour') return c.foto ? `<img class="cov" src="${F(c.foto)}" alt="" loading="lazy">` : `<i class="ti ti-glass-full"></i>`;
  const l = previas(c.id, 3);
  if (!l.length) return `<i class="ti ${hijos(c.id).length ? 'ti-folders' : 'ti-folder'}"></i>`;
  while (l.length < 3) l.push(null);
  return l.map(a => {
    if (!a) return `<span class="h"><i class="ti ti-plus" style="color:var(--gris-4)"></i></span>`;
    if (a.tipo === 'doc') return `<span class="h ${a.ext}"><i class="ti ${DOCIC[a.ext] || 'ti-file'}"></i></span>`;
    if (a.modo === 'mapa') return `<span class="h" style="background:#EFE6D8"><i class="ti ti-map-pin-filled" style="color:var(--magenta)"></i></span>`;
    if (a.modo === 'osc') return `<span class="h osc"><img class="prod" src="${a.src}" alt=""></span>`;
    return `<span class="h"><img class="${a.modo.includes('prod') ? 'prod' : 'cov'}" src="${a.src}" alt="" loading="lazy"></span>`;
  }).join('');
}
function tarjetaCarpeta(c, i){
  const editando = S.editando === c.id;
  const tour = c.clase === 'tour';
  return `<div class="fold" data-fid="${c.id}" tabindex="0" style="--i:${Math.min(i, 30)}">
    <div class="fold-tapa"><div class="fold-in">${interiorCarpeta(c)}</div>
      ${tour ? (c.estado ? `<span class="estado"><i class="ti ti-point-filled"></i>${c.estado}</span>` : `<span class="estado falta"><i class="ti ti-camera-plus"></i>Faltan fotos</span>`) : ''}
      ${tour ? `<span class="idiomas">${c.idiomas.map(L => `<span>${L}</span>`).join('')}</span>` : ''}
    </div>
    <div class="fold-pie"><i class="ti ${iconoC(c)}"></i>
      <div class="tx">${editando ? `<input id="nombre-carpeta" value="${esc(c.nombre)}" aria-label="Nombre de la carpeta">` : `<b title="${esc(c.nombre)}">${esc(c.nombre)}</b>`}<small>${resumen(c)}</small></div>
      ${editando ? '' : `<button class="ic mas" data-a="f-menu" aria-label="Opciones"><i class="ti ti-dots"></i></button>`}
    </div>
  </div>`;
}
const nombreNueva = id => C(id)?.id === 'exp' ? 'Nueva experiencia' : 'Nueva carpeta';
const tarjetaNueva = () => `<button class="fold nueva" data-a="nueva-carpeta"><div class="fold-tapa"><div class="fold-in"><i class="ti ti-folder-plus"></i>${nombreNueva(S.fid)}</div></div></button>`;

/* ============================================================
   Vistas
   ============================================================ */
function saludo(){ const h = new Date().getHours(); return h < 12 ? 'Buenos días' : h < 19 ? 'Buenas tardes' : 'Buenas noches'; }
function cortesDona(){ let ac = 0; return Object.values(R).map(r => { const a = ac; ac += r.gb / GB_TOTAL * 100; return `${r.color} ${a}% ${ac}%`; }).join(','); }
const gbTxt = n => n.toFixed(1).replace('.', ',');

function vInicio(){
  const recientes = porTiempo(vivos()).slice(0, 6);
  const carpRec = Object.values(CARP).filter(c => c.clase !== 'area' && vivoC(c.id) && (c.clase === 'tour' || archivosDe(c.id).length)).sort((a, b) => ultimaAct(a.id) - ultimaAct(b.id)).slice(0, 4);
  S.lista = recientes.map(a => a.id);
  return `
  <section class="hola">
    <div class="hola-txt">
      ${ceja(saludo() + '<span class="cj-extra">· TastePerú Drive</span>', 'lima')}
      <h1 class="t1">Hola, Lucía</h1>
      <p class="hola-sub">Fotos, videos e itinerarios de cada tour, en un solo lugar.</p>
      <button class="preg" data-a="limo-preg">${limoAv()}<span class="tx">Pregúntale a Limo dónde está… <b>el itinerario en inglés</b></span><span class="env"><i class="ti ti-arrow-up"></i></span></button>
      <div class="hola-acc">
        <button class="btn pri" data-a="nuevo"><i class="ti ti-cloud-upload"></i>Subir</button>
        <button class="btn osc" data-a="buscar"><i class="ti ti-search"></i>Buscar<kbd>Ctrl K</kbd></button>
        <ul class="hola-num">
          <li><i class="ti ti-files"></i><b>${fmt(vivos().length)}</b>archivos</li>
          <li><i class="ti ti-folders"></i><b>${fmt(Object.values(CARP).filter(c => c.clase !== 'area' && vivoC(c.id)).length)}</b>carpetas</li>
          <li><i class="ti ti-shield-check"></i><b>02:30</b>copia</li>
        </ul>
      </div>
    </div>
    <span class="hola-arco"></span>
    <img class="hola-ilus" src="assets/marca/limo.png" alt="">
  </section>

  <div class="titsec"><div>${ceja('Áreas')}<h2>¿Qué buscas hoy?</h2></div></div>
  <div class="areas">
    ${Object.entries(R).map(([id, r]) => `
      <a class="area" href="#carpeta/${id}">
        <div class="area-esc" style="background:${r.suave}">
          <span class="ico"><i class="ti ${r.icono}"></i></span>
          <span class="n"><i class="ti ti-files"></i>${fmt(contar(id).total)}</span>
          ${llamaImg(id, 'llama')}
          <img class="cenefa" src="assets/marca/cenefa.svg" alt="">
        </div>
        <div class="area-pie"><div><h3>${r.nombre}</h3><small>${plural(hijos(id).length, 'carpeta', 'carpetas')}</small></div><span class="ir"><i class="ti ti-arrow-right"></i></span></div>
      </a>`).join('')}
  </div>

  <div class="titsec"><div>${ceja('Seguir trabajando')}<h2>Carpetas con movimiento</h2></div></div>
  <div class="carpetas-g c4">${carpRec.map(tarjetaCarpeta).join('')}</div>

  <div class="dos">
    <section>
      <div class="titsec"><div>${ceja('Recientes')}<h2>Lo último que subió el equipo</h2></div><a class="lnk" href="#recientes">Ver todo<i class="ti ti-chevron-right"></i></a></div>
      <div class="grilla g3">${recientes.map((a, i) => tarjeta(a, i, true)).join('')}</div>
    </section>
    <aside class="lado">
      <div class="card">
        <h3>Espacio TastePerú<small>sin tope fijo</small></h3>
        <div class="dona-caja">
          <div class="dona" style="background:conic-gradient(${cortesDona()})"><div><b>${gbTxt(GB_TOTAL)}</b><span>GB usados</span></div></div>
          <div class="ley">${Object.entries(R).map(([id, r]) => `<a href="#carpeta/${id}"><i class="pt" style="background:${r.color}"></i>${r.nombre}<b>${gbTxt(r.gb)}</b></a>`).join('')}</div>
        </div>
        <p class="b2"><i class="ti ti-cloud-plus"></i>Ampliable con Backblaze B2<a href="#almacenamiento">Ver</a></p>
      </div>
      <div class="limo-card" data-a="limo">
        ${ceja('Limo · IA', 'lima sin')}
        <p class="ti2">¿No sabes en qué carpeta está?</p>
        <p class="tx">Pregúntale con tus palabras. Te lleva al archivo.</p>
        <span class="ir-l">Preguntar<i class="ti ti-arrow-right"></i></span>
        <span class="arco"></span><img src="assets/marca/limo.png" alt="">
      </div>
      <div class="card copia">
        <span class="esc"><i class="ti ti-shield-check"></i></span>
        <div><h3>Copia segura</h3><p>Hoy 02:30 · fuera del servidor</p><span class="ok-badge"><i class="ti ti-circle-check-filled"></i>Verificada</span></div>
      </div>
    </aside>
  </div>`;
}

function cabecera(c){
  const n = contar(c.id);
  const camino = rutaDe(c.id);
  const padre = camino[camino.length - 2];
  const volver = `<a class="volver" href="${padre ? '#carpeta/' + padre.id : '#inicio'}"><i class="ti ti-arrow-left"></i>${padre ? esc(padre.nombre) : 'Inicio'}</a>`;
  const chips = [
    n.carpetas && `<span class="chip" title="Carpetas"><i class="ti ti-folders"></i>${fmt(n.carpetas)}</span>`,
    `<span class="chip" title="Fotos"><i class="ti ti-photo"></i>${fmt(n.fotos)}</span>`,
    `<span class="chip" title="Videos"><i class="ti ti-video"></i>${fmt(n.videos)}</span>`,
    `<span class="chip" title="Documentos"><i class="ti ti-file-text"></i>${fmt(n.docs)}</span>`,
  ].filter(Boolean).join('');
  if (c.clase === 'area') return `${volver}
    <section class="acab" style="background:${R[c.id].suave}">
      <div class="acab-txt">${ceja('Área')}<h1 class="t1">${esc(c.nombre)}</h1>
        <div class="chips-num">${chips}</div>
        <div class="acc">
          <button class="btn pri" data-a="subir-aqui"><i class="ti ti-cloud-upload"></i>Subir aquí</button>
          <button class="btn sec" data-a="compartir-carpeta"><i class="ti ti-share-2"></i>Compartir</button>
        </div>
      </div>
      <img class="acab-ilus pix" src="${llamaSrc(c.id)}" alt="">
      <img class="cenefa" src="assets/marca/cenefa.svg" alt="">
    </section>`;
  const titulo = S.editCab ? `<input id="nombre-cab" value="${esc(c.nombre)}" aria-label="Nombre">` : `<h1 class="t2">${esc(c.nombre)}</h1>`;
  const p = c.clase === 'tour' && c.foto ? `<img class="cov" src="${F(c.foto)}" alt="">` : (() => { const x = portada(c.id); return x ? `<img class="cov" src="${x.src}" alt="">` : `<i class="ti ${iconoC(c)}"></i>`; })();
  const extra = c.clase === 'tour'
    ? `<span class="chip lima"><i class="ti ti-language"></i>${c.idiomas.join(' · ')}</span><span class="chip sw-chip"><i class="ti ti-world"></i>En la web<button class="sw ${c.web ? 'on' : ''}" data-a="web-carpeta" role="switch" aria-checked="${c.web}" aria-label="En la web"></button></span>`
    : '';
  return `${volver}
  <section class="fcab">
    <div class="fcab-port">${p}</div>
    <div class="fcab-txt">${ceja(c.clase === 'tour' ? 'Experiencia' : esc(C(c.padre).nombre))}${titulo}<div class="chips-num">${extra}${chips}</div></div>
    <div class="fcab-acc">
      <button class="btn pri" data-a="subir-aqui"><i class="ti ti-cloud-upload"></i>Subir aquí</button>
      <button class="btn sec" data-a="nueva-carpeta"><i class="ti ti-folder-plus"></i>Carpeta</button>
      <button class="ic bord" data-a="f-menu-cab" aria-label="Opciones"><i class="ti ti-dots"></i></button>
    </div>
  </section>`;
}

function vCarpeta(){
  const c = C(S.fid);
  const archs = archivosDe(S.fid);
  const herramientas = archs.length || hijos(S.fid).length > 6 ? `
  <div class="barra">
    <label class="filtro"><i class="ti ti-filter"></i><span class="oculto">Buscar aquí</span><input id="filtro" placeholder="Buscar en ${esc(c.nombre)}" value="${esc(S.filtro)}" autocomplete="off"><button class="ic" data-a="limpiar-filtro" aria-label="Limpiar" ${S.filtro ? '' : 'hidden'}><i class="ti ti-x"></i></button></label>
    ${archs.length ? `<div class="seg tipos">${TIPOS.map(t => `<button class="${S.tipo === t.id ? 'on' : ''}" data-a="tipo" data-v="${t.id}"><i class="ti ${t.icono}"></i>${t.nombre}</button>`).join('')}</div>
    <label class="orden"><span class="oculto">Ordenar</span><select id="orden"><option value="reciente">Recientes</option><option value="nombre">Nombre</option><option value="peso">Tamaño</option></select><i class="ti ti-chevron-down"></i></label>
    <div class="seg iconos">
      <button class="${S.modo === 'grilla' ? 'on' : ''}" data-a="modo" data-v="grilla" aria-label="Cuadrícula"><i class="ti ti-layout-grid"></i></button>
      <button class="${S.modo === 'lista' ? 'on' : ''}" data-a="modo" data-v="lista" aria-label="Lista"><i class="ti ti-list"></i></button>
    </div>` : ''}
  </div>` : '';
  return `${cabecera(c)}${herramientas}<div id="secc">${secciones()}</div>`;
}

function secciones(){
  const c = C(S.fid);
  const f = S.filtro ? norm(S.filtro) : '';
  const subs = hijosOrdenados(S.fid).filter(h => !f || norm(h.nombre).includes(f));
  let archs = archivosDe(S.fid).filter(a => !f || norm(a.nombre).includes(f));
  if (S.tipo !== 'todo') archs = archs.filter(a => a.tipo === S.tipo);
  archs = ordenar(archs);
  if (!hijos(S.fid).length && !archivosDe(S.fid).length){
    S.lista = [];
    return `<div class="vacio"><img src="assets/marca/limo.png" alt="" style="height:190px"><h3>Carpeta vacía</h3><p>Sube las fotos del tour desde el celular o arrástralas aquí</p>
    <div class="acc"><button class="btn pri" data-a="subir-aqui"><i class="ti ti-cloud-upload"></i>Subir aquí</button><button class="btn sec" data-a="nueva-carpeta"><i class="ti ti-folder-plus"></i>Carpeta</button></div></div>`;
  }
  let html = '';
  const grande = c.clase === 'area';
  if (subs.length || (!f && S.tipo === 'todo' && !archivosDe(S.fid).length)){
    html += `<p class="grupo-t"><i class="ti ti-folders"></i>${c.id === 'exp' ? 'Experiencias' : 'Carpetas'} <b>${subs.length}</b></p>
      <div class="carpetas-g ${grande ? 'grande' : ''}">${subs.map(tarjetaCarpeta).join('')}${f ? '' : tarjetaNueva()}</div>`;
  }
  if (archs.length){
    if (S.tipo === 'todo' && S.modo === 'grilla' && archs.length > 4){
      let i = 0;
      const grupos = [['foto','Fotos','ti-photo'], ['video','Videos','ti-video'], ['doc','Documentos','ti-file-text']];
      html += grupos.map(([t, nom, ic]) => { const g = archs.filter(a => a.tipo === t); if (!g.length) return '';
        return `<p class="grupo-t"><i class="ti ${ic}"></i>${nom} <b>${g.length}</b></p><div class="grilla">${g.map(a => tarjeta(a, i++, false)).join('')}</div>`; }).join('');
      archs = grupos.flatMap(([t]) => archs.filter(a => a.tipo === t));
    } else {
      html += `<p class="grupo-t"><i class="ti ti-files"></i>Archivos <b>${archs.length}</b></p>` + (S.modo === 'lista'
        ? `<div class="lista">${archs.map(fila).join('')}</div>`
        : `<div class="grilla">${archs.map((a, i) => tarjeta(a, i, false)).join('')}</div>`);
    }
  } else if ((f || S.tipo !== 'todo') && !subs.length){
    html += `<div class="pal-vacio"><img class="pix" src="${llamaSrc(areaDe(S.fid))}" alt="" style="height:110px"><h4>Sin resultados</h4><p>Prueba otra palabra o pregúntale a Limo</p></div>`;
  }
  S.lista = archs.map(a => a.id);
  html += `<button class="zona-subir" data-a="subir-aqui"><i class="ti ti-cloud-upload"></i><span>Arrastra aquí o <u>elige archivos</u></span></button>`;
  return html;
}

function vColeccion(){
  const conf = {
    recientes:   {t:'Recientes',   ce:'Mi espacio', ll:'exp', f:() => true},
    favoritos:   {t:'Favoritos',   ce:'Mi espacio', ll:'mkt', f:a => a.fav, vac:['Sin favoritos','Toca la estrella de un archivo']},
    compartidos: {t:'Compartidos', ce:'Mi espacio', ll:'ope', f:a => a.comp, vac:['Nada compartido','Comparte desde cualquier carpeta']},
  }[S.vista];
  const l = porTiempo(vivos().filter(conf.f));
  const carps = S.vista === 'compartidos' ? Object.values(CARP).filter(c => c.comp && vivoC(c.id)) : [];
  S.lista = l.map(a => a.id);
  let cuerpo = '';
  if (!l.length && !carps.length) cuerpo = vacio(conf.vac[0], conf.vac[1]);
  else if (S.vista === 'recientes'){
    const g = [['Hoy', a => a.min < 1440], ['Esta semana', a => a.min >= 1440 && a.min < 1440 * 7], ['Antes', a => a.min >= 1440 * 7]];
    let i = 0;
    cuerpo = g.map(([t, f]) => { const p = l.filter(f); if (!p.length) return ''; return `<p class="grupo-t"><i class="ti ti-clock"></i>${t} <b>${p.length}</b></p><div class="grilla">${p.slice(0, 24).map(a => tarjeta(a, i++, true)).join('')}</div>`; }).join('');
  } else {
    if (carps.length) cuerpo += `<p class="grupo-t"><i class="ti ti-folders"></i>Carpetas <b>${carps.length}</b></p><div class="carpetas-g">${carps.map(tarjetaCarpeta).join('')}</div>`;
    if (l.length) cuerpo += `<p class="grupo-t"><i class="ti ti-files"></i>Archivos <b>${l.length}</b></p><div class="grilla">${l.map((a, i) => tarjeta(a, i, true)).join('')}</div>`;
  }
  return `<div class="ccab"><div>${ceja(conf.ce)}<h1 class="t1">${conf.t}</h1></div>${llamaImg(conf.ll, 'lado-ilus')}</div>${cuerpo}`;
}
function vacio(t, p){
  return `<div class="vacio"><img src="assets/marca/limo.png" alt="" style="height:190px"><h3>${t}</h3><p>${p}</p><div class="acc"><a class="btn sec" href="#inicio"><i class="ti ti-home"></i>Inicio</a></div></div>`;
}
function vPapelera(){
  const carps = Object.values(CARP).filter(c => c.borrado && vivoC(c.padre));
  const archs = ARCH.filter(a => a.borrado && vivoC(a.carpeta));
  S.lista = [];
  const hay = carps.length + archs.length;
  const cab = `<div class="ccab"><div>${ceja('Mi espacio')}<h1 class="t1">Papelera</h1></div>${hay ? `<button class="btn sec" data-a="vaciar"><i class="ti ti-trash-x"></i>Vaciar</button>` : llamaImg('eqp', 'lado-ilus')}</div>`;
  if (!hay) return cab + vacio('Papelera vacía', 'Lo borrado se queda aquí 30 días');
  const filaP = (mini, nombre, meta, tipo, id) => `<div class="fila-p">${mini}<div style="min-width:0"><p class="nombre">${esc(nombre)}</p><p class="meta"><i class="ti ti-folder"></i><span class="t">${esc(meta)} · 30 d</span></p></div>
    <button class="btn sec" data-a="restaurar" data-t="${tipo}" data-v="${id}"><i class="ti ti-restore"></i>Restaurar</button>
    <button class="ic" data-a="eliminar" data-t="${tipo}" data-v="${id}" aria-label="Eliminar"><i class="ti ti-x"></i></button></div>`;
  return cab + `<div class="lista" style="margin-top:28px">
    ${carps.map(c => filaP(`<div class="mini carp"><i class="ti ti-folder-filled"></i></div>`, c.nombre, C(c.padre).nombre, 'c', c.id)).join('')}
    ${archs.map(a => filaP(miniatura(a), a.nombre, C(a.carpeta).nombre, 'a', a.id)).join('')}</div>`;
}

/* ---------- Configuración: equipo y almacenamiento ---------- */
const LOGO = {taste:'assets/marca/logo-circulo-negativo.png', getup:'assets/getup/logo-circulo.png'};
function cfgNav(){
  const it = (h, ic, t) => `<a href="#${h}" class="${S.vista === h ? 'on' : ''}"><i class="ti ${ic}"></i>${t}</a>`;
  const tarj = S.vista === 'equipo'
    ? `${ceja('Equipo', 'lima sin')}<p class="ti2">8 personas, 4 roles</p><p class="tx">Andrea aún no acepta su invitación.</p>`
    : `${ceja('Almacenamiento', 'lima sin')}<p class="ti2">34 GB en los dos espacios</p><p class="tx">Los originales viven en Backblaze B2.</p>`;
  return `<nav class="cfg-nav">${it('equipo', 'ti-users', 'Equipo y permisos')}${it('almacenamiento', 'ti-database', 'Almacenamiento')}
    <a href="${GETUP}#inicio"><i class="ti ti-arrows-exchange"></i>Ir a getUP!</a>
    <div class="limo-card">${tarj}<span class="arco"></span><img src="assets/marca/limo.png" alt=""></div></nav>`;
}
const cfgCab = () => `<div class="ccab" style="margin-top:22px"><div>${ceja('Ajustes del Drive')}<h1 class="t1">Configuración</h1></div></div>`;
function vEquipo(){
  const roles = [
    ['Administrador', 1, 'var(--magenta)', '#fff', ['Acceso total', 'var(--rosa)', 'var(--magenta-2)'], 'Todo el Drive, el equipo y el almacenamiento.', 'lucia'],
    ['Gerente', 1, 'var(--arena-3)', '#fff', ['Supervisa', 'var(--arena)', 'var(--cafe)'], 'Ve y edita todas las áreas.', 'rosa'],
    ['Ventas', 4, 'var(--lima)', 'var(--tinta)', ['Envía a clientes', 'var(--lima-suave)', 'var(--lima-2)'], 'Descarga fotos e itinerarios para los chats.', null],
    ['Guía', 2, 'var(--naranja)', '#fff', ['Sube desde el celular', 'var(--naranja-suave)', '#B2440B'], 'Sube las fotos del tour y ve sus documentos.', null],
  ];
  const quien = r => r[6] ? `<p style="display:flex;align-items:center;gap:6px;margin-top:6px;color:var(--tinta);font-weight:600">${persona(r[6])}${EQ[r[6]].n}</p>`
    : `<p style="display:flex;align-items:center;gap:4px;margin-top:6px">${Object.keys(EQ).filter(k => EQ[k].rol === r[0]).map(k => persona(k)).join('')}</p>`;
  const M = [['Experiencias','e:Edita','e:Edita','v:Ve','e:Sube'], ['Marketing','e:Edita','e:Edita','v:Ve','no:—'], ['Operaciones','e:Edita','e:Edita','v:Ve','v:Ve'],
    ['Administrativo','e:Edita','v:Ve','no:—','no:—'], ['Equipo','e:Edita','e:Edita','v:Ve','v:Ve'], ['Configuración','e:Edita','v:Ve','no:—','no:—']];
  const celda = s => { const [k, t] = s.split(':'); return `<td class="${k}">${t}</td>`; };
  const filas = Object.entries(EQ).map(([k, p]) => `<tr>
    <td><div class="u">${persona(k)}<div><b>${p.n}${k === 'lucia' ? '<span class="tu">Tú</span>' : ''}</b><small>${p.mail}</small></div></div></td>
    <td><span class="pill" style="${({Administrador:'background:var(--rosa);color:var(--magenta-2)', Gerente:'background:var(--arena);color:var(--cafe)', Ventas:'background:var(--lima-suave);color:var(--lima-2)', 'Guía':'background:var(--naranja-suave);color:#B2440B'})[p.rol]}">${p.rol}</span></td>
    <td><div class="esps"><span class="${p.esp.includes('getup') ? '' : 'no'}" title="getUP!"><img src="${LOGO.getup}" alt="getUP!"></span><span class="${p.esp.includes('taste') ? '' : 'no'}" title="TastePerú"><img src="${LOGO.taste}" alt="TastePerú"></span></div></td>
    <td style="color:var(--gris)">${p.areas}</td>
    <td>${p.invitada ? '<span class="estado-u" style="background:var(--amarillo-suave);color:#7A5D00">INVITADA</span>' : '<span class="estado-u" style="background:var(--lima-suave);color:var(--lima-2)">ACTIVO</span>'}</td>
    <td class="acceso">${p.invitada ? `<small>Aún no entra</small><br><a class="lnk" style="min-height:0;font-size:12px" data-a="reenviar"><i class="ti ti-send"></i>Reenviar</a>` : `<b>${p.acc[0]}</b><small>${p.acc[1]}</small>`}</td>
    <td><button class="ic" style="width:36px;height:36px" aria-label="Opciones"><i class="ti ti-dots-vertical" style="font-size:18px"></i></button></td></tr>`).join('');
  return `${cfgCab()}<div class="cfg">${cfgNav()}<section>
    <div class="cfg-cab"><div><h2>Equipo y permisos</h2><p><b>8 personas</b> · 7 activas · 1 invitación pendiente</p></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sec"><i class="ti ti-filter"></i>Rol: Todos<i class="ti ti-chevron-down" style="font-size:16px"></i></button><button class="btn pri" data-a="invitar-p"><i class="ti ti-user-plus"></i>Invitar persona</button></div></div>
    <div class="roles">
      <div class="roles-l">${roles.map(r => `<div class="rol"><span class="cnt" style="background:${r[2]};color:${r[3]}">${r[1]}<small>${r[1] === 1 ? 'PERSONA' : 'PERSONAS'}</small></span>
        <div class="tx"><h4>${r[0]}<span class="pill" style="background:${r[4][1]};color:${r[4][2]}">${r[4][0]}</span></h4><p>${r[5]}</p>${quien(r)}</div></div>`).join('')}</div>
      <div class="matriz"><h4><span class="k"><i class="ti ti-key"></i></span><span>Permisos por área<small>Qué ve y qué edita cada rol</small></span></h4>
        <table><thead><tr><th>Área</th><th>Admin</th><th>Gerente</th><th>Ventas</th><th>Guía</th></tr></thead>
        <tbody>${M.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(celda).join('')}</tr>`).join('')}</tbody></table>
        <p class="ley-m"><span class="e">Edita o sube</span><span class="v">Ve</span><span class="no">— Sin acceso</span></p></div>
    </div>
    <div class="tabla"><table><thead><tr><th>Persona</th><th>Rol</th><th>Espacios</th><th>Áreas</th><th>Estado</th><th>Último acceso</th><th></th></tr></thead><tbody>${filas}</tbody></table></div>
  </section></div>`;
}
function vAlmacenamiento(){
  const TT = [['Videos', 13.2, 'var(--magenta)'], ['Fotos', 9.1, 'var(--lima)'], ['Docs', 1.9, 'var(--amarillo)']];
  const TG = [['Videos', 5.4, 'var(--magenta)'], ['Fotos', 3.6, 'var(--lima)'], ['Docs', 0.8, 'var(--amarillo)']];
  const barra = (l, tot) => `<div class="barra-uso">${l.map(([, g, c]) => `<i style="width:${g / tot * 100}%;background:${c}"></i>`).join('')}</div>
    <div class="ley">${l.map(([n, g, c]) => `<span><i class="pt" style="background:${c};width:10px;height:10px;border-radius:3px;display:inline-block"></i>${n} <b>${gbTxt(g)} GB</b></span>`).join('')}</div>`;
  const copias = [['Hoy', '02:30'], ['1 dic', '02:30'], ['30 nov', '02:30'], ['29 nov', '02:31']];
  return `${cfgCab()}<div class="cfg">${cfgNav()}<section>
    <div class="cfg-cab"><div><h2>Almacenamiento</h2><p><b>34 GB</b> en total · 2 espacios · un solo Drive</p></div>
      <button class="btn pri" data-a="ampliar"><i class="ti ti-cloud-plus"></i>Ampliar espacio</button></div>
    <div class="alm-esp">
      <div class="esp-card actual"><div class="cab"><span class="esp-logo"><img src="${LOGO.taste}" alt=""></span><div><b>TastePerú</b><small>Este espacio</small></div><span class="pill" style="background:var(--lima);color:var(--tinta)">Actual</span></div>
        <div class="gb"><b>${gbTxt(GB_TOTAL)} GB</b><span>usados</span></div>${barra(TT, 34)}</div>
      <div class="esp-card"><div class="cab"><span class="esp-logo"><img src="${LOGO.getup}" alt=""></span><div><b>getUP!</b><small>Otro espacio</small></div><a class="lnk" href="${GETUP}#almacenamiento" style="margin-left:auto">Abrir<i class="ti ti-arrow-up-right"></i></a></div>
        <div class="gb"><b>9,8 GB</b><span>usados</span></div>${barra(TG, 34)}</div>
    </div>
    <div class="donde-vive"><h3><i class="ti ti-route-2"></i>Dónde vive cada archivo</h3>
      <div class="flujo">
        <div class="nodo"><span class="ico"><i class="ti ti-devices"></i></span><b>Tu equipo</b><small>Celular, laptop o PC. Subes y ves desde el navegador.</small><span class="gbs" style="color:var(--gris-2)">Sin instalar nada</span></div>
        <div class="flecha"><i class="ti ti-arrow-right"></i></div>
        <div class="nodo"><span class="ico"><i class="ti ti-server-2"></i></span><b>VPS del Drive</b><small>La app, las miniaturas y la caché para que todo abra rápido.</small><span class="gbs">3,1 GB · miniaturas y caché</span></div>
        <div class="flecha"><i class="ti ti-arrow-right"></i></div>
        <div class="nodo b2n"><span class="ico"><i class="ti ti-cloud"></i></span><b>Backblaze B2</b><small>Los archivos originales de los dos espacios. Crece sin cambiar de servidor.</small><span class="gbs">34 GB · originales</span></div>
      </div>
    </div>
    <div class="alm-dos">
      <div class="card" id="ampliar"><h3><i class="ti ti-cloud-plus"></i>Ampliar espacio</h3>
        <div class="crece"><i class="ti ti-trending-up"></i><div style="flex:1"><p>Crece solo<small>B2 suma espacio cuando el equipo sube más</small></p></div><button class="sw on" data-a="sw" role="switch" aria-checked="true" aria-label="Crece solo"></button></div>
        <p style="font-size:13px;font-weight:600;margin-top:16px">Avisarme al pasar</p>
        <div class="umbral"><button class="on" data-a="umbral">50 GB</button><button data-a="umbral">100 GB</button><button data-a="umbral">200 GB</button></div>
        <ul class="notas-c"><li><i class="ti ti-server-off"></i>Sin mover archivos ni cambiar de servidor</li><li><i class="ti ti-player-play"></i>El Drive sigue funcionando mientras crece</li></ul>
      </div>
      <div class="card"><h3><i class="ti ti-shield-check"></i>Respaldo<span class="ok-badge" style="margin:0 0 0 auto"><i class="ti ti-circle-check-filled"></i>Verificado</span></h3>
        <div class="datos-r"><div><b>02:30</b>Copia diaria</div><div><b>30 días</b>Se guardan</div><div><b>30 días</b>Papelera</div><div><b>3</b>Versiones por archivo</div></div>
        <ul class="copias">${copias.map(([d, h]) => `<li><i class="ti ti-circle-check-filled"></i>${d} · ${h}<span>completa</span></li>`).join('')}</ul>
      </div>
    </div>
  </section></div>`;
}
function vCelular(){
  const cel = (h, t, ic) => `<div class="cel"><div class="cel-marco"><div><iframe src="index.html#${h}" title="${t}" loading="lazy"></iframe></div></div><p><i class="ti ${ic}"></i>${t}</p></div>`;
  return `<div class="ccab"><div>${ceja('Versión celular')}<h1 class="t1">El Drive en el bolsillo</h1><p style="color:var(--gris-2);margin-top:6px">Los guías suben las fotos al terminar el tour. Ventas las manda por WhatsApp.</p></div>${llamaImg('exp', 'lado-ilus')}</div>
    <div class="cel-fila">${cel('inicio', 'Inicio', 'ti-home')}${cel('carpeta', 'Carpeta del tour', 'ti-chef-hat')}${cel('asistente', 'Pregúntale a Limo', 'ti-message-circle')}</div>`;
}

/* ============================================================
   Menú lateral, migas y render
   ============================================================ */
function pintarNav(){
  const camino = S.vista === 'carpeta' ? rutaDe(S.fid).map(c => c.id) : [];
  const it = (href, ic, txt, cls, extra = '') => `<a href="${href}" class="${cls}" ${cls === 'activo' ? 'aria-current="page"' : ''}>${ic}<span>${txt}</span>${extra}</a>`;
  const ti = i => `<i class="ti ${i}"></i>`;
  const cls = id => S.vista === 'carpeta' && S.fid === id ? 'activo' : camino.includes(id) ? 'camino' : '';
  const v = x => S.vista === x ? 'activo' : '';
  const nB = ARCH.filter(a => a.borrado).length + Object.values(CARP).filter(c => c.borrado).length;
  $('#nav').innerHTML =
    it('#inicio', ti('ti-home'), 'Inicio', v('inicio')) +
    `<p class="nav-tit">Áreas</p>` +
    Object.entries(R).map(([id, r]) => it(`#carpeta/${id}`, ti(r.icono), r.nombre, cls(id), `<span class="pto" style="background:${r.color}"></span>`) +
      (camino[0] === id && camino.length > 1 ? `<div class="sub">${hijosOrdenados(id).map(h => it(`#carpeta/${h.id}`, ti(iconoC(h)), esc(h.nombre), cls(h.id))).join('')}</div>` : '')).join('') +
    `<p class="nav-tit">Mi espacio</p>` +
    it('#recientes', ti('ti-clock'), 'Recientes', v('recientes')) +
    it('#favoritos', ti('ti-star'), 'Favoritos', v('favoritos'), `<span class="cuenta">${vivos().filter(a => a.fav).length}</span>`) +
    it('#compartidos', ti('ti-share-2'), 'Compartidos', v('compartidos')) +
    it('#papelera', ti('ti-trash'), 'Papelera', v('papelera'), nB ? `<span class="cuenta">${nB}</span>` : '') +
    it('#celular', ti('ti-device-mobile'), 'Versión celular', v('celular')) +
    it('#equipo', ti('ti-settings'), 'Configuración', ['equipo', 'almacenamiento'].includes(S.vista) ? 'activo' : '');
  $$('#tabbar [data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === S.vista || (a.dataset.tab === 'asistente' && $('#bib').classList.contains('abierto'))));
  const flecha = '<i class="ti ti-chevron-right"></i>';
  const nombres = {inicio:'Inicio', recientes:'Recientes', favoritos:'Favoritos', compartidos:'Compartidos', papelera:'Papelera', equipo:'Equipo y permisos', almacenamiento:'Almacenamiento', celular:'Versión celular'};
  if (S.vista !== 'carpeta'){
    const pre = ['equipo', 'almacenamiento'].includes(S.vista) ? `${flecha}<a href="#equipo">Configuración</a>` : '';
    $('#migas').innerHTML = S.vista === 'inicio' ? '<span>Inicio</span>' : `<a href="#inicio">Inicio</a>${pre}${flecha}<span>${nombres[S.vista]}</span>`; return;
  }
  let r = rutaDe(S.fid);
  let html = `<a href="#inicio">Inicio</a>`;
  if (r.length > 3){ const oc = r[r.length - 3]; html += `${flecha}<a href="#carpeta/${r[0].id}">${esc(r[0].nombre)}</a>${flecha}<a href="#carpeta/${oc.id}" title="${esc(oc.nombre)}">…</a>`; r = r.slice(-2); }
  html += r.map((c, i) => i < r.length - 1 ? `${flecha}<a href="#carpeta/${c.id}">${esc(c.nombre)}</a>` : `${flecha}<span>${esc(c.nombre)}</span>`).join('');
  $('#migas').innerHTML = html;
}
function pintarUso(){ $('#barra-uso').innerHTML = Object.values(R).map(r => `<i style="width:${r.gb / GB_TOTAL * 100}%;background:${r.color}"></i>`).join(''); }

function render(anim = true){
  const v = $('#vista');
  const vistas = {inicio:vInicio, carpeta:vCarpeta, papelera:vPapelera, equipo:vEquipo, almacenamiento:vAlmacenamiento, celular:vCelular};
  v.innerHTML = (vistas[S.vista] || vColeccion)();
  v.classList.toggle('quieto', !anim);
  if (anim){ v.classList.remove('entra'); void v.offsetWidth; v.classList.add('entra'); }
  enganchar(); pintarNav(); pintarSel();
}
function repintarSecc(anim = false){
  if (S.vista !== 'carpeta' || !$('#secc')) return render(anim);
  $('#vista').classList.toggle('quieto', !anim);
  $('#secc').innerHTML = secciones();
  $$('[data-a="tipo"]').forEach(b => b.classList.toggle('on', b.dataset.v === S.tipo));
  $$('[data-a="modo"]').forEach(b => b.classList.toggle('on', b.dataset.v === S.modo));
  enganchar(); pintarSel();
}
function enganchar(){
  const o = $('#orden'); if (o){ o.value = S.orden; o.onchange = () => { S.orden = o.value; repintarSecc(true); }; }
  const f = $('#filtro');
  if (f) f.oninput = () => { S.filtro = f.value; $('[data-a="limpiar-filtro"]').hidden = !f.value; repintarSecc(); };
  const n = $('#nombre-carpeta');
  if (n){
    n.focus(); n.select();
    const ok = () => { n.onblur = null; const c = C(S.editando); if (c){ const val = n.value.trim(); if (val) c.nombre = val; } S.editando = null; render(false); };
    n.onkeydown = e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape'){ e.stopPropagation(); n.onblur = null; S.editando = null; render(false); } };
    n.onblur = ok;
  }
  const h = $('#nombre-cab');
  if (h){
    h.focus(); h.select();
    const ok = () => { h.onblur = null; const val = h.value.trim(); if (val) C(S.fid).nombre = val; S.editCab = false; render(false); };
    h.onkeydown = e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape'){ e.stopPropagation(); h.onblur = null; S.editCab = false; render(false); } };
    h.onblur = ok;
  }
}

/* ---------- rutas (hash) ---------- */
function ruta(){
  const [a, b] = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
  let abrirA = null, buscar = null, limo = false;
  cerrarCapas(); cerrarMenu(); cerrarEsp();
  if (a === 'carpeta' || a === 'c'){ S.vista = 'carpeta'; S.fid = b && vivoC(b) ? b : DEF_CARP(); }
  else if (a === 'archivo'){ const x = porId(+b) || porId(DEF_ARCH()); S.vista = 'carpeta'; S.fid = x.carpeta; abrirA = x.id; }
  else if (a === 'buscar'){ S.vista = 'inicio'; S.fid = null; buscar = b ? decodeURIComponent(b) : ''; }
  else if (a === 'asistente'){ S.vista = 'inicio'; S.fid = null; limo = true; }
  else if (['recientes', 'favoritos', 'compartidos', 'papelera', 'equipo', 'almacenamiento', 'celular'].includes(a)){ S.vista = a; S.fid = null; }
  else { S.vista = 'inicio'; S.fid = null; }
  const clave = S.vista + (S.fid || '');
  if (clave !== S.clave){ S.sel.clear(); S.filtro = ''; S.tipo = 'todo'; S.editando = null; S.editCab = false; window.scrollTo({top:0}); }
  S.clave = clave;
  cerrarSide();
  if (!abrirA) cerrarDrawer();
  if (!limo) cerrarLimo();
  render();
  if (abrirA){ S.lista = archivosDe(S.fid).filter(x => x.tipo !== 'doc').map(x => x.id); abrir(abrirA); }
  if (buscar != null) abrirBuscar(buscar);
  if (limo){ abrirLimo(); if (!L.msgs.length) preguntar(SUG[0], true); }
}
window.addEventListener('hashchange', ruta);
const ir = id => { const h = '#carpeta/' + id; if (location.hash !== h) location.hash = h; else ruta(); };
function pantallaActual(){
  if ($('#bib').classList.contains('abierto')) return 'asistente';
  if ($('.paleta')) return 'buscar';
  if (S.abierto) return 'archivo';
  return ({inicio:'inicio', carpeta:'carpeta', equipo:'equipo', almacenamiento:'almacenamiento', celular:'celular'})[S.vista] || 'inicio';
}

/* ---------- selección ---------- */
function pintarSel(){
  const n = S.sel.size;
  $('#sel-n').textContent = n;
  $('#selbar').classList.toggle('on', n > 0);
  document.body.classList.toggle('con-sel', n > 0);
  $('#vista').classList.toggle('sel-modo', n > 0);
  $$('[data-id]', $('#vista')).forEach(el => el.classList.toggle('sel', S.sel.has(+el.dataset.id)));
}
function alternarSel(id){ S.sel.has(id) ? S.sel.delete(id) : S.sel.add(id); pintarSel(); }

/* ============================================================
   Vista previa
   ============================================================ */
function abrir(id){
  S.abierto = id;
  if (!S.lista.includes(id)) S.lista = [id];
  pintarDrawer();
  const d = $('#drawer'); d.classList.add('abierto'); d.setAttribute('aria-hidden', 'false');
  $('#velo').classList.add('on');
}
function cerrarDrawer(){
  S.abierto = null;
  const d = $('#drawer'); d.classList.remove('abierto'); d.setAttribute('aria-hidden', 'true');
  if (!$('#side').classList.contains('abierto')) $('#velo').classList.remove('on');
}
function moverDrawer(paso){
  const i = S.lista.indexOf(S.abierto);
  if (i < 0 || S.lista.length < 2) return;
  S.abierto = S.lista[(i + paso + S.lista.length) % S.lista.length];
  pintarDrawer();
}
function pintarDrawer(){
  const a = porId(S.abierto); if (!a) return cerrarDrawer();
  const i = S.lista.indexOf(a.id);
  const hermanos = archivosDe(a.carpeta).filter(x => x.tipo === a.tipo && x.src && x.modo === 'cov');
  const camino = rutaDe(a.carpeta);
  let prev;
  if (a.tipo === 'doc' || a.modo === 'mapa') prev = `<div class="prev">${miniatura(a).replace(/^<div class="mini[^"]*">/, '').replace(/<\/div>$/, '')}</div>`;
  else prev = `<div class="prev ${a.tipo} ${a.modo === 'osc' ? 'osc' : ''}" id="prev"><img class="${a.modo === 'osc' ? 'prod' : a.modo.includes('prod') ? 'prod' : 'cov'}" src="${a.src}" alt="">
    ${a.tipo === 'video' ? `<button class="play" data-a="reproducir" aria-label="Reproducir"><i class="ti ti-player-play-filled"></i></button><span class="dur"><i class="ti ti-player-play-filled"></i>${a.dur}</span><span class="barra-v"><i></i></span>` : ''}</div>`;
  const au = a.autor;
  $('#drawer').innerHTML = `
  <header class="dr-cab">
    <button class="ic" data-a="cerrar" aria-label="Cerrar"><i class="ti ti-x"></i></button>
    ${S.lista.length > 1 && i >= 0 ? `<span class="pos num">${i + 1} / ${S.lista.length}</span>
    <button class="ic" data-a="ant" aria-label="Anterior"><i class="ti ti-chevron-left"></i></button>
    <button class="ic" data-a="sig" aria-label="Siguiente"><i class="ti ti-chevron-right"></i></button>` : ''}
  </header>
  <div class="dr-cuerpo">
    ${prev}
    ${hermanos.length > 1 && a.modo === 'cov' ? `<div class="galeria">${hermanos.map(g => `<button class="${g.id === a.id ? 'on' : ''}" data-a="ver" data-v="${g.id}" aria-label="${esc(g.nombre)}"><img src="${g.src}" alt=""></button>`).join('')}</div>` : ''}
    <div class="dr-nombre" id="dr-nombre"><h3>${esc(a.nombre)}</h3><button class="ic" data-a="renombrar" aria-label="Renombrar"><i class="ti ti-pencil"></i></button></div>
    <div class="ruta">${camino.map((c, k) => (k ? '<i class="ti ti-chevron-right"></i>' : '') + `<a href="#carpeta/${c.id}"><i class="ti ${iconoC(c)}" style="font-size:16px"></i>${esc(c.nombre)}</a>`).join('')}</div>
    <ul class="datos">
      <li><i class="ti ${a.tipo === 'doc' ? 'ti-files' : 'ti-dimensions'}"></i><span class="num">${a.tipo === 'doc' ? a.pags + (a.pags === 1 ? ' pág' : ' págs') : a.dims}</span></li>
      <li><i class="ti ti-database"></i><span class="num">${a.peso}</span></li>
      <li>${persona(au)}${EQ[au].n.split(' ')[0]} · ${EQ[au].rol}</li>
      <li><i class="ti ti-clock"></i>${hace(a.min)}</li>
      ${a.lang ? `<li><i class="ti ti-language"></i>${IDIOMA[a.lang]}</li>` : ''}
    </ul>
    <div class="interr"><span><i class="ti ti-world"></i>En la web de TastePerú</span><button class="sw ${a.web ? 'on' : ''}" data-a="web" role="switch" aria-checked="${a.web}" aria-label="En la web"></button></div>
    <div class="bloque"><h4>Etiquetas</h4><div class="tags" id="tags">${a.tags.map(t => `<span class="tag"><i class="ti ti-tag"></i>${esc(t)}</span>`).join('')}<button class="tag add" data-a="tag" aria-label="Añadir etiqueta"><i class="ti ti-plus"></i></button></div></div>
    <div class="bloque"><h4>Versiones</h4><ol class="vers">
      <li class="on"><b>v3</b><span>Actual<br><small>${corto(au)} · ${hace(a.min)}</small></span></li>
      <li><b>v2</b><span>${a.tipo === 'doc' ? 'Ajuste de horarios' : 'Ajuste de color'}<br><small>Rosa · ${hace(a.min + 4300)}</small></span><button class="lnk" data-a="restaurar-v">Usar</button></li>
      <li><b>v1</b><span>Original<br><small>${a.tipo === 'doc' ? 'Lucía' : 'Renzo'} · ${hace(a.min + 12900)}</small></span><button class="lnk" data-a="restaurar-v">Usar</button></li>
    </ol></div>
  </div>
  <footer class="dr-pie">
    <button class="btn pri" data-a="descargar"><i class="ti ti-download"></i>Descargar</button>
    <button class="ic bord" data-a="mover-arch" aria-label="Mover"><i class="ti ti-folder-share"></i></button>
    <button class="ic bord" data-a="compartir" aria-label="Compartir"><i class="ti ti-share-2"></i></button>
    <button class="ic bord ${a.fav ? 'on' : ''}" data-a="fav-d" aria-label="Favorito"><i class="ti ti-star${a.fav ? '-filled' : ''}"></i></button>
    <button class="ic bord" data-a="borrar" aria-label="Borrar"><i class="ti ti-trash"></i></button>
  </footer>`;
}

/* ---------- avisos ---------- */
function aviso(txt, icono = 'ti-check', deshacer){
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i class="ti ${icono}"></i><span>${txt}</span>${deshacer ? '<button>Deshacer</button>' : ''}`;
  const quitar = () => { t.classList.add('sale'); setTimeout(() => t.remove(), 250); };
  if (deshacer) t.querySelector('button').onclick = () => { deshacer(); quitar(); };
  $('#toasts').appendChild(t);
  setTimeout(quitar, deshacer ? 5200 : 2600);
}

/* ---------- subir (siempre a una carpeta concreta) ---------- */
const tipoDe = f => f.type.startsWith('image/') ? 'foto' : f.type.startsWith('video/') ? 'video' : 'doc';
let ultimoSubir = null;
function subirA(fid, files, irAlli){
  files = [...files]; if (!files.length || !C(fid)) return;
  const nuevos = files.map(f => {
    const tipo = tipoDe(f);
    const ext = (f.name.split('.').pop() || '').toLowerCase();
    return add({nombre:f.name, carpeta:fid, tipo, modo:'cov', src:tipo === 'foto' ? URL.createObjectURL(f) : null, ext:['xlsx','xls','csv'].includes(ext) ? 'xlsx' : ext === 'docx' ? 'docx' : 'pdf',
      pags:1, dur:'0:00', dims:tipo === 'foto' ? 'Original' : '—', autor:'lucia', min:0, subiendo:0, tags:[],
      peso:f.size > 1048576 ? (f.size / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(f.size / 1024)) + ' KB'});
  });
  if (irAlli && !(S.vista === 'carpeta' && S.fid === fid)) ir(fid); else render(false);
  const caja = $('#subidas');
  ultimoSubir = fid; caja.hidden = false;
  const pintarCaja = () => {
    const p = nuevos.reduce((s, a) => s + (a.subiendo ?? 100), 0) / nuevos.length;
    const listo = nuevos.every(a => a.subiendo == null);
    caja.innerHTML = listo
      ? `<span class="listo"><i class="ti ti-check"></i></span><div class="tx"><p>${plural(nuevos.length, 'subido', 'subidos')}</p><small>en ${esc(C(fid).nombre)} · Backblaze B2</small></div><button class="ic" data-a="cerrar-subidas" aria-label="Cerrar"><i class="ti ti-x"></i></button>`
      : `<span class="anillo" style="--p:${p}"></span><div class="tx"><p>Subiendo ${nuevos.length} · ${Math.round(p)}%</p><small>a ${esc(C(fid).nombre)}</small></div>`;
  };
  pintarCaja();
  const t = setInterval(() => {
    nuevos.forEach(a => {
      if (a.subiendo == null) return;
      a.subiendo = Math.min(100, a.subiendo + 3 + Math.random() * 9);
      const card = $(`#vista [data-id="${a.id}"]`);
      if (a.subiendo >= 100){ a.subiendo = null; card?.querySelector('.subida')?.remove(); }
      else if (card){ card.querySelector('.anillo')?.style.setProperty('--p', a.subiendo); const pc = card.querySelector('.pc'); if (pc) pc.textContent = Math.round(a.subiendo) + '%'; }
    });
    pintarCaja();
    if (nuevos.every(a => a.subiendo == null)){
      clearInterval(t); pintarNav();
      if (S.vista === 'carpeta' && !S.editando && !S.editCab && document.activeElement?.id !== 'filtro'){ const sc = window.scrollY; render(false); window.scrollTo({top:sc}); }
      setTimeout(() => { if (ultimoSubir === fid) caja.hidden = true; }, 5000);
    }
  }, 140);
}
function pedirArchivos(fid, camara){ const inp = camara ? $('#fcam') : $('#fin'); inp.dataset.destino = fid; inp.click(); }
['#fin', '#fcam'].forEach(s => $(s).addEventListener('change', e => { subirA(e.target.dataset.destino, e.target.files, true); e.target.value = ''; }));

/* ---------- elegir carpeta ---------- */
const PK = {actual:null, modo:'subir', carga:null, nueva:false};
function elegirDestino(o){
  cerrarCapas(); cerrarMenu();
  Object.assign(PK, {actual:S.vista === 'carpeta' ? S.fid : null, carga:null, nueva:false}, o);
  pintarPicker();
}
function pintarPicker(){
  const titulos = {subir:'¿Dónde lo guardo?', camara:'¿Dónde va la foto?', carpeta:'¿Dónde la creo?', mover:'Mover a'};
  const botones = {subir:['ti-cloud-upload','Subir aquí'], camara:['ti-camera','Tomar foto'], carpeta:['ti-folder-plus','Crear aquí'], mover:['ti-folder-share','Mover aquí']};
  const lista = (PK.actual ? hijosOrdenados(PK.actual) : Object.keys(R).map(C)).filter(c => !(PK.carga?.tipo === 'carp' && c.id === PK.carga.id));
  const filas = lista.map(c => {
    const ic = c.clase === 'area' ? llamaImg(c.id) : c.clase === 'tour' && c.foto ? `<img class="cov" src="${F(c.foto)}" alt="">` : `<i class="ti ${iconoC(c)}"></i>`;
    return `<button class="pk-f" data-a="pk-entrar" data-v="${c.id}"><span class="pk-ic" ${c.clase === 'area' ? `style="background:${R[c.id].suave}"` : ''}>${ic}</span><span><p>${esc(c.nombre)}</p><small>${resumen(c)}</small></span><i class="ti ti-chevron-right"></i></button>`;
  }).join('');
  const nueva = PK.actual ? (PK.nueva
    ? `<div class="pk-f nueva"><span class="pk-ic"><i class="ti ti-folder-plus"></i></span><input id="pk-nombre" placeholder="${nombreNueva(PK.actual)}" aria-label="Nombre"></div>`
    : `<button class="pk-f nueva" data-a="pk-nueva"><span class="pk-ic"><i class="ti ti-folder-plus"></i></span><p>${nombreNueva(PK.actual)}</p></button>`) : '';
  const cam = PK.actual ? rutaDe(PK.actual) : [];
  const valido = !!PK.actual && (PK.modo !== 'mover' || puedeMover(PK.carga, PK.actual));
  const cuantos = PK.carga?.tipo === 'arch' ? PK.carga.ids.length : 0;
  $('#capa').innerHTML = `<div class="modal centro" data-a="fondo"><div class="caja" role="dialog" aria-label="${titulos[PK.modo]}">
    <div class="caja-cab"><h3>${titulos[PK.modo]}</h3><button class="ic" data-a="cerrar-capa" aria-label="Cerrar"><i class="ti ti-x"></i></button></div>
    <div class="caja-cuerpo">
      <div class="pk-migas"><button class="${PK.actual ? '' : 'on'}" data-a="pk-entrar" data-v=""><i class="ti ti-home"></i>TastePerú</button>
        ${cam.map((c, i) => `<i class="ti ti-chevron-right"></i><button class="${i === cam.length - 1 ? 'on' : ''}" data-a="pk-entrar" data-v="${c.id}">${esc(c.nombre)}</button>`).join('')}</div>
      <div class="pk-lista">${filas}${nueva}${!filas && !nueva ? '<p class="pk-vacio">Sin carpetas</p>' : ''}</div>
      <div class="caja-pie">
        ${cuantos ? `<span class="donde"><i class="ti ti-files"></i>${plural(cuantos, 'archivo', 'archivos')}</span>` : ''}
        <button class="btn sec" data-a="cerrar-capa">Cancelar</button>
        <button class="btn pri" data-a="pk-ok" ${valido ? '' : 'disabled'}><i class="ti ${botones[PK.modo][0]}"></i>${botones[PK.modo][1]}</button>
      </div>
    </div></div></div>`;
  const inp = $('#pk-nombre');
  if (inp){
    inp.focus();
    inp.onkeydown = e => {
      if (e.key === 'Enter' && inp.value.trim()){ const n = crearCarpeta(PK.actual, inp.value.trim()); PK.actual = n.id; PK.nueva = false; pintarPicker(); }
      if (e.key === 'Escape'){ e.stopPropagation(); PK.nueva = false; pintarPicker(); }
    };
  }
}

/* ---------- carpetas: crear, mover, borrar ---------- */
function crearCarpeta(padre, nombre){
  return carpeta(padre === 'exp' ? {nombre, padre, clase:'tour', idiomas:['ES','EN'], foto:null, estado:null, web:false, min:0, autor:'lucia'} : {nombre, padre, min:0, autor:'lucia'});
}
function nuevaAqui(){
  const c = crearCarpeta(S.fid, nombreNueva(S.fid));
  S.editando = c.id; S.filtro = ''; S.tipo = 'todo';
  render(false);
  $(`[data-fid="${c.id}"]`)?.scrollIntoView({block:'center', behavior:'smooth'});
}
function moverA(carga, destino){
  if (carga.tipo === 'arch'){
    const antes = carga.ids.map(id => porId(id).carpeta);
    carga.ids.forEach(id => porId(id).carpeta = destino);
    S.sel.clear();
    aviso(`${carga.ids.length === 1 ? 'Movido' : carga.ids.length + ' movidos'} a ${esc(C(destino).nombre)}`, 'ti-folder-share', () => { carga.ids.forEach((id, i) => porId(id).carpeta = antes[i]); render(false); });
  } else {
    const c = C(carga.id), antes = c.padre;
    c.padre = destino;
    aviso(`${esc(c.nombre)} → ${esc(C(destino).nombre)}`, 'ti-folder-share', () => { c.padre = antes; render(false); });
  }
  if (S.abierto) pintarDrawer();
  render(false);
}
function borrarArchivos(ids){
  ids.forEach(id => porId(id).borrado = true);
  S.sel.clear(); cerrarDrawer(); render(false);
  aviso(`${ids.length === 1 ? 'Movido' : ids.length + ' movidos'} a la papelera`, 'ti-trash', () => { ids.forEach(id => porId(id).borrado = false); render(false); });
}
function borrarCarpeta(id){
  const c = C(id); if (!c || c.clase === 'area') return;
  c.borrado = true;
  if (S.vista === 'carpeta' && !vivoC(S.fid)) ir(c.padre); else render(false);
  aviso(`${esc(c.nombre)} a la papelera`, 'ti-trash', () => { c.borrado = false; render(false); });
}

/* ============================================================
   Buscador (Ctrl K)
   ============================================================ */
const B = {q:'', area:null, tipo:null, act:0, res:[]};
function abrirBuscar(q){
  cerrarCapas(); cerrarMenu();
  if (q != null) B.q = q;
  $('#capa').innerHTML = `<div class="modal" data-a="fondo"><div class="caja paleta" role="dialog" aria-label="Buscar">
    <div class="pal-in"><i class="ti ti-search"></i><input id="q" placeholder="Busca tours, fotos, itinerarios, contratos…" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <div class="pal-fil" id="pal-fil"></div>
    <div class="pal-res" id="pal-res"></div>
    <div class="pal-pie"><span><kbd>↑</kbd><kbd>↓</kbd>Moverse</span><span><kbd>Enter</kbd>Abrir</span><span><kbd>Ctrl J</kbd>Preguntar a Limo</span><span><kbd>Esc</kbd>Cerrar</span></div>
  </div></div>`;
  const qi = $('#q'); qi.value = B.q;
  qi.oninput = () => { B.q = qi.value; B.act = 0; pintarBuscar(); };
  qi.onkeydown = e => {
    if (e.key === 'ArrowDown'){ e.preventDefault(); B.act = Math.min(B.act + 1, B.res.length - 1); marcar(); }
    if (e.key === 'ArrowUp'){ e.preventDefault(); B.act = Math.max(B.act - 1, 0); marcar(); }
    if (e.key === 'Enter' && B.res[B.act]) abrirResultado(B.res[B.act]);
  };
  pintarBuscar(); qi.focus();
}
function abrirResultado(r){
  cerrarCapas();
  if (r.esCarpeta) ir(r.id);
  else { const x = porId(r.id); if (!(S.vista === 'carpeta' && S.fid === x.carpeta)) ir(x.carpeta); S.lista = B.res.filter(y => !y.esCarpeta).map(y => y.id); abrir(r.id); }
}
function pintarBuscar(){
  $('#pal-fil').innerHTML = Object.entries(R).map(([id, r]) => `<button class="pf ${B.area === id ? 'on' : ''}" data-a="b-area" data-v="${id}"><span class="pt" style="background:${r.suave}"><i class="ti ${r.icono}" style="color:var(--tinta)"></i></span>${r.nombre}</button>`).join('')
    + `<span class="pal-sep"></span>` + TIPOS.slice(1).map(t => `<button class="pf solo-ic ${B.tipo === t.id ? 'on' : ''}" data-a="b-tipo" data-v="${t.id}"><i class="ti ${t.icono}"></i>${t.nombre}</button>`).join('');
  const palabras = norm(B.q).split(/\s+/).filter(Boolean);
  const hay = palabras.length || B.area || B.tipo;
  const coincide = t => palabras.every(p => norm(t).includes(p));
  let carps = [], archs = vivos();
  if (!B.tipo && palabras.length) carps = Object.values(CARP).filter(c => c.clase !== 'area' && vivoC(c.id) && (!B.area || areaDe(c.id) === B.area) && coincide(c.nombre));
  if (B.area) archs = archs.filter(a => areaDe(a.carpeta) === B.area);
  if (B.tipo) archs = archs.filter(a => a.tipo === B.tipo);
  if (palabras.length) archs = archs.filter(a => coincide(a.nombre + ' ' + a.tags.join(' ') + ' ' + C(a.carpeta).nombre));
  archs = porTiempo(archs);
  carps = carps.slice(0, 5).map(c => ({...c, esCarpeta:true}));
  B.res = hay ? [...carps, ...archs.slice(0, 30)] : archs.slice(0, 5);
  const marcaTxt = s => { let h = esc(s); palabras.forEach(p => { const i = norm(h).indexOf(p); if (i >= 0) h = h.slice(0, i) + '<mark>' + h.slice(i, i + p.length) + '</mark>' + h.slice(i + p.length); }); return h; };
  const camino = id => rutaDe(id).map(c => esc(c.nombre)).join(' › ');
  const filaR = (r, i) => r.esCarpeta
    ? `<button class="res ${i === B.act ? 'on' : ''}" data-a="b-abrir" data-i="${i}">${r.clase === 'tour' && r.foto ? `<div class="mini"><img class="cov" src="${F(r.foto)}" alt=""></div>` : `<div class="mini carp"><i class="ti ${iconoC(r)}"></i></div>`}
       <span class="tx"><p>${marcaTxt(r.nombre)}</p><small><i class="ti ti-folder"></i>${camino(r.padre)}</small></span><i class="ti ti-corner-down-left"></i></button>`
    : `<button class="res ${i === B.act ? 'on' : ''}" data-a="b-abrir" data-i="${i}">${miniatura(r)}
       <span class="tx"><p>${marcaTxt(r.nombre)}</p><small><i class="ti ti-folder"></i>${camino(r.carpeta)}</small></span><i class="ti ti-corner-down-left"></i></button>`;
  const limoFila = palabras.length ? `<button class="pal-limo" data-a="b-limo">${limoAv()}<span class="tx">Pregúntale a Limo: «${esc(B.q)}»<small>Entiende frases y te lleva a la carpeta</small></span><i class="ti ti-arrow-right"></i></button>` : '';
  let html;
  if (!hay) html = `<p class="pal-t">Ir a</p><div class="ir-areas">${Object.entries(R).map(([id, r]) => `<a class="ir-area" href="#carpeta/${id}" data-a="cerrar-capa" style="background:${r.suave}">${llamaImg(id)}${r.nombre}</a>`).join('')}</div>
    <p class="pal-t">Recientes</p>${B.res.map(filaR).join('')}`;
  else if (!B.res.length) html = `<div class="pal-vacio"><img src="assets/marca/limo.png" alt=""><h4>Sin resultados</h4><p>Pregúntale a Limo con tus palabras</p></div>${limoFila}`;
  else {
    let i = 0;
    html = (carps.length ? `<p class="pal-t">Carpetas</p>${carps.map(r => filaR(r, i++)).join('')}` : '')
      + (B.res.length > carps.length ? `<p class="pal-t">Archivos</p>${B.res.slice(carps.length).map(r => filaR(r, i++)).join('')}` : '') + limoFila;
  }
  $('#pal-res').innerHTML = html;
}
function marcar(){ $$('.res').forEach(el => el.classList.toggle('on', +el.dataset.i === B.act)); $('.res.on')?.scrollIntoView({block:'nearest'}); }

/* ============================================================
   Limo: asistente que lleva a la ruta correcta (simulado en la maqueta)
   ============================================================ */
const SUG = ['¿Dónde está el itinerario en inglés de la clase de cocina?', 'Fotos del ceviche para Instagram', 'Certificados de los guías', 'Punto de encuentro en Miraflores'];
const STOP = new Set('de del la el los las en un una unos unas para por con y o a donde esta estan que me mi mis al se es hay tengo quiero busco dame pasame necesito tienes hola limo lo le su sus favor porfa ver encuentra encontrar archivo archivos ese esa este esta'.split(' '));
const SIN = {english:['ingles'], castellano:['espanol'], cooking:['cocina'], class:['clase'],
  imagen:['foto'], imagenes:['foto'], reel:['video'], itinerary:['itinerario'], mapa:['encuentro'], ubicacion:['encuentro'], logo:['marca'], logos:['marca'], cebiche:['ceviche'], ceviche:['cebiche']};
const L = {msgs:[], ocupado:false};
function textoBusqueda(a){
  const tipo = a.tipo === 'foto' ? (a.modo === 'mapa' ? 'mapa ubicacion' : 'foto fotos imagen') : a.tipo === 'video' ? 'video videos reel' : `documento ${a.ext}`;
  const lang = a.lang ? ({EN:'ingles english', ES:'espanol castellano', PT:'portugues'})[a.lang] : '';
  return norm([a.nombre, a.tags.join(' '), rutaDe(a.carpeta).map(c => c.nombre).join(' '), tipo, lang].join(' ')).split(/\s+/).filter(Boolean);
}
function casa(tok, palabras){
  const alts = [tok, ...(SIN[tok] || [])];
  return alts.some(t => palabras.some(w => t.length <= 3 ? w === t : w.startsWith(t.slice(0, Math.max(4, t.length - 2)))));
}
function pensar(pregunta){
  const toks = norm(pregunta).replace(/[¿?¡!,;:«»"]/g, ' ').split(/\s+/).filter(t => t && !STOP.has(t));
  if (!toks.length) return {texto:'Cuéntame qué buscas: el nombre del tour, del proveedor o el tipo de archivo (foto, itinerario, contrato).', carpetas:[], archivos:[]};
  const pideLang = toks.map(t => ({ingles:'EN', english:'EN', espanol:'ES', castellano:'ES', portugues:'PT'})[t]).find(Boolean);
  const min = Math.max(1, Math.ceil(toks.length * .6));
  const archs = vivos().map(a => { const p = textoBusqueda(a); let s = toks.filter(t => casa(t, p)).length; if (pideLang && a.lang && a.lang !== pideLang) s -= 1; return {a, s}; })
    .filter(x => x.s >= min).sort((x, y) => y.s - x.s || x.a.min - y.a.min);
  const carps = Object.values(CARP).filter(c => vivoC(c.id)).map(c => { const p = norm(rutaDe(c.id).map(x => x.nombre).join(' ')).split(/\s+/); return {c, s:toks.filter(t => casa(t, p)).length}; })
    .filter(x => x.s >= min).sort((x, y) => y.s - x.s || rutaDe(y.c.id).length - rutaDe(x.c.id).length);
  if (!archs.length && !carps.length) return {texto:'No encontré nada con eso. Prueba con el nombre del tour, del proveedor o el tipo de archivo (foto, itinerario, contrato).', carpetas:[], archivos:[]};
  const top = archs.length ? archs[0].s : 0;
  if (!archs.length || (carps.length && carps[0].s > top)){
    const c = carps[0].c;
    return {texto:`Te llevo a <b>${rutaDe(c.id).map(x => esc(x.nombre)).join(' › ')}</b>. Ahí hay ${resumen(c).toLowerCase()}.`, carpetas:[c], archivos:[]};
  }
  const corte = top >= 3 ? top - 1 : top;
  const casa0 = archs[0].a.carpeta;
  const elegidos = archs.filter(x => x.s === top || (x.s >= corte && (top < 4 || x.a.carpeta === casa0))).slice(0, 4).map(x => x.a);
  const lugares = [...new Set(elegidos.map(a => a.carpeta))];
  const ruta = id => rutaDe(id).map(x => esc(x.nombre)).join(' › ');
  let texto;
  if (lugares.length === 1) texto = `Lo encontré en <b>${ruta(lugares[0])}</b>.` + (elegidos.length > 1 ? (pideLang ? ` Arriba la versión en ${IDIOMA[pideLang].toLowerCase()}:` : ` Te dejo ${elegidos.length} archivos:`) : ' Aquí lo tienes:');
  else texto = `Encontré ${plural(elegidos.length, 'archivo', 'archivos')} en ${lugares.length} carpetas. El más cercano está en <b>${ruta(elegidos[0].carpeta)}</b>:`;
  return {texto, carpetas:lugares.length === 1 ? [C(lugares[0])] : [], archivos:elegidos};
}
function abrirLimo(){
  const b = $('#bib'); b.classList.add('abierto'); b.setAttribute('aria-hidden', 'false');
  document.body.classList.add('bib-abierta');
  pintarLimo(); pintarNav();
  setTimeout(() => $('#limo-in')?.focus({preventScroll:true}), 80);
}
function cerrarLimo(){
  const b = $('#bib'); b.classList.remove('abierto'); b.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('bib-abierta');
}
function destinosHTML(m){
  const total = m.carpetas.length + m.archivos.length;
  if (!total) return '';
  return `<div class="bib-dest">${m.carpetas.map(c => `<button data-a="l-ir" data-c="${c.id}">${c.clase === 'tour' && c.foto ? `<div class="mini"><img class="cov" src="${F(c.foto)}" alt=""></div>` : `<div class="mini carp"><i class="ti ${iconoC(c)}"></i></div>`}<span class="tx"><p>${esc(c.nombre)}</p><small>${rutaDe(c.padre).map(x => esc(x.nombre)).join(' › ') || 'Área'}</small></span><i class="ti ti-arrow-right"></i></button>`).join('')}
    ${m.archivos.map(a => `<button data-a="l-ir" data-f="${a.id}">${miniatura(a)}<span class="tx"><p>${esc(a.nombre)}</p><small>${rutaDe(a.carpeta).map(x => esc(x.nombre)).join(' › ')}</small></span><i class="ti ti-arrow-right"></i></button>`).join('')}</div>`;
}
function pintarLimo(){
  const msgs = L.msgs.map(m => m.rol === 'yo' ? `<div class="msg-yo">${esc(m.texto)}</div>`
    : `<div class="msg-ella">${limoAv()}<div class="tx">${m.estado ? `<p class="bib-estado"><i class="ti ti-loader-2"></i>${m.estado}</p>` : ''}${m.texto ? `<p>${m.texto}</p>` : ''}${m.listo ? destinosHTML(m) : ''}</div></div>`).join('');
  $('#bib').innerHTML = `
    <header class="bib-cab">${limoAv()}<div class="tx"><b>Limo<span>IA</span></b><small>Te llevo a la carpeta correcta</small></div>
      <button class="ic" data-a="l-nuevo" aria-label="Nuevo chat" title="Nuevo chat" style="color:#fff"><i class="ti ti-message-plus"></i></button>
      <button class="ic" data-a="l-cerrar" aria-label="Cerrar" style="color:#fff"><i class="ti ti-x"></i></button></header>
    <div class="bib-cuerpo" id="bib-cuerpo">${L.msgs.length ? msgs : `<div class="bib-vacio"><div class="marco-l"><img src="assets/marca/limo.png" alt=""></div><h3>¿Qué buscas hoy?</h3><p>Pregúntame con tus palabras, en español o inglés.</p>
      <div class="bib-sug">${SUG.map((s, i) => `<button data-a="l-sug" data-i="${i}"><i class="ti ti-search"></i>${esc(s)}</button>`).join('')}</div></div>`}</div>
    <div class="bib-pie"><div class="bib-in"><textarea id="limo-in" rows="1" placeholder="Pregúntale a Limo dónde está…" aria-label="Mensaje"></textarea>
      <button class="ic" data-a="l-enviar" aria-label="Enviar" disabled><i class="ti ti-arrow-up"></i></button></div></div>`;
  const t = $('#limo-in'), env = $('[data-a="l-enviar"]');
  t.oninput = () => { env.disabled = !t.value.trim(); t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
  t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); if (t.value.trim()) preguntar(t.value); } };
  const cu = $('#bib-cuerpo'); const ult = $$('.msg-yo', cu).pop(); if (ult) cu.scrollTop = ult.offsetTop - 16;
}
function preguntar(texto, inmediato = false){
  if (L.ocupado) return;
  const r = pensar(texto);
  L.msgs.push({rol:'yo', texto});
  const m = {rol:'limo', texto:'', estado:'Buscando en el Drive…', carpetas:r.carpetas, archivos:r.archivos, listo:false};
  L.msgs.push(m);
  if (inmediato){ m.estado = null; m.texto = r.texto; m.listo = true; pintarLimo(); return; }
  L.ocupado = true; pintarLimo();
  const area = r.archivos[0] ? R[areaDe(r.archivos[0].carpeta)].nombre : r.carpetas[0] ? R[areaDe(r.carpetas[0].id)].nombre : null;
  setTimeout(() => { if (area){ m.estado = `Revisando ${area}…`; pintarLimo(); } }, 550);
  setTimeout(() => {
    m.estado = null; let i = 0;
    const paso = setInterval(() => {
      i = Math.min(r.texto.length, i + 6);
      let parcial = r.texto.slice(0, i); if ((parcial.match(/<b>/g) || []).length > (parcial.match(/<\/b>/g) || []).length) parcial += '</b>';
      m.texto = parcial.replace(/<[^>]*$/, '');
      if (i >= r.texto.length){ clearInterval(paso); m.texto = r.texto; m.listo = true; L.ocupado = false; }
      pintarLimo();
    }, 28);
  }, 1100);
}

/* ============================================================
   Compartir, menús, espacios
   ============================================================ */
function abrirCompartir(titulo){
  cerrarCapas(); cerrarMenu();
  $('#capa').innerHTML = `<div class="modal centro" data-a="fondo"><div class="caja" style="width:min(520px,100%)" role="dialog" aria-label="Compartir">
    <div class="caja-cab"><h3>Compartir</h3><button class="ic" data-a="cerrar-capa" aria-label="Cerrar"><i class="ti ti-x"></i></button></div>
    <div class="caja-cuerpo">
      <div class="comp-cab"><img class="pix" src="assets/marca/llama-magenta.png" alt=""><div style="min-width:0"><p>${esc(titulo)}</p><small>Quien tenga el enlace lo ve, sin descargar nada</small></div></div>
      <div class="enlace"><i class="ti ti-link"></i><input readonly value="drive.tasteperutours.com/f/8Kx2mQ" aria-label="Enlace"><button class="btn neg" data-a="copiar"><i class="ti ti-copy"></i>Copiar</button></div>
      <ul class="gente">
        <li>${persona('rosa')}<p>Rosa Quispe<small>Gerente</small></p><span class="sel-wrap"><select aria-label="Permiso"><option>Edita</option><option>Ve</option></select><i class="ti ti-chevron-down"></i></span></li>
        <li>${persona('renzo')}<p>Renzo Villanueva<small>Guía</small></p><span class="sel-wrap"><select aria-label="Permiso"><option>Ve</option><option>Edita</option></select><i class="ti ti-chevron-down"></i></span></li>
        <li><span class="persona" style="background:var(--tinta);color:var(--lima)"><i class="ti ti-users" style="font-size:16px"></i></span><p>Equipo TastePerú<small>8 personas</small></p><button class="sw on" data-a="sw" role="switch" aria-checked="true" aria-label="Equipo"></button></li>
      </ul>
      <div class="invitar"><input placeholder="Nombre o correo" aria-label="Invitar"><button class="btn pri" data-a="invitar"><i class="ti ti-user-plus"></i>Invitar</button></div>
    </div></div></div>`;
}
function menu(x, y, items, titulo){
  cerrarMenu();
  const m = document.createElement('div');
  m.className = 'ctx'; m.setAttribute('role', 'menu');
  m.innerHTML = (titulo ? `<p class="ctx-t">${esc(titulo)}</p>` : '') + items.map(it => it === '-' ? '<hr>' :
    `<button role="menuitem" class="${it.peligro ? 'peligro' : ''}" data-a="${it.a}" data-v="${it.v ?? ''}"><i class="ti ${it.ic}"></i>${it.txt}</button>`).join('');
  $('#menu').appendChild(m);
  const w = m.offsetWidth, h = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px';
  m.style.top = Math.max(8, Math.min(y, innerHeight - h - 8)) + 'px';
}
const cerrarMenu = () => { $('#menu').innerHTML = ''; };
function menuNuevo(el){
  const r = el.getBoundingClientRect();
  const dentro = S.vista === 'carpeta';
  menu(r.left, r.bottom + 8, [
    {ic:'ti-cloud-upload', txt:'Subir archivos', a:'n-subir'},
    {ic:'ti-camera', txt:'Tomar foto', a:'n-camara'},
    '-',
    {ic:'ti-folder-plus', txt:dentro ? nombreNueva(S.fid) : 'Nueva carpeta', a:'n-carpeta'},
  ], dentro ? `En ${C(S.fid).nombre}` : '');
  const m = $('.ctx'); if (m && r.bottom + 8 + m.offsetHeight > innerHeight) m.style.top = Math.max(8, r.top - m.offsetHeight - 8) + 'px';
}
function menuCarpeta(id, x, y){
  const c = C(id);
  const items = [{ic:'ti-folder-open', txt:'Abrir', a:'m-abrir', v:id}, {ic:'ti-cloud-upload', txt:'Subir aquí', a:'m-subir', v:id}];
  if (c.clase !== 'area') items.push('-', {ic:'ti-pencil', txt:'Renombrar', a:'m-renombrar', v:id}, {ic:'ti-folder-share', txt:'Mover', a:'m-mover', v:id});
  items.push({ic:'ti-share-2', txt:'Compartir', a:'m-compartir', v:id});
  if (c.clase !== 'area') items.push('-', {ic:'ti-trash', txt:'Borrar', a:'m-borrar', v:id, peligro:true});
  menu(x, y, items, c.nombre);
}
function menuArchivo(id, x, y){
  const a = porId(id);
  menu(x, y, [{ic:'ti-eye', txt:'Ver', a:'a-ver', v:id}, {ic:'ti-download', txt:'Descargar', a:'descargar'}, {ic:'ti-folder-share', txt:'Mover', a:'a-mover', v:id},
    {ic:'ti-share-2', txt:'Compartir', a:'a-compartir', v:id}, {ic:a.fav ? 'ti-star-off' : 'ti-star', txt:a.fav ? 'Quitar favorito' : 'Favorito', a:'a-fav', v:id},
    '-', {ic:'ti-trash', txt:'Borrar', a:'a-borrar', v:id, peligro:true}], a.nombre);
}
function cerrarCapas(){ $('#capa').innerHTML = ''; }
function cerrarSide(){ $('#side').classList.remove('abierto'); if (!S.abierto) $('#velo').classList.remove('on'); }
function cerrarEsp(){ $('#esp-menu').hidden = true; $('[data-a="espacios"]').setAttribute('aria-expanded', 'false'); }
const NOTIF = () => `<h4>Avisos</h4>
  <a href="#carpeta/${DEF_CARP()}" data-a="cerrar-notif">${persona('renzo')}<div><p>Renzo subió 6 fotos</p><small>Clase de Cocina Peruana · 12 min</small></div></a>
  <a href="#archivo/${porNombre('Itinerario · Cooking class · EN.pdf').id}" data-a="cerrar-notif">${persona('rosa')}<div><p>Rosa actualizó un itinerario</p><small>Cooking class · EN · 35 min</small></div></a>
  <a href="#carpeta/${idDe('Night Street Food Tour')}" data-a="cerrar-notif">${persona('camila')}<div><p>Camila subió un video</p><small>Night Street Food Tour · 50 min</small></div></a>
  <a href="#almacenamiento" data-a="cerrar-notif"><span class="ico"><i class="ti ti-shield-check"></i></span><div><p>Copia segura lista</p><small>Hoy 02:30 · Backblaze B2</small></div></a>`;

const ACC = {
  espacios: (el, e) => { e.stopPropagation(); const m = $('#esp-menu'); m.hidden = !m.hidden; el.setAttribute('aria-expanded', String(!m.hidden)); },
  'ir-getup': () => { location.href = `${GETUP}#${pantallaActual()}`; },
  'cerrar-esp': () => cerrarEsp(),
  nuevo: el => menuNuevo(el),
  'n-subir': () => { cerrarMenu(); S.vista === 'carpeta' ? pedirArchivos(S.fid) : elegirDestino({modo:'subir'}); },
  'n-camara': () => { cerrarMenu(); S.vista === 'carpeta' ? pedirArchivos(S.fid, true) : elegirDestino({modo:'camara'}); },
  'n-carpeta': () => { cerrarMenu(); S.vista === 'carpeta' ? nuevaAqui() : elegirDestino({modo:'carpeta'}); },
  'subir-aqui': () => pedirArchivos(S.fid),
  'nueva-carpeta': () => nuevaAqui(),
  buscar: () => abrirBuscar(),
  limo: () => { cerrarSide(); $('#bib').classList.contains('abierto') ? cerrarLimo() : abrirLimo(); pintarNav(); },
  'limo-preg': () => { abrirLimo(); preguntar(SUG[0]); },
  'l-cerrar': () => { cerrarLimo(); pintarNav(); },
  'l-nuevo': () => { if (L.ocupado) return; L.msgs = []; pintarLimo(); },
  'l-sug': el => preguntar(SUG[+el.dataset.i]),
  'l-enviar': () => { const t = $('#limo-in'); if (t.value.trim()) preguntar(t.value); },
  'l-ir': el => {
    const celular = matchMedia('(max-width: 767px)').matches;
    if (el.dataset.c){ ir(el.dataset.c); if (celular) cerrarLimo(); }
    else { const a = porId(+el.dataset.f); if (!(S.vista === 'carpeta' && S.fid === a.carpeta)) ir(a.carpeta); cerrarLimo(); S.lista = archivosDe(a.carpeta).map(x => x.id); abrir(a.id); }
  },
  'b-limo': () => { const q = B.q; cerrarCapas(); abrirLimo(); preguntar(q); },
  menu: () => { $('#side').classList.add('abierto'); $('#velo').classList.add('on'); },
  notif: () => { const n = $('#notif'); n.innerHTML = NOTIF(); n.hidden = !n.hidden; $('#punto').style.display = 'none'; },
  'cerrar-notif': () => { $('#notif').hidden = true; },
  'cerrar-todo': () => { cerrarDrawer(); cerrarSide(); },
  fondo: (el, e) => { if (e.target === el) cerrarCapas(); },
  'cerrar-capa': () => cerrarCapas(),
  'cerrar-subidas': () => { $('#subidas').hidden = true; },
  sel: el => alternarSel(+el.closest('[data-id]').dataset.id),
  fav: el => {
    const a = porId(+el.closest('[data-id]').dataset.id); a.fav = !a.fav;
    el.classList.toggle('on', a.fav); el.querySelector('.ti').className = `ti ti-star${a.fav ? '-filled' : ''}`;
    if (S.vista === 'favoritos' && !a.fav) render(false); else pintarNav();
    aviso(a.fav ? 'En favoritos' : 'Fuera de favoritos', a.fav ? 'ti-star-filled' : 'ti-star');
  },
  tipo: el => { S.tipo = el.dataset.v; repintarSecc(true); },
  modo: el => { S.modo = el.dataset.v; repintarSecc(true); },
  'limpiar-filtro': () => { S.filtro = ''; const f = $('#filtro'); f.value = ''; f.focus(); $('[data-a="limpiar-filtro"]').hidden = true; repintarSecc(); },
  'f-menu': (el, e) => { e.stopPropagation(); const r = el.getBoundingClientRect(); menuCarpeta(el.closest('[data-fid]').dataset.fid, r.left - 170, r.bottom + 6); },
  'f-menu-cab': el => { const r = el.getBoundingClientRect(); menuCarpeta(S.fid, r.right - 230, r.bottom + 8); },
  'm-abrir': el => { cerrarMenu(); ir(el.dataset.v); },
  'm-subir': el => { cerrarMenu(); pedirArchivos(el.dataset.v); },
  'm-renombrar': el => { cerrarMenu(); const id = el.dataset.v; if (id === S.fid && S.vista === 'carpeta') S.editCab = true; else S.editando = id; render(false); },
  'm-mover': el => { cerrarMenu(); const c = C(el.dataset.v); elegirDestino({modo:'mover', carga:{tipo:'carp', id:c.id}, actual:areaDe(c.id)}); },
  'm-compartir': el => { cerrarMenu(); const c = C(el.dataset.v); if (c.clase !== 'area') c.comp = true; abrirCompartir(c.nombre); },
  'm-borrar': el => { cerrarMenu(); borrarCarpeta(el.dataset.v); },
  'a-ver': el => { cerrarMenu(); abrir(+el.dataset.v); },
  'a-mover': el => { cerrarMenu(); const a = porId(+el.dataset.v); elegirDestino({modo:'mover', carga:{tipo:'arch', ids:[a.id]}, actual:a.carpeta}); },
  'a-compartir': el => { cerrarMenu(); const a = porId(+el.dataset.v); a.comp = true; abrirCompartir(a.nombre); },
  'a-fav': el => { cerrarMenu(); const a = porId(+el.dataset.v); a.fav = !a.fav; render(false); aviso(a.fav ? 'En favoritos' : 'Fuera de favoritos', 'ti-star'); },
  'a-borrar': el => { cerrarMenu(); borrarArchivos([+el.dataset.v]); },
  'web-carpeta': el => { const c = C(S.fid); c.web = !c.web; el.classList.toggle('on', c.web); el.setAttribute('aria-checked', c.web); aviso(c.web ? 'Tour visible en la web' : 'Tour fuera de la web', 'ti-world'); },
  cerrar: () => cerrarDrawer(),
  ant: () => moverDrawer(-1),
  sig: () => moverDrawer(1),
  ver: el => { S.abierto = +el.dataset.v; pintarDrawer(); },
  reproducir: el => { const p = $('#prev'); const on = p.classList.toggle('reproduce'); el.innerHTML = `<i class="ti ti-player-${on ? 'pause' : 'play'}-filled"></i>`; },
  web: el => { const a = porId(S.abierto); a.web = !a.web; el.classList.toggle('on', a.web); el.setAttribute('aria-checked', a.web); aviso(a.web ? 'Publicada en la web' : 'Quitada de la web', 'ti-world'); if (S.vista === 'carpeta') repintarSecc(); },
  sw: el => { const on = !el.classList.contains('on'); el.classList.toggle('on', on); el.setAttribute('aria-checked', on); },
  umbral: el => { $$('[data-a="umbral"]').forEach(b => b.classList.toggle('on', b === el)); aviso(`Te avisamos al pasar ${el.textContent}`, 'ti-bell'); },
  ampliar: () => $('#ampliar')?.scrollIntoView({behavior:'smooth', block:'center'}),
  'invitar-p': () => aviso('Escribe el correo de la persona', 'ti-user-plus'),
  reenviar: () => aviso('Invitación reenviada a Andrea', 'ti-send'),
  renombrar: () => {
    const a = porId(S.abierto), box = $('#dr-nombre');
    box.innerHTML = `<input id="nuevo-nombre" value="${esc(a.nombre)}" aria-label="Nombre"><button class="ic" data-a="guardar-nombre" aria-label="Guardar"><i class="ti ti-check"></i></button>`;
    const inp = $('#nuevo-nombre'); inp.focus(); inp.setSelectionRange(0, a.nombre.lastIndexOf('.') > 0 ? a.nombre.lastIndexOf('.') : a.nombre.length);
    inp.onkeydown = e => { if (e.key === 'Enter') ACC['guardar-nombre'](); if (e.key === 'Escape'){ e.stopPropagation(); pintarDrawer(); } };
  },
  'guardar-nombre': () => { const a = porId(S.abierto), v = $('#nuevo-nombre').value.trim(); if (v && v !== a.nombre){ a.nombre = v; aviso('Nombre guardado', 'ti-pencil'); render(false); } pintarDrawer(); },
  tag: el => {
    el.outerHTML = `<input id="nueva-tag" placeholder="etiqueta" aria-label="Nueva etiqueta">`;
    const inp = $('#nueva-tag'); inp.focus();
    const ok = () => { inp.onblur = null; const v = inp.value.trim(); if (v) porId(S.abierto).tags.push(v.toLowerCase()); pintarDrawer(); };
    inp.onkeydown = e => { if (e.key === 'Enter') ok(); if (e.key === 'Escape'){ e.stopPropagation(); inp.onblur = null; pintarDrawer(); } };
    inp.onblur = ok;
  },
  'restaurar-v': () => aviso('Versión restaurada', 'ti-history'),
  descargar: () => { cerrarMenu(); aviso('Descarga lista', 'ti-circle-check-filled'); },
  'mover-arch': () => { const a = porId(S.abierto); elegirDestino({modo:'mover', carga:{tipo:'arch', ids:[a.id]}, actual:a.carpeta}); },
  compartir: () => { const a = porId(S.abierto); a.comp = true; abrirCompartir(a.nombre); },
  'compartir-carpeta': () => { const c = C(S.fid); if (c.clase !== 'area') c.comp = true; abrirCompartir(c.nombre); },
  copiar: () => { try { navigator.clipboard.writeText('https://drive.tasteperutours.com/f/8Kx2mQ'); } catch (e) {} aviso('Enlace copiado', 'ti-link'); },
  invitar: el => { const inp = el.previousElementSibling; if (!inp.value.trim()){ inp.focus(); return; } aviso('Invitación enviada', 'ti-mail'); inp.value = ''; },
  'fav-d': el => { const a = porId(S.abierto); a.fav = !a.fav; el.classList.toggle('on', a.fav); el.querySelector('.ti').className = `ti ti-star${a.fav ? '-filled' : ''}`; aviso(a.fav ? 'En favoritos' : 'Fuera de favoritos', 'ti-star'); render(false); },
  borrar: () => borrarArchivos([S.abierto]),
  restaurar: el => { if (el.dataset.t === 'c') C(el.dataset.v).borrado = false; else porId(+el.dataset.v).borrado = false; render(false); aviso('Restaurado', 'ti-restore'); },
  eliminar: el => {
    if (el.dataset.t === 'c'){ const ids = [el.dataset.v, ...desc(el.dataset.v)]; for (let i = ARCH.length - 1; i >= 0; i--) if (ids.includes(ARCH[i].carpeta)) ARCH.splice(i, 1); ids.forEach(id => delete CARP[id]); }
    else ARCH.splice(ARCH.findIndex(a => a.id === +el.dataset.v), 1);
    render(false); aviso('Eliminado', 'ti-trash-x');
  },
  vaciar: () => {
    Object.values(CARP).filter(c => c.borrado).forEach(c => { if (!CARP[c.id]) return; const ids = [c.id, ...desc(c.id)]; for (let i = ARCH.length - 1; i >= 0; i--) if (ids.includes(ARCH[i].carpeta)) ARCH.splice(i, 1); ids.forEach(id => delete CARP[id]); });
    for (let i = ARCH.length - 1; i >= 0; i--) if (ARCH[i].borrado) ARCH.splice(i, 1);
    render(false); aviso('Papelera vacía', 'ti-trash-x');
  },
  's-descargar': () => aviso(`${S.sel.size} en un .zip`, 'ti-file-zip'),
  's-compartir': () => { S.sel.forEach(id => porId(id).comp = true); abrirCompartir(`${S.sel.size} archivos`); },
  's-borrar': () => borrarArchivos([...S.sel]),
  's-limpiar': () => { S.sel.clear(); pintarSel(); },
  's-mover': () => elegirDestino({modo:'mover', carga:{tipo:'arch', ids:[...S.sel]}}),
  'b-area': el => { B.area = B.area === el.dataset.v ? null : el.dataset.v; B.act = 0; pintarBuscar(); $('#q').focus(); },
  'b-tipo': el => { B.tipo = B.tipo === el.dataset.v ? null : el.dataset.v; B.act = 0; pintarBuscar(); $('#q').focus(); },
  'b-abrir': el => abrirResultado(B.res[+el.dataset.i]),
  'pk-entrar': el => { PK.actual = el.dataset.v || null; PK.nueva = false; pintarPicker(); },
  'pk-nueva': () => { PK.nueva = true; pintarPicker(); },
  'pk-ok': () => {
    const d = PK.actual; cerrarCapas();
    if (PK.modo === 'subir') pedirArchivos(d);
    else if (PK.modo === 'camara') pedirArchivos(d, true);
    else if (PK.modo === 'carpeta'){ ir(d); nuevaAqui(); }
    else if (PK.modo === 'mover') moverA(PK.carga, d);
  },
};

/* ============================================================
   Eventos
   ============================================================ */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-a]');
  if ($('#menu').innerHTML && !e.target.closest('.ctx') && !(t && ['nuevo','f-menu','f-menu-cab'].includes(t.dataset.a))) cerrarMenu();
  if (!e.target.closest('#esp-menu,[data-a="espacios"]')) cerrarEsp();
  if (t && ACC[t.dataset.a]){
    if (t.dataset.a === 'fondo' && e.target !== t){ /* clic dentro de la caja */ }
    else { ACC[t.dataset.a](t, e); if (t.tagName !== 'A') return; }
  }
  const n = $('#notif'); if (!n.hidden && !e.target.closest('#notif,.campana')) n.hidden = true;
  if (t) return;
  if (e.target.closest('input,textarea')) return;
  const fold = e.target.closest('#vista [data-fid]');
  if (fold){ if (S.editando !== fold.dataset.fid) ir(fold.dataset.fid); return; }
  const card = e.target.closest('#vista [data-id]');
  if (card){ S.sel.size ? alternarSel(+card.dataset.id) : abrir(+card.dataset.id); }
});
document.addEventListener('contextmenu', e => {
  const fold = e.target.closest('#vista [data-fid]'), card = e.target.closest('#vista [data-id]');
  if (!fold && !card) return;
  e.preventDefault();
  fold ? menuCarpeta(fold.dataset.fid, e.clientX, e.clientY) : menuArchivo(+card.dataset.id, e.clientX, e.clientY);
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); abrirBuscar(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j'){ e.preventDefault(); ACC.limo(); return; }
  const escribiendo = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (e.key === '/' && !escribiendo){ e.preventDefault(); abrirBuscar(); return; }
  if (e.key === 'Escape'){
    if (!$('#esp-menu').hidden){ cerrarEsp(); return; }
    if ($('#menu').innerHTML){ cerrarMenu(); return; }
    if ($('#capa').innerHTML){ cerrarCapas(); return; }
    if (!$('#notif').hidden){ $('#notif').hidden = true; return; }
    if (S.abierto){ cerrarDrawer(); return; }
    if ($('#bib').classList.contains('abierto')){ cerrarLimo(); pintarNav(); return; }
    if ($('#side').classList.contains('abierto')){ cerrarSide(); return; }
    if (S.sel.size){ S.sel.clear(); pintarSel(); }
  }
  if (escribiendo || $('#capa').innerHTML || $('#menu').innerHTML) return;
  if (S.abierto){ if (e.key === 'ArrowRight') moverDrawer(1); if (e.key === 'ArrowLeft') moverDrawer(-1); return; }
  if (e.key === 'Enter'){
    const el = document.activeElement;
    if (el?.matches?.('#vista [data-fid]')) ir(el.dataset.fid);
    else if (el?.matches?.('#vista [data-id]')) abrir(+el.dataset.id);
  }
});

pintarUso();
ruta();
