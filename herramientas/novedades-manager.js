#!/usr/bin/env node
// Genera novedades-manager.html (historial de versiones de PitWall Manager)
// a partir del CHANGELOG.md del repo de PitWall.
//
//   node herramientas/novedades-manager.js [ruta/CHANGELOG.md]
//
// Solo entran las versiones ya publicadas: la última es la de
// software/pitwall-manager/latest.yml (el changelog puede llevar versiones
// que aún no están en la web). Volver a ejecutarlo en cada publicación.
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CHANGELOG = process.argv[2] || path.join(ROOT, '..', 'PitWall', 'CHANGELOG.md');
const LATEST_YML = path.join(ROOT, 'software', 'pitwall-manager', 'latest.yml');
const OUT = path.join(ROOT, 'novedades-manager.html');

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function inline(s) {
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
function cmpVer(a, b) {
  const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
  return 0;
}

// [{ version, fecha, notas:[html], secciones:[{ titulo, items:[{ html, sub:[html] }] }] }]
function parse(md) {
  const versiones = [];
  let v = null, sec = null, item = null;
  for (const raw of md.split(/\r?\n/)) {
    const line = raw.trimEnd();
    let m;
    if ((m = /^##\s+\[([^\]]+)\]\s*(?:—|-)?\s*(.*)$/.exec(line))) {
      v = { version: m[1], fecha: m[2].trim(), notas: [], secciones: [] };
      sec = null; item = null;
      versiones.push(v);
    } else if (!v) {
      continue;
    } else if ((m = /^###\s+(.+)$/.exec(line))) {
      sec = { titulo: m[1].trim(), items: [] };
      item = null;
      v.secciones.push(sec);
    } else if ((m = /^\s{2,}-\s+(.+)$/.exec(line)) && item) {
      item.sub.push(inline(m[1]));
    } else if ((m = /^-\s+(.+)$/.exec(line))) {
      item = { html: inline(m[1]), sub: [] };
      if (sec) sec.items.push(item); else v.notas.push(item.html);
    } else if (line && !line.startsWith('#') && line !== '---') {
      if (item && /^\s+\S/.test(raw)) item.html += ' ' + inline(line.trim());
      else if (!sec) v.notas.push(inline(line));
    }
  }
  return versiones;
}

// «2026-12-14» → { clave: '2026-12', titulo: 'Diciembre 2026', dia: '14 de diciembre de 2026' }
function mesDe(fecha) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (m) {
    const mes = MESES[Number(m[2]) - 1];
    return { clave: `${m[1]}-${m[2]}`, titulo: `${mes[0].toUpperCase()}${mes.slice(1)} ${m[1]}`,
      dia: `${Number(m[3])} de ${mes} de ${m[1]}` };
  }
  const t = fecha.trim();
  const mm = /^([a-záéíóú]+)\s+(\d{4})$/i.exec(t);
  const i = mm ? MESES.indexOf(mm[1].toLowerCase()) : -1;
  const clave = i >= 0 ? `${mm[2]}-${String(i + 1).padStart(2, '0')}` : (t || 'sin-fecha');
  return { clave, titulo: t ? t[0].toUpperCase() + t.slice(1) : 'Sin fecha', dia: t };
}

function tipo(titulo) {
  if (/añadido/i.test(titulo)) return 'add';
  if (/corregido/i.test(titulo)) return 'fix';
  if (/eliminado/i.test(titulo)) return 'del';
  return 'imp';
}

const publicada = (/^version:\s*(\S+)/m.exec(fs.readFileSync(LATEST_YML, 'utf8')) || [])[1];
if (!publicada) throw new Error('No encuentro la versión en ' + LATEST_YML);

const versiones = parse(fs.readFileSync(CHANGELOG, 'utf8'))
  .filter(v => /^\d+\.\d+\.\d+$/.test(v.version) && cmpVer(v.version, publicada) <= 0);
if (!versiones.length || versiones[0].version !== publicada) {
  throw new Error(`El changelog no tiene la versión publicada ${publicada}`);
}

const meses = [];
for (const v of versiones) {
  const m = mesDe(v.fecha);
  v.dia = m.dia;
  let g = meses[meses.length - 1];
  if (!g || g.clave !== m.clave) { g = { ...m, versiones: [] }; meses.push(g); }
  g.versiones.push(v);
}

function versionHtml(v, actual) {
  const out = [];
  out.push(`      <article class="rel${actual ? ' rel--now' : ''}" id="v${esc(v.version)}">`);
  out.push(`        <div class="rel-head"><h3>v${esc(v.version)}</h3>` +
    (v.dia ? `<span class="rel-date">${esc(v.dia)}</span>` : '') +
    (actual ? '<span class="rel-now">Versión actual</span>' : '') + '</div>');
  v.notas.forEach(n => out.push(`        <p>${n}</p>`));
  v.secciones.forEach(s => {
    if (!s.items.length) return;
    out.push(`        <div class="rel-sec"><span class="rel-tag rel-tag--${tipo(s.titulo)}">${esc(s.titulo)}</span>`);
    out.push('          <ul>');
    s.items.forEach(it => {
      if (!it.sub.length) { out.push(`            <li>${it.html}</li>`); return; }
      out.push(`            <li>${it.html}<ul>${it.sub.map(x => `<li>${x}</li>`).join('')}</ul></li>`);
    });
    out.push('          </ul></div>');
  });
  out.push('      </article>');
  return out.join('\n');
}

const toc = meses.map(g => `      <li><a href="#m${g.clave}">${esc(g.titulo)}</a></li>`).join('\n');
const cuerpo = meses.map((g, gi) => [
  `    <section id="m${g.clave}">`,
  `      <div class="num">// ${g.versiones.length} ${g.versiones.length === 1 ? 'versión' : 'versiones'}</div>`,
  `      <h2>${esc(g.titulo)}</h2>`,
  g.versiones.map((v, i) => versionHtml(v, gi === 0 && i === 0)).join('\n\n'),
  '    </section>',
].join('\n')).join('\n\n');

const html = `<!DOCTYPE html>
<!--
  PitWall Web — Copyright (C) 2026 Víctor González Gómez <vgonzalezgomez@outlook.es>
  Software libre bajo la GNU Affero General Public License v3, o (a tu elección)
  cualquier versión posterior. Código fuente: https://github.com/vgonzalezgomez85/PitWallWeb
  Se ofrece SIN NINGUNA GARANTÍA. Véase <https://www.gnu.org/licenses/>.

  GENERADO por herramientas/novedades-manager.js a partir del CHANGELOG.md de
  PitWall: no editar a mano, volver a generarlo.
-->
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml" media="(prefers-color-scheme: dark)">
<link rel="icon" href="img/favicon-light.svg" type="image/svg+xml" media="(prefers-color-scheme: light)">
<title>PitWall · Novedades de Manager</title>
<meta name="description" content="Historial de versiones de PitWall Manager: lo añadido, mejorado y corregido en cada versión. Versión actual: ${esc(publicada)}.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@500;600;700;800&family=Saira:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="manual/manual.css?v=20261023">
<style>
body{--ac:var(--red)}
.rel{margin:0 0 30px;padding:20px 22px;border:1px solid var(--line);border-radius:10px;background:var(--surface);scroll-margin-top:82px}
.rel--now{border-color:rgba(239,70,81,.45)}
.rel-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 14px}
.doc .rel-head h3{margin:0;font-size:24px}
.rel-date{font-family:var(--mono);font-size:12px;color:var(--ink-3)}
.rel-now{font-family:var(--mono);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--red);border:1px solid rgba(239,70,81,.5);border-radius:3px;padding:2px 7px}
.rel-sec{margin-top:16px}
.rel-tag{display:inline-block;font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;padding:3px 8px;border-radius:3px;border:1px solid currentColor}
.rel-tag--add{color:var(--green)}
.rel-tag--imp{color:var(--cyan)}
.rel-tag--fix{color:var(--amber)}
.rel-tag--del{color:var(--ink-3)}
.doc .rel ul{margin:10px 0 0}
.doc .rel li{font-size:15px}
.doc .rel code{font-family:var(--mono);font-size:.88em;color:var(--ink);background:rgba(255,255,255,.06);padding:1px 5px;border-radius:3px;word-break:break-word}
.toc ol{max-height:calc(100vh - 140px);overflow:auto}
</style>
  <script defer src="https://analytics.pitwall.es/script.js" data-website-id="7334c974-ac8b-4832-a607-78285f4dee4d"></script>
</head>
<body>

<header>
  <div class="wrap bar">
    <a class="logo" href="index.html"><img src="img/pitwall-logo.svg?v=20261022" alt="PitWall" width="125" height="32"></a>
    <nav class="links" id="nav-links">
      <a href="index.html">Landing</a>
      <a href="pitwall-manager.html">Manager</a>
      <a href="manual-uso.html">Manual de uso</a>
      <a href="novedades-manager.html" class="here">Novedades</a>
      <a href="pitwall-manager.html#descargar" class="nav-cta">Descargar ${esc(publicada)} →</a>
    </nav>
    <button class="menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-links"><span></span></button>
  </div>
</header>
<script>(function(){var h=document.querySelector('header'),b=h.querySelector('.menu-btn');function s(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}b.addEventListener('click',function(){s(!h.classList.contains('open'))});h.querySelectorAll('nav.links a').forEach(function(a){a.addEventListener('click',function(){s(false)})});document.addEventListener('keydown',function(e){if(e.key==='Escape')s(false)})})();</script>

<a id="top"></a>
<section class="doc-hero">
  <div class="wrap">
    <div class="kicker">PitWall Manager · Historial de versiones</div>
    <h1>Qué hay de <span class="ac">nuevo</span>.</h1>
    <p class="lede">Lo que se ha <b>añadido</b>, <b>mejorado</b> y <b>corregido</b> en cada versión de PitWall Manager, de la más reciente a la primera. La versión actual es la <b>${esc(publicada)}</b>; si tienes Manager instalado, te avisa solo cuando hay una nueva. Es la misma lista que ves en la app al pulsar el número de versión del pie.</p>
    <div class="xlink">
      <a href="pitwall-manager.html#descargar">↓ Descargar Manager ${esc(publicada)}</a>
      <a href="manual-uso.html">↔ Manual de uso</a>
    </div>
  </div>
</section>

<div class="wrap"><div class="rule"></div></div>

<div class="wrap doc-grid">
  <nav class="toc" aria-label="Meses">
    <div class="toc-ttl">Por meses</div>
    <ol>
${toc}
    </ol>
  </nav>

  <main class="doc">

${cuerpo}

  </main>
</div>

<footer>
  <div class="wrap foot">
    <a class="logo" href="index.html"><img src="img/pitwall-logo.svg?v=20261022" alt="PitWall" width="125" height="32"></a>
    <div class="apps-mini"><a href="pitwall-manager.html">Manager</a><a href="manual-uso.html">Manual de uso</a><a href="novedades-manager.html">Novedades</a></div>
    <a class="mono" href="mailto:info.pitwall@gmail.com" data-umami-event="contact-email-footer">info.pitwall@gmail.com</a>
    <div class="mono">© 2026 · Cronometraje y gestión de slot racing</div>
  </div>
</footer>

<a href="#top" class="totop" aria-label="Volver arriba">↑</a>

<script>
(function(){
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a'));
  var secs = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  var totop = document.querySelector('.totop');
  function onScroll(){
    var y = window.scrollY + 100, cur = 0;
    for (var i=0;i<secs.length;i++){ if(secs[i] && secs[i].offsetTop <= y) cur = i; }
    links.forEach(function(a,i){ a.classList.toggle('active', i===cur); });
    totop.classList.toggle('show', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
})();
</script>
</body>
</html>
`;

fs.writeFileSync(OUT, html);
console.log(`novedades-manager.html: ${versiones.length} versiones (última ${publicada}), ${meses.length} meses`);
