/* ===== PRODUCTOS DESTACADOS (se editan en productos.js) ===== */
const list = document.getElementById('productList');
if (typeof productos === 'undefined' || !productos.length) {
  document.getElementById('productos').style.display = 'none';
} else {
  list.innerHTML = productos.map(p => `
    <article class="product">
      <div class="pic">${p.img ? `<img src="${p.img}" alt="${p.nombre}" style="width:100%;height:100%;object-fit:cover">` : (p.emoji || '💊')}</div>
      <div class="body">
        <span class="cat">${p.cat || ''}</span>
        <h3>${p.nombre || ''}</h3>
        <p>${p.desc || ''}</p>
        ${p.precio ? `<div class="price">${p.precio}</div>` : ''}
      </div>
    </article>`).join('');
}

/* ===== HORARIO POR TEMPORADAS =====
   Horas en formato decimal: 20.5 = 20:30.  Cada tramo es [apertura, cierre]. */
const MESES_VERANO = [6, 7, 8, 9];      // junio a septiembre (cámbialo si hace falta)
const MES_SIN_TARDES = 8;               // agosto: en verano no se abre por la tarde
const HORARIOS = {
  invierno: { sem: [[9, 14], [17, 20]],   sab: [[9.5, 13.5]] },
  verano:   { sem: [[9, 14], [17, 20.5]], sab: [[9.5, 13.5]] },
  agosto:   { sem: [[9, 14]],             sab: [[9.5, 13.5]] }
};
const DIAS = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const fmt = h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
const tramos = t => t.map(([a, b]) => `${fmt(a)} – ${fmt(b)}`).join(' y ');

const now = new Date(), hoy = now.getDay(), hora = now.getHours() + now.getMinutes() / 60, mes = now.getMonth() + 1;
const temporadaActual = MESES_VERANO.includes(mes) ? 'verano' : 'invierno';
const claveActual = mes === MES_SIN_TARDES ? 'agosto' : temporadaActual;

function pintarHorario(temporada) {
  const H = HORARIOS[temporada];
  const orden = [1, 2, 3, 4, 5, 6, 0];
  document.getElementById('hours').innerHTML = orden.map(d => {
    const t = d === 0 ? null : (d === 6 ? H.sab : H.sem);
    return `<li data-d="${d}" class="${temporada === temporadaActual && d === hoy ? 'today' : ''}"><span>${DIAS[d]}</span><b>${t ? tramos(t) : 'Cerrado'}</b></li>`;
  }).join('');
  document.getElementById('hoursNote').textContent = temporada === 'verano'
    ? 'En agosto la farmacia cierra por las tardes (abierto solo de 9:00 a 14:00 de lunes a viernes).'
    : 'El sábado el horario es el mismo en invierno y en verano.';
  document.querySelectorAll('#seasonTabs button').forEach(b => b.classList.toggle('on', b.dataset.s === temporada));
}
document.querySelectorAll('#seasonTabs button').forEach(b => b.addEventListener('click', () => pintarHorario(b.dataset.s)));
pintarHorario(temporadaActual);

/* Abierto / cerrado ahora */
const HA = HORARIOS[claveActual];
const tHoy = hoy === 0 ? [] : (hoy === 6 ? HA.sab : HA.sem);
const abierto = tHoy.some(([a, b]) => hora >= a && hora < b);
const el = document.getElementById('openNow');
el.textContent = abierto ? '● Abierto ahora' : '● Cerrado ahora';
el.className = 'open ' + (abierto ? 'yes' : 'no');

document.getElementById('year').textContent = now.getFullYear();
document.querySelectorAll('#menu a').forEach(a => a.addEventListener('click', () => document.getElementById('menu').classList.remove('open')));
