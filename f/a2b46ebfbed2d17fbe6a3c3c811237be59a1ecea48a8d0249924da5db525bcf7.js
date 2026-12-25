/* global nef : le pont ouvert par preload.js */
const $ = (id) => document.getElementById(id);

// Les lettres du jeu, demandées avant de montrer le moindre texte ; un second essai si la première demande échoue.
const FACES = [['Grenze Gotisch', '100 900', 'grenze-gotisch-latin-wght-normal'], ['Grenze', '700', 'grenze-latin-700-normal'], ['Alegreya Sans', '400', 'alegreya-sans-latin-400-normal']];
const face = async ([family, weight, file], left = 2) => { try { document.fonts.add(await new FontFace(family, `url(art/${file}.woff2) format("woff2")`, { weight }).load()); } catch { if (left) { await new Promise((r) => setTimeout(r, 250)); await face([family, weight, file], left - 1); } } };
void Promise.race([Promise.all(FACES.map((f) => face(f))), new Promise((r) => setTimeout(r, 1500))]).then(() => document.body.classList.add('lu'));
const SCENES = [['place', 'La Grande Place de Haute-Cloche'], ['aude', 'Aude la Première, au Beffroi Renversé'], ['corail', 'Les Jardins de Corail'], ['comtesse', 'La Comtesse, au Château de Vespre'], ['nues', 'L’Archipel des Nues'], ['dragon', 'Le dragon du Mausolée Blanc']];
const CALLS = { guerrier: 'guerrier', demoniste: 'démoniste', necromancien: 'nécromancien', alchimiste: 'alchimiste', voleur: 'voleur' };

// Un tableau au hasard à l'ouverture, le suivant toutes les neuf secondes.
const shots = SCENES.map(([f]) => { const i = new Image(); i.src = `art/${f}.jpg`; i.alt = ''; $('scenes').append(i); return i; }); let at = Math.floor(Math.random() * SCENES.length);
const show = () => { shots.forEach((s, i) => s.classList.toggle('on', i === at)); $('place').textContent = SCENES[at][1]; }; show();
setInterval(() => { if (!document.hidden) { at = (at + 1) % SCENES.length; show(); } }, 9000);

// Le dernier personnage joué, lu dans la sauvegarde du jeu.
let hero = null; try { const d = JSON.parse(localStorage.getItem('drowned-nave/2') ?? 'null'); hero = d?.heroes?.find((h) => h.id === d.last) ?? d?.heroes?.[0] ?? null; } catch { /* sauvegarde illisible : le jeu s'en charge */ }
const tell = (title, text) => { const b = document.createElement('b'); b.textContent = title; $('who').replaceChildren(...(title ? [b] : []), text); };
const who = () => { if (hero) tell(hero.name, `${CALLS[hero.look?.cls] ?? 'aventurier'}, niveau ${hero.level}`); else tell('', 'Vous créerez votre personnage en entrant.'); };
const play = (label, on = true) => { $('play').disabled = !on; $('play').firstElementChild.textContent = label; }, bar = (pct) => $('play').style.setProperty('--pct', `${pct}%`);

/** Où en est la mise à jour. Tant qu'elle arrive, le bouton se remplit ; si elle rate, on joue avec ce qu'on a. */
let mine = ''; const follow = (s) => {
  const got = s.etat === 'reçoit'; $('play').classList.toggle('fill', got); $('version').textContent = `Version ${mine}${s.etat === 'hors-ligne' ? ', hors ligne' : ''}`;
  if (got) { bar(s.pct); play('Mise à jour', false); tell(`Version ${s.version}`, `${s.pct} % reçus`); return; }
  play('Jouer'); if (s.etat === 'coupée') tell('Mise à jour coupée', 'Elle reprendra au prochain lancement.'); else if (s.etat === 'lanceur') tell(`Version ${s.version} parue`, 'Elle demande de réinstaller le jeu avec le nouvel installateur.'); else who();
};
void nef.etat().then((s) => {
  if (!s) return; mine = s.version; $('full').checked = s.full; follow(s.maj);
  if (s.notes.length) { $('news').hidden = false; $('news').firstElementChild.textContent = `Nouveau en ${s.version}`; $('news').lastElementChild.append(...s.notes.map((n) => { const l = document.createElement('li'); l.textContent = n; return l; })); }
}); nef.maj(follow); who();
$('full').onchange = () => nef.plein($('full').checked); $('mini').onclick = () => nef.reduire(); $('shut').onclick = () => nef.quitter();
$('play').onclick = () => { play('Ouverture…', false); nef.jouer(); }; $('play').focus({ preventScroll: true });
addEventListener('keydown', (e) => { if (e.key === 'Escape') nef.quitter(); });
