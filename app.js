(() => {
const C = CONFIG;
const $ = (s, r = document) => r.querySelector(s);
const fmt = n => '$ ' + Math.round(n).toLocaleString('es-AR');
const wa = t => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(t)}`;
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
};
const go = u => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- productos (config + cambios del panel) ---------- */
const prods = () => {
  const ov = store.get('jr_prod', {});
  return C.productos.map(p => ({ ...p, ...(ov[p.id] || {}) })).filter(p => p.visible !== false);
};

/* ---------- contacto / textos ---------- */
$('#heroWa').href = $('#fab').href = wa(C.contacto.mensajeWhatsapp);
$('#map').src = C.contacto.mapsEmbed;
$('#how').href = $('#how2').href = C.contacto.mapsLink;
$('#ig').href = C.contacto.instagram;
$('#tel').href = 'tel:+' + C.contacto.whatsapp;
$('#dir').textContent = C.contacto.direccion + '. ' + C.atencion + '.';
$('#atencion').textContent = C.contacto.direccion + ' · ' + C.contacto.instagramUser;
$('#year').textContent = new Date().getFullYear();

const words = ['Hierro y madera', 'Diseño y calidad', 'Hechos a tu medida', 'Servicio a domicilio', 'Tenés una idea, la hacemos realidad'];
$('#ribbon').innerHTML = [...words, ...words].map(w => `<span>${w} ✦</span>`).join('');

$('#steps').innerHTML = C.pasos.map(p => `<li><h3>${p.t}</h3><p>${p.d}</p></li>`).join('');
$('#vals').innerHTML = C.valores.map(v => `<div><h3>${v.t}</h3><p>${v.d}</p></div>`).join('');

/* ---------- menú ---------- */
const burger = $('#burger'), nav = $('#nav');
burger.onclick = () => { const o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
nav.onclick = e => { if (e.target.tagName === 'A') { nav.classList.remove('open'); burger.setAttribute('aria-expanded', false); } };

/* ---------- bento ---------- */
$('#bento').innerHTML = C.fabricamos.map((f, i) =>
  `<button class="tile" data-cat="${esc(f.cat)}"><img src="${f.foto}" alt="${esc(f.titulo)} de hierro y madera" width="400" height="533" loading="lazy"><span>${f.titulo}<small>Pedir presupuesto →</small></span></button>`).join('');
$('#bento').onclick = e => {
  const t = e.target.closest('.tile'); if (!t) return;
  const sel = $('#fque'); [...sel.options].forEach(o => { if (o.text === t.dataset.cat) sel.value = o.text; });
  $('#presupuesto').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
};

/* ---------- carrusel coverflow ---------- */
const flow = $('#cflow');
function renderCards() {
  const list = prods();
  flow.innerHTML = list.map(p => `
    <div class="card" role="button" tabindex="0" data-id="${p.id}">
      <img src="${p.foto}" alt="${esc(p.nombre)}" width="300" height="330" loading="lazy">
      <div><h3>${esc(p.nombre)}</h3>
      <p class="pr">${fmt(p.precio)}${p.precioAntes ? `<s>${fmt(p.precioAntes)}</s>` : ''}</p>
      <span class="more">Ver y personalizar →</span></div>
    </div>`).join('');
  $('#cdots').innerHTML = list.map(() => '<i></i>').join('');
  fx();
}
let raf = 0;
function fx() {
  const cards = [...flow.querySelectorAll('.card')]; if (!cards.length) return;
  const mid = flow.getBoundingClientRect().left + flow.clientWidth / 2;
  let best = 0, bd = 1e9;
  cards.forEach((c, i) => {
    const r = c.getBoundingClientRect(), d = (r.left + r.width / 2 - mid) / r.width, a = Math.abs(d);
    if (a < bd) { bd = a; best = i; }
    c.style.transform = reduce ? '' : `rotateY(${-d * 32}deg) scale(${1 - Math.min(a, 1.6) * .1})`;
    c.style.opacity = 1 - Math.min(a, 1.6) * .22;
    c.style.zIndex = 10 - Math.round(a * 3);
  });
  [...$('#cdots').children].forEach((d, i) => d.classList.toggle('on', i === best));
}
flow.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fx); }, { passive: true });
addEventListener('resize', fx);
flow.onclick = e => { const c = e.target.closest('.card'); if (c) openProduct(c.dataset.id); };
flow.onkeydown = e => { if (e.key === 'Enter') { const c = e.target.closest('.card'); if (c) openProduct(c.dataset.id); } };

/* ---------- hoja (sheet) ---------- */
const sheet = $('#sheet');
function open(html, cls = '') {
  sheet.innerHTML = `<div class="panel ${cls}" role="dialog" aria-modal="true"><button class="xbtn" aria-label="Cerrar">✕</button>${html}</div>`;
  sheet.hidden = false; document.body.style.overflow = 'hidden';
  $('.xbtn', sheet).onclick = close; return $('.panel', sheet);
}
function close() { sheet.hidden = true; sheet.innerHTML = ''; document.body.style.overflow = ''; }
sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) close(); });

/* ---------- toast ---------- */
let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); }

/* ---------- vista rápida ---------- */
function openProduct(id) {
  const p = prods().find(x => x.id === id); if (!p) return;
  const sel = {}; C.opciones.forEach(o => sel[o.nombre] = o.valores[0]);
  const el = open(`
    <img class="pimg" src="${p.foto}" alt="${esc(p.nombre)}">
    <div class="pb"><h3>${esc(p.nombre)}</h3><p>${esc(p.descripcion)}</p>
    <p class="pr">${fmt(p.precio)} <small style="font:600 13px var(--fb);color:#7a6c5a">precio de referencia</small></p>
    ${C.opciones.map(o => `<div class="opt"><b>${o.nombre}</b><div class="chips" data-o="${o.nombre}">${o.valores.map((v, i) => `<button class="chip${i ? '' : ' on'}" data-v="${esc(v)}">${v}</button>`).join('')}</div></div>`).join('')}
    <div class="row"><button class="btn" id="add">Agregar al pedido</button><a class="btn wa" id="ask" href="#" target="_blank" rel="noopener">Consultar</a></div></div>`);
  const ask = $('#ask', el);
  const upd = () => ask.href = wa(`¡Hola! Quería consultar por: ${p.nombre} (${Object.entries(sel).map(([k, v]) => k + ': ' + v).join(', ')}).`);
  upd();
  el.onclick = e => {
    const ch = e.target.closest('.chip');
    if (ch) { const g = ch.parentElement; g.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); ch.classList.add('on'); sel[g.dataset.o] = ch.dataset.v; upd(); }
  };
  $('#add', el).onclick = () => { addCart(p.id, { ...sel }); close(); toast('Agregado a tu pedido ✓'); };
}

/* ---------- pedido (carrito) ---------- */
let cart = store.get('jr_cart', []);
const saveCart = () => { store.set('jr_cart', cart); $('#cartcount').textContent = cart.reduce((s, i) => s + i.q, 0); };
function addCart(id, o) {
  const k = id + JSON.stringify(o), f = cart.find(i => i.k === k);
  f ? f.q++ : cart.push({ k, id, o, q: 1 }); saveCart();
}
saveCart();
$('#cartbtn').onclick = openCart;
function openCart() {
  const all = prods(), lines = cart.map(i => ({ ...i, p: all.find(x => x.id === i.id) })).filter(i => i.p);
  if (!lines.length) { open('<div class="pb"><h3>Tu pedido está vacío</h3><p>Elegí algo del catálogo o contanos tu idea y lo armamos a medida.</p><div class="row"><a class="btn" href="#catalogo" onclick="document.getElementById(\'sheet\').hidden=true;document.body.style.overflow=\'\'">Ver catálogo</a></div></div>'); return; }
  const total = lines.reduce((s, i) => s + i.p.precio * i.q, 0);
  const el = open(`<div class="pb"><h3>Tu pedido</h3>
    ${lines.map(i => `<div class="item"><img src="${i.p.foto}" alt=""><div><b>${esc(i.p.nombre)}</b><small>${Object.values(i.o).map(esc).join(' · ')}</small>${fmt(i.p.precio)}</div><div class="qty"><button data-k="${esc(i.k)}" data-d="-1" aria-label="Menos">−</button>${i.q}<button data-k="${esc(i.k)}" data-d="1" aria-label="Más">+</button></div></div>`).join('')}
    <div class="tot"><span>Total de referencia</span><span>${fmt(total)}</span></div>
    <p class="note">El precio final depende de la medida y lo confirmamos por WhatsApp.</p>
    <label style="margin-top:14px">Tu nombre<input id="cn" autocomplete="name"></label>
    <label style="margin-top:10px">Localidad<input id="cl"></label>
    <div class="row"><button class="btn wa" id="send">Enviar por WhatsApp</button></div></div>`);
  el.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const it = cart.find(i => i.k === b.dataset.k); it.q += +b.dataset.d;
    cart = cart.filter(i => i.q > 0); saveCart(); openCart();
  };
  $('#send', el).onclick = () => {
    const t = ['¡Hola! Quiero pedir presupuesto por esto:',
      ...lines.map(i => `• ${i.q}x ${i.p.nombre} (${Object.values(i.o).join(', ')}) — ${fmt(i.p.precio * i.q)}`),
      `Total de referencia: ${fmt(total)}`,
      `Nombre: ${$('#cn', el).value || '-'}`, `Localidad: ${$('#cl', el).value || '-'}`].join('\n');
    go(wa(t));
  };
}

/* ---------- formulario ---------- */
$('#form').onsubmit = e => {
  e.preventDefault(); const f = new FormData(e.target);
  go(wa(`¡Hola! Soy ${f.get('nombre')} (${f.get('loc')}). Quiero pedir presupuesto por: ${f.get('que')}.\nMedidas / detalles: ${f.get('det') || 'a definir'}`));
};

/* ---------- panel de administración (demo, guarda en el navegador) ---------- */
$('#adminbtn').onclick = () => {
  const el = open(`<div class="pb"><h3>Panel de administración</h3><p class="note">Demo: los cambios se guardan en este navegador. En la web real se guardan en una base de datos.</p>
    <label style="margin-top:14px">Clave<input id="ak" type="password" autocomplete="off"></label><div class="row"><button class="btn" id="ok">Entrar</button></div></div>`);
  $('#ok', el).onclick = () => $('#ak', el).value === C.admin.clave ? adminList() : toast('Clave incorrecta');
};
function adminList() {
  const ov = store.get('jr_prod', {});
  const el = open(`<div class="pb adm"><h3>Editar productos</h3><p class="note">Cambiá nombre, precio o foto y tocá Guardar.</p>
    ${C.productos.map(b => { const p = { ...b, ...(ov[b.id] || {}) }; return `<div class="item" data-id="${b.id}"><img src="${p.foto}" alt=""><div>
      <label>Nombre<input data-f="nombre" value="${esc(p.nombre)}"></label>
      <label>Precio ($)<input data-f="precio" type="number" inputmode="numeric" value="${p.precio}"></label>
      <label>Foto nueva<input data-f="foto" type="file" accept="image/*"></label>
      <label style="grid-auto-flow:column;justify-content:start;align-items:center;gap:8px"><input data-f="visible" type="checkbox" style="min-height:0;width:auto" ${p.visible !== false ? 'checked' : ''}>Mostrar en la web</label></div></div>`; }).join('')}
    <div class="row"><button class="btn" id="sv">Guardar</button><button class="btn ghost dk" id="rs">Restablecer</button></div></div>`);
  const pending = {};
  el.addEventListener('change', e => {
    if (e.target.dataset.f !== 'foto' || !e.target.files[0]) return;
    const id = e.target.closest('.item').dataset.id, img = new Image(), r = new FileReader();
    r.onload = () => { img.onload = () => {
      const s = Math.min(1, 800 / img.width), c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); pending[id] = c.toDataURL('image/jpeg', .8);
      e.target.closest('.item').querySelector('img').src = pending[id]; }; img.src = r.result; };
    r.readAsDataURL(e.target.files[0]);
  });
  $('#sv', el).onclick = () => {
    const out = {};
    el.querySelectorAll('.item').forEach(it => {
      const id = it.dataset.id; out[id] = {
        nombre: $('[data-f=nombre]', it).value, precio: +$('[data-f=precio]', it).value || 0,
        visible: $('[data-f=visible]', it).checked };
      if (pending[id]) out[id].foto = pending[id]; else if (ov[id]?.foto) out[id].foto = ov[id].foto;
    });
    if (store.set('jr_prod', out)) { renderCards(); close(); toast('Cambios guardados ✓'); } else toast('No entró la foto, probá con una más chica');
  };
  $('#rs', el).onclick = () => { localStorage.removeItem('jr_prod'); renderCards(); close(); toast('Catálogo restablecido'); };
}

/* ---------- estantería 3D ---------- */
const shelf = $('#shelf');
function cuboid(w, h, d, x, y, z, col, rz = 0) {
  const b = document.createElement('div'); b.className = 'box';
  b.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateZ(${rz}rad)`;
  const face = (fw, fh, tf, c) => { const f = document.createElement('div'); f.className = 'face';
    f.style.cssText = `width:${fw}px;height:${fh}px;left:${-fw / 2}px;top:${-fh / 2}px;background:${c};transform:${tf}`; b.appendChild(f); };
  face(w, h, `translateZ(${d / 2}px)`, col.f); face(w, h, `rotateY(180deg) translateZ(${d / 2}px)`, col.b || col.f);
  face(d, h, `rotateY(90deg) translateZ(${w / 2}px)`, col.s); face(d, h, `rotateY(-90deg) translateZ(${w / 2}px)`, col.s);
  face(w, d, `rotateX(90deg) translateZ(${h / 2}px)`, col.t); face(w, d, `rotateX(-90deg) translateZ(${h / 2}px)`, col.s);
  shelf.appendChild(b);
}
(function build() {
  const W = 200, H = 320, D = 80, T = 9, N = 6, gap = (H - T) / (N - 1);
  const wood = { f: '#d29a45', t: '#ecb663', s: '#a97426' }, iron = { f: '#34302b', s: '#46403a', t: '#58514a' };
  const yy = i => -H / 2 + T / 2 + i * gap;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => cuboid(10, H, 10, sx * (W / 2 + 5), 0, sz * (D / 2 + 5), iron));
  for (let i = 0; i < N; i++) cuboid(W, T, D, 0, yy(i), 0, wood);
  [1, 3].forEach(i => { const g = gap, len = Math.hypot(W, g), a = Math.atan2(g, W), y = yy(i) + g / 2;
    cuboid(len, 5, 4, 0, y, -(D / 2 + 5), iron, a); cuboid(len, 5, 4, 0, y, -(D / 2 + 5) + 1, iron, -a); });
  cuboid(W + 20, 6, 10, 0, H / 2 - 3, -(D / 2 + 5), iron); cuboid(W + 20, 6, 10, 0, H / 2 - 3, D / 2 + 5, iron);
})();
const stage = $('#stage'); let ang = -32, vel = reduce ? 0 : .35, drag = false, lx = 0, tilt = -14;
stage.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; stage.style.cursor = 'grabbing'; });
addEventListener('pointerup', () => { drag = false; stage.style.cursor = 'grab'; });
addEventListener('pointermove', e => { if (drag) { ang += (e.clientX - lx) * .6; lx = e.clientX; }
  const r = stage.getBoundingClientRect(); if (e.clientY > r.top && e.clientY < r.bottom) tilt = -14 + ((e.clientY - r.top) / r.height - .5) * -14; });
let vis = true; new IntersectionObserver(en => vis = en[0].isIntersecting).observe(stage);
function spin() { if (vis) { if (!drag) ang += vel; shelf.style.transform = `rotateX(${tilt}deg) rotateY(${ang}deg)`; } requestAnimationFrame(spin); }
shelf.style.transform = `rotateX(${tilt}deg) rotateY(${ang}deg)`;
if (!reduce) spin();

renderCards();
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('off'), reduce ? 0 : 700));
setTimeout(() => $('#loader').classList.add('off'), 2500);
})();
