'use strict';
const $ = (q) => document.querySelector(q), all = (q) => [...document.querySelectorAll(q)], calme = matchMedia('(prefers-reduced-motion: reduce)');

/** Change une image une fois la nouvelle prête, sans passer par un trou. */
const swap = (img, src) => { const n = new Image(); img.dataset.veut = src; n.src = src; n.decode().catch(() => {}).then(() => { if (img.dataset.veut !== src) return; img.src = src; img.classList.remove('vient'); void img.offsetWidth; img.classList.add('vient'); }); };
const press = (list, b) => { for (const o of list) o.setAttribute('aria-pressed', o === b); };
const charge = (img) => { if (img?.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } };
/** Une rangée d'onglets : un clic ou les flèches. */
const onglets = (tabs, show) => { const pick = (b, focus) => { for (const o of tabs) { const on = o === b; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; } show(b); if (focus) b.focus(); }; tabs.forEach((b, i) => { b.addEventListener('click', () => pick(b)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } }); }); };

/* Au défilement : la barre se remplit, le titre se couche derrière la forêt, les géants passent. */
{
  const une = $('.une'), h1 = $('.une h1'), barre = $('.barre'), G = $('.geants'), colle = $('.colle'), file = $('.file'), intro = $('.geants .intro'); let trajet = 0, attend = false;
  const pose = () => { attend = false; const y = scrollY, h = une.offsetHeight; barre.classList.toggle('passe', y > h * 0.55); if (y < h && !calme.matches) h1.style.setProperty('--d', Math.round(y * 0.62)); if (trajet) { const k = Math.min(1, Math.max(0, (y - G.offsetTop) / (G.offsetHeight - colle.offsetHeight))); file.style.transform = `translateX(${-Math.round(k * trajet)}px)`; intro.classList.toggle('part', k > 0.66); } };
  const mesure = () => { const libre = calme.matches || innerWidth < 900; intro.classList.remove('part'); file.classList.toggle('libre', libre); file.style.transform = ''; colle.style.position = libre ? '' : 'sticky'; colle.style.top = '0'; trajet = libre ? 0 : Math.max(0, file.offsetWidth - innerWidth); G.style.height = libre ? '' : `${colle.offsetHeight + trajet}px`; if (libre) file.tabIndex = 0; else file.removeAttribute('tabindex'); pose(); };
  addEventListener('scroll', () => { if (!attend) { attend = true; requestAnimationFrame(pose); } }, { passive: true }); addEventListener('resize', mesure); calme.addEventListener('change', mesure); document.fonts.ready.then(mesure); mesure();
}

/* La bande-annonce part au clic, jamais toute seule. Sans script, la vidéo garde ses propres commandes. */
{
  const v = $('#film'), b = $('#lancer'), go = () => { b.hidden = true; v.controls = true; v.play().catch(() => {}); v.focus({ preventScroll: true }); }; v.controls = false; b.hidden = false;
  b.addEventListener('click', go); v.addEventListener('click', () => { if (!b.hidden) go(); }); v.addEventListener('ended', () => { b.textContent = 'Revoir la bande-annonce'; b.hidden = false; v.controls = false; v.load(); });
  $('#voir').addEventListener('click', go); new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused && !document.fullscreenElement) v.pause(); }).observe(v);
}

/* L'île : on entre dans un pays par son nom, on en sort par la carte ou Échap. */
{
  const noms = all('.carte button'), ids = noms.map((b) => b.dataset.pays), back = $('.retour'), carte = $('.carte'); let ici = null;
  const va = (id) => {
    const was = ici && $(`#p-${ici}`); ici = id; back.hidden = !id; carte.inert = !!id && innerWidth > 700; if (!id) { if (was) { was.hidden = true; was.classList.remove('entre'); const b = noms[ids.indexOf(was.id.slice(2))]; b.focus({ preventScroll: true }); } return; }
    const p = $(`#p-${id}`), img = p.querySelector('img'); charge(img); img.decode().catch(() => {}).then(() => { if (ici !== id) return; p.hidden = false; if (!was) $('.val').scrollIntoView(); p.classList.add('entre'); p.focus({ preventScroll: true }); const fin = () => { if (was && was !== p) { was.hidden = true; } p.classList.remove('entre'); }; if (calme.matches || innerWidth <= 700) fin(); else p.addEventListener('animationend', fin, { once: true }); if (innerWidth <= 700) p.scrollIntoView({ block: 'nearest' }); });
  };
  for (const b of noms) { b.addEventListener('click', () => va(b.dataset.pays)); b.addEventListener('pointerenter', () => charge($(`#p-${b.dataset.pays} img`)), { once: true }); }
  for (const b of back.querySelectorAll('button')) b.addEventListener('click', () => { const d = +b.dataset.va; va(d ? ids[(ids.indexOf(ici) + d + ids.length) % ids.length] : null); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && ici) va(null); });
}

onglets(all('.vocations [role="tab"]'), (b) => { for (const p of all('.vocation')) { p.hidden = p.getAttribute('aria-labelledby') !== b.id; if (!p.hidden) charge(p.querySelector('.photo img')); } });
for (const s of all('.sorts')) { const bs = [...s.querySelectorAll('button')], [n, l, m] = s.querySelectorAll('b, i, span'); for (const b of bs) { const show = () => { press(bs, b); n.textContent = b.dataset.nom; l.textContent = `niveau ${b.dataset.niv}`; m.textContent = b.dataset.mot; }; b.addEventListener('click', show); b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(); }); } }

const arms = all('.ratelier button'); for (const b of arms) b.addEventListener('click', () => { press(arms, b); swap($('#arme'), `img/arme-${b.dataset.id}.webp`); $('#arme-nom').textContent = b.getAttribute('aria-label'); $('#arme-ou').textContent = b.dataset.ou; $('#arme-mot').textContent = b.dataset.mot; });
onglets(all('.ecrans [role="tab"]'), (b) => { const i = $('#j-img'); swap(i, `img/ui-${b.dataset.id}.webp`); i.alt = b.dataset.alt; $('#j-mot').textContent = b.dataset.mot; $('#jeu').setAttribute('aria-labelledby', b.id); });

/* Les montures se tirent à la souris. */
{
  const d = $('.selle'); let from = null; d.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button || e.offsetY > d.clientHeight) return; from = [e.clientX, d.scrollLeft]; d.setPointerCapture(e.pointerId); d.classList.add('tire'); }); d.addEventListener('dragstart', (e) => e.preventDefault());
  d.addEventListener('pointermove', (e) => { if (from) d.scrollLeft = from[1] - (e.clientX - from[0]); }); for (const k of ['pointerup', 'pointercancel']) d.addEventListener(k, () => { from = null; d.classList.remove('tire'); });
}

/* Le prochain boss de monde : le même calcul que dans le jeu (src/game/data/colosses.ts). */
{
  const LIEUX = ['dans les Landes de Saumure', 'au Bois aux Pendus', 'au Marais aux Lanternes', 'dans les Cendres de Vorgrim', 'aux Salines d’Os', 'au Col des Gisants', 'au Verger Pâle', 'dans les Champs de Prisme', 'dans les Jardins de Corail', 'sur la Lande Écarlate', 'au Val des Rouages', 'dans l’Archipel des Nues'], HEURES = [18, 21], f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const avance = (ms) => { const p = f.formatToParts(ms), n = (t) => Number(p.find((q) => q.type === t).value), u = new Date(ms); return Math.round((((n('hour') + n('minute') / 60 - u.getUTCHours() - u.getUTCMinutes() / 60) % 24) + 24) % 24); }, jour = (ms) => Math.floor((ms / 36e5 + avance(ms)) / 24);
  const suivant = (ms) => { const a = avance(ms); for (let d = jour(ms); ; d++) for (const [k, h] of HEURES.entries()) { const from = (d * 24 + h - avance((d * 24 + h - a) * 36e5)) * 36e5; if (ms >= from + 40 * 6e4) continue; const n = d * 2 + k; return { qui: (d + k + Math.floor(d / 6)) % 2 ? 'Ulgoroth' : 'Karnoth', ou: LIEUX[(n * 5 + Math.floor(n / LIEUX.length)) % LIEUX.length], from, h, demain: d > jour(ms) }; } };
  const e = $('#prochain'), dis = () => { const ms = Date.now(), s = suivant(ms), w = Math.ceil((s.from - ms) / 6e4), hh = Math.floor(w / 60), mm = w % 60; e.textContent = w <= 0 ? `${s.qui} est debout en ce moment même, ${s.ou}.` : `Prochain réveil : ${s.qui}, ${s.ou}, ${s.demain ? 'demain' : 'aujourd’hui'} à ${s.h}\u00a0h, dans ${hh ? `${hh}\u00a0h ` : ''}${mm}\u00a0min.`; e.hidden = false; };
  globalThis.prochainBoss = suivant; dis(); setInterval(dis, 2e4);
}

/* Le site a un temps gardé le jeu dans le navigateur : on rend la place à qui l'avait ouvert. */
if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then((all) => { for (const r of all) r.unregister(); }).catch(() => {});
if ('caches' in window) caches.keys().then((all) => { for (const k of all) if (k.startsWith('nef-')) caches.delete(k); }).catch(() => {});
