/* La web se pinta con los datos de contenido.js
   (ese archivo lo modifica el panel de administración: admin.html) */
const C = window.CONTENIDO || {};
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digitos = s => String(s || '').replace(/\D/g, '');
const urlSegura = u => /^(https?:\/\/|tel:|mailto:|#|images\/)/i.test(u || '') ? u : '';

/* Aviso superior */
if (C.aviso && C.aviso.activo && C.aviso.texto) {
  const link = urlSegura(C.aviso.enlace);
  $('aviso').innerHTML = link ? `<a href="${esc(link)}">${esc(C.aviso.texto)}</a>` : esc(C.aviso.texto);
  $('aviso').hidden = false;
}

/* Portada */
const P = C.portada || {};
$('eslogan').innerHTML = esc(P.eslogan).replace(/\*(.+?)\*/g, '<em>$1</em>');
$('frase').textContent = P.frase || '';
$('textoPortada').textContent = P.texto || '';

/* Contacto */
const K = C.contacto || {};
const tel = 'tel:+34' + digitos(K.telefono);
['btnLlamar', 'telContacto', 'telPie'].forEach(id => $(id).href = tel);
$('btnLlamar').textContent = '📞 Llámanos · ' + (K.telefono || '');
$('telContacto').textContent = $('telPie').textContent = K.telefono || '';
$('direccion').textContent = $('direccionPie').textContent = K.direccion || '';
$('mapa').src = 'https://www.google.com/maps?q=' + encodeURIComponent(K.mapaBusqueda || K.direccion || '') + '&output=embed';
$('btnMapa').href = urlSegura(K.mapaEnlace) || '#';
if (digitos(K.whatsapp)) {
  const n = digitos(K.whatsapp);
  $('wa').href = 'https://wa.me/' + (n.length === 9 ? '34' + n : n);
  $('wa').hidden = false;
}

/* Promociones */
const promos = C.promociones || [];
if (promos.length) {
  $('promociones').hidden = false; $('navPromos').hidden = false;
  $('promoList').innerHTML = promos.map(p => `
    <article class="promo">
      ${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.titulo)}">` : `<div class="promo-emoji">${esc(p.emoji || '🎁')}</div>`}
      <div class="body">
        <h3>${esc(p.titulo)}</h3>
        <p>${esc(p.texto)}</p>
        ${p.validez ? `<span class="valid">⏳ ${esc(p.validez)}</span>` : ''}
      </div>
    </article>`).join('');
}

/* Servicios */
$('serviceList').innerHTML = (C.servicios || []).map(s => `
  <article class="service"><div class="ico">${esc(s.icono)}</div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></article>`).join('');

/* Productos destacados */
const prods = C.productos || [];
if (!prods.length) { $('productos').hidden = true; $('navProductos').hidden = true; }
else $('productList').innerHTML = prods.map(p => `
  <article class="product">
    <div class="pic">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.nombre)}" style="width:100%;height:100%;object-fit:cover">` : esc(p.emoji || '💊')}</div>
    <div class="body">
      <span class="cat">${esc(p.cat)}</span>
      <h3>${esc(p.nombre)}</h3>
      <p>${esc(p.desc)}</p>
      ${p.precio ? `<div class="price">${esc(p.precio)}</div>` : ''}
    </div>
  </article>`).join('');

/* Nosotras */
const N = C.nosotras || {};
$('nosotrasTitulo').textContent = N.titulo || '';
$('nosotrasTexto').textContent = N.texto || '';
$('teamList').innerHTML = (N.equipo || []).map(m => `<div class="member"><strong>${esc(m.nombre)}</strong><span>${esc(m.cargo)}</span></div>`).join('');

/* ===== Horario por temporadas ===== */
const MESES_VERANO = [6, 7, 8, 9];   // junio a septiembre
const MES_SIN_TARDES = 8;            // agosto
const H = C.horario || {};
const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

/* "9:00-14:00, 17:00-20:30" -> [[9,14],[17,20.5]] */
function parseTramos(txt) {
  return String(txt || '').split(',').map(s => s.trim().match(/^(\d{1,2})(?:[:.](\d{2}))?\s*[-–a]\s*(\d{1,2})(?:[:.](\d{2}))?$/))
    .filter(Boolean).map(m => [+m[1] + (+(m[2] || 0)) / 60, +m[3] + (+(m[4] || 0)) / 60]);
}
const fmt = h => `${Math.floor(h + 1e-9)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
const tramosTxt = t => t.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(' y ');
function tramosDia(temp, d) {
  if (d === 0) return parseTramos(H.domingo);
  return parseTramos((H[temp] || {})[d === 6 ? 'sabado' : 'semana']);
}

const now = new Date(), hoy = now.getDay(), hora = now.getHours() + now.getMinutes() / 60, mes = now.getMonth() + 1;
const tempActual = MESES_VERANO.includes(mes) ? 'verano' : 'invierno';
const claveActual = mes === MES_SIN_TARDES ? 'agosto' : tempActual;

function pintarHorario(temp) {
  $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => {
    const t = tramosDia(temp, d);
    return `<li class="${temp === tempActual && d === hoy ? 'today' : ''}"><span>${DIAS[d]}</span><b>${t.length ? tramosTxt(t) : 'Cerrado'}</b></li>`;
  }).join('');
  $('hoursNote').textContent = temp === 'verano' ? (H.nota || '') : '';
  document.querySelectorAll('#seasonTabs button').forEach(b => b.classList.toggle('on', b.dataset.s === temp));
}
document.querySelectorAll('#seasonTabs button').forEach(b => b.addEventListener('click', () => pintarHorario(b.dataset.s)));
pintarHorario(tempActual);

const abierto = tramosDia(claveActual, hoy).some(([a, b]) => hora >= a && hora < b);
$('openNow').textContent = abierto ? '● Abierto ahora' : '● Cerrado ahora';
$('openNow').className = 'open ' + (abierto ? 'yes' : 'no');

$('year').textContent = now.getFullYear();
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => $('menu').classList.remove('open')));

/* ===== Carrusel de la portada (fotos editables desde el panel) ===== */
(function () {
  const POS = { arriba: 'center 18%', centro: 'center', abajo: 'center 85%' };
  const fotos = (C.carrusel && C.carrusel.length ? C.carrusel : [{ img: 'images/equipo.webp', alt: 'El equipo de Farmacia Rochelambert', pos: 'centro' }]).filter(f => f.img);
  const cont = $('carousel'), dots = $('dots');
  fotos.forEach((f, k) => {
    const im = document.createElement('img');
    im.src = f.img; im.alt = f.alt || 'Farmacia Rochelambert';
    im.style.objectPosition = POS[f.pos] || POS.centro;
    cont.insertBefore(im, dots);
  });
  const slides = [...cont.querySelectorAll('img')];
  if (slides.length < 2) { slides[0] && slides[0].classList.add('on'); dots.hidden = true; return; }
  let i = 0, timer;
  dots.innerHTML = slides.map((_, k) => `<button type="button" aria-label="Foto ${k + 1}"></button>`).join('');
  const botones = [...dots.children];
  function mostrar(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    botones.forEach((b, k) => b.classList.toggle('on', k === i));
  }
  function arrancar() { clearInterval(timer); if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => mostrar(i + 1), 5000); }
  botones.forEach((b, k) => b.addEventListener('click', () => { mostrar(k); arrancar(); }));
  cont.addEventListener('mouseenter', () => clearInterval(timer));
  cont.addEventListener('mouseleave', arrancar);
  mostrar(0); arrancar();
})();
