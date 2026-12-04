/* ============================================================
   Flujo de compra: quiz → resultado → arma tu plan → pago → confirmación
   + cobertura y Mía (conversación completa)
   ============================================================ */
(function () {
  const P = G.P = G.P || {};
  const L = G.LINEAS;
  const E = () => G.E;
  const guardar = () => { G.guardarE(); G.render(); };
  G.set = (k, v) => { G.E[k] = v; guardar(); };
  G.toggle = (k, v, max) => { const a = G.E[k].slice(); const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else { if (max && a.length >= max) { G.toast('Hasta ' + max + ' gratis; el resto lo ve tu asesora', 'ti-info-circle'); return; } a.push(v); } if (k === 'comidas' || k === 'faltan') { const o = G.COMIDAS.map(c => c.id); a.sort((x, y) => o.indexOf(x) - o.indexOf(y)); } G.E[k] = a; guardar(); };

  /* ================= QUIZ ================= */
  const Q = [
    { k: 'objetivo', t: '¿Qué te gustaría lograr?', s: 'Elige lo que más te importa hoy. Lo puedes cambiar cuando quieras.', tipo: 'uno', ops: [
      ['bajar', 'Bajar de peso', 'Sin pasar hambre', 'corredora', 'naranja'], ['musculo', 'Ganar músculo', 'Entreno fuerza', 'hombre-fuerza', 'azul'], ['sano', 'Comer sano y con energía', 'Ordenar mis comidas', 'mujer-bowl', 'verde'], ['salud', 'Cuidar mi salud', 'Azúcar, colesterol, digestión', 'mujer-corazon', 'amarillo']],
      mia: { bajar: 'Buena meta. Lo hacemos con porciones calculadas y comida que te llene: nunca a punta de hambre.', musculo: 'Perfecto. Vas a necesitar más proteína repartida en el día; eso lo cuido yo.', sano: 'Me encanta. La idea es que no tengas que pensar qué comer.', salud: 'Anotado. Te voy a sugerir platos bajos en grasa saturada y azúcar.' } },
    { k: 'dia', t: '¿Cómo es tu día?', s: 'Así elijo el turno y el tipo de comida que mejor te calza.', tipo: 'uno', ops: [
      ['oficina', 'Trabajo en oficina', 'Salgo temprano', 'hombre-laptop', 'azul'], ['casa', 'Trabajo desde casa', 'Horario flexible', 'mujer-taza', 'amarillo'], ['calle', 'Paso el día en la calle', 'Como al paso', 'hombre-wrap', 'naranja'], ['temprano', 'Entreno temprano', 'Antes del trabajo', 'mujer-yoga', 'verde']],
      mia: { oficina: 'Entonces te conviene el turno de <b>6 a 9 am</b>: llega antes de que salgas. O de 9 a 12 directo a tu oficina.', casa: 'Te va bien el turno de <b>9 am a 12 m</b>: llega justo antes del almuerzo.', calle: 'Te sugiero platos que se comen fríos y la merienda de tarde para no improvisar.', temprano: 'Te pondré un desayuno con más proteína para después de entrenar.' } },
    { k: 'faltan', t: '¿Qué comidas quieres resolver?', s: 'Marca todas las que quieras. El almuerzo ya trae merienda de tarde y bebida.', tipo: 'varios', ops: G.COMIDAS.map(c => [c.id, c.nombre, c.det, c.ic, c.color]),
      mia: () => { const n = E().faltan.length; return n ? `${G.comidasTxt(E().faltan)}: ${n >= 2 ? 'con eso cubres la mayor parte de tu día.' : 'empezamos por ahí y sumas más cuando quieras.'}` : 'Marca al menos una comida.'; } },
    { k: 'gustos', t: '¿Hay algo que no comes?', s: 'Alergias o alimentos que no te gustan. Registras hasta 3 gratis.', tipo: 'chips', ops: ['Mariscos', 'Maní', 'Lactosa', 'Gluten', 'Cerdo', 'Pescado', 'Huevo', 'Picante', 'Champiñones'],
      mia: () => E().gustos.length ? `Anotado: <b>sin ${E().gustos.join(', sin ').toLowerCase()}</b>. La cocina lo verifica plato por plato y en la app lo verás como «Sin ${E().gustos[0].toLowerCase()} · verificado».` : 'Perfecto, comes de todo. Así tienes más variedad en el menú.' },
    { k: 'actividad', t: '¿Cuánto te mueves?', s: 'Cuenta caminatas, deporte o gimnasio.', tipo: 'uno', ops: [
      ['poca', 'Poco', 'Casi nada en la semana', 'mujer-taza', 'amarillo'], ['media', '1 a 2 veces', 'Por semana', 'corredora', 'verde'], ['alta', '3 a 4 veces', 'Por semana', 'mujer-shaker', 'naranja'], ['muy', '5 o más', 'Entreno casi diario', 'hombre-fuerza', 'azul']],
      mia: { poca: 'Sin problema. Ajusto tu porción para que no te sobre energía.', media: 'Con 1 a 2 entrenamientos por semana, tu porción va bien en unas <b>1,400 kcal</b>.', alta: 'Buen ritmo. Subo un poco la proteína para que te recuperes.', muy: 'Con ese ritmo te conviene más proteína. Te mostraré también Hiperproteica.' } },
    { k: 'peso', t: 'Si quieres, cuéntame tu peso y estatura', s: 'Es opcional. Me sirve para calcular tu porción y solo lo ve el equipo de nutrición.', tipo: 'peso',
      mia: () => E().pesoNo ? 'Sin problema. Uso una porción estándar y la ajustamos con tu asesora.' : `Gracias. Con ${E().peso} kg y ${(E().estatura / 100).toFixed(2)} m, calculo tu porción en unas <b>1,400 kcal</b> al día.` },
    { k: 'direccion', t: '¿Dónde lo recibes?', s: 'Casa u oficina. Te digo al instante si llegamos.', tipo: 'dir',
      mia: () => E().cobertura === 'gratis' ? `Llegamos a ${E().distrito} <b>sin recargo</b>. Te sugiero el turno de ${E().turno}.` : E().cobertura === 'fuera' ? `Aún no llegamos a ${E().distrito}. ¿Tienes otra dirección, como tu oficina?` : `Llegamos a ${E().distrito} con un recargo de <b>S/ ${G.ZONAS_TIPO[E().cobertura].recargo} por día</b>.` }
  ];
  G.Q = Q;

  const respCard = (k, multi, [id, t, s, img, col]) => {
    const on = multi ? E()[k].includes(id) : E()[k] === id;
    const fn = multi ? `G.toggle('${k}','${id}')` : `G.set('${k}','${id}')`;
    const visual = img.startsWith('ti-') ? `<span class="ic-gde b-${col}"><i class="ti ${img}"></i></span>` : G.ilu(img, col, '');
    return `<button class="resp ${img.startsWith('ti-') ? 'ic-only' : ''} ${on ? 'on' : ''}" onclick="${fn}" aria-pressed="${on}"><span class="marca">${on ? '<i class="ti ti-check"></i>' : ''}</span>${visual}<b>${t}</b><small>${s}</small></button>`;
  };
  G.bloqueDireccion = (compacto) => {
    const e = E();
    return `<div class="col gap10">
      <div class="inp-ic"><i class="ti ti-search"></i><input class="inp" id="dir-inp" value="${G.esc(e.direccion)}" aria-label="Dirección" onchange="G.buscarDir(this.value)"></div>
      <div class="fila" style="flex-wrap:wrap;gap:8px"><button class="btn sec chico" onclick="G.usarUbicacion(this)"><i class="ti ti-current-location"></i>Usar mi ubicación</button><span class="peq">Prueba:</span>${Object.entries(G.DIRECCIONES).map(([k, d]) => `<button class="chip" style="min-height:32px" onclick="G.elegirDir('${k}')">${d.distrito}</button>`).join('')}</div>
      ${G.resultadoCob(e.cobertura, e.distrito)}
      ${compacto ? '' : ''}
    </div>`;
  };
  G.elegirDir = k => { const d = G.DIRECCIONES[k]; Object.assign(G.E, { direccion: d.texto, distrito: d.distrito, cobertura: (G.DISTRITOS.find(x => x[0] === d.distrito) || [])[3] || 'fuera' }); if (G.E.cobertura === 'extra' || G.E.cobertura === 'recargo') G.E.turno = G.ZONAS_TIPO[G.E.cobertura].turnos[0]; guardar(); };
  G.buscarDir = v => { const d = G.DISTRITOS.find(x => v.toLowerCase().includes(x[0].toLowerCase())); Object.assign(G.E, { direccion: v, distrito: d ? d[0] : 'tu zona', cobertura: d ? d[3] : 'fuera' }); guardar(); };
  G.usarUbicacion = b => { b.innerHTML = '<i class="ti ti-loader-2"></i>Buscando…'; setTimeout(() => { Object.assign(G.E, { direccion: 'Calle Schell 343, Miraflores', distrito: 'Miraflores', cobertura: 'gratis' }); guardar(); G.toast('Ubicación encontrada: Miraflores', 'ti-current-location'); }, 900); };

  P.quiz = paso => {
    if (paso === 'resultado') return P.resultado();
    const n = Math.min(Math.max(parseInt(paso) || 1, 1), Q.length); const q = Q[n - 1]; const e = E();
    const miaTxt = typeof q.mia === 'function' ? q.mia() : q.mia[e[q.k]] || 'Elige una opción y te cuento qué significa para tu plan.';
    let cuerpo = '';
    if (q.tipo === 'uno' || q.tipo === 'varios') cuerpo = `<div class="resp-g ${q.ops.length === 5 ? 'tres' : ''}">${q.ops.map(o => respCard(q.k, q.tipo === 'varios', o)).join('')}</div>`;
    if (q.tipo === 'chips') cuerpo = `<div class="chips">${q.ops.map(o => `<button class="chip ${e.gustos.includes(o) ? 'on' : ''}" style="min-height:46px;font-size:14px;padding:0 18px" onclick="G.toggle('gustos','${o}',3)">${e.gustos.includes(o) ? '<i class="ti ti-check"></i>' : '<i class="ti ti-plus"></i>'}${o}</button>`).join('')}<button class="chip ${!e.gustos.length ? 'on' : ''}" style="min-height:46px;font-size:14px;padding:0 18px" onclick="G.set('gustos',[])"><i class="ti ti-mood-smile"></i>Como de todo</button></div>
      <div class="card crema fila gap16 mt24" style="padding:14px 16px"><span class="badge b-verde-t"><i class="ti ti-shield-check"></i></span><p class="peq" style="font-size:14px">¿Alergia severa? Márcala y tu asesora te llama para confirmar antes de tu primera entrega.</p></div>`;
    if (q.tipo === 'peso') cuerpo = `<div class="grid g2" style="gap:14px;${e.pesoNo ? 'opacity:.4;pointer-events:none' : ''}">
        ${[['peso', 'Peso', 'kg', 1], ['estatura', 'Estatura', 'cm', 1]].map(([k, t, u, st]) => `<div class="card col gap10" style="align-items:center;text-align:center"><span class="etq">${t}</span><div class="fila gap16"><button class="ic" style="border:1.5px solid var(--borde);background:#fff" onclick="G.set('${k}',G.E.${k}-${st})" aria-label="Menos"><i class="ti ti-minus"></i></button><span class="num" style="font-size:56px;line-height:1">${e[k]}</span><span class="num" style="font-size:20px;color:var(--texto-2)">${u}</span><button class="ic" style="border:1.5px solid var(--borde);background:#fff" onclick="G.set('${k}',G.E.${k}+${st})" aria-label="Más"><i class="ti ti-plus"></i></button></div></div>`).join('')}
      </div>
      <button class="opc cuadro mt16 ${e.pesoNo ? 'on' : ''}" style="max-width:360px" onclick="G.set('pesoNo',!G.E.pesoNo)"><span class="marca">${e.pesoNo ? '<i class="ti ti-check"></i>' : ''}</span><span><b>Prefiero no decirlo</b><br><span class="peq">Usamos una porción estándar</span></span></button>`;
    if (q.tipo === 'dir') cuerpo = `<div class="grid g2" style="gap:18px;align-items:start"><div class="col gap16">${G.bloqueDireccion()}
        ${e.cobertura !== 'fuera' ? `<div class="col gap10"><b style="font-size:13px">Turno de entrega</b><div class="chips">${G.ZONAS_TIPO[e.cobertura].turnos.map(t => `<button class="chip ${e.turno === t ? 'on' : ''}" style="min-height:44px" onclick="G.set('turno','${t}')"><i class="ti ti-clock"></i>${t}</button>`).join('')}</div></div>` : ''}</div>
        <div>${G.mapa({ sel: e.distrito })}<div class="mt8">${G.leyendaZonas()}</div></div></div>`;
    const sig = n < Q.length ? `#/quiz/${n + 1}` : '#/quiz/resultado';
    return `<section class="quiz"><div class="wrap">
      <div class="quiz-top"><a class="ic" href="${n > 1 ? '#/quiz/' + (n - 1) : '#/'}" aria-label="Atrás" style="background:#fff;box-shadow:var(--sombra-1)"><i class="ti ti-arrow-left"></i></a><div class="avance"><i style="width:${n / Q.length * 100}%"></i></div><span class="num" style="font-size:16px;white-space:nowrap">${n} de ${Q.length}</span></div>
      <div class="quiz-g">
        <aside class="lado col gap16">
          <div class="solo-pc">${G.ilu(['corredora', 'hombre-laptop', 'mujer-ok-mesa', 'mujer-bowl-recogido', 'corredora', 'mujer-taza', 'hombre-celular'][n - 1], ['magenta-t', 'azul-t', 'amarillo-t', 'verde-t', 'naranja-t', 'amarillo-t', 'verde-t'][n - 1], '230px')}</div>
          ${G.miaDice(miaTxt, 'Mía')}
          <p class="peq solo-pc"><i class="ti ti-lock" style="font-size:15px"></i> Tus respuestas solo sirven para recomendarte un plan.</p>
        </aside>
        <div class="col gap16">
          <div><span class="etq">Pregunta ${n}</span><h1 class="h-1 mt8">${q.t}</h1><p class="sub mt8">${q.s}</p></div>
          ${cuerpo}
        </div>
      </div>
    </div></section>
    <div class="quiz-nav"><div class="wrap">${n > 1 ? `<a class="btn sec" href="#/quiz/${n - 1}" aria-label="Atrás"><i class="ti ti-arrow-left"></i><span class="solo-pc">Atrás</span></a>` : ''}<a class="btn pri" href="${sig}">${n < Q.length ? 'Siguiente' : 'Ver mi plan ideal'}<i class="ti ti-arrow-right"></i></a></div></div>`;
  };

  /* ---------- recomendación ---------- */
  G.recomendar = () => {
    const e = E();
    let linea = { bajar: 'lowcarb', musculo: 'hiperproteica', sano: 'mediterranea', salud: 'mediterranea' }[e.objetivo] || 'mediterranea';
    if (e.actividad === 'muy' && e.objetivo !== 'bajar') linea = 'hiperproteica';
    const alt = linea === 'lowcarb' ? 'mediterranea' : linea === 'hiperproteica' ? 'lowcarb' : 'lowcarb';
    const comidas = e.faltan.length ? G.COMIDAS.map(c => c.id).filter(c => e.faltan.includes(c)) : ['almuerzo'];
    return { linea, alt, comidas, paquete: 20 };
  };
  P.resultado = () => {
    const e = E(), r = G.recomendar(), l = L[r.linea];
    const tmp = Object.assign({}, e, { linea: r.linea, comidas: r.comidas, paquete: r.paquete, regalo: null }); const c = G.cotizar(tmp);
    const porque = [
      [{ bajar: 'Quieres bajar de peso sin pasar hambre', musculo: 'Quieres ganar músculo', sano: 'Quieres comer sano y con energía', salud: 'Quieres cuidar tu salud' }[e.objetivo], `${l.nombre}: ${l.kcal} kcal y ${l.macros.p} % de proteína`, 'ti-target-arrow'],
      [{ oficina: 'Trabajas en oficina', casa: 'Trabajas desde casa', calle: 'Pasas el día en la calle', temprano: 'Entrenas temprano' }[e.dia], `Entrega de ${e.turno} en un solo despacho`, 'ti-clock'],
      [e.gustos.length ? 'No comes ' + e.gustos.join(', ').toLowerCase() : 'Comes de todo', e.gustos.length ? 'Verificado en cocina en cada plato' : 'Menú completo, más variedad', 'ti-shield-check'],
      [e.distrito, e.cobertura === 'gratis' ? 'Delivery gratis' : e.cobertura === 'fuera' ? 'Aún no llegamos: usa otra dirección' : 'Recargo de S/ ' + G.ZONAS_TIPO[e.cobertura].recargo + ' por día', 'ti-map-pin']
    ];
    return `<section class="sec" style="padding-top:20px;padding-bottom:40px;overflow:hidden"><div class="wrap">
      <div class="quiz-top"><a class="ic" href="#/quiz/7" aria-label="Atrás" style="background:#fff;box-shadow:var(--sombra-1)"><i class="ti ti-arrow-left"></i></a><div class="avance"><i style="width:100%"></i></div><span class="num" style="font-size:16px">Listo</span></div>
      ${G.miaDice(`Listo, ${e.nombre.split(' ')[0]}. Con lo que me contaste, esto es lo que te recomiendo y por qué.`, 'Mía · tu plan ideal')}
      <div class="grid g2 mt24" style="gap:20px;align-items:start">
        <div class="card" style="padding:0;overflow:hidden">
          <div style="padding:20px 20px 0" class="fila entre"><span class="sello neg"><i class="ti ti-sparkles" style="font-size:14px"></i>Recomendado para ti</span><span class="sello">${l.kcal} kcal</span></div>
          ${G.ilu(l.ilu, l.color, '260px', 'mt16')}
          <div style="padding:20px" class="col gap16">
            <div><span class="etq">Tu línea</span><h1 class="h-1" style="margin-top:4px">${l.nombre}</h1><p class="sub mt8">${G.comidasTxt(r.comidas)} · ${c.dias} días + ${c.regalo} de regalo</p></div>
            <div class="col gap10">${porque.map(([a, b, i]) => `<div class="fila gap16" style="align-items:flex-start"><span class="badge b-crema" style="width:40px;height:40px;border-radius:14px"><i class="ti ${i}" style="font-size:20px"></i></span><div><b style="font-size:14.5px">${a}</b><div class="peq">${b}</div></div></div>`).join('')}</div>
          </div>
        </div>
        <div class="col gap16">
          <div class="card negra">
            <span class="etq">Precio web</span>
            <div class="precio gde mt8"><span class="mon">S/</span><span class="val">${c.total.toLocaleString('es-PE')}</span></div>
            <p class="sub mt8">${G.soles(c.dia)} por día × ${c.dias} días · ${c.regalo} días de regalo · delivery ${c.recargo ? 'con recargo' : 'gratis'}</p>
            <div class="sep"></div>
            <div class="linea-res"><span>Empieza</span><b>${G.fechaLarga(e.inicio)}</b></div>
            <div class="linea-res"><span>Termina</span><b>${G.fechaLarga(c.fin)}</b></div>
            <div class="col gap10 mt16"><a class="btn bla ancho" href="#/arma/1" onclick="Object.assign(G.E,{linea:'${r.linea}',comidas:${JSON.stringify(r.comidas).replace(/"/g, "'")},paquete:20,regalo:null,restric:G.E.gustos.slice()});G.guardarE()">Armar mi plan<i class="ti ti-arrow-right"></i></a><a class="btn fan ancho" href="#/mia"><img src="recursos/ilus/nutri.png" alt="" style="width:24px;background:#fff;border-radius:50%">Seguir con Mía</a></div>
          </div>
          <div class="card"><span class="etq">Macros de ${l.nombre}</span><div class="fila gap24 mt16" style="flex-wrap:wrap">${G.anillo(l.macros, l.kcal.split(' ')[0], 130)}<div style="flex:1;min-width:160px">${G.leyendaMacros(l.macros)}</div></div></div>
          <a class="card borde fila gap16" href="#/linea/${r.alt}" style="padding:14px 16px"><span class="badge b-${L[r.alt].color}-t" style="${L[r.alt].color === 'magenta' ? 'background:var(--mag-100)' : ''}"><i class="ti ti-arrows-shuffle"></i></span><div style="flex:1"><b>También te puede ir bien: ${L[r.alt].nombre}</b><div class="peq">${L[r.alt].corto}</div></div><i class="ti ti-chevron-right"></i></a>
        </div>
      </div>
      <div class="mt32">${G.cabFila('Ejemplo de menú', 'Así comerías la próxima semana', '', `<a class="lnk" href="#/menu">Ver el menú completo<i class="ti ti-arrow-right"></i></a>`)}<div class="desliza">${G.platosLinea(r.linea, 5)}</div></div>
    </div></section>`;
  };

  /* ================= ARMA TU PLAN ================= */
  const PASOS = [['Línea', 'ti-salad'], ['Comidas', 'ti-bowl'], ['Días', 'ti-calendar-repeat'], ['Inicio', 'ti-calendar'], ['Dirección', 'ti-map-pin'], ['Restricciones', 'ti-shield-check'], ['Resumen', 'ti-receipt']];
  G.resumenPlan = (n, modo) => {
    const e = E(), c = G.cotizar(), l = L[e.linea];
    const sig = n < 7 ? `#/arma/${n + 1}` : '#/pago';
    const txtSig = n < 7 ? 'Siguiente: ' + PASOS[n][0] : 'Ir a pagar';
    return `<div class="card negra">
      <div class="fila entre"><span class="etq">Tu plan</span><span class="sello" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><span class="p" style="color:var(--${l.color})"></span>${l.nombre}</span></div>
      <div class="col mt16">
        <div class="linea-res"><span>Comidas</span><b>${G.comidasTxt(e.comidas)}</b></div>
        <div class="linea-res"><span>Días</span><b>${c.dias}${c.regalo ? ' + ' + c.regalo + ' de regalo' : ''}</b></div>
        <div class="linea-res"><span>Empieza</span><b>${G.fechaCorta(e.inicio)} · ${e.turno}</b></div>
        <div class="linea-res"><span>Entrega</span><b style="max-width:190px">${G.esc(e.distrito)}</b></div>
        ${e.restric.length ? `<div class="linea-res"><span>Sin</span><b>${e.restric.join(', ')}</b></div>` : ''}
      </div>
      <div class="sep"></div>
      <div class="linea-res"><span>${G.soles(c.dia)} × ${c.dias} días</span><b>${G.soles(c.subtotal)}</b></div>
      <div class="linea-res"><span>Delivery</span><b>${c.recargo ? G.soles(c.recargo) : 'Gratis'}</b></div>
      ${c.regalo ? `<div class="linea-res"><span>${c.regalo} días de regalo</span><b style="color:#9fd796">S/ 0</b></div>` : ''}
      <div class="fila entre mt16" style="align-items:flex-end"><span class="etq">Total · precio web</span><div class="precio"><span class="mon">S/</span><span class="val">${c.total.toLocaleString('es-PE')}</span></div></div>
      ${modo === 'pago' ? '' : `<a class="btn bla ancho mt16" href="${sig}">${txtSig}<i class="ti ti-arrow-right"></i></a>`}
    </div>
    ${modo === 'pago' ? '' : `<button class="card crema fila gap10 mt16" style="padding:12px 14px;width:100%;text-align:left" onclick="G.abrirMia()">${G.miaAv()}<span class="peq" style="flex:1"><b style="color:var(--negro)">¿Dudas en este paso?</b><br>Mía sabe lo que llevas elegido.</span><i class="ti ti-message-circle"></i></button>`}`;
  };
  G.calendario = (anio, mes) => {
    const e = E(), c = G.cotizar(); const dias = G.diasPlan(e.inicio, c.entregas, e.semana);
    const primero = new Date(anio, mes, 1); const off = (primero.getDay() + 6) % 7; const ult = new Date(anio, mes + 1, 0).getDate();
    const minimo = '2026-12-03';
    let h = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(d => `<span class="dia-s">${d}</span>`).join('');
    for (let i = 0; i < off; i++) h += '<button class="vacio" tabindex="-1"></button>';
    for (let d = 1; d <= ult; d++) {
      const f = new Date(anio, mes, d), s = G.iso(f), w = f.getDay();
      const fer = G.FERIADOS.includes(s); const fin = w === 0 || w === 6;
      let cls = fin ? 'fin' : fer ? 'no fer' : s < minimo ? 'no' : '';
      if (dias.includes(s)) cls += ' plan';
      if (s === e.inicio) cls += ' ini';
      h += `<button class="${cls}" ${!fin && !fer && s >= minimo ? `onclick="G.set('inicio','${s}')"` : ''} title="${fer ? 'Feriado' : ''}">${d}</button>`;
    }
    return `<div class="cal">${h}</div>`;
  };
  P.arma = paso => {
    const n = Math.min(Math.max(parseInt(paso) || 1, 1), 7); const e = E(), c = G.cotizar(), rec = G.recomendar().linea;
    let cuerpo = '', tit = '', sub = '';
    if (n === 1) {
      tit = 'Elige tu línea'; sub = 'Cada línea tiene su menú, sus calorías y sus macros. Puedes cambiarla luego sin costo.';
      cuerpo = `<div class="grid g2">${G.ORDEN_LINEAS.map(id => { const l = L[id]; const on = e.linea === id; return `<button class="resp ${on ? 'on' : ''}" style="padding:12px 12px 16px" onclick="G.set('linea','${id}')"><span class="marca">${on ? '<i class="ti ti-check"></i>' : ''}</span>${id === rec ? '<span class="sello neg" style="position:absolute;left:14px;top:14px;z-index:2"><i class="ti ti-sparkles" style="font-size:13px"></i>Para ti</span>' : ''}${G.ilu(l.ilu, l.color, '150px')}<div class="fila entre" style="padding:0 4px"><b style="font-size:19px">${l.nombre}</b><span class="num" style="font-size:17px">${G.soles(G.desde(id))}<span class="peq" style="font-family:var(--f-ui)"> /día</span></span></div><small>${l.kcal} kcal · ${l.corto}</small></button>`; }).join('')}</div>`;
    }
    if (n === 2) {
      tit = '¿Qué comidas quieres?'; sub = `Precios web por día en ${L[e.linea].nombre}. El almuerzo trae merienda de tarde y bebida.`;
      cuerpo = `<div class="col gap10">${G.COMIDAS.map(cm => { const on = e.comidas.includes(cm.id); return `<button class="comida-op ${on ? 'on' : ''}" onclick="G.toggle('comidas','${cm.id}')"><span class="badge b-${cm.color}"><i class="ti ${cm.ic}"></i></span><span class="tx"><b>${cm.nombre}</b><small>${cm.det}</small></span><span class="pr">${G.soles(G.CMS.precios[e.linea][cm.id])}</span><span class="interr ${on ? 'on' : ''}"></span></button>`; }).join('')}</div>
        <div class="card crema fila entre mt16" style="padding:14px 18px"><span><b>Total por día</b><br><span class="peq">${G.comidasTxt(e.comidas)}</span></span><span class="num" style="font-size:32px">${G.soles(c.dia)}</span></div>`;
    }
    if (n === 3) {
      tit = '¿Cuántos días?'; sub = 'Mientras más días, más días de regalo. Se suman al final de tu plan.';
      cuerpo = `<div class="dias-op">${G.CMS.paquetes.map(p => { const on = e.paquete === p.dias; return `<button class="dia-c ${on ? 'on' : ''}" onclick="G.E.regalo=null;G.set('paquete',${p.dias})">${p.regalo ? `<span class="sello mag regalo">+${p.regalo}</span>` : ''}<b>${p.dias}</b><small>días · ${p.etiqueta}</small><span class="num mt8" style="font-size:17px">${G.soles(c.dia * p.dias)}</span></button>`; }).join('')}</div>
        <div class="col gap10 mt24"><b>Días de entrega</b><p class="peq">Entregamos de lunes a viernes. Quita los días que no quieres recibir.</p><div class="semana">${['L', 'M', 'M', 'J', 'V'].map((d, i) => `<button class="${e.semana[i] ? 'on' : 'off'}" onclick="G.E.semana[${i}]=G.E.semana[${i}]?0:1;G.guardarE();G.render()">${d}</button>`).join('')}</div></div>
        <div class="card crema fila gap16 mt16" style="padding:14px 16px"><span class="badge b-amarillo-t"><i class="ti ti-gift"></i></span><p style="font-size:14px">Recibes <b>${c.entregas} entregas</b> (${c.dias} pagadas${c.regalo ? ' + ' + c.regalo + ' de regalo' : ''}), unas ${Math.ceil(c.entregas / e.semana.reduce((a, b) => a + b, 0))} semanas.</p></div>`;
    }
    if (n === 4) {
      tit = '¿Cuándo empiezas?'; sub = 'Si pagas hoy antes de las 2 pm, puedes empezar mañana jueves 3.';
      cuerpo = `<div class="card"><div class="fila entre" style="margin-bottom:14px"><button class="ic" aria-label="Mes anterior"><i class="ti ti-chevron-left"></i></button><b class="h-4 tit" style="font-size:18px">Diciembre 2026</b><button class="ic" aria-label="Mes siguiente"><i class="ti ti-chevron-right"></i></button></div>${G.calendario(2026, 11)}
        <div class="ley-zonas mt16"><span><i style="background:var(--negro);border-color:var(--negro)"></i>Inicio</span><span><i style="background:var(--mag-50);border-color:var(--mag-100)"></i>Días de entrega</span><span><i style="background:var(--naranja);border-color:var(--naranja);border-radius:50%;width:8px;height:8px"></i>Feriado</span></div></div>
        <div class="card crema col gap10 mt16" style="padding:16px"><div class="linea-res"><span>Empiezas</span><b>${G.fechaLarga(e.inicio)}</b></div><div class="linea-res"><span>Terminas</span><b>${G.fechaLarga(c.fin)}</b></div><p class="peq">El 8 y el 25 de diciembre son feriados: no hay entregas y esos días se pasan al final.</p></div>`;
    }
    if (n === 5) {
      tit = '¿Dónde lo recibes?'; sub = 'Casa u oficina. Validamos la cobertura con el mapa de reparto.';
      cuerpo = `<div class="grid g2" style="gap:18px;align-items:start"><div class="col gap16">${G.bloqueDireccion()}
        <div class="campo"><label>Referencia</label><input class="inp" value="${G.esc(e.ref)}" onchange="G.E.ref=this.value;G.guardarE()"></div>
        ${e.cobertura !== 'fuera' ? `<div class="col gap10"><b style="font-size:13px">Turno</b><div class="chips">${G.ZONAS_TIPO[e.cobertura].turnos.map(t => `<button class="chip ${e.turno === t ? 'on' : ''}" style="min-height:44px" onclick="G.set('turno','${t}')"><i class="ti ti-clock"></i>${t}</button>`).join('')}</div></div>
        <div class="col gap10"><b style="font-size:13px">Al llegar, el motorizado…</b><div class="chips">${['Me llama', 'Toca el timbre', 'Dejar en recepción'].map(t => `<button class="chip ${e.indic === t ? 'on' : ''}" onclick="G.set('indic','${t}')">${t}</button>`).join('')}</div></div>` : ''}
        </div><div>${G.mapa({ sel: e.distrito })}<div class="mt8">${G.leyendaZonas()}</div></div></div>`;
    }
    if (n === 6) {
      tit = '¿Algo que no comes?'; sub = 'Registras gratis hasta 3 alimentos. La cocina los verifica en cada plato.';
      cuerpo = `<div class="chips">${['Mariscos', 'Maní', 'Lactosa', 'Gluten', 'Cerdo', 'Pescado', 'Huevo', 'Picante', 'Champiñones', 'Cebolla'].map(o => `<button class="chip ${e.restric.includes(o) ? 'on' : ''}" style="min-height:46px;font-size:14px;padding:0 18px" onclick="G.toggle('restric','${o}',3)">${e.restric.includes(o) ? '<i class="ti ti-check"></i>' : '<i class="ti ti-plus"></i>'}${o}</button>`).join('')}</div>
        <div class="fila gap10 mt16"><div class="avance" style="flex:1;max-width:220px"><i style="width:${e.restric.length / 3 * 100}%"></i></div><span class="num" style="font-size:16px">${e.restric.length} de 3 gratis</span></div>
        <div class="campo mt24"><label>¿Algo más para la cocina?</label><textarea class="inp" placeholder="Ej. prefiero la cena sin arroz">${G.esc(e.nota)}</textarea></div>
        ${e.restric.length ? `<div class="card fila gap16 mt16" style="padding:14px 16px"><span class="badge b-verde-t"><i class="ti ti-shield-check"></i></span><div><b>Así lo verás en la app</b><div class="peq">${e.restric.map(r => `«Sin ${r.toLowerCase()} · verificado»`).join(' · ')}</div></div></div>` : `<div class="vacio-ilu">${G.ilu('mujer-bowl', 'verde-t', '')}<b>Comes de todo</b><p class="peq">Tendrás el menú completo de la semana.</p></div>`}`;
    }
    if (n === 7) {
      tit = 'Revisa tu plan'; sub = 'Todo listo. Si algo no calza, edítalo aquí mismo.';
      const fila = (ic, t, v, paso) => `<div class="fila gap16" style="padding:12px 0;border-bottom:1px solid var(--borde)"><span class="badge b-crema" style="width:40px;height:40px;border-radius:14px"><i class="ti ${ic}" style="font-size:20px"></i></span><div style="flex:1;min-width:0"><span class="peq">${t}</span><div style="font-weight:700">${v}</div></div><a class="lnk" href="#/arma/${paso}">Editar</a></div>`;
      cuerpo = `<div class="card">${fila('ti-salad', 'Línea', L[e.linea].nombre + ' · ' + L[e.linea].kcal + ' kcal', 1)}${fila('ti-bowl', 'Comidas', G.comidasTxt(e.comidas) + ' · ' + G.soles(c.dia) + ' por día', 2)}${fila('ti-calendar-repeat', 'Días', `${c.dias} días${c.regalo ? ' + ' + c.regalo + ' de regalo' : ''} · ${e.semana.every(Boolean) ? 'lunes a viernes' : 'días elegidos'}`, 3)}${fila('ti-calendar', 'Fechas', `Del ${G.fechaCorta(e.inicio)} al ${G.fechaCorta(c.fin)}`, 4)}${fila('ti-map-pin', 'Entrega', `${G.esc(e.direccion)} · ${e.turno} · ${e.indic}`, 5)}${fila('ti-shield-check', 'Restricciones', e.restric.length ? 'Sin ' + e.restric.join(', sin ').toLowerCase() : 'Ninguna', 6)}</div>
        <div class="fila gap10 mt16"><div class="inp-ic" style="flex:1"><i class="ti ti-discount-2"></i><input class="inp" placeholder="¿Tienes un código de amigo?" aria-label="Cupón"></div><button class="btn sec">Aplicar</button></div>
        <div class="solo-cel mt24">${G.resumenPlan(7)}</div>`;
    }
    return `<section class="conf"><div class="wrap">
      <div class="fila entre" style="padding-top:6px"><div><span class="etq">Arma tu plan · paso ${n} de 7</span></div><a class="lnk solo-pc" href="#/quiz/1"><i class="ti ti-sparkles"></i>Mejor que Mía me recomiende</a></div>
      <nav class="pasos-bar mt16" aria-label="Pasos">${PASOS.map(([t, i], k) => `<a href="#/arma/${k + 1}" class="${k + 1 === n ? 'on' : k + 1 < n ? 'hecho' : ''}"><span class="n">${k + 1 < n ? '<i class="ti ti-check" style="font-size:15px"></i>' : k + 1}</span>${t}</a>`).join('')}</nav>
      <div class="conf-g mt24">
        <div class="col gap16"><div><h1 class="h-1">${tit}</h1><p class="sub mt8">${sub}</p></div>${cuerpo}
          <div class="fila entre mt16 solo-pc">${n > 1 ? `<a class="btn sec" href="#/arma/${n - 1}"><i class="ti ti-arrow-left"></i>Atrás</a>` : '<span></span>'}<a class="btn pri" href="${n < 7 ? '#/arma/' + (n + 1) : '#/pago'}">${n < 7 ? 'Siguiente' : 'Ir a pagar'}<i class="ti ti-arrow-right"></i></a></div>
        </div>
        <aside class="conf-resumen">${G.resumenPlan(n)}</aside>
      </div>
    </div></section>
    <div class="barra-cel"><div><span class="etq" style="color:rgba(255,255,255,.6)">Total</span><div class="precio"><span class="mon">S/</span><span class="val">${c.total.toLocaleString('es-PE')}</span></div></div><a class="btn bla chico" href="${n < 7 ? '#/arma/' + (n + 1) : '#/pago'}">${n < 7 ? 'Siguiente' : 'Ir a pagar'}<i class="ti ti-arrow-right"></i></a></div>`;
  };

  /* ================= COBERTURA ================= */
  P.cobertura = sub => {
    if (sub && G.DIRECCIONES[sub] && G._cobSub !== sub) { G._cobSub = sub; const d = G.DIRECCIONES[sub]; Object.assign(G.E, { direccion: d.texto, distrito: d.distrito, cobertura: (G.DISTRITOS.find(x => x[0] === d.distrito) || [])[3] || 'fuera' }); }
    const e = E();
    const lista = t => G.DISTRITOS.filter(d => d[3] === t).map(d => d[0]).filter(n => n !== 'Surco sur');
    return `<section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="grid g2" style="gap:28px;align-items:start">
        <div class="col gap16">
          <span class="etq">Cobertura y delivery</span><h1 class="h-1">¿Llegamos a tu dirección?</h1>
          <p class="sub">Entregamos de lunes a viernes en dos turnos. Escribe tu dirección o comparte tu ubicación.</p>
          ${G.bloqueDireccion()}
          <div class="card"><b>Horarios por zona</b><table class="tabla mt8"><thead><tr><th>Zona</th><th>Turnos</th><th>Delivery</th></tr></thead><tbody>${['gratis', 'recargo', 'extra'].map(t => { const z = G.ZONAS_TIPO[t]; return `<tr><td><span class="fila"><i style="width:14px;height:14px;border-radius:5px;background:${z.relleno};border:1.5px solid ${z.borde};display:inline-block"></i>${t === 'gratis' ? 'Gratis' : t === 'recargo' ? 'Algunas zonas' : 'Con recargo'}</span></td><td>${z.turnos.join(' · ')}</td><td class="num" style="font-size:16px">${z.recargo ? 'S/ ' + z.recargo + ' / día' : 'Gratis'}</td></tr>`; }).join('')}</tbody></table></div>
        </div>
        <div class="col gap10">${G.mapa({ sel: e.distrito })}${G.leyendaZonas()}</div>
      </div>
      <div class="grid g3 mt32">
        ${[['gratis', 'Delivery gratis', 'verde'], ['recargo', 'Algunas zonas con recargo S/ 4', 'amarillo'], ['extra', 'Con recargo S/ 7', 'naranja']].map(([t, n, col]) => `<div class="card"><span class="sello ${col === 'verde' ? 'ver' : col === 'amarillo' ? 'ama' : 'nar'}">${n}</span><p class="mt16" style="font-size:14.5px;line-height:1.7">${lista(t).join(' · ')}</p></div>`).join('')}
      </div>
      <div class="grid g4 mt32">${[['ti-clock', 'Dos turnos', '6 – 9 am o 9 am – 12 m, lunes a viernes.'], ['ti-bell-ringing', 'Tus indicaciones', 'Te llama, toca el timbre o lo deja en recepción.'], ['ti-hourglass', '10 minutos', 'Si no puede entregar, te avisa con la hora en que llegó.'], ['ti-map-2', 'En vivo', 'Sigue a tu motorizado en tiempo real desde la app.']].map(([i, t, s]) => `<div class="card"><span class="badge neg"><i class="ti ${i}"></i></span><h3 class="h-4 tit mt16" style="font-size:17px">${t}</h3><p class="peq mt8">${s}</p></div>`).join('')}</div>
    </div></section>`;
  };

  /* ================= PAGO ================= */
  P.pago = met => {
    const e = E(); if (met && ['tarjeta', 'yape', 'plin', 'transferencia'].includes(met)) e.metodo = met;
    const c = G.cotizar();
    const M = [['tarjeta', '<span class="logo-mp">mercado pago</span>', 'Tarjeta', 'Crédito o débito, en cuotas'], ['yape', '<span class="logo-yape">yape</span>', 'Yape', 'Subes tu constancia'], ['plin', '<span class="logo-plin">plin</span>', 'Plin', 'Subes tu constancia'], ['transferencia', '<i class="ti ti-building-bank" style="font-size:26px"></i>', 'Transferencia', 'BCP o Interbank']];
    let panel = '';
    if (e.metodo === 'tarjeta') panel = `<div class="col gap16"><div class="fila gap10"><span class="logo-mp" style="font-size:15px">mercado pago</span><span class="peq"><i class="ti ti-lock" style="font-size:15px"></i> Pago seguro procesado por Mercado Pago</span></div>
      <div class="grid g2" style="gap:16px;align-items:center"><div class="tarjeta-visual"><div class="fila entre"><i class="ti ti-credit-card" style="font-size:26px"></i><span class="num" style="font-size:15px">VISA</span></div><span class="nro">4557 •••• •••• 2214</span><div class="fila entre"><span class="peq" style="color:#fff">${e.nombre.toUpperCase()}</span><span class="num">08/29</span></div></div>
      <div class="col gap10"><div class="campo"><label>Número de tarjeta</label><input class="inp" value="4557 8800 1234 2214"></div><div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div class="campo"><label>Vence</label><input class="inp" value="08/29"></div><div class="campo"><label>CVV</label><input class="inp" value="•••"></div></div></div></div>
      <div class="grid g2" style="gap:12px"><div class="campo"><label>Nombre en la tarjeta</label><input class="inp" value="${G.esc(e.nombre)}"></div><div class="campo"><label>Cuotas</label><select class="inp"><option>1 cuota de ${G.soles(c.total)}</option><option>3 cuotas sin intereses</option></select></div></div>
      <a class="btn pri ancho" href="#/confirmacion"><i class="ti ti-lock"></i>Pagar ${G.soles(c.total)}</a></div>`;
    else if (e.metodo === 'yape' || e.metodo === 'plin') panel = `<div class="grid g2" style="gap:18px;align-items:start"><div class="col gap10" style="align-items:flex-start"><span class="${e.metodo === 'yape' ? 'logo-yape' : 'logo-plin'}" style="font-size:16px">${e.metodo}</span><div class="qr">${G.qr()}</div><p class="peq">Escanea o ${e.metodo === 'yape' ? 'yapea' : 'plinea'} al <b style="color:var(--negro)">953 000 000</b><br>GET UP DEL PERU S.R.L.</p><div class="card crema" style="padding:12px 16px"><span class="peq">Monto exacto</span><div class="num" style="font-size:30px">${G.soles(c.total)}</div></div></div>
      <div class="col gap16"><b>Sube tu constancia</b><div class="drop listo"><span class="badge" style="background:#fff"><i class="ti ti-file-check"></i></span><b>constancia-${e.metodo}.jpg</b><span class="peq">Mía la valida en minutos con el número de operación.</span><button class="lnk">Cambiar archivo</button></div><div class="campo"><label>N.º de operación</label><input class="inp" value="04528731"></div><a class="btn pri ancho" href="#/confirmacion/${e.metodo}">Enviar constancia</a></div></div>`;
    else panel = `<div class="grid g2" style="gap:18px;align-items:start"><div class="col gap10">${[['BCP · Soles', '193-2481562-0-71', 'CCI 002-193-002481562071-15'], ['Interbank · Soles', '200-3001234567', 'CCI 003-200-003001234567-41']].map(([b, n, cc]) => `<div class="card borde" style="padding:14px 16px"><span class="etq">${b}</span><div class="num" style="font-size:22px;margin-top:4px">${n}</div><div class="peq">${cc}</div><button class="lnk"><i class="ti ti-copy"></i>Copiar</button></div>`).join('')}<p class="peq">A nombre de GET UP DEL PERU S.R.L.</p></div>
      <div class="col gap16"><b>Sube tu constancia</b><div class="drop"><span class="badge" style="background:#fff"><i class="ti ti-upload"></i></span><b>Arrastra tu constancia aquí</b><span class="peq">JPG, PNG o PDF · hasta 5 MB</span><button class="btn sec chico">Elegir archivo</button></div><a class="btn pri ancho" href="#/confirmacion/transferencia">Enviar constancia</a></div></div>`;
    return `<section class="conf"><div class="wrap">
      <nav class="migas" style="padding-top:4px"><a href="#/arma/7"><i class="ti ti-arrow-left"></i> Volver a mi plan</a></nav>
      <div class="conf-g mt16">
        <div class="col gap16">
          <div><span class="etq">Pago seguro</span><h1 class="h-1 mt8">Paga tu plan</h1></div>
          <a class="card negra solo-cel fila entre" href="#/arma/7" style="padding:14px 18px"><div><span class="etq">${L[e.linea].nombre} · ${G.comidasTxt(e.comidas)}</span><div class="peq">${c.dias} días + ${c.regalo} de regalo · empieza ${G.fechaCorta(e.inicio)}</div></div><div class="precio"><span class="mon">S/</span><span class="val" style="font-size:30px">${c.total.toLocaleString('es-PE')}</span></div></a>
          <div class="card col gap16"><div class="fila entre"><h2 class="h-4 tit" style="font-size:18px">1. Tus datos</h2><span class="ok-txt"><i class="ti ti-circle-check"></i>Mía ya los tiene</span></div>
            <div class="grid g2" style="gap:12px"><div class="campo"><label>Nombre completo</label><input class="inp" value="${G.esc(e.nombre)}"></div><div class="campo"><label>Celular (WhatsApp)</label><input class="inp" value="${G.esc(e.cel)}"></div><div class="campo"><label>Correo</label><input class="inp" value="${G.esc(e.correo)}"></div><div class="campo"><label>DNI</label><input class="inp" value="${G.esc(e.doc)}"></div></div></div>
          <div class="card col gap16"><h2 class="h-4 tit" style="font-size:18px">2. Comprobante</h2>
            <div class="seg" style="max-width:360px"><button class="${e.comprobante === 'boleta' ? 'on' : ''}" onclick="G.set('comprobante','boleta')">Boleta</button><button class="${e.comprobante === 'factura' ? 'on' : ''}" onclick="G.set('comprobante','factura')">Factura</button></div>
            ${e.comprobante === 'factura' ? `<div class="grid g2" style="gap:12px"><div class="campo"><label>RUC</label><input class="inp" value="20601234567"></div><div class="campo"><label>Razón social</label><input class="inp" value="Estudio Salazar S.A.C."></div></div><p class="ok-txt"><i class="ti ti-circle-check"></i>RUC activo y habido · consultado en SUNAT</p>` : `<p class="peq">Boleta electrónica a nombre de ${G.esc(e.nombre)} (DNI ${G.esc(e.doc)}). Te llega al correo.</p>`}</div>
          <div class="card col gap16"><h2 class="h-4 tit" style="font-size:18px">3. ¿Cómo pagas?</h2>
            <div class="metodos">${M.map(([id, logo, t, s]) => `<button class="metodo ${e.metodo === id ? 'on' : ''}" onclick="location.hash='#/pago/${id}'"><span class="logo-m">${logo}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>
            <div class="sep" style="margin:4px 0"></div>${panel}</div>
          <p class="peq"><i class="ti ti-shield-lock" style="font-size:15px"></i> Al pagar aceptas los <a class="lnk" href="#/politicas/terminos" style="min-height:0">términos del servicio</a>. El precio es el precio web vigente hoy.</p>
        </div>
        <aside class="conf-resumen" style="display:block">${G.resumenPlan(7, 'pago')}<div class="card crema fila gap10 mt16" style="padding:12px 14px">${G.miaAv()}<span class="peq" style="flex:1"><b style="color:var(--negro)">¿Prefieres pagar por WhatsApp?</b><br>Mía te manda el link de pago.</span></div></aside>
      </div>
    </div></section>`;
  };
  G.qr = () => {
    let s = '', seed = 7; const N = 25, z = 100 / N;
    const r = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const ojo = (x, y) => `<rect x="${x * z}" y="${y * z}" width="${7 * z}" height="${7 * z}" fill="#221E20"/><rect x="${(x + 1) * z}" y="${(y + 1) * z}" width="${5 * z}" height="${5 * z}" fill="#fff"/><rect x="${(x + 2) * z}" y="${(y + 2) * z}" width="${3 * z}" height="${3 * z}" fill="#221E20"/>`;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const enOjo = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9); if (!enOjo && r() > .52) s += `<rect x="${x * z}" y="${y * z}" width="${z}" height="${z}" fill="#221E20"/>`; }
    return `<svg viewBox="0 0 100 100">${s}${ojo(0, 0)}${ojo(N - 7, 0)}${ojo(0, N - 7)}<circle cx="50" cy="50" r="9" fill="#fff"/><image href="recursos/logo/getup-circulo.png" x="42" y="42" width="16" height="16"/></svg>`;
  };

  /* ================= CONFIRMACIÓN ================= */
  P.confirmacion = met => {
    const e = E(), c = G.cotizar(), l = L[e.linea]; const validando = met === 'yape' || met === 'plin' || met === 'transferencia';
    return `<section class="sec" style="padding-top:28px"><div class="wrap">
      <div class="grid g2" style="gap:28px;align-items:center">
        <div class="col gap16">
          <div class="conf-ok" style="align-items:flex-start;text-align:left"><img class="masc" src="recursos/ilus/${validando ? 'mascota-palta' : 'brocoli-check'}.png" alt="" style="width:${validando ? 120 : 170}px">
          <span class="sello ${validando ? 'ama' : 'ver'}">${validando ? '<i class="ti ti-hourglass" style="font-size:14px"></i>Validando tu constancia · menos de 30 min' : '<i class="ti ti-circle-check" style="font-size:14px"></i>Pago aprobado'}</span>
          <h1 class="h-1">¡Listo, ${e.nombre.split(' ')[0]}! Tu plan empieza el ${G.fechaLarga(e.inicio)}.</h1>
          <p class="sub">${validando ? 'Mía revisa tu constancia con el número de operación y te confirma por WhatsApp.' : 'Te enviamos la boleta B001-004821 a ' + G.esc(e.correo) + '.'}</p></div>
          <ol class="linea-tiempo mt8">
            ${[['ti-brand-whatsapp', 'Hoy', 'Mía te escribe por WhatsApp para darte la bienvenida.', 'verde'], ['ti-bowl', 'Domingo 6', 'Recibes el menú de tu primera semana en ' + l.nombre + '.', 'amarillo'], ['ti-truck-delivery', G.fechaLarga(e.inicio).replace(/^./, m => m.toUpperCase()) + ' · ' + e.turno, 'Primera entrega en ' + G.esc(e.direccion) + '.', 'naranja'], ['ti-device-mobile', 'Desde hoy en la app', 'Suspende días, cambia tu dirección y mira tus macros en migetup.com.', 'azul']].map(([i, t, s, col]) => `<li><span class="badge b-${col}"><i class="ti ${i}"></i></span><div><b>${t}</b><div class="peq">${s}</div></div></li>`).join('')}
          </ol>
          <div class="fila" style="flex-wrap:wrap"><a class="btn pri" href="https://migetup.com" target="_blank" rel="noopener"><i class="ti ti-device-mobile"></i>Entrar a mi app</a><a class="btn sec" href="#/">Volver al inicio</a></div>
        </div>
        <div class="col gap16" style="align-items:center">
          <div class="app-mock"><div class="pant">
            <div class="fila entre"><img src="recursos/logo/getup-negro.png" alt="" style="height:20px"><span class="peq">migetup.com</span></div>
            <b class="tit" style="font-size:20px">Hola, ${e.nombre.split(' ')[0]}</b>
            <div style="background:var(--negro);color:#fff;border-radius:20px;padding:12px"><span class="etq" style="color:rgba(255,255,255,.6)">Lunes 7 · ${e.turno}</span><div style="font:800 15px/1.2 var(--f-tit);margin-top:6px">${l.platos[0]}</div><div class="num" style="font-size:22px;margin-top:6px">${G.MACROS_PLATO[e.linea][0][3]} kcal</div></div>
            <div style="background:#fff;border-radius:18px;padding:10px 12px;font-size:12px" class="fila"><i class="ti ti-shield-check" style="color:var(--exito)"></i>Sin ${(e.restric[0] || 'maní').toLowerCase()} · verificado</div>
            <div style="background:#fff;border-radius:18px;padding:10px 12px" class="fila entre"><span style="font-size:12px">Días de tu plan</span><b class="num" style="font-size:17px">0 de ${c.entregas}</b></div>
            <div style="background:#fff;border-radius:18px;padding:10px 12px;font-size:12px" class="fila"><i class="ti ti-calendar-pause"></i>Suspender un día</div>
          </div></div>
          <div class="card" style="width:100%;max-width:420px"><div class="linea-res"><span>Pedido</span><b>GU-2026-08914</b></div><div class="linea-res"><span>Plan</span><b>${l.nombre} · ${G.comidasTxt(e.comidas)}</b></div><div class="linea-res"><span>Días</span><b>${c.dias} + ${c.regalo} de regalo</b></div><div class="linea-res"><span>Total pagado</span><b class="num" style="font-size:18px">${G.soles(c.total)}</b></div></div>
        </div>
      </div>
    </div></section>`;
  };

  /* ================= MÍA · CONVERSACIÓN COMPLETA ================= */
  P.mia = () => {
    const e = E(), c = G.cotizar(), l = L[e.linea];
    const m = (t, h) => `<div class="msg-fila">${G.miaAv()}<div class="msg mia">${t}<span class="hora">${h}</span></div></div>`;
    const y = (t, h, cls = '') => `<div class="msg yo ${cls}">${t}<span class="hora">${h}</span></div>`;
    const sabe = [['ti-target-arrow', 'Objetivo', 'Bajar de peso sin pasar hambre'], ['ti-ruler-measure', 'Peso y estatura', '68 kg · 1.62 m (opcional)'], ['ti-salad', 'Línea', l.nombre + ' · ' + l.kcal + ' kcal'], ['ti-bowl', 'Comidas', G.comidasTxt(e.comidas)], ['ti-map-pin', 'Entrega', 'Miraflores · gratis · ' + e.turno], ['ti-shield-check', 'No come', e.restric.join(', ') || 'Nada'], ['ti-calendar', 'Empieza', G.fechaLarga(e.inicio)], ['ti-receipt', 'Precio web', G.soles(c.total) + ' · boleta']];
    return `<section style="padding:16px 0 30px"><div class="wrap">
      <div class="grid" style="gap:20px;grid-template-columns:1fr" id="mia-grid">
        <div class="card" style="padding:0;overflow:hidden;display:flex;flex-direction:column">
          <div class="mia-cab"><span class="av"><img src="recursos/ilus/nutri.png" alt=""><span class="punto-vivo"></span></span><div style="flex:1"><b>Mía</b><small>Asistente de getUP · en línea</small></div><a class="ic" href="https://wa.me/51953000000" target="_blank" style="color:#fff" title="Seguir por WhatsApp"><i class="ti ti-brand-whatsapp"></i></a></div>
          <div class="mia-cuerpo" style="background:var(--crema);gap:12px">
            <div style="text-align:center"><span class="sello">Hoy</span></div>
            ${m('Hola, soy <b>Mía</b>, la asistente de getUP. Te ayudo a elegir tu plan, veo si llegamos a tu dirección y te cotizo. ¿Qué te gustaría lograr?', '10:02')}
            ${y('Quiero bajar de peso pero sin pasar hambre. Almuerzo en la oficina y en la noche llego tarde.', '10:03')}
            ${m('Perfecto. Si quieres, cuéntame tu peso y estatura: me sirve para calcular tu porción. Es opcional.', '10:03')}
            ${y('68 kg y 1.62', '10:04')}
            ${m(`Gracias. Te recomiendo <b>Low Carb</b>: unas 1,400 kcal al día, proteína en cada comida y menos harinas, para que no te pese en la tarde.`, '10:04')}
            <div class="msg-tarjeta"><div class="fila gap16">${G.anillo(l.macros, '1,400', 96)}<div><b class="tit" style="font-size:17px">Low Carb</b><div class="peq">Proteína 30 % · Carbos 30 % · Grasas 40 %</div><a class="lnk" href="#/linea/lowcarb" style="min-height:30px">Ver la línea<i class="ti ti-arrow-right"></i></a></div></div></div>
            ${m('Como almuerzas en la oficina y llegas tarde a casa, te sugiero <b>almuerzo + cena</b>. ¿A qué dirección te lo llevamos?', '10:05')}
            ${y('<i class="ti ti-map-pin"></i> Av. José Larco 1301, Miraflores · ubicación compartida', '10:05', 'ubi')}
            <div class="msg-tarjeta" style="padding:10px;width:100%;max-width:420px">${G.mapa({ sel: 'Miraflores' })}<div class="mt8">${G.resultadoCob('gratis', 'Miraflores')}</div></div>
            ${m('¿Hay algo que no comas o alguna alergia?', '10:06')}
            ${y('Mariscos no', '10:06')}
            ${m('Anotado: <b>sin mariscos</b>. La cocina lo verifica en cada plato y en la app lo verás como «Sin mariscos · verificado».', '10:06')}
            ${y('¿Cuánto me sale por un mes?', '10:07')}
            <div class="msg-tarjeta" style="width:100%;max-width:420px;background:var(--negro);color:#fff"><span class="etq" style="color:rgba(255,255,255,.6)">Cotización · precio web</span><b class="tit" style="display:block;font-size:18px;margin-top:6px">Low Carb · Almuerzo + Cena</b><div class="col mt8" style="font-size:13.5px"><div class="linea-res"><span>S/ 56 × 20 días</span><b>S/ 1,120</b></div><div class="linea-res"><span>2 días de regalo</span><b style="color:#9fd796">S/ 0</b></div><div class="linea-res"><span>Delivery Miraflores</span><b>Gratis</b></div><div class="linea-res"><span>Empieza</span><b>lun 7 dic · 6 – 9 am</b></div></div><div class="fila entre mt8" style="align-items:flex-end"><span class="peq" style="color:rgba(255,255,255,.7)">Total</span><span class="num" style="font-size:34px">S/ 1,120</span></div></div>
            ${m('Son 22 entregas: termina el ' + G.fechaLarga(c.fin) + ' (los feriados se pasan al final). Para tu boleta, ¿me confirmas tu nombre, DNI y correo?', '10:07')}
            ${y('Andrea Salazar, 71234567, andrea.salazar@gmail.com', '10:08')}
            ${m('Listo, Andrea. Tu plan está armado. Puedes pagar con tarjeta, Yape, Plin o transferencia.', '10:08')}
            <div class="msg-tarjeta" style="width:100%;max-width:420px"><div class="fila gap10"><span class="badge b-verde-t" style="width:40px;height:40px;border-radius:14px"><i class="ti ti-circle-check" style="font-size:20px"></i></span><div style="flex:1"><b>Pedido listo para pagar</b><div class="peq">Andrea Salazar · boleta · ${G.soles(c.total)}</div></div></div><a class="btn pri ancho mt16" href="#/pago">Ir a pagar<i class="ti ti-arrow-right"></i></a><a class="btn sec ancho mt8" href="#/arma/7">Revisar o cambiar algo</a></div>
          </div>
          <div class="mia-pie"><div class="sugeridas">${['¿Qué hay de menú el lunes?', '¿A qué hora llega?', 'Quiero factura', '¿Puedo pausar un día?'].map(t => `<button class="chip">${t}</button>`).join('')}</div><div class="escribe"><input class="inp" placeholder="Escríbele a Mía…" aria-label="Mensaje"><button class="ic" aria-label="Nota de voz"><i class="ti ti-microphone"></i></button><button class="enviar" aria-label="Enviar"><i class="ti ti-send"></i></button></div></div>
        </div>
        <aside class="col gap16 solo-pc" style="position:sticky;top:100px;align-self:start">
          <div class="card"><span class="etq">Lo que Mía ya sabe</span><div class="col mt16">${sabe.map(([i, t, v]) => `<div class="fila gap10" style="padding:8px 0;border-bottom:1px solid var(--borde)"><span class="badge b-crema" style="width:34px;height:34px;border-radius:12px"><i class="ti ${i}" style="font-size:17px"></i></span><div style="flex:1;min-width:0"><span class="peq">${t}</span><div style="font-weight:700;font-size:13.5px">${v}</div></div><i class="ti ti-circle-check" style="color:var(--exito)"></i></div>`).join('')}</div></div>
          <div class="card crema"><span class="etq">También responde</span><div class="chips mt16">${['Menú y fotos', 'Horarios', 'Delivery', 'Alergias', 'Pausar días', 'Cambiar dirección', 'Factura'].map(t => `<span class="sello">${t}</span>`).join('')}</div><p class="peq mt16">Si hace falta, te pasa con una asesora del equipo por WhatsApp.</p></div>
        </aside>
      </div>
    </div></section>
    <style>@media(min-width:1024px){#mia-grid{grid-template-columns:1fr 360px!important}}</style>`;
  };
})();
