/* ============================================================
   Base: estado del pedido, cálculos, piezas compartidas.
   ============================================================ */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  G.$ = $; G.$$ = $$;

  /* ---------- estado del pedido (precargado con el ejemplo de Andrea) ---------- */
  const DEMO = {
    objetivo: 'bajar', dia: 'oficina', faltan: ['almuerzo', 'cena'], gustos: ['Mariscos'], actividad: 'media',
    peso: 68, estatura: 162, pesoNo: false,
    linea: 'lowcarb', comidas: ['almuerzo', 'cena'], paquete: 20, semana: [1, 1, 1, 1, 1], inicio: '2026-12-07',
    direccion: 'Av. José Larco 1301, Miraflores', ref: 'Edificio Torre Larco, piso 8', distrito: 'Miraflores', cobertura: 'gratis', turno: '6 – 9 am', indic: 'Dejar en recepción',
    restric: ['Mariscos'], nota: '',
    nombre: 'Andrea Salazar', cel: '987 654 321', correo: 'andrea.salazar@gmail.com', doc: '71234567',
    comprobante: 'boleta', ruc: '', razon: '', metodo: 'tarjeta', cupon: ''
  };
  G.DEMO = DEMO;
  try { G.E = Object.assign({}, DEMO, JSON.parse(sessionStorage.getItem('getup-pedido') || '{}')); } catch (e) { G.E = Object.assign({}, DEMO); }
  G.guardarE = () => sessionStorage.setItem('getup-pedido', JSON.stringify(G.E));
  G.reiniciarE = () => { sessionStorage.removeItem('getup-pedido'); G.E = Object.assign({}, DEMO); };

  /* ---------- formato ---------- */
  G.soles = (n, dec) => 'S/ ' + Number(n).toLocaleString('es-PE', { minimumFractionDigits: dec ? 2 : 0, maximumFractionDigits: dec ? 2 : 0 });
  G.iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  G.deIso = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); };
  G.fechaLarga = s => { const d = typeof s === 'string' ? G.deIso(s) : s; return G.DIAS_SEM_L[d.getDay()] + ' ' + d.getDate() + ' de ' + G.MESES[d.getMonth()]; };
  G.fechaCorta = s => { const d = typeof s === 'string' ? G.deIso(s) : s; return G.DIAS_SEM[d.getDay()] + ' ' + d.getDate() + ' ' + G.MESES_C[d.getMonth()]; };
  G.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- precios (todo sale del PRECIO WEB del CMS) ---------- */
  G.precioDia = (linea, comidas) => comidas.reduce((s, c) => s + (G.CMS.precios[linea] ? G.CMS.precios[linea][c] || 0 : 0), 0);
  G.paq = d => G.CMS.paquetes.find(p => p.dias === d) || { dias: d, regalo: 0, etiqueta: '' };
  G.cotizar = (e = G.E) => {
    const dia = G.precioDia(e.linea, e.comidas);
    const p = G.paq(e.paquete);
    const regalo = e.regalo != null ? e.regalo : p.regalo;
    const entregas = e.paquete + regalo;
    const tz = G.ZONAS_TIPO[e.cobertura] || G.ZONAS_TIPO.gratis;
    const recargo = (tz.recargo || 0) * entregas;
    const subtotal = dia * e.paquete;
    return { dia, dias: e.paquete, regalo, entregas, subtotal, recargo, recargoDia: tz.recargo || 0, total: subtotal + recargo, fin: G.fechaFin(e.inicio, entregas, e.semana) };
  };
  G.desde = linea => G.precioDia(linea, ['almuerzo']);
  G.fechaFin = (inicio, n, semana = [1, 1, 1, 1, 1]) => {
    let d = G.deIso(inicio), c = 0, guard = 0;
    while (guard++ < 400) {
      const w = d.getDay();
      if (w >= 1 && w <= 5 && semana[w - 1] && !G.FERIADOS.includes(G.iso(d))) { c++; if (c === n) return d; }
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    }
    return d;
  };
  G.diasPlan = (inicio, n, semana = [1, 1, 1, 1, 1]) => {
    const out = []; let d = G.deIso(inicio), guard = 0;
    while (out.length < n && guard++ < 400) {
      const w = d.getDay();
      if (w >= 1 && w <= 5 && semana[w - 1] && !G.FERIADOS.includes(G.iso(d))) out.push(G.iso(d));
      d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
    }
    return out;
  };
  G.comidasTxt = cs => {
    const n = cs.map(c => (G.COMIDAS.find(x => x.id === c) || {}).nombre || c);
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' + ' + n[n.length - 1] : (n[0] || 'Sin comidas');
  };

  /* ---------- piezas ---------- */
  G.ilu = (img, color, alto, extra = '') =>
    `<div class="ilu ${extra}" style="height:${alto}"><span class="bloque b-${color}"></span><img src="recursos/ilus/${img}.png" alt=""></div>`;
  G.foto = (src, alt = '', extra = '', estilo = '') => `<div class="foto ${extra}" style="${estilo}"><img src="${src}" alt="${G.esc(alt)}"></div>`;
  G.fotoPlato = n => 'recursos/fotos/' + n + '.webp';
  G.anillo = (m, kcal, tam = 150) => {
    const r = 54, C = 2 * Math.PI * r; let off = 0;
    const seg = [['p', 'var(--magenta)'], ['c', 'var(--naranja)'], ['g', 'var(--amarillo)']].map(([k, col]) => {
      const len = C * m[k] / 100 - 3; const s = `<circle cx="65" cy="65" r="${r}" fill="none" stroke="${col}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${Math.max(len, 1)} ${C}" stroke-dashoffset="${-off}"/>`; off += C * m[k] / 100; return s;
    }).join('');
    return `<div class="anillo" style="width:${tam}px;height:${tam}px"><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="${r}" fill="none" stroke="var(--superficie)" stroke-width="16"/>${seg}</svg><div class="centro"><b>${kcal}</b><small>kcal al día</small></div></div>`;
  };
  G.leyendaMacros = m => `<ul class="leyenda"><li><span class="p c-prot"></span>Proteínas<b>${m.p} %</b></li><li><span class="p c-carb"></span>Carbohidratos<b>${m.c} %</b></li><li><span class="p c-gras"></span>Grasas<b>${m.g} %</b></li></ul>`;
  G.miaAv = (cls = 'av') => `<span class="${cls}"><img src="recursos/ilus/nutri.png" alt="Mía"></span>`;
  G.miaDice = (txt, titulo = 'Mía') => `<div class="mia-dice">${G.miaAv()}<div class="globo"><span class="t">${titulo}</span>${txt}</div></div>`;
  G.estrellas = (n = 5) => '<span class="estrellas">' + '<i class="ti ti-star-filled"></i>'.repeat(n) + '</span>';

  /* ---------- mapa estilizado de zonas ---------- */
  G.mapa = (opc = {}) => {
    const sel = opc.sel, W = 100, H = 58, X0 = 66, Y0 = 18;
    const tiles = G.DISTRITOS.map(([n, c, r, t]) => {
      const z = G.ZONAS_TIPO[t]; const x = X0 + c * W, y = Y0 + r * H;
      const esSel = sel && n === sel; const corto = G.CORTOS[n] || n; const largo = corto.length > 9;
      if (esSel) return `<g class="dist sel" data-d="${n}"><rect x="${x - 5}" y="${y - 5}" width="${W + 2}" height="${H + 2}" rx="18" fill="none" stroke="#E22084" stroke-width="3" opacity=".5"><animate attributeName="opacity" values=".6;.1;.6" dur="2s" repeatCount="indefinite"/></rect><rect x="${x}" y="${y}" width="${W - 8}" height="${H - 8}" rx="14" fill="#221E20"/><g transform="translate(${x + 16},${y + 26})"><path d="M0 9 C-8 0 -9 -4 -9 -7 a9 9 0 0 1 18 0 c0 3 -1 7 -9 16z" fill="#E22084"/><circle cy="-7" r="3.2" fill="#fff"/></g><text class="t-zona ${largo ? 'chico' : ''}" x="${x + (W - 8) / 2 + 9}" y="${y + (H - 8) / 2 + 4}" text-anchor="middle" style="fill:#fff">${corto}</text></g>`;
      return `<g class="dist" data-d="${n}"><rect x="${x}" y="${y}" width="${W - 8}" height="${H - 8}" rx="14" fill="${z.relleno}" stroke="${z.borde}" stroke-width="1.5" ${t === 'fuera' ? 'stroke-dasharray="5 4"' : ''}/><text class="t-zona ${largo ? 'chico' : ''}" x="${x + (W - 8) / 2}" y="${y + (H - 8) / 2 + 4}" text-anchor="middle">${corto}</text></g>`;
    }).join('');
    const pin = '';
    const mar = `<path d="M0 0 H58 V250 H158 V500 H0Z" fill="#E6EFF9"/>` +
      [70, 150, 330, 410].map(y => `<path d="M10 ${y} q8 -6 16 0 t16 0 t16 0" fill="none" stroke="#7AAADE" stroke-width="2" stroke-linecap="round" opacity=".7"/>`).join('') +
      `<text class="t-mar" transform="translate(34,300) rotate(-90)" text-anchor="middle">OCÉANO PACÍFICO</text>`;
    const cocina = `<g transform="translate(${X0 + 2 * W + 46},${Y0 + 3 * H + 52})"></g>`;
    const pinX = sel ? ((G.DISTRITOS.find(x => x[0] === sel) || [0, 2])[1] * W + X0 + 46) / 690 : .4;
    return `<div class="mapa-scroll" data-pin="${pinX}"><div class="mapa ${opc.cls || ''}"><svg viewBox="0 0 690 500" role="img" aria-label="Mapa de zonas de reparto de getUP en Lima">${mar}${tiles}${cocina}${pin}</svg></div></div><p class="mapa-nota"><i class="ti ti-arrows-horizontal"></i>Desliza para ver todo el mapa</p>`;
  };
  G.CORTOS = { 'Independencia': 'Independ.', 'Pueblo Libre': 'P. Libre', 'Santa Anita': 'Sta. Anita', 'El Agustino': 'Agustino' };
  G.centrarMapas = () => G.$$('.mapa-scroll').forEach(m => { const svg = m.querySelector('svg'); if (!svg) return; const x = parseFloat(m.dataset.pin) * svg.getBoundingClientRect().width; m.scrollLeft = Math.max(0, x - m.clientWidth / 2); });
  G.leyendaZonas = () => `<div class="ley-zonas">${['gratis', 'recargo', 'extra', 'fuera'].map(t => { const z = G.ZONAS_TIPO[t]; return `<span><i style="background:${z.relleno};border-color:${z.borde}"></i>${t === 'recargo' ? 'Recargo S/ 4 por día en algunas zonas' : t === 'extra' ? 'Recargo S/ 7 por día' : z.nombre}</span>`; }).join('')}</div>`;
  G.resultadoCob = (tipo, distrito) => {
    if (tipo === 'gratis') return `<div class="res-cob si"><span class="badge" style="background:var(--verde)"><i class="ti ti-check"></i></span><div><b>Sí llegamos · delivery gratis</b><p class="peq mt8">${distrito}. Turnos de lunes a viernes: <b>6 – 9 am</b> o <b>9 am – 12 m</b>.</p></div></div>`;
    if (tipo === 'recargo' || tipo === 'extra') { const z = G.ZONAS_TIPO[tipo]; return `<div class="res-cob rec"><span class="badge" style="background:var(--amarillo)"><i class="ti ti-motorbike"></i></span><div><b>Zona con recargo S/ ${z.recargo} por día</b><p class="peq mt8">${distrito}. Turno${z.turnos.length > 1 ? 's' : ''}: <b>${z.turnos.join('</b> o <b>')}</b>. El recargo ya va sumado en tu precio.</p></div></div>`; }
    return `<div class="res-cob no"><span class="badge" style="background:#fff"><i class="ti ti-map-pin-off"></i></span><div><b>Aún no llegamos a ${distrito}</b><p class="peq mt8">Déjanos tu correo y te avisamos apenas abramos tu zona. También puedes recogerlo en nuestra cocina con Rappi o Uber.</p><div class="fila mt16" style="flex-wrap:wrap"><input class="inp" style="flex:1;min-width:180px;min-height:46px" placeholder="tu@correo.com" aria-label="Correo"><button class="btn pri chico">Avísame</button></div></div><div class="solo-pc" style="width:120px;flex:none">${G.ilu('planta', 'naranja-t', '110px')}</div></div>`;
  };

  /* ---------- cabecera y pie ---------- */
  const NAV = [['#/planes', 'Planes'], ['#/linea/lowcarb', 'Líneas'], ['#/menu', 'Menú'], ['#/cobertura', 'Cobertura'], ['#/empresas', 'Empresas'], ['#/preguntas', 'Ayuda']];
  G.cabecera = ruta => `
    <div class="franja"><div class="wrap"><span><i class="ti ti-truck-delivery"></i>${G.esc(G.CMS.portada.aviso)}</span><span class="solo-pc"><i class="ti ti-clock"></i>Lunes a viernes · 6 am a 12 m</span><span class="solo-pc"><i class="ti ti-star-filled"></i>4.8 de 5 · más de 500 reseñas</span></div></div>
    <header class="cab" id="cab"><div class="wrap">
      <a class="logo" href="#/" aria-label="getUP inicio"><img src="recursos/logo/getup-negro.png" alt="getUP"></a>
      <nav class="nav">${NAV.map(([h, t]) => `<a href="${h}" class="${ruta.startsWith(h.split('/')[1]) && h.split('/')[1] ? 'on' : ''}">${t}</a>`).join('')}</nav>
      <div class="der">
        <a class="btn sec chico cuenta" href="https://migetup.com" target="_blank" rel="noopener"><i class="ti ti-user"></i>Mi cuenta</a>
        <a class="btn pri chico" href="#/arma/1"><span class="solo-pc">Arma tu plan</span><span class="solo-cel">Armar plan</span></a>
        <button class="ic hamb" aria-label="Menú" onclick="G.abrirMenu()"><i class="ti ti-menu-2" style="font-size:24px"></i></button>
      </div>
    </div></header>`;
  G.abrirMenu = () => {
    const m = document.createElement('div'); m.className = 'menu-cel'; m.id = 'menu-cel';
    m.innerHTML = `<div class="fila entre"><img src="recursos/logo/getup-negro.png" alt="getUP" style="height:34px"><button class="ic" aria-label="Cerrar" onclick="this.closest('.menu-cel').remove()"><i class="ti ti-x" style="font-size:24px"></i></button></div>
      <div class="col mt24">${[['#/planes', 'ti-layout-grid', 'Planes'], ['#/linea/lowcarb', 'ti-salad', 'Líneas'], ['#/menu', 'ti-bowl', 'Menú de la semana'], ['#/cobertura', 'ti-map-pin', 'Cobertura'], ['#/quiz/1', 'ti-sparkles', 'Quiz con Mía'], ['#/empresas', 'ti-building', 'Empresas y familias'], ['#/testimonios', 'ti-star', 'Testimonios'], ['#/preguntas', 'ti-help', 'Preguntas frecuentes'], ['#/blog', 'ti-news', 'Blog']].map(([h, i, t]) => `<a class="it" href="${h}" onclick="document.getElementById('menu-cel').remove()"><i class="ti ${i}"></i>${t}</a>`).join('')}</div>
      <div class="col gap10" style="margin-top:auto;padding-top:24px"><a class="btn pri ancho" href="#/arma/1" onclick="document.getElementById('menu-cel').remove()">Arma tu plan</a><a class="btn sec ancho" href="https://migetup.com" target="_blank"><i class="ti ti-user"></i>Mi cuenta · migetup.com</a></div>`;
    document.body.appendChild(m);
  };
  G.pie = () => `
    <footer class="pie"><div class="wrap">
      <div class="pie-cols">
        <div style="grid-column:1/-1" class="col gap16">
          <a class="logo" href="#/"><img src="recursos/logo/getup-blanco.png" alt="getUP"></a>
          <p style="color:rgba(255,255,255,.75);font-size:14px;max-width:320px">Comida saludable por suscripción en Lima desde 2009. Cocina propia, 600 recetas que rotan y entrega de lunes a viernes.</p>
          <div class="fila"><a class="ic" style="background:rgba(255,255,255,.1)" href="#" aria-label="Instagram"><i class="ti ti-brand-instagram"></i></a><a class="ic" style="background:rgba(255,255,255,.1)" href="#" aria-label="Facebook"><i class="ti ti-brand-facebook"></i></a><a class="ic" style="background:rgba(255,255,255,.1)" href="#" aria-label="TikTok"><i class="ti ti-brand-tiktok"></i></a><a class="ic" style="background:rgba(255,255,255,.1)" href="#" aria-label="WhatsApp"><i class="ti ti-brand-whatsapp"></i></a></div>
        </div>
        <div><h4>Planes</h4><a href="#/plan/fitstart">Fit Start</a><a href="#/plan/reset15">Reset +15</a><a href="#/plan/muscleup">Muscle Up</a><a href="#/plan/officefit">Office Fit</a><a href="#/planes">Por comidas</a></div>
        <div><h4>Líneas</h4>${G.ORDEN_LINEAS.map(l => `<a href="#/linea/${l}">${G.LINEAS[l].nombre}</a>`).join('')}<a href="#/menu">Menú de la semana</a></div>
        <div><h4>getUP</h4><a href="#/nosotros">Familia getUP</a><a href="#/testimonios">Testimonios</a><a href="#/nosotros">getUP en prensa</a><a href="#/blog">Blog de nutrición</a><a href="#/empresas">Empresas</a></div>
        <div><h4>Te ayudamos</h4><a href="#/preguntas">Preguntas frecuentes</a><a href="#/cobertura">Cobertura y delivery</a><a href="#/politicas/devolucion">Política de devolución</a><a href="#/politicas/privacidad">Privacidad</a><a href="#/politicas/terminos">Términos del servicio</a><a class="libro" href="#/reclamaciones"><i class="ti ti-book"></i>Libro de reclamaciones</a></div>
      </div>
      <div class="pie-base"><span>© 2026 GET UP DEL PERU S.R.L. · Lima, Perú</span><div class="pagos"><span><b class="logo-mp" style="padding:0 4px;font-size:11px">MP</b>Tarjetas</span><span><b class="logo-yape" style="padding:0 4px;font-size:11px">yape</b></span><span><b class="logo-plin" style="padding:0 4px;font-size:11px">plin</b></span><span><i class="ti ti-building-bank" style="font-size:15px"></i>Transferencia</span></div></div>
    </div></footer>`;

  /* ---------- Mía flotante (en todas las páginas) ---------- */
  G.flotantes = () => `<div class="flota" id="flota">
      <a class="wa" href="https://wa.me/51953000000" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="ti ti-brand-whatsapp"></i></a>
      <button class="mia-fab" onclick="G.abrirMia()" aria-label="Pregúntale a Mía"><span class="av"><img src="recursos/ilus/nutri.png" alt=""><span class="punto-vivo"></span></span><span class="tx"><small>Asistente getUP</small>Pregúntale a Mía</span></button>
    </div>`;

  /* Lo que Mía dice primero según la página (piensa en lo que estás haciendo) */
  G.miaContexto = ruta => {
    const e = G.E, c = G.cotizar();
    if (ruta.startsWith('linea/')) { const l = G.LINEAS[ruta.split('/')[1]] || G.LINEAS.lowcarb; return `Estás viendo <b>${l.nombre}</b>. ${l.corto} ¿Te cuento el menú de esta semana o te armo el plan con ella?`; }
    if (ruta.startsWith('arma')) return `Vas en tu plan <b>${G.LINEAS[e.linea].nombre} · ${G.comidasTxt(e.comidas)}</b> por <b>${G.soles(c.total)}</b>. Si dudas en algún paso, pregúntame aquí; lo que elijas lo guardo.`;
    if (ruta.startsWith('pago')) return `Tu pedido está listo: <b>${G.soles(c.total)}</b>. Si prefieres Yape, te paso el QR y valido tu constancia en minutos.`;
    if (ruta.startsWith('quiz')) return 'Estoy contigo en el quiz. Si una pregunta no te calza, escríbeme con tus palabras.';
    if (ruta.startsWith('cobertura')) return 'Pásame tu dirección o comparte tu ubicación y te digo si llegamos, en qué turno y si hay recargo.';
    if (ruta.startsWith('menu')) return 'Esta semana hay 5 platos por línea. ¿Quieres que te muestre los que no llevan mariscos o lactosa?';
    if (ruta.startsWith('plan/')) { const p = G.PLANES[ruta.split('/')[1]]; return p ? `<b>${p.nombre}</b> es ${p.para.toLowerCase()}. ¿Te digo cuánto sale con tus días y tu dirección?` : ''; }
    return 'Hola, soy <b>Mía</b>, la asistente de getUP. Te ayudo a elegir tu plan, veo si llegamos a tu dirección y te cotizo con el precio web. ¿Qué te gustaría lograr?';
  };
  G.abrirMia = () => {
    if ($('#mia-panel')) return;
    const ruta = (location.hash || '#/').slice(2);
    const p = document.createElement('div'); p.className = 'mia-panel'; p.id = 'mia-panel';
    p.innerHTML = `<div class="mia-cab"><span class="av"><img src="recursos/ilus/nutri.png" alt=""><span class="punto-vivo"></span></span><div style="flex:1"><b>Mía</b><small>Asistente de getUP · responde al instante</small></div><a class="ic" href="#/mia" title="Pantalla completa" style="color:#fff" onclick="G.cerrarMia()"><i class="ti ti-arrows-maximize"></i></a><button class="ic" style="color:#fff" aria-label="Cerrar" onclick="G.cerrarMia()"><i class="ti ti-x"></i></button></div>
      <div class="mia-cuerpo" id="mia-cuerpo">
        <div class="msg-fila">${G.miaAv()}<div class="msg mia">${G.miaContexto(ruta)}</div></div>
      </div>
      <div class="mia-pie"><div class="sugeridas">${['Recomiéndame un plan', '¿Llegan a mi casa?', 'Menú de esta semana', '¿Cuánto cuesta?', 'Soy alérgica al maní'].map(t => `<button class="chip" onclick="G.miaPregunta('${t}')">${t}</button>`).join('')}</div>
      <form class="escribe" onsubmit="event.preventDefault();G.miaPregunta(this.q.value);this.q.value=''"><input class="inp" name="q" placeholder="Escríbele a Mía…" aria-label="Mensaje para Mía"><button class="ic" type="button" aria-label="Nota de voz"><i class="ti ti-microphone"></i></button><button class="enviar" aria-label="Enviar"><i class="ti ti-send"></i></button></form></div>`;
    document.body.appendChild(p);
  };
  G.cerrarMia = () => { const p = $('#mia-panel'); if (p) p.remove(); };
  G.miaResponde = q => {
    const t = q.toLowerCase(), c = G.cotizar(), e = G.E;
    if (/recom|plan ideal|lograr|bajar|músculo|musculo/.test(t)) return { txt: 'Te hago 6 preguntas rápidas (objetivo, tu día, comidas, gustos, actividad y dirección) y te digo la línea y el plan que mejor te van, con su precio.', acc: [['#/quiz/1', 'Empezar el quiz'], ['#/mia', 'Seguir aquí conmigo']] };
    if (/llega|direcc|distrito|cobertura|ubica/.test(t)) return { txt: `Llegamos gratis a 11 distritos completos y con recargo a otros 12 (en algunos solo ciertas zonas). Si me compartes tu ubicación lo confirmo con el mapa y te digo el turno.`, acc: [['#/cobertura', 'Ver el mapa'], ['', 'Compartir mi ubicación']] };
    if (/menú|menu|plato|semana/.test(t)) return { txt: 'Esta semana en Low Carb: lunes bowl de garbanzos y palta (480 kcal), martes pollo al limón con kale, miércoles César de pollo… ¿Te mando las fotos?', acc: [['#/menu', 'Ver el menú con fotos']] };
    if (/cuánto|cuanto|precio|cuesta/.test(t)) return { txt: `Con precio web: almuerzo desde <b>${G.soles(G.desde('lowcarb'))}</b> al día. Tu armado actual (${G.LINEAS[e.linea].nombre}, ${G.comidasTxt(e.comidas)}, ${c.dias} días${c.regalo ? ' + ' + c.regalo + ' de regalo' : ''}) sale <b>${G.soles(c.total)}</b>.`, acc: [['#/arma/7', 'Ver mi resumen']] };
    if (/alerg|maní|mani|lactosa|gluten|marisco/.test(t)) return { txt: 'Anotado: <b>sin maní</b>. La cocina lo verifica en cada plato y en la app lo verás marcado como «Sin maní · verificado». Puedes registrar hasta 3 alimentos gratis.', acc: [['#/arma/6', 'Ver mis restricciones']] };
    if (/hora|turno|horario/.test(t)) return { txt: 'Entregamos de lunes a viernes en dos turnos: 6 – 9 am o 9 am – 12 m. Todo llega junto en un solo despacho.', acc: [] };
    if (/pag|yape|plin|tarjeta/.test(t)) return { txt: 'Puedes pagar con tarjeta por Mercado Pago, o con Yape, Plin o transferencia subiendo tu constancia. Te llega la boleta o factura al correo.', acc: [['#/pago', 'Ir a pagar']] };
    return { txt: 'Buena pregunta. Te respondo con calma en la conversación completa, donde también puedo cotizarte y llevarte al pago.', acc: [['#/mia', 'Abrir conversación completa']] };
  };
  G.miaPregunta = q => {
    if (!q || !q.trim()) return;
    const cu = $('#mia-cuerpo'); if (!cu) return;
    cu.insertAdjacentHTML('beforeend', `<div class="msg yo">${G.esc(q)}</div><div class="msg-fila" id="mia-pens">${G.miaAv()}<div class="msg mia pensando"><i></i><i></i><i></i></div></div>`);
    cu.scrollTop = cu.scrollHeight;
    setTimeout(() => {
      const r = G.miaResponde(q); const pn = $('#mia-pens'); if (pn) pn.remove();
      cu.insertAdjacentHTML('beforeend', `<div class="msg-fila">${G.miaAv()}<div class="msg mia">${r.txt}${r.acc.length ? `<div class="chips mt8">${r.acc.map(([h, t]) => `<a class="chip" href="${h || 'javascript:void(0)'}" onclick="G.cerrarMia()">${t}<i class="ti ti-arrow-right"></i></a>`).join('')}</div>` : ''}</div></div>`);
      cu.scrollTop = cu.scrollHeight;
    }, 700);
  };

  G.toast = (txt, ic = 'ti-circle-check') => {
    const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<i class="ti ${ic}"></i>${txt}`;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  };
})();
