'use strict';
const $ = (q) => document.querySelector(q), all = (q) => [...document.querySelectorAll(q)], calme = matchMedia('(prefers-reduced-motion: reduce)');

/* La surface : des colonnes de blocs que la houle lève d'un cran à la fois. */
{
  const c = $('#eau'), x = c.getContext('2d'), B = 11, T = ['#e4fbf3', '#9fe3d6', '#5fbdb8', '#3c9aa0', '#2a828a', '#237880']; let W = 0, on = true, last = -1;
  const draw = (t) => {
    const n = Math.ceil(innerWidth / B), H = 12; if (n !== W) { W = n; c.width = n; c.height = H; } x.clearRect(0, 0, n, H);
    for (let i = 0; i < n; i++) { const h = 6.2 + Math.sin(i * 0.085 + t * 0.7) * 1.9 + Math.sin(i * 0.21 - t * 1.1) * 1.1 + Math.sin(i * 0.034 + t * 0.32) * 1.4, top = Math.max(0, Math.round(H - h)); for (let y = top; y < H; y++) { const d = y - top; x.fillStyle = d < 5 ? T[Math.max(0, d - ((i * 7 + y * 3) % 5 === 0 && d > 1 ? 1 : 0))] : y === H - 1 ? '#1d6f78' : T[5]; x.fillRect(i, y, 1, 1); } }
  };
  const tick = (ms) => { if (!on || calme.matches) return; const k = Math.floor(ms / 70); if (k !== last) { last = k; draw(k * 0.07); } requestAnimationFrame(tick); };
  draw(2); addEventListener('resize', () => draw(2)); new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(tick); }).observe(c); requestAnimationFrame(tick);
}

/** Change une image une fois la nouvelle prête, sans passer par un trou. */
const swap = (img, src) => { const n = new Image(); img.dataset.veut = src; n.src = src; n.decode().catch(() => {}).then(() => { if (img.dataset.veut !== src) return; img.src = src; img.classList.remove('vient'); void img.offsetWidth; img.classList.add('vient'); }); };
const press = (list, b) => { for (const o of list) o.setAttribute('aria-pressed', o === b); };

const arms = all('.ratelier button'); for (const b of arms) b.addEventListener('click', () => { press(arms, b); swap($('#arme'), `img/arme-${b.dataset.id}.webp`); $('#arme-nom').textContent = b.getAttribute('aria-label'); $('#arme-ou').textContent = b.dataset.ou; $('#arme-mot').textContent = b.dataset.mot; });
const foes = all('.gardiens button'); for (const b of foes) b.addEventListener('click', () => { press(foes, b); swap($('#gardien'), `img/${b.dataset.id}.webp`); $('#g-nom').textContent = b.textContent; $('#g-titre').textContent = b.dataset.titre; $('#g-mot').textContent = b.dataset.mot; });

/* La bande-annonce part au clic, jamais toute seule. Sans script, la vidéo garde ses propres commandes. */
{
  const v = $('#film'), b = $('#lancer'), go = () => { b.hidden = true; v.controls = true; v.play().catch(() => {}); v.focus({ preventScroll: true }); }; v.controls = false; b.hidden = false;
  b.addEventListener('click', go); v.addEventListener('click', () => { if (!b.hidden) go(); }); v.addEventListener('ended', () => { b.textContent = 'Revoir la bande-annonce'; b.hidden = false; v.controls = false; v.load(); });
  $('#voir').addEventListener('click', go); new IntersectionObserver(([e]) => { if (!e.isIntersecting && !v.paused && !document.fullscreenElement) v.pause(); }).observe(v);
}

/* Les fenêtres du jeu : un onglet, une image. Les flèches passent de l'un à l'autre. */
{
  const tabs = all('.fenetres [role="tab"]'), show = (b, focus) => { for (const o of tabs) { const on = o === b; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; } const i = $('#f-img'); swap(i, `img/ui-${b.dataset.id}.webp`); i.alt = b.dataset.alt; $('#f-mot').textContent = b.dataset.mot; $('#fenetre').setAttribute('aria-labelledby', b.id); if (focus) b.focus(); };
  tabs.forEach((b, i) => { b.addEventListener('click', () => show(b)); b.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); } }); });
}

/* Les vitraux s'ouvrent au clic, au clavier, ou quand la souris s'y arrête. */
{
  const items = all('.verriere li'), open = (li) => { for (const o of items) { const on = o === li; o.classList.toggle('ouvert', on); o.firstElementChild.setAttribute('aria-expanded', on); } }; let wait = 0;
  for (const li of items) { li.addEventListener('click', () => open(li)); li.addEventListener('focusin', () => { if (li.firstElementChild.matches(':focus-visible')) open(li); }); li.addEventListener('pointerenter', (e) => { clearTimeout(wait); if (e.pointerType === 'mouse') wait = setTimeout(open, 180, li); }); li.addEventListener('pointerleave', () => clearTimeout(wait)); }
}

/* Le défilé se tire à la souris. */
{
  const d = $('.defile'); let from = null; d.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button || e.offsetY > d.clientHeight) return; from = [e.clientX, d.scrollLeft]; d.setPointerCapture(e.pointerId); d.classList.add('tire'); });
  d.addEventListener('pointermove', (e) => { if (from) d.scrollLeft = from[1] - (e.clientX - from[0]); }); for (const k of ['pointerup', 'pointercancel']) d.addEventListener(k, () => { from = null; d.classList.remove('tire'); });
}

$('#copier').addEventListener('click', async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText($('#empreinte').textContent); b.textContent = 'Copiée'; } catch { getSelection().selectAllChildren($('#empreinte')); b.textContent = 'Sélectionnée, faites Ctrl+C'; } setTimeout(() => { b.textContent = 'Copier'; }, 2400); });

/* Le site a un temps gardé le jeu dans le navigateur : on rend la place à qui l'avait ouvert. */
if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistrations().then((all) => { for (const r of all) r.unregister(); }).catch(() => {});
if ('caches' in window) caches.keys().then((all) => { for (const k of all) if (k.startsWith('nef-')) caches.delete(k); }).catch(() => {});
