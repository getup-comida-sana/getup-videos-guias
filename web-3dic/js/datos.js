/* ============================================================
   Datos de la web. Lo que está en CMS_DEF lo edita el panel
   (ERP › Página web) y se guarda en localStorage: la web lo lee
   al cargar, así «lo que se cambia ahí se ve en la web».
   ============================================================ */
window.G = window.G || {};

/* ---------- Editable desde el CMS ---------- */
G.CMS_DEF = {
  /* Precio web por comida y por día (rama «P. WEB» del ERP).
     Con estos valores salen EXACTOS los precios de hoy en getup.com.pe:
     Almuerzo 35 · Almuerzo + Cena 56 · Completa 89 (Hiperproteica 40 · 65 · 102). */
  precios: {
    lowcarb:       { desayuno: 22, almuerzo: 35, cena: 21, snack: 11, bebida: 6 },
    mediterranea:  { desayuno: 22, almuerzo: 35, cena: 21, snack: 11, bebida: 6 },
    cetogenica:    { desayuno: 22, almuerzo: 35, cena: 21, snack: 11, bebida: 6 },
    hiperproteica: { desayuno: 24, almuerzo: 40, cena: 25, snack: 13, bebida: 6 }
  },
  paquetes: [
    { dias: 3,  regalo: 0, etiqueta: 'Prueba' },
    { dias: 10, regalo: 0, etiqueta: '2 semanas' },
    { dias: 20, regalo: 2, etiqueta: 'El más pedido' },
    { dias: 40, regalo: 4, etiqueta: '2 meses' },
    { dias: 60, regalo: 6, etiqueta: '3 meses' }
  ],
  portada: {
    aviso: 'Delivery gratis en 16 distritos de Lima',
    titulo: 'Come rico y saludable',
    titulo2: 'sin cocinar.',
    bajada: 'Planes armados por nutricionistas, cocinados el mismo día y en tu puerta de lunes a viernes. Tú eliges la línea, las comidas y los días.',
    cta: 'Arma tu plan',
    cta2: 'Haz el quiz con Mía',
    foto: 'recursos/fotos/foto-bolsa.png',
    color: 'verde',
    sticker: 'S/ 35|almuerzo|por día'
  },
  destacados: ['fitstart', 'almuerzo-cena', 'muscleup', 'officefit'],
  faq: [
    { p: '¿Cómo sé qué línea elegir?', r: 'Haz el quiz con Mía (2 minutos) o cuéntale tu objetivo en el chat: te recomienda línea, comidas y días. Si luego quieres cambiar de línea, el cambio es gratis; solo pagas la diferencia si la tarifa es mayor.', cat: 'Planes' },
    { p: '¿A qué hora llega mi comida?', r: 'De lunes a viernes, sin feriados, en dos turnos: de 6 a 9 am o de 9 am a 12 m. El motorizado sigue tus indicaciones: llamarte, tocar el timbre o dejarlo en recepción.', cat: 'Delivery' },
    { p: '¿La comida llega caliente?', r: 'Llega fría para conservarla mejor. Guárdala en la refrigeradora y caliéntala 2 a 3 minutos en el microondas al momento de comer.', cat: 'Comida' },
    { p: '¿Puedo decir qué alimentos no quiero?', r: 'Sí. Registras gratis hasta 3 alimentos que no deseas recibir y tus alergias; la cocina los verifica en cada plato y lo ves marcado en la app.', cat: 'Comida' },
    { p: '¿Me voy a llenar con la porción?', r: 'Cada porción está calculada para tu objetivo. Si sientes hambre, avísale a tu asesora o a Mía y ajustamos tus porciones.', cat: 'Comida' },
    { p: '¿Puedo suspender días?', r: 'Sí, desde la app migetup.com. Los días que suspendes se pasan al final de tu plan.', cat: 'App' },
    { p: '¿Cómo pago?', r: 'Con tarjeta por Mercado Pago, con Yape, Plin o transferencia (subes la constancia). Te enviamos boleta o factura electrónica a tu correo.', cat: 'Pagos' },
    { p: '¿Llegan a mi distrito?', r: 'Llegamos gratis a 11 distritos completos y a 5 más con algunas zonas con recargo. Escribe tu dirección o usa tu ubicación en «Cobertura» y lo sabes al instante.', cat: 'Delivery' }
  ],
  menuDestacado: 'lowcarb'
};

G.cargarCMS = function () {
  let guardado = {};
  try { guardado = JSON.parse(localStorage.getItem('getup-cms') || '{}'); } catch (e) {}
  const base = JSON.parse(JSON.stringify(G.CMS_DEF));
  G.CMS = Object.assign(base, guardado);
};
G.guardarCMS = function (obj) {
  localStorage.setItem('getup-cms', JSON.stringify(obj));
  G.cargarCMS();
};
G.restaurarCMS = function () { localStorage.removeItem('getup-cms'); G.cargarCMS(); };
G.cargarCMS();

/* ---------- Comidas ---------- */
G.COMIDAS = [
  { id: 'desayuno', nombre: 'Desayuno', ic: 'ti-coffee', color: 'amarillo', det: 'Para empezar con energía' },
  { id: 'almuerzo', nombre: 'Almuerzo', ic: 'ti-bowl', color: 'verde', det: 'Plato principal + merienda de tarde' },
  { id: 'cena', nombre: 'Cena', ic: 'ti-moon', color: 'azul', det: 'Ligera, lista para calentar' },
  { id: 'snack', nombre: 'Snack', ic: 'ti-apple', color: 'naranja', det: 'Media mañana: fruta, frutos secos, yogurt' },
  { id: 'bebida', nombre: 'Bebida extra', ic: 'ti-cup', color: 'azul', det: 'Jugo verde o infusión fría, sin azúcar' }
];

/* ---------- Líneas ---------- */
G.LINEAS = {
  lowcarb: {
    id: 'lowcarb', nombre: 'Low Carb', color: 'verde', ilu: 'mujer-bowl', kcal: '1,400',
    corto: 'Ligera y saciante, con menos harinas.',
    para: ['Quieres bajar de peso sin pasar hambre', 'Te cae pesado el arroz al mediodía', 'Buscas resultados con comida de verdad'],
    macros: { p: 30, c: 30, g: 40 },
    frase: 'Lo que necesitas para una tarde activa, sin la pesadez de las 3 pm.',
    fotos: ['low-bowl-palta-garbanzos', 'low-ensalada-kale', 'low-ensalada-cesar', 'low-ensalada-granada', 'low-ensalada-quinua-negra'],
    platos: ['Bowl de garbanzos, palta y huevo', 'Pollo al limón con ensalada de kale', 'César de pollo a la parrilla', 'Pescado al ajo con ensalada de granada', 'Quinua negra con verduras asadas'],
    faq: [['¿Low Carb es sin carbohidratos?', 'No. Tiene menos harinas y más verduras, legumbres y proteína; los carbohidratos vienen de fuentes enteras.'], ['¿Sirve si hago deporte?', 'Sí, para actividad moderada. Si entrenas fuerte 4 o más veces por semana, Mía te sugerirá Hiperproteica.']]
  },
  mediterranea: {
    id: 'mediterranea', nombre: 'Mediterránea', color: 'magenta', ilu: 'hombre-bowl', kcal: '1,500 – 1,800',
    corto: 'Variada y equilibrada, la más completa.',
    para: ['Quieres comer sano todos los días', 'Cuidas tu corazón y tu colesterol', 'Te gusta la variedad: pescado, granos, aceite de oliva'],
    macros: { p: 22, c: 48, g: 30 },
    frase: 'Comer bien sin restricciones extremas: la que más gente sostiene en el tiempo.',
    fotos: ['med-bowl-quinua', 'med-bowl-langostinos', 'med-ensalada-pasta', 'med-mesa-compartir', 'med-bowls-variados'],
    platos: ['Quinua con pollo al olivo', 'Bowl de langostinos y verduras', 'Fideos integrales con pesto de albahaca', 'Arroz integral con cerdo al horno', 'Pescado con garbanzos y tomate'],
    faq: [['¿Hay versión para mantener mi peso?', 'Sí: porción de mantenimiento (1,800 kcal) o de adelgazamiento (1,500 kcal). Mía la elige con tu objetivo.'], ['¿Tiene postres?', 'Algunas meriendas, como el brownie de palta y cacao, sin azúcar añadida.']]
  },
  cetogenica: {
    id: 'cetogenica', nombre: 'Cetogénica', color: 'amarillo', ilu: 'mujer-bowl-manzana', kcal: '1,500',
    corto: 'Muy baja en carbohidratos, alta en grasas buenas.',
    para: ['Ya conoces la alimentación keto', 'Quieres ordenar tus antojos de dulce', 'Prefieres huevos, palta, pescados y carnes'],
    macros: { p: 25, c: 7, g: 68 },
    frase: 'Grasas buenas como palta, aceite de oliva y frutos secos en cada comida.',
    fotos: ['keto-salmon-plancha', 'keto-bowl-palta', 'keto-huevos-palta', 'keto-albondigas', 'keto-salmon-caldo'],
    platos: ['Salmón a la plancha con espinacas', 'Bowl de palta, semillas y queso', 'Huevos con palta y tocino de pavo', 'Albóndigas de res en salsa de tomate', 'Pescado en caldo de verduras'],
    faq: [['¿Es para todos?', 'No. Si tienes una condición médica, consulta antes con tu médico; Mía te lo preguntará.'], ['¿Cuántos carbohidratos tiene?', 'Alrededor de 7 % de las calorías del día, sobre todo de verduras.']]
  },
  hiperproteica: {
    id: 'hiperproteica', nombre: 'Hiperproteica', color: 'azul', ilu: 'hombre-fuerza', kcal: '2,200',
    corto: 'Más proteína para ganar músculo y recuperarte.',
    para: ['Entrenas fuerza 3 o más veces por semana', 'Quieres ganar masa muscular', 'Necesitas recuperarte mejor después de entrenar'],
    macros: { p: 38, c: 37, g: 25 },
    frase: 'Hasta 45 g de proteína por plato, pesada en cocina gramo a gramo.',
    fotos: ['hiper-pechuga-parrilla', 'hiper-bowl-salmon', 'hiper-pollo-curry', 'hiper-brochetas', 'hiper-pollo-verduras'],
    platos: ['Pechuga a la parrilla con camote', 'Bowl de salmón, arroz y edamame', 'Pollo al curry con arroz integral', 'Brochetas de res con quinua', 'Pollo salteado con verduras y fideos'],
    faq: [['¿Cuánta proteína trae al día?', 'Entre 150 y 190 g según tu porción, repartida en tus comidas.'], ['¿Por qué cuesta un poco más?', 'Lleva más proteína por plato; por eso su precio web es distinto.']]
  }
};
G.ORDEN_LINEAS = ['lowcarb', 'mediterranea', 'cetogenica', 'hiperproteica'];

/* ---------- Planes (programas y por comidas) ---------- */
G.PLANES = {
  'almuerzo': { id: 'almuerzo', nombre: 'Almuerzos', tipo: 'comidas', comidas: ['almuerzo'], dias: 20, linea: 'mediterranea', foto: 'recursos/fotos/web/plato-65.jpg', bajada: 'Plato principal, merienda de tarde y bebida. Llega con energía hasta la cena.', para: 'Para tu día en la oficina o en casa' },
  'almuerzo-cena': { id: 'almuerzo-cena', nombre: 'Almuerzos y cenas', tipo: 'comidas', comidas: ['almuerzo', 'cena'], dias: 20, linea: 'lowcarb', foto: 'recursos/fotos/web/plato-57.jpg', bajada: 'Tus dos comidas principales resueltas, en una sola entrega.', para: 'El más pedido' },
  'completa': { id: 'completa', nombre: 'Alimentación completa', tipo: 'comidas', comidas: ['desayuno', 'almuerzo', 'cena', 'snack'], dias: 20, linea: 'mediterranea', foto: 'recursos/fotos/web/plato-69.jpg', bajada: 'Desayuno, snack, almuerzo y cena. Todo el día, sin pensar.', para: 'Para no pensar en nada' },
  'fitstart': { id: 'fitstart', nombre: 'Fit Start', tipo: 'objetivo', comidas: ['almuerzo', 'cena'], dias: 15, regalo: 1, linea: 'lowcarb', foto: 'recursos/fotos/web/plato-55.jpg', bajada: 'Tu primer paso: 15 días para tomar el ritmo, con 1 día de regalo.', para: 'Empezar a comer mejor' },
  'reset15': { id: 'reset15', nombre: 'Reset +15', tipo: 'objetivo', comidas: ['almuerzo', 'cena'], dias: 35, regalo: 4, linea: 'lowcarb', foto: 'recursos/fotos/web/plato-63.jpg', bajada: 'Un cambio grande y sostenido: 35 días con seguimiento y 4 de regalo.', para: 'Metas grandes' },
  'muscleup': { id: 'muscleup', nombre: 'Muscle Up', tipo: 'objetivo', comidas: ['almuerzo', 'cena'], dias: 20, linea: 'hiperproteica', foto: 'recursos/fotos/web/plato-72.jpg', bajada: 'Hiperproteica para ganar músculo y recuperarte mejor.', para: 'Ganar masa muscular' },
  'officefit': { id: 'officefit', nombre: 'Office Fit', tipo: 'objetivo', comidas: ['almuerzo'], dias: 20, linea: 'mediterranea', foto: 'recursos/fotos/web/plato-66.jpg', bajada: 'Almuerzo y bebida en tu oficina antes del mediodía.', para: 'Almuerzos en la ofi' }
};

/* ---------- Zonas de reparto (mapa estilizado) ---------- */
/* tipo: gratis · recargo (S/ 4 por día) · extra (S/ 7 por día) · fuera */
G.ZONAS_TIPO = {
  gratis: { nombre: 'Delivery gratis', recargo: 0, relleno: '#E7F4E3', borde: '#6CBB60', turnos: ['6 – 9 am', '9 am – 12 m'] },
  recargo: { nombre: 'Algunas zonas con recargo', recargo: 4, relleno: '#FAF4D3', borde: '#C9B21A', turnos: ['6 – 9 am', '9 am – 12 m'] },
  extra: { nombre: 'Con recargo', recargo: 7, relleno: '#FDEBDD', borde: '#F39352', turnos: ['9 am – 12 m'] },
  fuera: { nombre: 'Aún no llegamos', recargo: null, relleno: '#F1EADD', borde: '#C9BCA9', turnos: [] }
};
G.DISTRITOS = [
  ['Los Olivos', 2, 0, 'extra'], ['Independencia', 3, 0, 'extra'], ['Comas', 4, 0, 'fuera'],
  ['Callao', 0, 1, 'extra'], ['SMP', 2, 1, 'extra'], ['Rímac', 3, 1, 'fuera'], ['SJL', 4, 1, 'fuera'],
  ['San Miguel', 0, 2, 'gratis'], ['Pueblo Libre', 1, 2, 'gratis'], ['Breña', 2, 2, 'gratis'], ['Cercado', 3, 2, 'recargo'], ['El Agustino', 4, 2, 'fuera'], ['Santa Anita', 5, 2, 'extra'],
  ['Magdalena', 0, 3, 'gratis'], ['Jesús María', 1, 3, 'gratis'], ['Lince', 2, 3, 'gratis'], ['La Victoria', 3, 3, 'recargo'], ['San Luis', 4, 3, 'recargo'], ['Ate', 5, 3, 'recargo'],
  ['San Isidro', 1, 4, 'gratis'], ['San Borja', 2, 4, 'gratis'], ['Surco', 3, 4, 'recargo'], ['La Molina', 4, 4, 'recargo'],
  ['Miraflores', 1, 5, 'gratis'], ['Surquillo', 2, 5, 'gratis'], ['Surco sur', 3, 5, 'recargo'],
  ['Barranco', 1, 6, 'gratis'], ['SJM', 2, 6, 'fuera'],
  ['Chorrillos', 1, 7, 'extra'], ['VES', 2, 7, 'fuera']
];
/* Direcciones de ejemplo para el buscador */
G.DIRECCIONES = {
  gratis: { texto: 'Av. José Larco 1301, Miraflores', distrito: 'Miraflores' },
  recargo: { texto: 'Av. Javier Prado Este 4600, La Molina', distrito: 'La Molina' },
  fuera: { texto: 'Av. Túpac Amaru 3500, Comas', distrito: 'Comas' }
};

/* ---------- Testimonios (de getup.com.pe) ---------- */
G.TESTIMONIOS = [
  { t: 'Increíble servicio', q: 'Me brindaron una precisa y excelente asesoría, al darme una dieta de acuerdo a mis gustos y necesidades. Muy recomendable.', a: 'Romina P.', f: 'nov 2025', c: 'verde' },
  { t: 'Deliciosa comida', q: 'Estoy impresionada con el sabor de sus productos. Además el servicio de entrega puntual, muy bueno.', a: 'Cristina L.', f: 'oct 2025', c: 'amarillo' },
  { t: 'Buenazo', q: 'La comida estuvo buenaza, felicita al chef.', a: 'Cliente getUP', f: '2025', c: 'azul' },
  { t: 'Me cambió el día', q: 'Ya no pienso qué almorzar. Llega temprano a la oficina y la merienda me salva la tarde.', a: 'Diego R.', f: 'ejemplo', c: 'naranja' }
];

/* ---------- Fechas ---------- */
G.HOY = new Date(2026, 11, 2); /* miércoles 2 de diciembre de 2026 */
G.FERIADOS = ['2026-12-08', '2026-12-25', '2027-01-01'];
G.DIAS_SEM = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
G.DIAS_SEM_L = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
G.MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
G.MESES_C = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
