/* ============================================================
   Enrutador por hash: funciona con doble clic (file://)
   ============================================================ */
(function () {
  const qs = new URLSearchParams(location.search);
  if (qs.get('borrador')) { try { const b = JSON.parse(localStorage.getItem('getup-cms-borrador') || 'null'); if (b) G.CMS = b; } catch (e) {} }

  const FOCO = ['quiz', 'arma', 'pago', 'confirmacion'];
  const cabSimple = (tit) => `<header class="cab con-borde" id="cab"><div class="wrap"><a class="logo" href="#/" aria-label="getUP inicio"><img src="recursos/logo/getup-negro.png" alt="getUP"></a><span class="solo-pc etq" style="margin-left:8px">${tit}</span><div class="der"><span class="solo-pc peq fila" style="gap:6px"><i class="ti ti-lock"></i>Compra segura</span><a class="ic" href="#/" aria-label="Salir"><i class="ti ti-x" style="font-size:22px"></i></a></div></div></header>`;

  G.ruta = () => (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  G.render = function () {
    const r = G.ruta(); const [a, b, c] = r.split('/');
    const app = document.getElementById('app');
    document.body.className = '';
    let html = '';
    if (a === 'cms') {
      document.body.className = 'erp';
      if (!G.BORR) G.nuevoBorrador();
      G.CMS_REAL = G.CMS;
      html = b === 'portada' ? G.P.cmsPortada() : b === 'contenido' ? G.P.cmsContenido(c) : G.P.cmsPrecios();
      app.innerHTML = html; document.title = 'Página web - ERP getUP';
      return;
    }
    const P = G.P;
    const vistas = {
      '': () => P.inicio(), planes: () => P.planes(), plan: () => P.plan(b), linea: () => P.linea(b), menu: () => P.menu(),
      testimonios: () => P.testimonios(), preguntas: () => P.preguntas(), nosotros: () => P.nosotros(), empresas: () => P.empresas(),
      blog: () => P.blog(), reclamaciones: () => P.reclamaciones(), politicas: () => P.politicas(b), quiz: () => P.quiz(b), arma: () => P.arma(b),
      cobertura: () => P.cobertura(b), pago: () => P.pago(b), confirmacion: () => P.confirmacion(b), mia: () => P.mia()
    };
    const cuerpo = (vistas[a] || vistas[''])();
    const foco = FOCO.includes(a);
    const tit = { quiz: 'Encuentra tu plan ideal', arma: 'Arma tu plan', pago: 'Pago', confirmacion: 'Confirmación' }[a] || '';
    html = (foco ? cabSimple(tit) : G.cabecera(r)) + `<main id="main">${cuerpo}</main>` + (foco ? '' : G.pie()) + (a === 'mia' ? '' : G.flotantes());
    app.innerHTML = html;
    requestAnimationFrame(() => { G.centrarMapas(); const on = document.querySelector('.pasos-bar a.on'); if (on) on.parentElement.scrollLeft = on.offsetLeft - 60; });
    if (a === 'quiz' && b !== 'resultado' || a === 'arma') document.body.classList.add('con-barra');
    if (a === 'quiz' && b !== 'resultado') document.body.classList.add('con-nav');
    document.title = { '': 'getUP! Comida saludable con delivery en Lima', planes: 'Planes · getUP!', linea: (G.LINEAS[b] || {}).nombre + ' · getUP!', menu: 'Menú de la semana · getUP!', quiz: 'Encuentra tu plan ideal · getUP!', arma: 'Arma tu plan · getUP!', pago: 'Pago · getUP!', mia: 'Mía · getUP!' }[a] || 'getUP!';
  };

  let ultima = null;
  const ir = () => {
    const r = G.ruta();
    if (!r.startsWith('cms') && ultima && ultima.startsWith('cms') && !qs.get('borrador')) G.cargarCMS();
    G.cerrarMia(); const m = document.getElementById('menu-cel'); if (m) m.remove();
    G.render();
    if (r !== ultima) window.scrollTo(0, 0);
    ultima = r;
  };
  window.addEventListener('hashchange', ir);
  window.addEventListener('scroll', () => { const c = document.getElementById('cab'); if (c && !c.classList.contains('con-borde-fijo')) c.classList.toggle('con-borde', window.scrollY > 8 || FOCO.includes(G.ruta().split('/')[0])); }, { passive: true });
  document.addEventListener('DOMContentLoaded', () => { ir(); if (qs.get('mia')) G.abrirMia(); });
})();
