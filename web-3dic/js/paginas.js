/* ============================================================
   Páginas de información
   ============================================================ */
(function () {
  const P = G.P = G.P || {};
  const L = G.LINEAS;
  const cab = (etq, tit, sub, extra = '') => `<div class="sec-cab ${extra}"><div class="col gap10">${etq ? `<span class="etq">${etq}</span>` : ''}<h2 class="h-2 subraya">${tit}</h2></div>${sub ? `<p class="sub" style="margin-top:12px">${sub}</p>` : ''}</div>`;
  const cabFila = (etq, tit, sub, link) => `<div class="sec-cab fila"><div class="col gap10">${etq ? `<span class="etq">${etq}</span>` : ''}<h2 class="h-2 subraya">${tit}</h2>${sub ? `<p class="sub" style="margin-top:12px">${sub}</p>` : ''}</div>${link || ''}</div>`;
  G.cabFila = cabFila;

  /* --------- tarjetas reutilizables --------- */
  G.cardLinea = (id, rec) => {
    const l = L[id];
    return `<a class="linea-card" href="#/linea/${id}">
      ${G.ilu(l.ilu, l.color, '190px')}
      ${rec ? '<span class="sello neg" style="position:absolute;left:24px;top:24px"><i class="ti ti-sparkles" style="font-size:14px"></i>Para ti</span>' : ''}
      <h3>${l.nombre}</h3><span class="kcal">${l.kcal} kcal al día</span>
      <p class="peq mt8">${l.corto}</p>
      <div class="pie-card"><div class="precio"><span class="por">desde</span><span class="mon">S/</span><span class="val" style="font-size:30px">${G.desde(id)}</span><span class="por">/ día</span></div><span class="flecha"><i class="ti ti-arrow-right"></i></span></div>
    </a>`;
  };
  G.cardPlan = id => {
    const p = G.PLANES[id]; const dia = G.precioDia(p.linea, p.comidas);
    return `<a class="plan-card" href="#/plan/${id}">
      ${G.foto(p.foto, p.nombre, '', '')}
      <div class="cuerpo"><span class="etq">${p.para}</span><h3>${p.nombre}</h3><p class="peq">${p.bajada}</p>
      <div class="chips mt8"><span class="sello ${({ verde: 'ver', amarillo: 'ama', azul: 'azu', magenta: 'mag' })[L[p.linea].color]}"><span class="p" style="color:var(--${L[p.linea].color === 'magenta' ? 'magenta' : L[p.linea].color})"></span>${L[p.linea].nombre}</span><span class="sello">${p.comidas.length} comida${p.comidas.length > 1 ? 's' : ''}</span></div>
      <div class="pie-card"><div class="precio"><span class="mon">S/</span><span class="val" style="font-size:32px">${dia}</span><span class="por">por día</span></div><span class="btn pri chico">Ver plan</span></div></div>
    </a>`;
  };
  G.cardPlato = (foto, dia, nombre, kcal, m, tag) => `<article class="plato">
      ${G.foto(foto, nombre)}
      <div class="cuerpo"><span class="etq">${dia}</span><h4>${nombre}</h4>
      <div class="macros-mini"><span class="num" style="color:var(--negro)">${kcal} kcal</span><span><i class="c-prot"></i>${m[0]} g</span><span><i class="c-carb"></i>${m[1]} g</span><span><i class="c-gras"></i>${m[2]} g</span></div>
      ${tag ? `<span class="peq" style="display:flex;align-items:center;gap:5px;color:var(--exito);font-weight:700"><i class="ti ti-circle-check" style="font-size:16px"></i>${tag}</span>` : ''}</div>
    </article>`;
  const MACROS_PLATO = { lowcarb: [[32, 22, 18, 480], [38, 18, 16, 450], [36, 20, 19, 500], [34, 24, 15, 470], [22, 38, 14, 430]], mediterranea: [[30, 55, 14, 560], [28, 50, 16, 540], [22, 64, 15, 580], [32, 52, 17, 590], [30, 48, 16, 550]], cetogenica: [[34, 6, 38, 520], [18, 8, 44, 510], [26, 5, 40, 500], [30, 7, 36, 490], [32, 6, 34, 470]], hiperproteica: [[45, 52, 14, 640], [42, 58, 18, 680], [44, 60, 16, 670], [46, 50, 15, 650], [43, 55, 14, 640]] };
  G.MACROS_PLATO = MACROS_PLATO;
  const SEM = ['Lun 7', 'Mar 8 · feriado', 'Mié 9', 'Jue 10', 'Vie 11'];
  G.platosLinea = (id, n = 5) => L[id].platos.slice(0, n).map((pl, i) => { const m = MACROS_PLATO[id][i]; return G.cardPlato(G.fotoPlato(L[id].fotos[i]), ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'][i], pl, m[3], m, i === 1 ? 'Sin lactosa' : i === 3 ? 'Sin gluten' : ''); }).join('');

  /* ============ PORTADA ============ */
  P.inicio = () => {
    const c = G.CMS.portada; const [stN, st1, st2] = (c.sticker || '').split('|');
    return `
    <section class="hero"><div class="wrap hero-g">
      <div>
        <span class="sello"><i class="ti ti-heart-handshake" style="font-size:15px"></i>Desde 2009 · más de 5,000 clientes</span>
        <h1 class="h-hero mt16">${G.esc(c.titulo)} <span class="mag">${G.esc(c.titulo2)}</span></h1>
        <p class="sub mt16" style="font-size:17px;max-width:520px">${G.esc(c.bajada)}</p>
        <div class="cta"><a class="btn pri" href="#/arma/1">${G.esc(c.cta)}<i class="ti ti-arrow-right"></i></a><a class="btn sec" href="#/quiz/1"><img src="recursos/ilus/nutri.png" alt="" style="width:26px">${G.esc(c.cta2)}</a></div>
        <div class="hero-datos">
          <div><b>${G.soles(G.desde('lowcarb'))}</b><small>almuerzo por día</small></div>
          <div><b>16</b><small>distritos con delivery gratis</small></div>
          <div><b>600</b><small>recetas que rotan</small></div>
        </div>
      </div>
      <div class="hero-visual">
        <span class="bloque-hero b-${c.color}"></span>
        <img class="pers" src="recursos/ilus/mujer-bowl-recogido.png" alt="">
        <div class="foto-hero"><img src="${c.foto}" alt="Bolsa y bowl de getUP"></div>
        ${stN ? `<span class="sticker"><span><b>${stN}</b><br><small>${st1 || ''}<br>${st2 || ''}</small></span></span>` : ''}
        <div class="tarjeta-mia"><img src="recursos/ilus/nutri.png" alt=""><div><b>Mía</b> · «¿Te digo si llegamos a tu casa? Pásame tu distrito.»</div></div>
      </div>
    </div></section>

    <section style="padding:14px 0 6px"><div class="wrap"><div class="desliza" style="margin:0;padding:4px 0 10px">
      ${[['ti-tools-kitchen-2', 'Cocina propia', 'de 100 m² en Lima'], ['ti-refresh', '600 recetas', 'el menú cambia cada semana'], ['ti-truck-delivery', 'Entrega diaria', 'lunes a viernes, 6 am a 12 m'], ['ti-certificate', 'Nutricionistas', 'arman cada línea'], ['ti-leaf', 'Empaques', 'ecoamigables']].map(([i, t, s]) => `<div class="fila card borde" style="padding:12px 16px;border-radius:22px;background:#fff;min-width:230px"><span class="badge neg" style="width:40px;height:40px;border-radius:14px"><i class="ti ${i}" style="font-size:20px"></i></span><div><b style="font-size:14px">${t}</b><div class="peq">${s}</div></div></div>`).join('')}
    </div></div></section>

    <section class="sec" id="pasos"><div class="wrap">
      ${cab('Cómo funciona', 'Tu comida resuelta en 4 pasos', 'Sin cocinar, sin pensar qué comer y sin sorpresas en el precio.')}
      <div class="pasos">
        ${[['corredora', 'naranja', 'Elige tu objetivo', 'Bajar de peso, ganar músculo o comer sano. Mía te ayuda en 2 minutos.'], ['mujer-ok-mesa', 'amarillo', 'Arma tu plan', 'Línea, comidas, días y fecha de inicio. Ves el precio al instante.'], ['hombre-laptop', 'azul', 'Recibe en casa u oficina', 'De lunes a viernes, de 6 a 9 am o de 9 am a 12 m.'], ['hombre-celular', 'verde', 'Sigue tu avance en la app', 'Cambia tu dirección, suspende días y mira tu menú en migetup.com.']].map(([img, col, t, s], i) => `<div class="paso">${G.ilu(img, col, '')}<div><span class="n">PASO ${i + 1}</span><h3>${t}</h3><p class="peq">${s}</p></div>${i < 3 ? '<span class="flecha solo-pc"><i class="ti ti-arrow-right"></i></span>' : ''}</div>`).join('')}
      </div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      ${cabFila('4 líneas', 'Elige cómo quieres comer', 'Cada línea tiene su propio menú, sus calorías y sus macros. Puedes cambiar de línea cuando quieras.', '<a class="lnk" href="#/linea/lowcarb">Comparar líneas<i class="ti ti-arrow-right"></i></a>')}
      <div class="grid g4">${G.ORDEN_LINEAS.map(id => G.cardLinea(id)).join('')}</div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      <div class="banda-mia"><div class="grid g2" style="align-items:center;gap:28px">
        <div class="col gap16">
          <div class="fila gap16"><span class="av-gde"><img src="recursos/ilus/nutri.png" alt="Mía"></span><div><span class="etq" style="color:rgba(255,255,255,.6)">Asistente virtual</span><h2 class="h-2" style="margin-top:6px">Mía piensa en todo <span class="mag">por ti</span></h2></div></div>
          <p style="color:rgba(255,255,255,.78)">Te pregunta lo justo, te recomienda la línea y el plan, revisa si llegamos a tu dirección, te cotiza con el precio web y te deja listo para pagar. También responde dudas del menú, horarios y alergias.</p>
          <ul class="lista-ok">${['Recomienda línea y plan según tu objetivo', 'Valida tu dirección en el mapa de reparto', 'Cotiza con el precio web, sin letras chicas', 'Toma tus datos y te lleva al pago'].map(t => `<li><i class="ti ti-circle-check"></i>${t}</li>`).join('')}</ul>
          <div class="fila" style="flex-wrap:wrap;gap:10px"><a class="btn bla" href="#/quiz/1">Hacer el quiz</a><a class="btn fan" href="#/mia">Hablar con Mía</a></div>
        </div>
        <div class="col gap10" style="background:var(--crema);border-radius:26px;padding:16px;color:var(--negro)">
          <div class="msg-fila">${G.miaAv()}<div class="msg mia">Hola, soy Mía. ¿Qué te gustaría lograr?</div></div>
          <div class="msg yo">Bajar de peso sin pasar hambre. Almuerzo en la oficina.</div>
          <div class="msg-fila">${G.miaAv()}<div class="msg mia">Te va <b>Low Carb</b>: 1,400 kcal al día y proteína en cada comida. ¿A qué dirección te lo llevamos?</div></div>
          <div class="msg yo ubi"><i class="ti ti-map-pin"></i> Av. José Larco 1301, Miraflores</div>
          <div class="msg-fila">${G.miaAv()}<div class="msg mia"><b style="color:var(--exito)">Sí llegamos, delivery gratis.</b> Almuerzo + cena, 20 días + 2 de regalo: <b>${G.soles(56 * 20)}</b>.</div></div>
        </div>
      </div></div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      ${cabFila('Planes', 'Los más pedidos', 'Precios web por día. Paga 20, 40 o 60 días y recibe días de regalo.', '<a class="lnk" href="#/planes">Ver todos los planes<i class="ti ti-arrow-right"></i></a>')}
      <div class="grid g4">${G.CMS.destacados.filter(id => G.PLANES[id]).map(G.cardPlan).join('')}</div>
    </div></section>

    <section class="sec" style="padding-top:0;overflow:hidden"><div class="wrap">
      ${cabFila('Menú de la semana · 7 al 11 de diciembre', `Esta semana en ${L[G.CMS.menuDestacado].nombre}`, 'Fotos reales de cocina. Cada plato con sus calorías y sus macros.', '<a class="lnk" href="#/menu">Ver el menú completo<i class="ti ti-arrow-right"></i></a>')}
      <div class="desliza">${G.platosLinea(G.CMS.menuDestacado)}</div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      <div class="grid g2" style="align-items:center;gap:28px">
        <div class="col gap16">
          <span class="etq">Cobertura</span><h2 class="h-2 subraya">¿Llegamos a tu casa?</h2>
          <p class="sub mt8">Escribe tu dirección o usa tu ubicación. Te decimos al instante si hay delivery gratis, recargo o si aún no llegamos.</p>
          <div class="col gap10"><div class="inp-ic"><i class="ti ti-search"></i><input class="inp" value="${G.esc(G.DIRECCIONES.gratis.texto)}" aria-label="Dirección"></div>
          <div class="fila" style="flex-wrap:wrap"><button class="btn sec chico" onclick="location.hash='#/cobertura'"><i class="ti ti-current-location"></i>Usar mi ubicación</button><a class="btn pri chico" href="#/cobertura">Ver el mapa</a></div></div>
          ${G.resultadoCob('gratis', 'Miraflores')}
        </div>
        <div>${G.mapa({ sel: 'Miraflores' })}<div class="mt16">${G.leyendaZonas()}</div></div>
      </div>
    </div></section>

    <section class="sec" style="padding-top:0;overflow:hidden"><div class="wrap">
      <div class="sec-cab fila"><div class="col gap10"><span class="etq">Testimonios</span><h2 class="h-2 subraya">Lo que dicen de getUP</h2></div><div class="fila"><span class="num" style="font-size:46px;line-height:1">4.8</span><div>${G.estrellas()}<div class="peq">más de 500 reseñas</div></div></div></div>
      <div class="desliza">${G.TESTIMONIOS.map(G.cardTestimonio).join('')}</div>
    </div></section>

    <section class="sec" style="padding-top:0"><div class="wrap"><div class="grid g2" style="gap:20px">
      <a class="card" href="#/empresas" style="display:flex;gap:16px;align-items:center;overflow:hidden"><div style="flex:1"><span class="etq">Empresas</span><h3 class="h-3 mt8">Almuerzos para tu equipo</h3><p class="peq mt8">Una sola entrega en tu oficina, factura y cada persona con su línea.</p><span class="lnk mt8">Cotizar<i class="ti ti-arrow-right"></i></span></div>${G.ilu('hombre-wrap', 'azul-t', '170px', '')}</a>
      <a class="card" href="#/empresas" style="display:flex;gap:16px;align-items:center;overflow:hidden"><div style="flex:1"><span class="etq">Familias y parejas</span><h3 class="h-3 mt8">Un plan para cada uno</h3><p class="peq mt8">Misma dirección, una entrega. Cada quien con su línea y su porción.</p><span class="lnk mt8">Ver cómo funciona<i class="ti ti-arrow-right"></i></span></div>${G.ilu('mujer-bowl-manzana', 'naranja-t', '170px', '')}</a>
    </div></div></section>

    <section class="sec" style="padding-top:0"><div class="wrap"><div class="grid g2" style="gap:28px">
      <div>${cab('Ayuda', 'Preguntas frecuentes', '')}<a class="btn sec chico" href="#/preguntas">Ver todas</a></div>
      <div>${G.CMS.faq.slice(0, 4).map(f => `<details class="acor"><summary>${G.esc(f.p)}<i class="ti ti-chevron-down"></i></summary><div class="resp">${G.esc(f.r)}</div></details>`).join('')}</div>
    </div></div></section>

    <section class="sec" style="padding-top:0"><div class="wrap">
      <div class="card negra" style="display:grid;gap:20px;align-items:center;overflow:hidden;position:relative">
        <div class="col gap10" style="position:relative;z-index:1"><span class="etq">Prueba sin compromiso</span><h2 class="h-1">3 días de prueba desde ${G.soles(G.desde('lowcarb') * 3)}</h2><p class="sub">Si te gusta, sigues con el plan que elijas. Tu primera entrega puede ser el ${G.fechaLarga('2026-12-04')}.</p><div class="fila mt8" style="flex-wrap:wrap"><a class="btn bla" href="#/arma/1">Arma tu plan</a><a class="btn fan" href="#/quiz/1">Haz el quiz</a></div></div>
      </div>
    </div></section>`;
  };
  G.cardTestimonio = t => `<article class="prueba">${G.estrellas()}<b class="h-4 tit">${t.t}</b><q>${t.q}</q><div class="autor"><span class="av b-${t.c}-t">${t.a[0]}</span><div><b style="font-size:14px">${t.a}</b><div class="peq">${t.f}</div></div></div></article>`;

  /* ============ PLANES ============ */
  P.planes = () => `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="grid g2" style="align-items:center;gap:20px">
        <div class="col gap10"><span class="etq">Planes</span><h1 class="h-1">Un plan para cada objetivo</h1><p class="sub">Todos los precios son el <b>precio web</b> por día. Mientras más días, más días de regalo.</p></div>
        <div class="card crema fila gap16" style="padding:16px">${G.miaAv('av-gde')}<div style="flex:1"><b>¿No sabes cuál elegir?</b><p class="peq">Mía te recomienda uno en 2 minutos.</p></div><a class="btn pri chico" href="#/quiz/1">Hacer el quiz</a></div>
      </div>
      <h2 class="h-3 mt32" style="margin-bottom:16px">Por objetivo</h2>
      <div class="grid g4">${['fitstart', 'reset15', 'muscleup', 'officefit'].map(G.cardPlan).join('')}</div>
      <h2 class="h-3 mt32" style="margin-bottom:16px">Por comidas</h2>
      <div class="grid g3">${['almuerzo', 'almuerzo-cena', 'completa'].map(G.cardPlan).join('')}</div>
      <div class="card mt32" style="overflow-x:auto"><h3 class="h-3" style="margin-bottom:12px">Precio web por día, según línea</h3>
        <table class="tabla" style="min-width:560px"><thead><tr><th>Comidas</th>${G.ORDEN_LINEAS.map(l => `<th>${L[l].nombre}</th>`).join('')}</tr></thead><tbody>
        ${[['Almuerzo', ['almuerzo']], ['Almuerzo + Cena', ['almuerzo', 'cena']], ['Desayuno + Almuerzo', ['desayuno', 'almuerzo']], ['Completa (4 comidas)', ['desayuno', 'almuerzo', 'cena', 'snack']]].map(([n, cs]) => `<tr><td><b>${n}</b></td>${G.ORDEN_LINEAS.map(l => `<td class="num" style="font-size:18px">${G.soles(G.precioDia(l, cs))}</td>`).join('')}</tr>`).join('')}
        </tbody></table><p class="peq mt16">Paquetes: ${G.CMS.paquetes.map(p => `${p.dias} días${p.regalo ? ' + ' + p.regalo + ' de regalo' : ''}`).join(' · ')}. Delivery gratis en 16 distritos.</p></div>
    </div></section>`;

  /* ============ DETALLE DE PLAN ============ */
  P.plan = id => {
    const p = G.PLANES[id] || G.PLANES['almuerzo-cena'];
    const lin = G._lineaPlan && G._lineaPlan.id === p.id ? G._lineaPlan.l : p.linea;
    const opcDias = p.tipo === 'objetivo' && p.regalo != null ? [3, p.dias] : G.CMS.paquetes.map(x => x.dias);
    const dsel = G._diasPlan && G._diasPlan.id === p.id ? G._diasPlan.d : p.dias;
    const reg = p.regalo != null && dsel === p.dias ? p.regalo : (G.paq(dsel).regalo || 0);
    const dia = G.precioDia(lin, p.comidas);
    const fotos = { 'almuerzo': [65, 66, 72, 70], 'almuerzo-cena': [57, 51_2, 60, 71], 'completa': [69, 55, 53_1, 58], 'fitstart': [55, 62, 66, 68], 'reset15': [63, 62, 55, 69], 'muscleup': [72, 75, 67, 60], 'officefit': [66, 69, 65, 72] }[p.id] || [65, 66, 72, 70];
    const ff = n => `recursos/fotos/web/plato-${String(n).replace('512', '51_2').replace('531', '53_1')}.jpg`;
    return `
    <div class="wrap"><nav class="migas"><a href="#/">Inicio</a><i class="ti ti-chevron-right"></i><a href="#/planes">Planes</a><i class="ti ti-chevron-right"></i><span>${p.nombre}</span></nav></div>
    <section class="sec" style="padding-top:18px"><div class="wrap grid g2" style="gap:28px;align-items:start">
      <div class="col gap10">
        ${G.foto(p.foto, p.nombre, '', 'aspect-ratio:1/1;border-radius:30px')}
        <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:10px">${fotos.slice(1).map(n => G.foto(ff(n), '', '', 'aspect-ratio:1/1;border-radius:18px')).join('')}</div>
        <p class="peq"><i class="ti ti-camera" style="font-size:15px"></i> Fotos reales de nuestra cocina.</p>
      </div>
      <div class="col gap16">
        <span class="etq">${p.tipo === 'objetivo' ? 'Plan por objetivo' : 'Plan por comidas'} · ${p.para}</span>
        <h1 class="h-1">${p.nombre}</h1>
        <p class="sub" style="font-size:16px">${p.bajada}</p>
        <div class="col gap10"><span class="etq-campo" style="font-weight:700;font-size:13px">Línea</span>
          <div class="chips">${G.ORDEN_LINEAS.map(l => `<button class="chip ${l === lin ? 'on' : ''}" onclick="G._lineaPlan={id:'${p.id}',l:'${l}'};G.render()"><span style="width:12px;height:12px;border-radius:50%;background:var(--${L[l].color})"></span>${L[l].nombre}</button>`).join('')}</div></div>
        <div class="col gap10"><span style="font-weight:700;font-size:13px">Días</span>
          <div class="chips">${opcDias.map(d => { const r = p.regalo != null && d === p.dias ? p.regalo : G.paq(d).regalo; return `<button class="chip ${d === dsel ? 'on' : ''}" onclick="G._diasPlan={id:'${p.id}',d:${d}};G.render()">${d === 3 ? '3 días de prueba' : d + ' días'}${r ? ` <span class="sello mag" style="padding:3px 6px">+${r}</span>` : ''}</button>`; }).join('')}</div></div>
        <div class="card negra">
          <div class="fila entre" style="align-items:flex-end;flex-wrap:wrap;gap:12px">
            <div><span class="etq">Precio web</span><div class="precio mt8"><span class="mon">S/</span><span class="val">${(dia * dsel).toLocaleString('es-PE')}</span><span class="por">${dsel} días${reg ? ' + ' + reg + ' de regalo' : ''}</span></div><div class="peq mt8">${G.soles(dia)} por día · ${G.comidasTxt(p.comidas)} · ${L[lin].nombre}</div></div>
            <span class="sello" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2)"><i class="ti ti-truck-delivery" style="font-size:14px"></i>Delivery gratis en 16 distritos</span>
          </div>
          <div class="sep"></div>
          <div class="col gap10"><a class="btn bla ancho" href="#/arma/1" onclick="Object.assign(G.E,{linea:'${lin}',comidas:${JSON.stringify(p.comidas).replace(/"/g, "'")},paquete:${dsel}${p.regalo != null && dsel === p.dias ? ',regalo:' + p.regalo : ''}});G.guardarE()">Armar este plan<i class="ti ti-arrow-right"></i></a><button class="btn fan ancho" onclick="G.abrirMia()"><img src="recursos/ilus/nutri.png" alt="" style="width:24px;background:#fff;border-radius:50%">Preguntarle a Mía</button></div>
        </div>
        <ul class="lista-ok">${['Cocinado el mismo día con ingredientes frescos', 'Registras gratis hasta 3 alimentos que no quieres', 'Cambias de línea sin costo (solo la diferencia de tarifa)', 'Suspendes días desde la app y se pasan al final'].map(t => `<li><i class="ti ti-circle-check"></i>${t}</li>`).join('')}</ul>
      </div>
    </div></section>
    <section class="sec" style="padding-top:0"><div class="wrap">
      ${cab('Qué incluye', 'Cada día recibes', '')}
      <div class="grid g4">${p.comidas.map(cid => { const c = G.COMIDAS.find(x => x.id === cid); return `<div class="card fila gap16"><span class="badge b-${c.color}"><i class="ti ${c.ic}"></i></span><div><b>${c.nombre}</b><div class="peq">${c.det}</div></div></div>`; }).join('')}
      <div class="card fila gap16"><span class="badge b-crema"><i class="ti ti-clock"></i></span><div><b>Un solo despacho</b><div class="peq">6 – 9 am o 9 am – 12 m</div></div></div></div>
    </div></section>
    <section class="sec" style="padding-top:0;overflow:hidden"><div class="wrap">
      ${cabFila('Ejemplo de menú', `Así se ve una semana en ${L[lin].nombre}`, '', `<a class="lnk" href="#/linea/${lin}">Conocer ${L[lin].nombre}<i class="ti ti-arrow-right"></i></a>`)}
      <div class="desliza">${G.platosLinea(lin)}</div>
    </div></section>`;
  };

  /* ============ LÍNEA ============ */
  P.linea = id => {
    const l = L[id] || L.lowcarb; id = l.id;
    return `
    <div class="wrap" style="padding-top:16px"><div class="tabs-lineas">${G.ORDEN_LINEAS.map(x => `<a href="#/linea/${x}" class="${x === id ? 'on' : ''}"><span class="p" style="background:var(--${L[x].color})"></span>${L[x].nombre}</a>`).join('')}</div></div>
    <section class="linea-hero"><div class="wrap linea-hero-g">
      <div class="col gap16">
        <span class="etq">Línea</span>
        <h1 class="h-hero">${l.nombre}</h1>
        <p class="sub" style="font-size:17px">${l.corto} ${l.frase}</p>
        <div class="chips"><span class="sello neg">${l.kcal} kcal al día</span><span class="sello">Proteína ${l.macros.p} %</span><span class="sello">Desde ${G.soles(G.desde(id))} por día</span></div>
        <div class="fila mt8" style="flex-wrap:wrap"><a class="btn pri" href="#/arma/2" onclick="G.E.linea='${id}';G.guardarE()">Armar con ${l.nombre}<i class="ti ti-arrow-right"></i></a><a class="btn sec" href="#/menu">Ver el menú</a></div>
      </div>
      <div style="position:relative">${G.ilu(l.ilu, l.color, '')}<div class="foto" style="position:absolute;left:-6px;bottom:-14px;width:38%;aspect-ratio:1;border-radius:24px;border:5px solid #fff;box-shadow:var(--sombra-2);transform:rotate(-4deg)"><img src="${G.fotoPlato(l.fotos[0])}" alt=""></div><span class="sticker" style="position:absolute;right:6px;top:10px"><span><b>${l.macros.p}%</b><br><small>proteína</small></span></span></div>
    </div></section>
    <section class="sec"><div class="wrap">
      ${cab('Para quién es', `${l.nombre} es para ti si…`, '')}
      <div class="grid g3">${l.para.map((t, i) => `<div class="card fila gap16"><span class="badge b-${l.color}-t" style="${l.color === 'magenta' ? 'background:var(--mag-100)' : ''}"><i class="ti ${['ti-target-arrow', 'ti-sun', 'ti-heart'][i]}"></i></span><b style="font-size:15px">${t}</b></div>`).join('')}</div>
    </div></section>
    <section class="sec" style="padding-top:0"><div class="wrap grid g2" style="gap:20px">
      <div class="card"><span class="etq">Macros del día</span><h3 class="h-3 mt8">Cómo se reparte tu día</h3>
        <div class="fila gap24 mt24" style="flex-wrap:wrap">${G.anillo(l.macros, l.kcal.split(' ')[0])}<div style="flex:1;min-width:180px">${G.leyendaMacros(l.macros)}</div></div>
        <p class="peq mt24" style="font-size:14px">${l.frase}</p></div>
      <div class="card"><span class="etq">Qué incluye</span><h3 class="h-3 mt8">Precio web por comida</h3>
        <div class="col mt16">${G.COMIDAS.map(c => `<div class="linea-res" style="align-items:center;border-bottom:1px solid var(--borde);padding:10px 0"><span class="fila"><span class="badge b-${c.color}-t" style="width:36px;height:36px;border-radius:12px"><i class="ti ${c.ic}" style="font-size:18px"></i></span><span><b>${c.nombre}</b><br><span class="peq">${c.det}</span></span></span><b class="num" style="font-size:19px">${G.soles(G.CMS.precios[id][c.id])}</b></div>`).join('')}</div>
        <p class="peq mt16">Por día. Almuerzo + cena: <b>${G.soles(G.precioDia(id, ['almuerzo', 'cena']))}</b>.</p></div>
    </div></section>
    <section class="sec" style="padding-top:0;overflow:hidden"><div class="wrap">
      ${cabFila('Ejemplo de menú', 'Una semana de ' + l.nombre, 'El menú cambia cada semana; estos son platos de ejemplo.', '<a class="lnk" href="#/menu">Menú de esta semana<i class="ti ti-arrow-right"></i></a>')}
      <div class="desliza">${G.platosLinea(id)}</div>
    </div></section>
    <section class="sec" style="padding-top:0"><div class="wrap grid g2" style="gap:28px">
      <div>${cab('Preguntas', `Sobre ${l.nombre}`, '')}<div class="card crema fila gap16" style="padding:16px">${G.miaAv('av-gde')}<div style="flex:1"><b>¿Otra duda?</b><p class="peq">Mía conoce el menú y los ingredientes de cada plato.</p></div><button class="btn pri chico" onclick="G.abrirMia()">Preguntar</button></div></div>
      <div>${l.faq.map(([q, r]) => `<details class="acor" open><summary>${q}<i class="ti ti-chevron-down"></i></summary><div class="resp">${r}</div></details>`).join('')}</div>
    </div></section>`;
  };

  /* ============ MENÚ ============ */
  P.menu = () => {
    const lin = G._menuLinea || G.CMS.menuDestacado;
    const l = L[lin];
    const cenas = { lowcarb: ['Crema de zapallo y pollo', 'Feriado', 'Tortilla de verduras', 'Ensalada tibia de atún', 'Sopa de verduras con pollo'], mediterranea: ['Crema de zapallo', 'Feriado', 'Ensalada de garbanzos', 'Pescado al horno', 'Sopa minestrone'], cetogenica: ['Huevos con palta', 'Feriado', 'Caldo de salmón', 'Ensalada César sin crutones', 'Albóndigas en salsa'], hiperproteica: ['Pollo a la plancha', 'Feriado', 'Bowl de atún y quinua', 'Res salteada', 'Pechuga con verduras'] }[lin];
    return `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="sec-cab fila"><div class="col gap10"><span class="etq">Menú de la semana</span><h1 class="h-1">Lunes 7 al viernes 11 de diciembre</h1><p class="sub">Fotos de nuestra cocina. El martes 8 es feriado: no hay entregas y ese día se pasa al final de tu plan.</p></div>
      <div class="seg" style="min-width:260px"><button class="on">Esta semana</button><button>14 – 18 dic</button></div></div>
      <div class="tabs-lineas" style="margin-bottom:20px">${G.ORDEN_LINEAS.map(x => `<a href="javascript:void(0)" onclick="G._menuLinea='${x}';G.render()" class="${x === lin ? 'on' : ''}"><span class="p" style="background:var(--${L[x].color})"></span>${L[x].nombre}</a>`).join('')}</div>
      <div class="grid g3">
        ${[0, 2, 3, 4].map(i => { const m = MACROS_PLATO[lin][i]; return `<article class="card" style="padding:0;overflow:hidden">${G.foto(G.fotoPlato(l.fotos[i]), l.platos[i], '', 'aspect-ratio:16/10;border-radius:0')}<div style="padding:18px" class="col gap10"><div class="fila entre"><span class="etq">${['Lunes 7', '', 'Miércoles 9', 'Jueves 10', 'Viernes 11'][i]}</span><span class="sello ${i === 3 ? 'ver' : ''}">${i === 3 ? 'Sin gluten' : 'Almuerzo'}</span></div><h3 class="h-4 tit" style="font-size:18px">${l.platos[i]}</h3><div class="macros-mini"><span class="num" style="color:var(--negro)">${m[3]} kcal</span><span><i class="c-prot"></i>Prot ${m[0]} g</span><span><i class="c-carb"></i>Carb ${m[1]} g</span><span><i class="c-gras"></i>Grasa ${m[2]} g</span></div><div class="sep" style="margin:6px 0"></div><div class="fila peq"><i class="ti ti-moon"></i>Cena: <b style="color:var(--negro)">${cenas[i]}</b></div><div class="fila peq"><i class="ti ti-apple"></i>Merienda: <b style="color:var(--negro)">${['Fruta de temporada', '', 'Yogurt con granola', 'Compota de quinua', 'Mix de frutos secos'][i]}</b></div></div></article>`; }).join('')}
        <article class="card crema vacio-ilu" style="justify-content:center">${G.ilu('luna', 'naranja-t', '150px')}<span class="etq">Martes 8</span><h3 class="h-4 tit" style="font-size:18px">Feriado: descansamos</h3><p class="peq">Ese día no cuenta en tu plan. Tu plan termina un día después, solito.</p></article>
        <article class="card negra col gap10" style="justify-content:center"><span class="etq">Para ti</span><h3 class="h-3">¿Tienes alergias o algo que no comes?</h3><p class="sub">Mía filtra el menú por ti y la cocina lo verifica plato a plato.</p><button class="btn bla mt8" onclick="G.abrirMia()">Filtrar con Mía</button></article>
      </div>
    </div></section>
    <section class="sec" style="padding-top:0"><div class="wrap">
      ${cab('Así llega', 'Hecho hoy, en nuestra cocina', 'Fotos reales de la producción del día: bowls sellados, con tu nombre y tu línea.')}
      <div class="grid" style="grid-template-columns:repeat(2,1fr);gap:10px">${[55, 63, 69, 72, 57, 65, 70, 68].map((n, i) => G.foto(`recursos/fotos/web/plato-${n}.jpg`, '', i > 3 ? 'solo-pc' : '', 'aspect-ratio:1/1;border-radius:22px')).join('')}</div>
    </div></section>
    <style>@media(min-width:1024px){.sec .grid[style*="repeat(2,1fr)"]{grid-template-columns:repeat(4,1fr)!important}}</style>`;
  };

  /* ============ TESTIMONIOS ============ */
  P.testimonios = () => `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="grid g2" style="align-items:center;gap:24px">
        <div class="col gap10"><span class="etq">Testimonios</span><h1 class="h-1">Gracias por confiarnos tu alimentación</h1><p class="sub">Tenemos clientes que nos eligen año a año desde que abrimos en 2009.</p>
          <div class="fila gap24 mt16" style="flex-wrap:wrap"><div><span class="num" style="font-size:64px;line-height:1">4.8</span><div>${G.estrellas()}</div><div class="peq">más de 500 reseñas</div></div><div><span class="num" style="font-size:64px;line-height:1">5,000+</span><div class="peq">clientes desde 2009</div></div></div></div>
        ${G.ilu('mujer-corazon', 'magenta-t', '300px', 'cab-ilu')}
      </div>
      <div class="grid g3 mt32">${G.TESTIMONIOS.concat([{ t: 'Puntuales siempre', q: 'Siete meses con ellos y nunca me quedé sin almuerzo. Si un día no estoy, lo suspendo desde la app.', a: 'Valeria M.', f: 'ejemplo', c: 'verde' }, { t: 'Me ordenó el día', q: 'Antes almorzaba lo que encontraba. Ahora llego a la cena sin ansiedad y duermo mejor.', a: 'Jorge T.', f: 'ejemplo', c: 'azul' }]).map(t => G.cardTestimonio(t).replace('class="prueba"', 'class="prueba" style="max-width:none"')).join('')}</div>
      <p class="peq mt16">Los testimonios marcados «ejemplo» son de muestra para la maqueta.</p>
    </div></section>`;

  /* ============ PREGUNTAS ============ */
  P.preguntas = () => {
    const cats = [...new Set(G.CMS.faq.map(f => f.cat))];
    return `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="grid g2" style="align-items:center;gap:20px">
        <div class="col gap10"><span class="etq">Ayuda</span><h1 class="h-1">Preguntas frecuentes</h1><div class="inp-ic mt8"><i class="ti ti-search"></i><input class="inp" placeholder="Busca: delivery, alergias, pagos…" aria-label="Buscar"></div><div class="chips mt8">${cats.map((c, i) => `<button class="chip ${i === 0 ? '' : ''}">${c}</button>`).join('')}</div></div>
        ${G.ilu('mujer-taza', 'azul-t', '260px', 'cab-ilu')}
      </div>
      <div class="grid g2 mt32" style="gap:28px;align-items:start">
        <div>${G.CMS.faq.map(f => `<details class="acor"><summary><span class="sello" style="flex:none">${f.cat}</span>${G.esc(f.p)}<i class="ti ti-chevron-down"></i></summary><div class="resp">${G.esc(f.r)}</div></details>`).join('')}</div>
        <div class="card negra col gap16" style="position:sticky;top:100px">${G.miaAv('av-gde').replace('av-gde', 'av-gde" style="width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center')}<h3 class="h-3">¿No está tu duda?</h3><p class="sub">Pregúntale a Mía: conoce el menú, los horarios, la cobertura y tu pedido. Si hace falta, te pasa con una asesora.</p><div class="fila" style="flex-wrap:wrap"><button class="btn bla" onclick="G.abrirMia()">Preguntar a Mía</button><a class="btn fan" href="https://wa.me/51953000000" target="_blank"><i class="ti ti-brand-whatsapp"></i>WhatsApp</a></div></div>
      </div>
    </div></section>`;
  };

  /* ============ NOSOTROS (Familia getUP + prensa) ============ */
  P.nosotros = () => `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="col gap10" style="max-width:760px"><span class="etq">Familia getUP</span><h1 class="h-1">Una familia de verdad</h1><p class="sub" style="font-size:16px">Somos un equipo joven, orgulloso de dar bienestar a nuestros clientes y al medio ambiente. getUP significa «levántate»: empezar a hacer, no rendirse.</p></div>
      <div class="grid g3 mt32">${[['Cabecera_Produccion_getUP', 'Cocina'], ['Cabecera_Nutricion_getUP', 'Nutrición'], ['Cabecera_Motorizados_2_getUP', 'Reparto']].map(([f, t]) => `<div class="col gap10">${G.foto('recursos/fotos/web/' + f + '.jpg', t, '', 'aspect-ratio:10/3;border-radius:22px')}<b>${t}</b></div>`).join('')}</div>
      <div class="grid g2 mt32" style="gap:20px">
        <div class="card negra"><span class="etq">Propósito</span><h3 class="h-3 mt8">Cuidar la salud, la alimentación y el tiempo de nuestros clientes.</h3></div>
        <div class="card"><span class="etq">Visión</span><h3 class="h-3 mt8">Ser la principal empresa de alimentación saludable del Perú, con tecnología que simplifica la vida.</h3></div>
      </div>
      <div class="grid g4 mt24">${[['ti-flame', 'Pasión', 'Compromiso en cuerpo y alma con lo que hacemos.', 'naranja'], ['ti-award', 'Excelencia', 'El mejor producto y el mejor servicio.', 'amarillo'], ['ti-arrows-exchange', 'Coherencia', 'Predicamos con el ejemplo.', 'verde'], ['ti-shield-heart', 'Confianza', 'Siempre estaremos aquí para ti.', 'azul']].map(([i, t, s, c]) => `<div class="card"><span class="badge b-${c}"><i class="ti ${i}"></i></span><h3 class="h-4 tit mt16" style="font-size:18px">${t}</h3><p class="peq mt8">${s}</p></div>`).join('')}</div>
    </div></section>
    <section class="sec" style="padding-top:0"><div class="wrap">
      ${cab('getUP en prensa', 'Nos contaron desde el inicio', 'Algunas apariciones de nuestros primeros años.')}
      <div class="grid g4">${[['El Comercio', 'Revista Somos', '2011'], ['Gestión', 'Gastronomía', '2010'], ['Caretas', 'Ellos y Ellas', '2010'], ['La República', 'Revista Domingo', '2011'], ['Perú 21', 'Economía', '2011'], ['El Comercio', 'Mi Empresa', '2011'], ['Publimetro', 'Especial Navidad', '2016'], ['Revista Fausto', 'Nutrición', '2013']].map(([m, s, a]) => `<div class="card borde fila gap16" style="padding:16px"><span class="badge b-crema"><i class="ti ti-news"></i></span><div><b>${m}</b><div class="peq">${s} · ${a}</div></div></div>`).join('')}</div>
    </div></section>`;

  /* ============ EMPRESAS Y FAMILIAS ============ */
  P.empresas = () => `
    <section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="grid g2" style="align-items:center;gap:24px"><div class="col gap10"><span class="etq">Empresas y familias</span><h1 class="h-1">Comida sana para tu equipo y tu casa</h1><p class="sub" style="font-size:16px">Una sola entrega, cada persona con su línea, su porción y sus restricciones.</p></div>${G.ilu('hombre-laptop', 'azul', '300px', 'cab-ilu')}</div>
      <div class="grid g2 mt32" style="gap:20px">
        <div class="card col gap16"><span class="badge neg"><i class="ti ti-building"></i></span><h2 class="h-3">Para empresas</h2><ul class="lista-ok">${['Almuerzos en la oficina antes del mediodía', 'Una entrega para todo el equipo', 'Factura electrónica mensual', 'Cada persona elige su línea desde su celular', 'Reporte de consumo para RR. HH.'].map(t => `<li><i class="ti ti-circle-check"></i>${t}</li>`).join('')}</ul></div>
        <div class="card col gap16"><span class="badge b-naranja"><i class="ti ti-users"></i></span><h2 class="h-3">Para parejas y familias</h2><ul class="lista-ok">${['Un plan por persona, cada uno con su línea', 'Misma dirección y un solo despacho', 'Cada quien ve su menú en su propia app', 'Pagas todo junto o cada uno lo suyo'].map(t => `<li><i class="ti ti-circle-check"></i>${t}</li>`).join('')}</ul><button class="btn sec" onclick="G.abrirMia()">Armarlo con Mía</button></div>
      </div>
      <div class="card mt32"><div class="grid g2" style="gap:24px"><div class="col gap10"><span class="etq">Cotiza para tu empresa</span><h2 class="h-2">Te respondemos el mismo día</h2><p class="sub">Déjanos tus datos y una asesora te escribe por WhatsApp con la propuesta.</p>${G.ilu('hombre-wrap', 'amarillo-t', '200px')}</div>
        <form class="col gap16" onsubmit="event.preventDefault();G.toast('Listo, te escribimos hoy')"><div class="campo"><label>Empresa</label><input class="inp" placeholder="Nombre de la empresa"></div><div class="grid g2" style="gap:12px"><div class="campo"><label>RUC</label><input class="inp" placeholder="20…"></div><div class="campo"><label>Personas</label><input class="inp" type="number" value="12"></div></div><div class="campo"><label>Distrito de la oficina</label><input class="inp" placeholder="San Isidro"></div><div class="campo"><label>Tu nombre y celular</label><input class="inp" placeholder="Nombre · 9xx xxx xxx"></div><button class="btn pri">Pedir cotización</button></form></div></div>
    </div></section>`;

  /* ============ BLOG ============ */
  P.blog = () => {
    const posts = [['Qué comer antes y después de entrenar', 'Entrenamiento', 'hombre-fuerza', 'azul-t', '5 min'], ['Low Carb o Cetogénica: en qué se diferencian', 'Líneas', 'mujer-bowl', 'verde-t', '6 min'], ['Cómo calentar tu comida getUP en 3 minutos', 'Tips', 'plato', 'naranja-t', '3 min'], ['8 vasos de agua sin aburrirte', 'Hidratación', 'botella', 'azul-t', '4 min'], ['Snacks para la tarde en la oficina', 'Oficina', 'hombre-laptop', 'amarillo-t', '4 min'], ['Dormir mejor empieza en la cena', 'Bienestar', 'luna', 'magenta-t', '5 min']];
    return `<section class="sec" style="padding-top:24px"><div class="wrap">
      <div class="col gap10"><span class="etq">Blog de nutrición</span><h1 class="h-1">Ideas para comer mejor</h1><p class="sub">Escrito por nuestro equipo de nutrición. Sin culpas ni prohibiciones.</p></div>
      <a class="card negra mt24" href="#/blog" style="display:grid;gap:20px;align-items:center;overflow:hidden"><div class="col gap10"><span class="sello mag" style="align-self:flex-start">Destacado</span><h2 class="h-2">Cómo armar un plato que te llene sin pesarte</h2><p class="sub">La regla de la mitad de verduras, un cuarto de proteína y un cuarto de carbohidrato, explicada con platos de nuestra cocina.</p><span class="peq">7 min de lectura</span></div></a>
      <div class="grid g3 mt24">${posts.map(([t, c, i, col, m]) => `<a class="post" href="#/blog">${G.ilu(i, col, '180px')}<div class="cuerpo"><span class="etq">${c} · ${m}</span><h3>${t}</h3></div></a>`).join('')}</div>
    </div></section>`;
  };

  /* ============ LIBRO DE RECLAMACIONES ============ */
  P.reclamaciones = () => `
    <section class="sec" style="padding-top:24px"><div class="wrap" style="max-width:880px">
      <div class="fila gap16"><span class="badge neg" style="width:56px;height:56px"><i class="ti ti-book" style="font-size:28px"></i></span><div><span class="etq">Conforme al Código de Protección y Defensa del Consumidor</span><h1 class="h-1" style="margin-top:6px">Libro de reclamaciones</h1></div></div>
      <div class="card mt24 col gap16">
        <div class="fila entre" style="flex-wrap:wrap;gap:8px"><b>Hoja de reclamación N.º 000184-2026</b><span class="peq">Fecha: 2 de diciembre de 2026</span></div>
        <p class="peq">GET UP DEL PERU S.R.L. · RUC 20555197901 · Lima. Te respondemos en un máximo de 15 días hábiles al correo que indiques.</p>
        <div class="sep" style="margin:4px 0"></div>
        <h3 class="h-4 tit" style="font-size:17px">1. Tus datos</h3>
        <div class="grid g2" style="gap:12px"><div class="campo"><label>Nombre completo</label><input class="inp"></div><div class="campo"><label>DNI / CE</label><input class="inp"></div><div class="campo"><label>Correo</label><input class="inp" type="email"></div><div class="campo"><label>Celular</label><input class="inp"></div></div>
        <div class="campo"><label>Domicilio</label><input class="inp"></div>
        <h3 class="h-4 tit mt8" style="font-size:17px">2. Lo que contrataste</h3>
        <div class="seg" style="max-width:360px"><button class="on">Producto</button><button>Servicio</button></div>
        <div class="grid g2" style="gap:12px"><div class="campo"><label>Monto reclamado</label><input class="inp" placeholder="S/"></div><div class="campo"><label>Pedido o plan</label><input class="inp" placeholder="Ej. Low Carb · 20 días"></div></div>
        <h3 class="h-4 tit mt8" style="font-size:17px">3. Detalle</h3>
        <div class="grid g2" style="gap:10px"><button class="opc on" type="button"><span class="marca"><i class="ti ti-check"></i></span><span><b>Reclamo</b><br><span class="peq">Disconformidad con el producto o servicio</span></span></button><button class="opc" type="button"><span class="marca"></span><span><b>Queja</b><br><span class="peq">Malestar con la atención</span></span></button></div>
        <div class="campo"><label>¿Qué pasó?</label><textarea class="inp"></textarea></div>
        <div class="campo"><label>¿Qué solicitas?</label><textarea class="inp"></textarea></div>
        <label class="fila peq"><input type="checkbox" checked> Declaro que la información es verdadera.</label>
        <button class="btn pri" onclick="G.toast('Reclamo registrado. Te enviamos la copia a tu correo')">Enviar reclamo</button>
      </div>
    </div></section>`;

  /* ============ POLÍTICAS ============ */
  P.politicas = sub => {
    const t = sub || 'delivery';
    const txt = {
      delivery: ['Delivery', ['Entregamos de lunes a viernes, excepto feriados, en dos turnos: de 6 a 9 am o de 9 am a 12 m.', 'No podemos garantizar una hora exacta: el tráfico, las lluvias o los retrasos de otras entregas pueden mover la hora. Si necesitas un rango, avísanos y haremos lo posible.', 'El motorizado sigue tus indicaciones: llamarte al llegar, tocar el timbre o dejarlo en recepción. Si no puede entregar luego de 10 minutos, se retira y te envía un mensaje con la hora de llegada y el tiempo de espera.', 'Si no recibiste tu pedido, escríbenos para coordinar un reenvío. También puedes recogerlo en nuestra cocina con Rappi o Uber.', 'Delivery gratis en San Isidro, Miraflores, Barranco, Surquillo, San Borja, San Miguel, Magdalena, Pueblo Libre, Jesús María, Breña y Lince. Algunas zonas de Surco, La Molina, Ate, Cercado, San Luis y La Victoria tienen recargo. Con recargo: Chorrillos, Santa Anita, Independencia, SMP, Los Olivos y Callao.']],
      devolucion: ['Devolución', ['Si un plato llega en mal estado, mándanos una foto el mismo día y te lo reponemos al final de tu plan.', 'Puedes suspender días desde la app hasta las 6 pm del día anterior; se pasan al final del plan.', 'Si cancelas un plan, devolvemos los días no entregados descontando los días de regalo usados.']],
      privacidad: ['Privacidad', ['Usamos tus datos solo para preparar y entregar tus comidas, emitir tu comprobante y atenderte.', 'Tus datos de salud (peso, estatura, alergias) son opcionales y solo los ve el equipo de nutrición.', 'Puedes pedir que eliminemos tus datos escribiendo a hola@getup.com.pe.']],
      terminos: ['Términos del servicio', ['El precio que ves es el precio web vigente el día de tu compra.', 'Los días de regalo se suman al final del plan y no son canjeables por dinero.', 'Los cambios de línea son gratuitos; solo pagas la diferencia si la tarifa es mayor.']]
    };
    return `<section class="sec" style="padding-top:24px"><div class="wrap" style="max-width:880px">
      <span class="etq">Políticas</span><h1 class="h-1 mt8">${txt[t][0]}</h1>
      <div class="chips mt16">${Object.entries(txt).map(([k, v]) => `<a class="chip ${k === t ? 'on' : ''}" href="#/politicas/${k}">${v[0]}</a>`).join('')}</div>
      <div class="card mt24 col gap16">${txt[t][1].map(p => `<p style="font-size:15px">${p}</p>`).join('')}</div>
    </div></section>`;
  };
})();
