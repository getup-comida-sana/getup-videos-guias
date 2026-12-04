/* ============================================================
   CMS · Página web (dentro del ERP getUP)
   Edita un BORRADOR; «Guardar y publicar» lo pasa a la web.
   ============================================================ */
(function () {
  const P = G.P = G.P || {};
  const L = G.LINEAS;
  G.nuevoBorrador = () => { G.BORR = JSON.parse(JSON.stringify(G.CMS)); G.guardarBorrador(); };
  G.guardarBorrador = () => localStorage.setItem('getup-cms-borrador', JSON.stringify(G.BORR));
  G.publicar = () => { G.guardarCMS(G.BORR); G.nuevoBorrador(); G.toast('Publicado: la web ya muestra los cambios'); G.render(); };
  G.descartar = () => { G.nuevoBorrador(); G.render(); };
  G.cambios = () => JSON.stringify(G.BORR) !== JSON.stringify(G.CMS);

  const side = activo => `<aside class="erp-side">
    <div class="marca"><img src="recursos/logo/getup-blanco.png" alt="getUP"></div>
    <div class="erp-user"><span class="a">A</span><div><b>ADMINISTRADOR</b><small>Super admin</small></div><i class="bx bx-cog" style="margin-left:auto;font-size:18px;color:#9ca3af"></i></div>
    <h6>Principal</h6><a href="#/cms/precios"><i class="bx bxs-dashboard"></i>Dashboard</a>
    <h6>Ventas</h6><a href="#/cms/precios"><i class="bx bx-store-alt"></i>Punto de Venta</a><a href="#/cms/precios"><i class="bx bx-calendar-check"></i>Suscripciones</a>
    <h6>Producción</h6><a href="#/cms/contenido/menu"><i class="bx bx-food-menu"></i>Menú Semanal</a><a href="#/cms/contenido/menu"><i class="bx bx-camera"></i>Fotos del menú</a><a href="#/cms/precios"><i class="bx bx-dish"></i>Platos</a>
    <h6>Distribución</h6><a href="#/cms/precios"><i class="bx bxs-truck"></i>Entregas</a><a href="#/cms/precios"><i class="bx bx-map-alt"></i>Zonas</a>
    <h6>Página web</h6>
    <a href="#/cms/precios" class="${activo === 'precios' ? 'on' : ''}"><i class="bx bx-purchase-tag-alt"></i>Precios web<span class="nuevo">Nuevo</span></a>
    <a href="#/cms/portada" class="${activo === 'portada' ? 'on' : ''}"><i class="bx bx-layout"></i>Portada</a>
    <a href="#/cms/contenido" class="${activo === 'contenido' ? 'on' : ''}"><i class="bx bx-edit"></i>Contenido</a>
    <a href="index.html#/" target="_blank"><i class="bx bx-link-external"></i>Ver la web</a>
    <h6>Configuración</h6><a href="#/cms/precios"><i class="bx bx-leaf"></i>Dietas</a><a href="#/cms/precios"><i class="bx bx-group"></i>Usuarios</a>
    <div class="pie-side"><span>getUP! ERP v1.0</span><span>2026</span></div>
  </aside>`;
  const top = () => `<div class="erp-top"><button class="ic-erp cel-only-erp" aria-label="Menú"><i class="bx bx-menu"></i></button><img class="cel-only-erp" src="recursos/logo/getup-negro.png" alt="" style="height:26px"><span class="fecha solo-pc">miércoles, 2 de diciembre</span><div class="der"><span class="ic-erp"><i class="bx bx-bell"></i><span class="bdg">9+</span></span><span class="fila" style="gap:8px"><span style="width:34px;height:34px;border-radius:10px;background:#E91E8C;color:#fff;display:grid;place-items:center;font-weight:700">A</span><span class="solo-pc" style="font-size:13px;font-weight:600">ADMINISTRADOR</span></span></div></div>`;
  const marco = (activo, contenido) => `<div class="erp-app">${side(activo)}<div style="min-width:0">${top()}<main class="erp-main">${contenido}</main></div></div>`;
  const cabecera = (tit, sub, extra = '') => `<div class="erp-cab"><div><h1>${tit}</h1><p>${sub}</p></div><div class="acc">${extra}<button class="e-btn sec" onclick="G.descartar()"><i class="bx bx-undo"></i>Descartar</button><button class="e-btn pri" onclick="G.publicar()"><i class="bx bx-upload"></i>Guardar y publicar</button></div></div>
    ${G.cambios() ? '<div class="e-aviso" style="margin-bottom:16px"><i class="bx bx-edit-alt"></i><div><b>Tienes cambios sin publicar.</b> La vista previa ya los muestra; la web los verá cuando pulses «Guardar y publicar».</div></div>' : '<div class="e-aviso verde" style="margin-bottom:16px"><i class="bx bx-check-circle"></i><div><b>Todo publicado.</b> Lo que ves aquí es lo que muestra getup.com.pe ahora.</div></div>'}`;

  /* ---------- 1. PRECIOS WEB ---------- */
  G.cmsPrecio = (l, c, v) => { G.BORR.precios[l][c] = Number(v) || 0; G.guardarBorrador(); G.render(); };
  G.cmsPaq = (i, k, v) => { G.BORR.paquetes[i][k] = k === 'etiqueta' ? v : Number(v) || 0; G.guardarBorrador(); G.render(); };
  P.cmsPrecios = () => {
    const B = G.BORR; const orig = G.CMS;
    const pd = (l, cs) => cs.reduce((s, c) => s + B.precios[l][c], 0);
    const tabla = `<div style="overflow-x:auto"><table class="e-tabla" style="min-width:640px"><thead><tr><th>Comida · por día</th>${G.ORDEN_LINEAS.map(l => `<th><span class="fila" style="gap:6px"><span class="e-punto" style="background:var(--${L[l].color})"></span>${L[l].nombre}</span></th>`).join('')}</tr></thead><tbody>
      ${G.COMIDAS.map(c => `<tr><td><b style="font-weight:600">${c.nombre}</b><div style="font-size:12px;color:#9ca3af">${c.det}</div></td>${G.ORDEN_LINEAS.map(l => `<td><div class="e-sol"><span>S/</span><input class="e-inp ${B.precios[l][c.id] !== orig.precios[l][c.id] ? 'cambio' : ''}" type="number" value="${B.precios[l][c.id]}" onchange="G.cmsPrecio('${l}','${c.id}',this.value)" aria-label="${c.nombre} ${L[l].nombre}"></div></td>`).join('')}</tr>`).join('')}
      ${[['Almuerzo + Cena', ['almuerzo', 'cena']], ['Completa (4 comidas)', ['desayuno', 'almuerzo', 'cena', 'snack']]].map(([n, cs]) => `<tr class="calc"><td>= ${n}</td>${G.ORDEN_LINEAS.map(l => `<td><b style="color:#111827">S/ ${pd(l, cs)}</b></td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`;
    const paq = `<table class="e-tabla"><thead><tr><th>Días pagados</th><th>Días de regalo</th><th>Etiqueta en la web</th><th>Ej. Low Carb A+C</th></tr></thead><tbody>${B.paquetes.map((p, i) => `<tr><td><b>${p.dias} días</b></td><td style="width:120px"><input class="e-inp ${p.regalo !== (orig.paquetes[i] || {}).regalo ? 'cambio' : ''}" type="number" value="${p.regalo}" onchange="G.cmsPaq(${i},'regalo',this.value)"></td><td><input class="e-inp" value="${G.esc(p.etiqueta)}" onchange="G.cmsPaq(${i},'etiqueta',this.value)"></td><td style="white-space:nowrap">S/ ${(pd('lowcarb', ['almuerzo', 'cena']) * p.dias).toLocaleString('es-PE')}</td></tr>`).join('')}</tbody></table>`;
    const prevCard = (() => { const g = G.CMS; G.CMS = B; const h = G.cardPlan('almuerzo-cena'); const dia = G.precioDia('lowcarb', ['almuerzo', 'cena']); G.CMS = g; return { h, dia }; })();
    return marco('precios', `
      ${cabecera('Precios web', 'Un solo precio para la web, el POS y Mía: la rama <b>P. WEB</b> del ERP.', '<a class="e-btn sec" href="index.html#/planes" target="_blank"><i class="bx bx-show"></i>Ver en la web</a>')}
      <div class="e-grid dos">
        <div class="col" style="gap:16px">
          <div class="e-card"><h2><i class="bx bx-purchase-tag-alt"></i>Precio web por comida y por línea</h2><p class="desc">Precio por día. La web suma las comidas que elige el cliente. Los totales de abajo se calculan solos.</p><div style="margin-top:14px">${tabla}</div></div>
          <div class="e-card"><h2><i class="bx bx-gift"></i>Paquetes de días</h2><p class="desc">Los días de regalo se suman al final del plan. Ponlos en 0 cuando termine la promoción.</p><div style="margin-top:12px;overflow-x:auto">${paq}</div></div>
          <div class="e-card"><h2><i class="bx bx-map-alt"></i>Recargo de delivery</h2><p class="desc">Sale de <b>Distribución › Zonas</b> (ya existe); aquí solo se ve cómo lo muestra la web.</p>
            <div class="fila" style="gap:8px;flex-wrap:wrap;margin-top:12px"><span class="e-chip verde">11 distritos · gratis</span><span class="e-chip ambar">Algunas zonas · S/ 4 por día</span><span class="e-chip rosa">6 distritos · S/ 7 por día</span><a class="e-btn sec chico" href="#/cms/precios"><i class="bx bx-right-arrow-alt"></i>Ir a Zonas</a></div></div>
        </div>
        <div class="col" style="gap:16px;position:sticky;top:84px">
          <div class="e-card"><h2><i class="bx bx-show"></i>Vista previa en la web</h2><p class="desc">Así se verá la tarjeta del plan con estos precios.</p><div style="margin-top:14px;font-family:var(--f-ui);background:var(--crema);border-radius:16px;padding:14px;max-width:340px">${prevCard.h}</div></div>
          <div class="e-card"><h2><i class="bx bx-bot"></i>Así cotiza Mía</h2><div style="margin-top:12px;font-family:var(--f-ui)" class="msg-fila">${G.miaAv()}<div class="msg mia" style="font-size:13.5px">Low Carb almuerzo + cena sale <b>S/ ${prevCard.dia}</b> por día. Por 20 días: <b>S/ ${(prevCard.dia * 20).toLocaleString('es-PE')}</b> + ${B.paquetes.find(p => p.dias === 20).regalo} días de regalo.</div></div></div>
          <div class="e-card"><h2><i class="bx bx-history"></i>Últimos cambios</h2><ul class="hist" style="margin-top:8px"><li><i class="bx bx-user-circle"></i><div><b>Álvaro</b> · Paquetes: 20 días → +2 de regalo<div style="color:#9ca3af;font-size:12px">26 nov · 09:14</div></div></li><li><i class="bx bx-user-circle"></i><div><b>Álvaro</b> · Hiperproteica almuerzo S/ 38 → S/ 40<div style="color:#9ca3af;font-size:12px">3 nov · 18:40</div></div></li></ul></div>
        </div>
      </div>`);
  };

  /* ---------- 2. PORTADA ---------- */
  G.cmsPort = (k, v) => { G.BORR.portada[k] = v; G.guardarBorrador(); G.refrescarPrev(); G.render(); };
  G.cmsDest = id => { const a = G.BORR.destacados; const i = a.indexOf(id); if (i >= 0) a.splice(i, 1); else a.push(id); G.guardarBorrador(); G.render(); };
  G.refrescarPrev = () => G.$$('iframe.prev').forEach(f => { f.src = f.dataset.src.replace('#/', '&t=' + Date.now() + '#/'); });
  P.cmsPortada = () => {
    const p = G.BORR.portada, o = G.CMS.portada; const disp = G._prevDisp || 'cel';
    const c = (k, t, ayuda, area) => `<div class="e-campo"><label>${t}</label>${area ? `<textarea class="e-inp ${p[k] !== o[k] ? 'cambio' : ''}" onchange="G.cmsPort('${k}',this.value)">${G.esc(p[k])}</textarea>` : `<input class="e-inp ${p[k] !== o[k] ? 'cambio' : ''}" value="${G.esc(p[k])}" onchange="G.cmsPort('${k}',this.value)">`}${ayuda ? `<small>${ayuda}</small>` : ''}</div>`;
    const fotos = ['recursos/fotos/foto-bolsa.png', 'recursos/fotos/getup-bowl.webp', 'recursos/fotos/web/plato-55.jpg', 'recursos/fotos/web/plato-63.jpg', 'recursos/fotos/web/plato-57.jpg', 'recursos/fotos/web/plato-69.jpg', 'recursos/fotos/hiper-bowl-salmon.webp', 'recursos/fotos/low-bowl-palta-garbanzos.webp'];
    const src = 'index.html?borrador=1' + (disp === 'pc' ? '&pc=1' : '') + '#/'; const srcT = src.replace('#/', '&t=' + Date.now() + '#/');
    return marco('portada', `
      ${cabecera('Portada', 'Textos, foto y planes destacados de la página de inicio.', '<a class="e-btn sec" href="index.html#/" target="_blank"><i class="bx bx-link-external"></i>Abrir la web</a>')}
      <div class="e-grid dos">
        <div class="col" style="gap:16px">
          <div class="e-card"><h2><i class="bx bx-text"></i>Textos</h2><div class="col" style="gap:14px;margin-top:14px">
            ${c('aviso', 'Aviso de la franja negra', 'Arriba de todo, en todas las páginas.')}
            <div class="grid g2" style="gap:12px">${c('titulo', 'Título', '')}${c('titulo2', 'Final del título (va resaltado)', '')}</div>
            ${c('bajada', 'Bajada', 'Máximo 2 líneas en celular.', true)}
            <div class="grid g2" style="gap:12px">${c('cta', 'Botón principal', 'Lleva a «Arma tu plan».')}${c('cta2', 'Botón secundario', 'Lleva al quiz con Mía.')}</div>
            ${c('sticker', 'Sticker del dato', 'Formato: cifra|línea 1|línea 2. Vacío para ocultarlo.')}
          </div></div>
          <div class="e-card"><h2><i class="bx bx-image"></i>Foto y color</h2><p class="desc">Fotos de <b>Fotos del menú</b> y de marca. La ilustración va siempre sobre el bloque de color.</p>
            <div class="fotos-sel" style="margin-top:12px">${fotos.map(f => `<button class="${p.foto === f ? 'on' : ''}" onclick="G.cmsPort('foto','${f}')"><img src="${f}" alt=""></button>`).join('')}</div>
            <div class="fila" style="gap:10px;margin-top:14px"><span style="font-size:12.5px;font-weight:600">Bloque de color</span>${['verde', 'amarillo', 'naranja', 'azul'].map(col => `<span class="swatch ${p.color === col ? 'on' : ''}" style="background:var(--${col})" onclick="G.cmsPort('color','${col}')" title="${col}"></span>`).join('')}</div></div>
          <div class="e-card"><h2><i class="bx bx-star"></i>Planes destacados</h2><p class="desc">Se muestran en «Los más pedidos», en este orden. Máximo 4.</p>
            <div class="e-lista" style="margin-top:8px">${Object.values(G.PLANES).map(pl => { const on = G.BORR.destacados.includes(pl.id); return `<div><i class="bx bx-grid-vertical grip"></i><img src="${pl.foto}" alt="" style="width:44px;height:44px;border-radius:10px;object-fit:cover"><div style="flex:1"><b style="font-weight:600">${pl.nombre}</b><div style="font-size:12px;color:#9ca3af">${pl.para} · S/ ${G.precioDia(pl.linea, pl.comidas)} por día</div></div>${on ? `<span class="e-chip rosa">#${G.BORR.destacados.indexOf(pl.id) + 1}</span>` : ''}<span class="e-sw ${on ? 'on' : ''}" onclick="G.cmsDest('${pl.id}')"></span></div>`; }).join('')}</div></div>
        </div>
        <div class="col" style="gap:16px;position:sticky;top:84px">
          <div class="e-card"><div class="fila entre"><h2><i class="bx bx-show"></i>Vista previa</h2><div class="e-tabs" style="margin:0;padding:3px"><a href="javascript:void(0)" class="${disp === 'cel' ? 'on' : ''}" onclick="G._prevDisp='cel';G.render()"><i class="bx bx-mobile"></i>Celular</a><a href="javascript:void(0)" class="${disp === 'pc' ? 'on' : ''}" onclick="G._prevDisp='pc';G.render()"><i class="bx bx-desktop"></i>Escritorio</a></div></div>
            <div class="prev-marco" style="margin-top:12px">${disp === 'cel' ? `<div class="tel"><iframe class="prev" data-src="${src}" src="${srcT}" title="Vista previa celular"></iframe></div>` : `<div class="pc" id="pc-prev"><iframe class="prev" data-src="${src}" src="${srcT}" title="Vista previa escritorio" style="transform:scale(.2694)"></iframe></div>`}</div>
            <p class="desc" style="margin-top:10px">La vista previa usa el borrador. Nadie más lo ve hasta publicar.</p></div>
        </div>
      </div>`);
  };

  /* ---------- 3. CONTENIDO (preguntas + menú de la semana) ---------- */
  G.cmsFaq = (i, k, v) => { G.BORR.faq[i][k] = v; G.guardarBorrador(); G.render(); };
  G.cmsFaqMover = (i, d) => { const a = G.BORR.faq; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; G.guardarBorrador(); G.render(); };
  G.cmsFaqNueva = () => { G.BORR.faq.unshift({ p: 'Nueva pregunta', r: 'Escribe la respuesta…', cat: 'Planes' }); G.guardarBorrador(); G.render(); };
  G.cmsFaqBorrar = i => { G.BORR.faq.splice(i, 1); G.guardarBorrador(); G.render(); };
  P.cmsContenido = tab => {
    tab = tab || 'preguntas';
    const tabs = `<div class="e-tabs"><a href="#/cms/contenido/preguntas" class="${tab === 'preguntas' ? 'on' : ''}"><i class="bx bx-help-circle"></i>Preguntas frecuentes</a><a href="#/cms/contenido/menu" class="${tab === 'menu' ? 'on' : ''}"><i class="bx bx-food-menu"></i>Menú de la semana</a><a href="#/cms/contenido/menu" class=""><i class="bx bx-message-square-detail"></i>Testimonios</a><a href="#/cms/contenido/menu" class=""><i class="bx bx-news"></i>Blog</a></div>`;
    let cuerpo = '';
    if (tab === 'preguntas') {
      cuerpo = `<div class="e-grid dos"><div class="e-card"><div class="fila entre"><h2><i class="bx bx-help-circle"></i>Preguntas (${G.BORR.faq.length})</h2><button class="e-btn sec chico" onclick="G.cmsFaqNueva()"><i class="bx bx-plus"></i>Agregar</button></div><p class="desc">Las 4 primeras salen en la portada. Mía también las usa para responder.</p>
        <div class="col" style="gap:12px;margin-top:14px">${G.BORR.faq.map((f, i) => `<div style="border:1px solid #ece9e6;border-radius:14px;padding:12px" class="col" ><div class="fila" style="gap:8px"><span class="e-chip ${i < 4 ? 'rosa' : ''}">${i < 4 ? 'En portada' : '#' + (i + 1)}</span><select class="e-inp" style="width:auto;height:32px;font-size:12.5px" onchange="G.cmsFaq(${i},'cat',this.value)">${['Planes', 'Delivery', 'Comida', 'Pagos', 'App'].map(c => `<option ${c === f.cat ? 'selected' : ''}>${c}</option>`).join('')}</select><span style="margin-left:auto" class="fila"><button class="ic-erp" style="width:32px;height:32px" onclick="G.cmsFaqMover(${i},-1)" aria-label="Subir"><i class="bx bx-chevron-up"></i></button><button class="ic-erp" style="width:32px;height:32px" onclick="G.cmsFaqMover(${i},1)" aria-label="Bajar"><i class="bx bx-chevron-down"></i></button><button class="ic-erp" style="width:32px;height:32px;color:#be185d" onclick="G.cmsFaqBorrar(${i})" aria-label="Eliminar"><i class="bx bx-trash"></i></button></span></div>
          <input class="e-inp" style="margin-top:8px;font-weight:600" value="${G.esc(f.p)}" onchange="G.cmsFaq(${i},'p',this.value)"><textarea class="e-inp" style="margin-top:8px;min-height:64px" onchange="G.cmsFaq(${i},'r',this.value)">${G.esc(f.r)}</textarea></div>`).join('')}</div></div>
        <div class="e-card" style="position:sticky;top:84px"><h2><i class="bx bx-show"></i>Vista previa</h2><div style="margin-top:12px;font-family:var(--f-ui);background:var(--crema);border-radius:16px;padding:14px">${G.BORR.faq.slice(0, 4).map((f, i) => `<details class="acor" ${i === 0 ? 'open' : ''}><summary>${G.esc(f.p)}<i class="ti ti-chevron-down"></i></summary><div class="resp">${G.esc(f.r)}</div></details>`).join('')}</div></div></div>`;
    } else {
      const lin = G.BORR.menuDestacado;
      cuerpo = `<div class="e-grid dos"><div class="e-card"><div class="fila entre" style="flex-wrap:wrap;gap:10px"><h2><i class="bx bx-food-menu"></i>Semana del 7 al 11 de diciembre</h2><span class="e-chip verde"><i class="bx bx-check"></i>Tomado de Menú Semanal</span></div>
        <p class="desc">Los platos y sus macros vienen de <b>Producción › Menú Semanal</b>; las fotos, de <b>Fotos del menú</b>. Aquí solo eliges qué se muestra en la web.</p>
        <div class="fila" style="gap:8px;margin-top:14px;flex-wrap:wrap">${G.ORDEN_LINEAS.map(l => `<button class="e-btn ${l === lin ? 'pri' : 'sec'} chico" onclick="G.BORR.menuDestacado='${l}';G.guardarBorrador();G.render()"><span class="e-punto" style="background:var(--${L[l].color})"></span>${L[l].nombre}</button>`).join('')}</div>
        <div style="margin-top:8px">${L[lin].platos.map((pl, i) => { const m = G.MACROS_PLATO[lin][i]; return `<div class="dia-menu"><img src="${G.fotoPlato(L[lin].fotos[i])}" alt=""><div><div style="font-size:11.5px;font-weight:600;color:#9ca3af;text-transform:uppercase;letter-spacing:.06em">${['Lunes 7', 'Martes 8 · feriado', 'Miércoles 9', 'Jueves 10', 'Viernes 11'][i]}</div><b style="font-weight:600">${pl}</b><div style="font-size:12.5px;color:#6b7280">${m[3]} kcal · prot ${m[0]} g · carb ${m[1]} g · grasa ${m[2]} g</div></div><div class="col" style="align-items:flex-end;gap:6px"><span class="e-sw ${i === 1 ? '' : 'on'}"></span><button class="e-btn sec chico"><i class="bx bx-image-alt"></i>Foto</button></div></div>`; }).join('')}</div></div>
        <div class="col" style="gap:16px;position:sticky;top:84px"><div class="e-card"><h2><i class="bx bx-home-alt"></i>En la portada</h2><p class="desc">Línea destacada: <b>${L[lin].nombre}</b>. Se ve en «Esta semana en…».</p><div style="margin-top:12px;font-family:var(--f-ui);background:var(--crema);border-radius:16px;padding:14px;display:flex;gap:10px;overflow:hidden">${(() => { const g = G.CMS; G.CMS = G.BORR; const h = G.platosLinea(lin, 2); G.CMS = g; return h.replace(/width:250px/g, ''); })()}</div></div>
        <div class="e-aviso"><i class="bx bx-bot"></i><div>Mía usa este mismo menú para responder «¿qué hay de almuerzo el lunes?» y manda las fotos por WhatsApp.</div></div></div></div>`;
    }
    return marco('contenido', `${cabecera('Contenido de la web', 'Preguntas frecuentes, menú de la semana, testimonios y blog.')}${tabs}${cuerpo}`);
  };
})();
