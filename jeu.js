/* Cache-Cochon, version 2D : décors et objets dans images/, cochons dessinés ici. */
(async () => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const image = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return c; };

/* ================= familles : nom, échelle, couché possible, petit ================= */
const K = {
  tasse: ['Tasses', .46, 1, 1], saliere: ['Salières', .42, 1, 1], bouteille: ['Bouteilles d\'eau', .5, 1, 1], poele: ['Poêles', .66, 0, 0],
  casserole: ['Casseroles', .6, 0, 0], 'grille-pain': ['Grille-pain', .6, 0, 0], 'micro-ondes': ['Micro-ondes', .76, 0, 0], batteur: ['Batteurs', .64, 0, 0],
  bocal: ['Bocaux', .5, 1, 1], bol: ['Bols', .5, 0, 1], theiere: ['Théières', .54, 0, 0], conserve: ['Conserves', .44, 1, 1],
  planche: ['Planches à découper', .58, 0, 0], ustensile: ['Ustensiles', .58, 1, 0], fruit: ['Fruits', .38, 1, 1],
  livre: ['Livres', .52, 0, 1], coussin: ['Coussins', .6, 0, 0], peluche: ['Peluches', .6, 0, 0], reveil: ['Réveils', .48, 0, 1], lampe: ['Lampes', .6, 1, 0], tshirt: ['T-shirts', .64, 0, 0], chaussure: ['Chaussures', .52, 0, 0], chapeau: ['Chapeaux', .56, 0, 0], ballon: ['Ballons', .5, 0, 0],
  seau: ['Seaux', .54, 0, 1], tong: ['Tongs', .54, 1, 0], coquillage: ['Coquillages', .42, 1, 1], creme: ['Crèmes solaires', .5, 1, 1], glace: ['Glaces', .54, 1, 1], lunettes: ['Lunettes', .54, 0, 0], bouee: ['Bouées', .66, 0, 0],
  crayon: ['Pots à crayons', .52, 0, 1], calculatrice: ['Calculatrices', .5, 1, 1], agrafeuse: ['Agrafeuses', .5, 0, 1], classeur: ['Classeurs', .58, 0, 0], plante: ['Plantes', .54, 0, 1], telephone: ['Téléphones', .52, 0, 0], ciseaux: ['Ciseaux', .54, 1, 0]
};
const GROS = { 'micro-ondes': 1, 'grille-pain': 1, bouee: 1, peluche: 1, coussin: 1 };

/* ================= cochons ================= */
const TR = '#2a1713';
const rose = ['#ffd9dc', '#ffb0b9', '#e87f92', '#ff93a5'], pale = ['#fff0ea', '#ffcdc8', '#ea9c9c', '#ffaeb0'], vif = ['#ffc4d3', '#ff91ad', '#d95f83', '#ff7597'], noir = ['#8b7c85', '#5c4d57', '#372a33', '#ff9fb4'], roux = ['#f3bd92', '#cf8656', '#955330', '#f0a688'];
const f = (c, d, w = 5) => `<path d="${d}" fill="${c}" stroke="${TR}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const lum = (d, w = 5, o = .6) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
const pigs = [
  { n: 'Gaston', c: rose, t: 'Se prend pour le fermier.', h: f('#e6ab3f', 'M34 48Q100 20 166 48Q160 68 100 64Q40 68 34 48Z') + f('#f6cc62', 'M66 46Q66 8 100 8Q134 8 134 46Q100 56 66 46Z') + f('#e8356d', 'M66 46Q66 38 67 34Q100 44 133 34Q134 40 134 46Q100 56 66 46Z', 4) + lum('M80 26Q84 17 94 16') },
  { n: 'Truffe', c: pale, t: 'Peint surtout avec le groin.', h: f('#d8354a', 'M46 46Q40 14 92 12Q150 8 152 38Q140 50 108 46Q70 42 46 46Z') + f('#d8354a', 'M94 13Q92 4 99 3', 6) + lum('M64 30Q74 21 90 21') },
  { n: 'Rosalie', c: vif, t: 'Sent la rose. Enfin, presque.', h: [0, 1, 2, 3, 4].map(i => `<circle cx="${145 + Math.cos(i * 1.257 - .3) * 14}" cy="${44 + Math.sin(i * 1.257 - .3) * 14}" r="11" fill="#fff" stroke="${TR}" stroke-width="4"/>`).join('') + `<circle cx="145" cy="44" r="9" fill="#ffc531" stroke="${TR}" stroke-width="3.500"/>` },
  { n: 'Capitaine', c: rose, t: "A peur de l'eau, ne le dites pas.", h: f('#fff8ee', 'M48 30Q50 4 100 4Q150 4 152 30Q140 40 100 38Q60 40 48 30Z') + f('#27518f', 'M58 34Q100 42 142 34L142 48Q100 56 58 48Z') + f('#1b2f52', 'M66 50Q100 72 134 50Q100 58 66 50Z') + f('#ffc531', 'M94 36h12v10h-12z', 3) + lum('M66 20Q76 12 90 12') },
  { n: 'Pirouette', c: pale, t: 'Danse dès que personne ne regarde.', h: f('#9a62d8', 'M100 36Q70 6 56 20Q50 40 62 56Q80 54 100 36Z') + f('#9a62d8', 'M100 36Q130 6 144 20Q150 40 138 56Q120 54 100 36Z') + f('#7a43b8', 'M89 28Q100 22 111 28Q115 38 109 46Q100 50 91 46Q85 38 89 28Z') + lum('M64 28Q68 22 76 24') },
  { n: 'Patapouf', c: vif, t: 'Frileux même en plein août.', b: f('#2b9aa8', 'M46 128Q100 156 154 128Q160 142 150 150Q100 172 50 150Q40 142 46 128Z') + f('#2b9aa8', 'M126 150L148 146L154 184L134 188Z') + lum('M60 142Q84 154 106 154', 5, .4) },
  { n: 'Réglisse', c: noir, t: 'Championne de cache-cache de nuit.' },
  { n: 'Margot', c: rose, t: 'Exige des épluchures royales.', h: f('#ffc531', 'M62 48L56 10L80 28L100 4L120 28L144 10L138 48Q100 58 62 48Z') + '<circle cx="100" cy="38" r="6" fill="#e8356d"/><circle cx="78" cy="38" r="4" fill="#2b9aa8"/><circle cx="122" cy="38" r="4" fill="#2b9aa8"/>' + lum('M66 22L70 34') },
  { n: 'Toquet', c: pale, t: 'Goûte tout. Vraiment tout.', h: f('#fffaf2', 'M64 40Q36 34 46 14Q58 0 76 8Q100 -8 124 8Q144 0 154 14Q162 34 136 40Z') + f('#f0e6da', 'M66 34Q100 42 134 34L134 52Q100 60 66 52Z') },
  { n: 'Plouf', c: vif, t: 'Fait des longueurs dans l\'évier.', y: 1, h: f('#ff9b21', 'M164 104V26Q164 14 154 16', 9).replace('fill="#ff9b21"', 'fill="none"') + `<path d="M164 104V26Q164 16 155 17" fill="none" stroke="#ff9b21" stroke-width="5"/>` + f('#1c8bbd', 'M46 58Q100 46 154 58Q162 78 150 94Q124 100 112 90Q100 82 88 90Q76 100 50 94Q38 78 46 58Z') + `<path d="M56 65Q100 56 144 65Q149 78 142 87Q124 90 114 81Q100 73 86 81Q76 90 58 87Q51 78 56 65Z" fill="#a8e6f7" opacity=".55"/>` + lum('M62 70L72 67') },
  { n: 'Moustache', c: rose, t: 'Mène sa petite enquête.', a: f('#6b3a22', 'M100 122Q84 114 70 126Q58 132 50 124Q54 144 76 142Q94 140 100 128Q106 140 124 142Q146 144 150 124Q142 132 130 126Q116 114 100 122Z', 4) + `<g fill="#ffffff40" stroke="${TR}" stroke-width="5"><circle cx="72" cy="78" r="19"/><circle cx="128" cy="78" r="19"/><path d="M91 76Q100 70 109 76" fill="none"/></g>` },
  { n: 'Biscotte', c: roux, t: 'Pirate de la réserve à maïs.', h: f('#e8356d', 'M38 62Q42 16 100 16Q158 16 162 62Q100 34 38 62Z') + f('#e8356d', 'M158 54Q184 44 182 62Q180 72 162 64Q182 78 170 86Q160 84 156 62Z', 4) + '<g fill="#fff"><circle cx="72" cy="36" r="4"/><circle cx="100" cy="27" r="4"/><circle cx="128" cy="36" r="4"/></g>' }
];
const svgPig = p => { const [l, m, s, g] = p.c; return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="-4 -6 208 208"><defs><radialGradient id="a" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${m}"/><stop offset="1" stop-color="${s}"/></radialGradient><radialGradient id="b" cx=".4" cy=".25" r=".9"><stop offset="0" stop-color="${m}"/><stop offset="1" stop-color="${g}"/></radialGradient></defs>
${f('none', 'M156 160Q176 162 176 148Q176 138 168 142Q162 150 180 156', 8)}<path d="M156 160Q176 162 176 148Q176 138 168 142Q162 150 180 156" fill="none" stroke="${s}" stroke-width="3.500" stroke-linecap="round"/>
${f('url(#a)', 'M46 152Q46 112 100 112Q154 112 154 152Q156 194 100 194Q44 194 46 152Z')}
${f('url(#a)', 'M44 178Q46 162 62 164Q78 166 76 182Q74 196 58 195Q42 194 44 178Z')}${f('url(#a)', 'M156 178Q154 162 138 164Q122 166 124 182Q126 196 142 195Q158 194 156 178Z')}
${f('url(#a)', 'M82 156Q80 194 86 195H96Q100 194 99 172Q100 194 104 195H114Q120 194 118 156', 4.5)}<path d="M84 158Q100 170 116 158L114 150H86Z" fill="${m}"/>
${f('url(#a)', 'M38 74Q14 50 28 22Q58 22 70 44Z')}${f('url(#a)', 'M162 74Q186 50 172 22Q142 22 130 44Z')}<path d="M42 62Q28 46 34 32Q50 34 58 46Z" fill="${g}"/><path d="M158 62Q172 46 166 32Q150 34 142 46Z" fill="${g}"/>
${f('url(#a)', 'M32 90Q32 34 100 34Q168 34 168 90Q168 142 100 142Q32 142 32 90Z')}
${lum('M50 74Q56 54 76 47', 7, .55)}<ellipse cx="50" cy="106" rx="11" ry="7" fill="${g}" opacity=".7"/><ellipse cx="150" cy="106" rx="11" ry="7" fill="${g}" opacity=".7"/>
<ellipse cx="72" cy="80" rx="9.500" ry="12" fill="${TR}"/><ellipse cx="128" cy="80" rx="9.500" ry="12" fill="${TR}"/><circle cx="69" cy="75" r="4" fill="#fff"/><circle cx="125" cy="75" r="4" fill="#fff"/><circle cx="75" cy="85" r="2" fill="#fff"/><circle cx="131" cy="85" r="2" fill="#fff"/>
${p.b || ''}${f('url(#b)', 'M72 106Q72 90 100 90Q128 90 128 106Q128 124 100 124Q72 124 72 106Z')}<ellipse cx="89" cy="107" rx="5" ry="7" fill="${TR}"/><ellipse cx="111" cy="107" rx="5" ry="7" fill="${TR}"/>${lum('M82 97Q88 94 95 94', 3)}${p.a ? '' : `<path d="M90 131Q100 137 110 131" fill="none" stroke="${TR}" stroke-width="4" stroke-linecap="round"/>`}${p.a || ''}${p.h || ''}</svg>`; };

/* ================= images ================= */
const pigIcon = pigs.map(p => 'data:image/svg+xml,' + encodeURIComponent(svgPig(p)));
/* ================= images, chargées famille par famille ================= */
const IMG = window.IMG, FAM = Object.keys(K), spr = {}, enRoute = {};
const paresse = f => { const o = {}; for (const n of FAM) { let v; Object.defineProperty(o, n, { get: () => v ||= f(n) }); } return o; };
const script = n => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = `images/${n}.js`; s.onload = ok; s.onerror = () => { s.remove(); ko(Error(n)); }; document.head.append(s); });
const essai = async n => { for (let k = 0; ; k++) try { return await script(n); } catch (e) { if (k === 3) { delete enRoute[n]; throw e; } await new Promise(r => setTimeout(r, 300 * 2 ** k)); } };
const chercher = n => IMG[n] ? Promise.resolve() : enRoute[n] ||= essai(n);
const famille = async n => { if (spr[n]) return; await chercher(n); spr[n] = await Promise.all(IMG[n].map(image)); };
const pigImg = await Promise.all(pigIcon.map(image)); let fond = null, lieu = null;
const W = 1781, H = 1480, TOP = 240, M = 22; // TOP : rien à ramasser au-dessus de cette ligne, c'est la place des bacs // décor en pixels, marge pour l'ombre
const ombre = img => { const c = canvas(img.width + M * 2, img.height + M * 2), g = c.getContext('2d'); g.shadowColor = 'rgba(50,20,10,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.drawImage(img, M, M, img.width, img.height); return c; };
const cuit = paresse(n => spr[n].map(ombre)), pigCuit = pigImg.map(ombre);

// petites vignettes pour les bacs et le plateau : bien plus légères que les grandes images
const vignette = (img, t = 150) => { const k = Math.min(1, t / Math.max(img.width, img.height)), c = canvas(img.width * k, img.height * k), g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height); return c.toDataURL(); };
const icon = paresse(n => spr[n].map(i => vignette(i)));

/* ================= niveaux et cachettes ================= */
const BIOMES = [
  { id: 'chambre', n: 'La chambre', c: '#ef8fa4', fam: ['livre', 'coussin', 'peluche', 'reveil', 'lampe', 'tshirt', 'chaussure', 'chapeau', 'ballon', 'tasse', 'plante'] },
  { id: 'cuisine', n: 'La cuisine', c: '#e39a4c', fam: ['tasse', 'saliere', 'bouteille', 'poele', 'casserole', 'grille-pain', 'micro-ondes', 'batteur', 'bocal', 'bol', 'theiere', 'conserve', 'planche', 'ustensile', 'fruit'] },
  { id: 'plage', n: 'La plage', c: '#4fb3cf', fam: ['seau', 'tong', 'coquillage', 'creme', 'glace', 'lunettes', 'bouee', 'ballon', 'chapeau', 'bouteille', 'fruit'] },
  { id: 'bureau', n: 'Le bureau', c: '#6f94a8', fam: ['crayon', 'calculatrice', 'agrafeuse', 'classeur', 'plante', 'telephone', 'ciseaux', 'livre', 'lampe', 'tasse', 'reveil'] }
];
const PAR = 6; // niveaux par biome
const NIV = BIOMES.flatMap((b, i) => Array.from({ length: PAR }, (_, k) => ({ b, k, n: `${b.n}, niveau ${k + 1}`, fam: 4 + k, tot: [30, 46, 62, 80, 98, 118][k] + i * 4, np: 3 + k, tas: [1, 1, 2, 2, 3, 3][k], pente: [.4, .5, .6, .7, .8, .9][k] })));
// x, y (pieds), taille, inclinaison, découpe visible, indice ; « moins » = zone du décor qui passe devant. Repère : l'image d'origine, décalée de DX.
const CUISINE = [
  { x: 312, y: 366, k: 100, r: 0, clip: 'M259 209 346 190 346 293 259 317Z', t: 'Un voisin curieux regarde par la fenêtre.' },
  { x: 708, y: 672, k: 104, r: .1, clip: 'M652 550 763 577 763 655 652 627Z', nuit: .6, t: 'Il fait chaud là-dedans, et il fait un peu noir.' },
  { x: 172, y: 478, k: 104, r: .22, clip: 'M189 260H420V520H189Z', t: 'Quelqu\'un dépasse derrière le frigo.' },
  { x: 384, y: 492, k: 96, r: 0, clip: 'M258 432 325 456 446 421 446 250 354 250 354 356 338 358 334 330 312 330 306 412 258 424Z', t: 'La vaisselle attendra, l\'évier est occupé.' },
  { x: 272, y: 714, k: 100, r: .2, moins: 'M200 668Q204 650 225 646L290 626Q305 625 309 640L317 698Q317 708 306 712L238 743Q226 746 220 735Z', t: 'Ce dossier de chaise a des oreilles.' },
  { x: 516, y: 908, k: 92, r: .15, moins: 'M458 800H507V905L582 975 575 996 480 945 440 940ZM300 640H660V800Q600 818 480 818Q400 818 300 800ZM548 830 580 850 566 945 546 940Z', t: 'Pile sous la table, à l\'ombre.' },
  { x: 660, y: 938, k: 90, r: -.1, moins: 'M545 780H730V868L625 890 560 855ZM610 880H640L632 1000H608ZM716 860 736 860 760 955 738 955Z', t: 'Il a pris la chaise pour un toit.' },
  { x: -120, y: 806, k: 92, r: -.1, clip: 'M-296 846V726L-78 652V600L-122 615V770L-78 772 -78 790Z', nuit: .25, t: 'Tout en bas de l\'étagère, au fond.' },
  { x: -396, y: 868, k: 104, r: -.3, clip: 'M-420 600H-374V960H-420Z', t: 'Tout à gauche, quelqu\'un tient l\'étagère.' },
  { x: 1106, y: 452, k: 96, r: .06, clip: 'M1055 280 1161 313 1161 444 1055 411Z', t: 'Ce tableau de campagne est très réaliste.' },
  { x: 1262, y: 920, k: 100, r: -.2, clip: 'M1140 700H1256L1262 800 1268 880 1274 950H1140Z', t: 'Une plante verte qui grogne, c\'est louche.' },
  { x: 1016, y: 552, k: 90, r: .1, clip: 'M1007 380H1160V533L1066 519 1007 548Z', t: 'Coincé entre le plan de travail et le buffet.' }
];
const TAS = [[-250, 1140], [80, 1150], [470, 1220], [850, 1150], [1170, 1150], [-120, 1370], [280, 1380], [690, 1390], [1080, 1370]];
// surfaces : x, y, petit objet seulement
const POSES = [[232, 498, 1], [500, 432, 0], [588, 452, 0], [702, 452, 1], [765, 478, 0], [838, 458, 1], [908, 520, 1], [382, 738, 1], [448, 712, 1], [520, 772, 0], [592, 728, 1], [452, 782, 1], [324, 816, 1], [640, 838, 1],
  [-140, 460, 1], [-222, 488, 1], [-280, 508, 1], [-140, 615, 1], [-215, 640, 0], [-285, 663, 1], [-140, 768, 1], [-230, 800, 0], [1040, 558, 1], [1110, 580, 0], [1190, 604, 1], [1262, 628, 1]];
const LIEUX = { cuisine: { dx: 420, y0: 850, caches: CUISINE, poses: POSES, libre: x => { const i = x - 420; return i < 0 ? 868 - .34 * (i + 60) : i < 185 ? 850 : i < 790 ? 1045 : i < 980 ? 850 : 868 + .31 * (i - 980) + (i > 1230 ? 35 : 0); } } };
for (const [n, l] of Object.entries(IMG.lieux)) LIEUX[n] = { ...l, y0: Math.min(...l.sol.map(p => p[1])), libre: x => { const i = Math.max(0, Math.min(l.sol.length - 2, x / 40 | 0)), [a, b] = l.sol.slice(i, i + 2); return Math.max(a[1], b[1]); } };
const solLibre = (x, y) => x > 30 && x < W - 30 && y < H - 12 && y > lieu.libre(x);
const decale = d => { const p = new Path2D(); p.addPath(new Path2D(d), new DOMMatrix([1, 0, 0, 1, lieu.dx, 0])); return p; };

/* ================= objets de la pièce ================= */
let items = [], hogs = [], all = [], topZ = 0, pente = 1;
const LIBRE = .96, Q = 4, prof = y => .84 + Math.max(0, y - 400) / 1080 * .3;
// masque basse définition : sert aux touches et à savoir ce qui est recouvert
const masque = o => { const s = o.s, w = o.img.width * s, h = o.img.height * s, c = Math.abs(Math.cos(o.a)), n = Math.abs(Math.sin(o.a)), bw = w * c + h * n, bh = w * n + h * c; o.bh = bh - M * 2 * s; o.cx = o.x; o.cy = o.y - o.bh / 2;
  o.mx = Math.floor((o.cx - bw / 2) / Q); o.my = Math.floor((o.cy - bh / 2) / Q); o.mw = Math.ceil(bw / Q) + 2; o.mh = Math.ceil(bh / Q) + 2; const g = canvas(o.mw, o.mh).getContext('2d', { willReadFrequently: true }); g.setTransform(1 / Q, 0, 0, 1 / Q, -o.mx, -o.my); peindre(g, { ...o, nuit: 0 }); const d = g.getImageData(0, 0, o.mw, o.mh).data; o.m = new Uint8Array(o.mw * o.mh); o.n = 0; for (let i = 0; i < o.m.length; i++) if (d[i * 4 + 3] > 150) { o.m[i] = 1; o.n++; } };
const peindre = (g, o, dx = 0) => { g.save(); if (o.clip) g.clip(o.clip); if (o.moins) g.clip(o.moins, 'evenodd'); g.translate(o.cx + dx, o.cy); g.rotate(o.a + dx * .012); g.scale(o.s * (o.mir ? -1 : 1), o.s); if (o.nuit) g.globalAlpha = 1 - o.nuit; g.drawImage(o.img, -o.img.width / 2, -o.img.height / 2); g.restore(); };
const croise = (a, b) => a.mx < b.mx + b.mw && b.mx < a.mx + a.mw && a.my < b.my + b.mh && b.my < a.my + a.mh;
// part visible de o, et liste de ce qui le recouvre
const calcul = o => { const vu = new Uint8Array(o.m), par = []; for (const b of all) { if (b.z <= o.z || b === o || !croise(o, b)) continue; let c = 0; const x0 = Math.max(o.mx, b.mx), x1 = Math.min(o.mx + o.mw, b.mx + b.mw), y0 = Math.max(o.my, b.my), y1 = Math.min(o.my + o.mh, b.my + b.mh); for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y - o.my) * o.mw + x - o.mx; if (o.m[i] && b.m[(y - b.my) * b.mw + x - b.mx]) { c++; vu[i] = 0; } } if (c > o.n * .012) par.push(b); } let v = 0; for (const x of vu) v += x; o.vis = o.n ? v / o.n : 0; o.above = o.vis < LIBRE ? par : []; };
const poser = o => { all.push(o); all.sort((a, b) => a.z - b.z); };
const objet = (id, n, v, r) => ({ id, f: n, v, img: cuit[n][v], mir: r() < .5, r1: r(), r2: r(), w: 0, gone: false, above: [] });
const mettre = (o, x, y, z, pose) => { o.x = x; o.y = y; o.z = z; o.s = K[o.f][1] * prof(y); o.a = pose ? (o.r1 - .5) * .08 : K[o.f][2] && o.r2 < .4 ? (o.r1 < .5 ? -1 : 1) * (1.2 + o.r2) : (o.r1 - .5) * .9 * pente; masque(o); poser(o); };
const shuf = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const famDe = (l, seed) => shuf(NIV[l].b.fam, rng(seed ^ 0x5bd1)).slice(0, NIV[l].fam);
// charge le décor et les familles d'un niveau
let pret = ''; const preparer = async (l, seed) => { const id = NIV[l].b.id; await Promise.all([chercher('fond-' + id), ...famDe(l, seed).map(famille)]); if (pret !== id) { fond = await image(IMG['fond-' + id]); pret = id; } lieu = LIEUX[id]; };
const buildRoom = (l, seed) => { const d = NIV[l], r = rng(seed); items = []; hogs = []; all = []; pente = d.pente;
  const fam = famDe(l, seed), base = d.tot / fam.reduce((s, n) => s + (GROS[n] ? .6 : 1), 0); d.hot = fam; let id = 0; for (const n of fam) { let q = Math.max(4, Math.round(base * (GROS[n] ? .6 : 1) + (r() - .5) * 3)); if (q === 7) q = 8; for (let i = 0; i < q; i++) items.push(objet(id++, n, i % cuit[n].length, r)); }
  const who = shuf(pigs.map((_, i) => i), r).slice(0, d.np), spots = shuf(lieu.caches, r), tas = shuf(TAS, r).map(([x, y]) => [x + 420, y]), reste = shuf(items, r);
  const tire = t => { const i = reste.findIndex(t); return i < 0 ? null : reste.splice(i, 1)[0]; };
  who.forEach((n, i) => { const h = i < d.tas ? { x: tas[i][0], y: tas[i][1], k: 104, r: (r() - .5) * .5, t: ['Un des tas par terre respire doucement. Range, tu verras.', 'Sous un tas, ça ronfle.', 'Il s\'est fait ensevelir sous le bazar.'][i] } : { ...spots[i - d.tas], x: spots[i - d.tas].x + lieu.dx };
    const o = { pig: 1, n0: n, img: pigCuit[n], x: h.x, y: h.y, a: h.r, s: h.k / 400, t: h.t, nuit: h.nuit, z: i < d.tas ? h.y - 200 : -10, w: 0, gone: false, above: [] }; if (h.clip) o.clip = decale(h.clip); if (h.moins) { o.moins = decale(h.moins); o.moins.rect(-50, -50, 3000, 3000); } masque(o); o.clipd = !!h.clip; hogs.push(o); poser(o); });
  for (const p of hogs.slice(0, d.tas)) for (let k = 0; k < 9; k++) { calcul(p); if (p.vis < .07) break; const o = tire(o => k > 3 || !K[o.f][3]); if (!o) break; const a = k * 2.4 + r(), q = k ? 34 : 0; mettre(o, p.x + Math.cos(a) * q, p.y + 22 + Math.sin(a) * q, p.y + 20 + k * 9); }
  for (const [x, y, petit] of shuf(lieu.poses, r)) { if (r() < .12) continue; const o = tire(o => (petit ? K[o.f][3] : o.f !== 'poele') && y - (o.img.height - M * 2) * K[o.f][1] * prof(y) > TOP + 14); if (o) mettre(o, x + lieu.dx + (r() - .5) * 10, y + (r() - .5) * 6, y, 1); }
  for (const o of reste) { let b = null; for (let t = 0; t < 22; t++) { const x = 36 + r() * (W - 72), y = lieu.y0 + r() * (H - 16 - lieu.y0); if (!solLibre(x, y)) continue; let m = 1e9; for (const q of all) m = Math.min(m, Math.hypot(q.cx - x, (q.cy - y + 45) * 1.15)); m += r() * 26; if (!b || m > b.m) b = { m, x, y }; } if (b) mettre(o, b.x, b.y, b.y + (r() - .5) * 110); else mettre(o, 900, 1300, 1300); }
  collect(); wake(); };
const collect = () => { all = all.filter(o => !o.gone); topZ = Math.max(H, ...all.map(o => o.z)); all.forEach(calcul); tout = true; };
const autour = o => { all = all.filter(b => b !== o); for (const b of all) if (b.z < o.z && croise(o, b)) calcul(b); };

/* ================= vue ================= */
const cv = $('c'), cx = cv.getContext('2d', { alpha: false }); let vw = 0, vh = 0, dpr = 1, S = 1, ox = 0, oy = 0, zoom = 1, px = 0, py = 0, goal = null, mode = 'home', sale = 1;
const wake = () => { sale = 1; };
const ui = () => Math.round($('tray').getBoundingClientRect().bottom) + 10 || 232, bas = () => 0;
let haut = 232;
const fit = () => { haut = ui(); S = (vh - haut - bas()) / (H - TOP); ox = (vw - W * S) / 2; oy = vh - bas() - H * S; [px, py] = bornes(zoom, px, py); tout = true; wake(); };
// limites du déplacement : à la vue normale, uniquement de gauche à droite ; en zoom, tout objet peut être ramené sous les bacs
const bornes = (z, x, y) => { const a = ox - vw / 2 + vw / 2 / z, b = ox + W * S - vw / 2 - vw / 2 / z, c = oy + TOP * S - vh / 2 + (vh / 2 - haut) / z, d = oy + H * S - vh / 2 - (vh / 2 - bas()) / z; return [a > b ? 0 : Math.max(a, Math.min(b, x)), z <= 1.001 ? 0 : Math.max(c, Math.min(d, y))]; };
const size = () => { vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = vw * dpr; cv.height = vh * dpr; tout = true; fit(); lim(); };
const lim = () => { [px, py] = bornes(zoom, px, py); };
const ecran = (x, y) => [(ox + x * S - vw / 2 - px) * zoom + vw / 2, (oy + y * S - vh / 2 - py) * zoom + vh / 2];
const monde = (x, y) => [((x - vw / 2) / zoom + px + vw / 2 - ox) / S, ((y - vh / 2) / zoom + py + vh / 2 - oy) / S];
const scr = o => ecran(o.cx, o.cy);
const decor = (g = cx) => { g.drawImage(fond, 0, 0, W, 2, 0, -900, W, 901); g.drawImage(fond, 0, 0, W, H); };
/* La pièce entière est dessinée une fois dans « toile », à la taille de l'écran ; glisser ne fait que la déplacer.
   Quand un objet part ou frétille, seul son petit rectangle est refait. Au-delà d'un zoom de NET, on agrandit la toile pendant le geste et on redessine en direct, bien net, dès qu'il s'arrête. */
const toile = canvas(1, 1), tx = toile.getContext('2d', { alpha: false }), NET = 1.35; let tout = true, sales = [];
const salir = (o, m = 6) => sales.push([o.mx * Q - m, o.my * Q - m, (o.mx + o.mw) * Q + m, (o.my + o.mh) * Q + m]);
const secousse = o => o.w > 0 ? Math.sin(o.w * 26) * 7 * o.w : 0;
const visible = (o, a, b, c, d) => o.mx * Q - 12 < c && (o.mx + o.mw) * Q + 12 > a && o.my * Q - 12 < d && (o.my + o.mh) * Q + 12 > b;
const refaire = (a, b, c, d) => { const k = S * dpr, x0 = Math.max(0, Math.floor(a * k)), y0 = Math.max(0, Math.floor(b * k + oy * dpr)), x1 = Math.min(toile.width, Math.ceil(c * k)), y1 = Math.min(toile.height, Math.ceil(d * k + oy * dpr)); if (x1 <= x0 || y1 <= y0) return;
  tx.save(); tx.setTransform(1, 0, 0, 1, 0, 0); tx.beginPath(); tx.rect(x0, y0, x1 - x0, y1 - y0); tx.clip(); tx.fillStyle = '#c9752b'; tx.fillRect(x0, y0, x1 - x0, y1 - y0); tx.imageSmoothingQuality = 'high'; tx.setTransform(k, 0, 0, k, 0, oy * dpr); decor(tx); for (const o of all) if (visible(o, a, b, c, d)) peindre(tx, o, secousse(o)); tx.restore(); };
const majToile = () => { if (tout) { const w = Math.ceil(W * S * dpr), h = Math.ceil(vh * dpr); if (toile.width !== w || toile.height !== h) { toile.width = w; toile.height = h; } sales = []; tout = false; refaire(0, -oy / S - 2, W + 2, (vh - oy) / S + 2); } for (const r of sales) refaire(...r); sales = []; };
let bordG = null, bordD = null, vue0 = '', bouge = 0;
const draw = () => { const [x0, y0] = ecran(0, 0), k = S * zoom * dpr; let anim = false; const [g, h0] = monde(0, 0), [d, h1] = monde(vw, vh);
  for (const o of all) if (o.w > 0) { salir(o, 14); anim = true; }
  cx.setTransform(1, 0, 0, 1, 0, 0);
  if (ox > 0) { cx.fillStyle = '#c9752b'; cx.fillRect(0, 0, cv.width, cv.height); for (const m of [0, 2 * W]) { cx.setTransform(-k, 0, 0, k, x0 * dpr + m * k, y0 * dpr); decor(); } cx.setTransform(1, 0, 0, 1, 0, 0); cx.fillStyle = 'rgba(75,23,48,.5)'; cx.fillRect(0, 0, cv.width, cv.height); }
  const cle = zoom + '|' + px + '|' + py, ici = performance.now(); if (cle !== vue0) { vue0 = cle; bouge = ici; } const flou = zoom >= NET && ici - bouge < 110; if (flou) anim = true;
  if (zoom < NET || flou) { majToile(); const u = ecran(0, -oy / S); cx.imageSmoothingQuality = 'low'; if (zoom < 1.001) cx.drawImage(toile, Math.round(u[0] * dpr), Math.round(u[1] * dpr)); else cx.drawImage(toile, u[0] * dpr, u[1] * dpr, toile.width * zoom, toile.height * zoom); }
  else { cx.imageSmoothingQuality = 'high'; cx.setTransform(k, 0, 0, k, x0 * dpr, y0 * dpr); decor(); for (const o of all) if (visible(o, g, h0, d, h1)) peindre(cx, o, secousse(o)); }
  for (const o of all) if (o.w > 0) { o.w = Math.max(0, o.w - .035 * pas); if (!o.w) salir(o, 14); }
  const G = ox > 0 || g < 40, D = ox > 0 || d > W - 40; if (G !== bordG) $('gauche').classList.toggle('off', bordG = G); if (D !== bordD) $('droite').classList.toggle('off', bordD = D); return anim; };
// elan en pixels par milliseconde ; pas = durée de l'image rapportée à 60 images par seconde, pour la même vitesse sur tous les écrans
let elan = 0, pas = 1, avant = 0;
const loop = t => { requestAnimationFrame(loop); const ms = Math.min(50, t - avant || 16.7); avant = t; pas = ms / 16.7;
  if (elan && !goal && !ptr.size) { px -= elan * ms / zoom; elan *= Math.pow(.945, pas); if (Math.abs(elan) < .02) elan = 0; const a = px; lim(); if (a !== px) elan = 0; sale = 1; }
  if (goal) { const e = calm ? 1 : 1 - Math.pow(.84, pas); zoom += (goal.z - zoom) * e; px += (goal.x - px) * e; py += (goal.y - py) * e; if (Math.abs(goal.z - zoom) < .004 && Math.abs(goal.x - px) < .5 && Math.abs(goal.y - py) < .5) { zoom = goal.z; px = goal.x; py = goal.y; goal = null; } lim(); sale = 1; }
  if (sale && mode !== 'home' && fond) { sale = 0; if (draw()) sale = 1; } };
const hitAt = (x, y) => { const [a, b] = monde(x, y).map(v => v / Q | 0); for (let i = all.length - 1; i >= 0; i--) { const o = all[i], u = a - o.mx, v = b - o.my; if (u >= 0 && v >= 0 && u < o.mw && v < o.mh && o.m[v * o.mw + u]) return o; } return null; };

/* ================= partie ================= */
const KEY = 'cache-cochon-9'; let st = { l: 0, stars: {}, al: [], mute: false, run: {} }, run = null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { } };
const slotsN = () => 5 + (run.pigs.length >= 1) + (run.pigs.length >= 3), boxesN = () => 2 + (run.pigs.length >= 2), juste = n => n === 0 || (n >= 4 && n !== 7); // un reste divisible en bacs de 4, 5 et 6
let idle = 0;
const byId = id => items.find(i => i.id === id), drop = o => { o.gone = true; salir(o); autour(o); };
const partie = l => st.run[l] ||= { seed: 1 + (Math.random() * 2e9 | 0), got: [], tray: [], ord: [], last: [], pigs: [], back: 0, fl: {} };
const load = l => { st.l = l; const s = partie(l); run = s; serie = 0; buildRoom(l, s.seed);
  for (const i of items) if (s.got.includes(i.id) || s.tray.includes(i.id) || s.fl[i.id]) drop(i); for (const h of hogs) if (s.pigs.includes(h.n0)) drop(h); for (const id in s.fl) if (!s.got.includes(+id) && !s.tray.includes(+id)) toFloor(byId(+id), s.fl[id]);
  s.ord = s.ord.filter(o => o.n < o.m); collect(); fill(); zoom = 1; px = py = 0; hud(); save(); };
const toFloor = (i, [x, y]) => { i.gone = false; mettre(i, x, y, ++topZ); };
// objets d'autres familles à déplacer avant d'en atteindre assez de la famille f
const dessus = i => { const s = new Set(), go = o => { for (const a of o.above) if (!s.has(a)) { s.add(a); go(a); } }; go(i); return s; };
// parmi les objets à retirer, ceux qui finiront dans le plateau (les bacs ouverts en absorbent quelques-uns)
const gene = (set, f) => { const n = {}; for (const a of set) if (a.f !== f && !a.pig) n[a.f] = (n[a.f] || 0) + 1; let c = 0; for (const t in n) c += Math.max(0, n[t] - run.ord.filter(o => o.t === t).reduce((s, o) => s + o.m - o.n, 0)); return c; };
const cost = (f, m = 4) => { const need = m - run.tray.filter(id => byId(id).f === f).length, S = new Set(), pool = new Map(items.filter(i => !i.gone && i.f === f).map(i => [i, dessus(i)])); for (let k = 0; k < need && pool.size; k++) { let b = null, bn = 1e9; for (const [i, d] of pool) { if (S.has(i)) { b = i; break; } const n = gene(new Set([...S, ...d]), f) + d.size * .01; if (n < bn) { bn = n; b = i; } } S.add(b); pool.get(b).forEach(a => S.add(a)); pool.delete(b); } return gene(S, f); };
const libre = f => items.filter(i => i.f === f && !run.got.includes(i.id)).length - run.ord.filter(o => o.t === f && o.n < o.m).reduce((a, o) => a + o.m - o.n, 0);
const nextBox = () => { const act = run.ord.map(o => o.t); let c = NIV[st.l].hot.filter(f => items.filter(i => i.f === f && !run.got.includes(i.id)).length - run.ord.filter(o => o.t === f && o.n < o.m).reduce((a, o) => a + o.m - o.n, 0) >= 4); if (!c.length) return null; const pref = (a, t) => { const b = a.filter(t); return b.length ? b : a; };
  const w = new Map(c.map(f => [f, cost(f)])), room4 = slotsN() - run.tray.length; if (run.tray.length >= 2) { const n = f => w.get(f) * 1.5 - run.tray.filter(id => byId(id).f === f).length + (act.includes(f) ? 1 : 0), m = Math.min(...c.map(n)); return c.filter(f => n(f) === m)[0]; } c = pref(c, f => w.get(f) <= Math.max(0, Math.min(2, room4 - 2))); if (Math.min(...c.map(f => w.get(f))) > Math.max(0, room4 - 2)) { const m = Math.min(...c.map(f => w.get(f))); c = c.filter(f => w.get(f) === m); } c = pref(c, f => !act.includes(f)); if (run.tray.length >= 3) c = pref(c, f => run.tray.some(id => byId(id).f === f)); else c = pref(c, f => !run.last.includes(f)); return c[Math.random() * c.length | 0]; };
let sauts = []; // objets qui passent du plateau à un nouveau bac
const fill = () => { while (run.ord.length < boxesN()) { const f = nextBox(); if (!f) break; const L = libre(f), ch0 = [4, 5, 5, 5, 6].filter(m => L >= m && juste(L - m)), vide = run.tray.length < 2, pl = slotsN() - run.tray.length - (vide ? 1 : 2), ok = ch0.filter(m => cost(f, m) <= Math.max(0, pl)), facile = vide && ok.some(m => m > 4) ? ok.filter(m => m > 4) : ok, ch = facile.length ? facile : [Math.min(...ch0)]; run.ord.push({ p: [0, 1, 2].find(p => !run.ord.some(o => o.p === p)), t: f, n: 0, m: run.tray.length >= 2 ? Math.min(...ch) : ch[Math.random() * ch.length | 0] }); run.last = [...run.last, f].slice(-3); const o = run.ord.at(-1); for (const id of [...run.tray]) if (o.n < o.m && byId(id).f === f) { sauts.push([id, $('tray').children[run.tray.indexOf(id)]?.getBoundingClientRect(), o]); run.tray.splice(run.tray.indexOf(id), 1); run.got.push(id); if (++o.n === o.m) later(); } } };
let lt = 0; const later = () => { clearTimeout(lt); lt = setTimeout(() => { run.ord = run.ord.filter(o => o.n < o.m); fill(); hud(); save(); check(); }, calm ? 200 : 1500); };
const check = () => { if (run.ord.length || run.got.length < items.length) return; const left = NIV[st.l].np - run.pigs.length; if (left) return say(left > 1 ? `Tout est rangé ! Il reste ${left} cochons à débusquer.` : 'Tout est rangé ! Il reste un seul cochon.', 6000); setTimeout(win, 900); };
const win = () => { if (mode !== 'game') return; const s = Math.max(1, 3 - run.back), ps = [...run.pigs]; st.stars[st.l] = Math.max(st.stars[st.l] || 0, s); delete st.run[st.l]; save(); mode = 'win';
  $('stars').innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < s ? 'on' : ''}"><path d="m12 2 3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z"/></svg>`).join(''); $('crowd').innerHTML = ps.map((n, i) => `<img alt="${pigs[n].n}" src="${pigIcon[n]}" style="animation-delay:${-i * .23}s">`).join(''); $('wtxt').textContent = `${items.length} objets rangés, ${ps.length} cochons retrouvés.`; $('go').textContent = st.l === NIV.length - 1 ? 'Voir le chemin' : NIV[st.l].k === PAR - 1 ? 'En route : ' + NIV[st.l + 1].b.n.toLowerCase() : 'Niveau suivant'; $('wtitre').textContent = NIV[st.l].k === PAR - 1 ? NIV[st.l].b.n + ', terminé !' : ['Tout est rangé !', 'Quel talent !', 'Impeccable !', 'Chapeau bas !'][st.l % 4]; $('win').hidden = false; noise('oink'); };

const say = (m, ms = 4200) => { const s = $('say'); s.textContent = m; s.classList.remove('off'); clearTimeout(say.t); say.t = setTimeout(() => s.classList.add('off'), ms); };
/* encouragements : une série de bons rangements, un beau coup d'œil, un cap franchi */
let serie = 0, dernier = 0, muet = 0; const au = a => a[Math.random() * a.length | 0];
const bravo = (t, fort) => { const n = performance.now(); if (n < muet && !fort) return; muet = n + 1500; const b = $('bravo'); b.textContent = t; b.style.rotate = (Math.random() * 10 - 5) + 'deg'; joue(b, 'on'); };
const SERIES = { 4: 'Main chaude !', 7: 'Tu es en feu !', 11: 'Inarrêtable !', 16: 'Légendaire !', 24: 'Niveau maître cochon !' };
const feliciter = (i, o, seul) => { const n = performance.now(), g = run.got.length, t = items.length; serie = n - dernier < 3500 ? serie + 1 : 1; dernier = n;
  if (SERIES[serie]) return bravo(SERIES[serie], 1); if (g === Math.ceil(t / 2)) return bravo('Déjà la moitié !', 1); if (g === Math.ceil(t * .85)) return bravo('Dernière ligne droite !', 1);
  if (o.n === o.m) return bravo(au(['Bac bouclé !', 'Impeccable !', 'Et hop, rangé !', 'Du beau travail !', 'Quelle efficacité !'])); if (seul) return bravo(au(['Bien vu !', 'Œil de lynx !', 'Rien ne t\'échappe !'])); };
/* bacs : chaque commande garde son élément, pour pouvoir s'animer */
let bacRun = null; const bacs = new Map();
const compte = b => { const v = b.o.n - b.vol; b.el.querySelector('em').textContent = `${v}/${b.o.m}`; return v; };
const creeBac = o => { const el = document.createElement('button'); el.className = 'box'; el.dataset.t = o.t; el.innerHTML = `<i class="dos"></i><i class="dedans"></i><span class="face"><b>${K[o.t][0]}</b><em></em></span><i class="couv"></i>`; const b = { o, el, vol: 0 }; bacs.set(o, b); $('orders').children[o.p].append(el); const v = compte(b); for (let i = 0; i < v; i++) range(b, icon[o.t][i % icon[o.t].length], true); return b; };
const range = (b, src, vite) => { const d = b.el.querySelector('.dedans'), i = new Image(), n = d.children.length; i.src = src; i.alt = ''; i.style.left = 4 + (n * 37 % 62) + '%'; i.style.rotate = (n * 47 % 50 - 25) + 'deg'; if (vite) i.style.animation = 'none'; d.append(i); };
const joue = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
const eclats = el => { if (calm) return; const r = el.getBoundingClientRect(); for (let i = 0; i < 14; i++) { const d = document.createElement('i'), a = i / 14 * 6.28, q = 46 + i % 3 * 22; d.className = 'eclat'; d.style.cssText = `left:${r.x + r.width / 2}px;top:${r.y + 24}px;background:${['#ffd45e', '#e8356d', '#fff', '#93cf72'][i % 4]}`; document.body.append(d); d.animate([{ transform: 'scale(.4)' }, { transform: `translate(${Math.cos(a) * q}px,${Math.sin(a) * q - 14}px) rotate(${i * 80}deg) scale(1.2)`, offset: .6 }, { transform: `translate(${Math.cos(a) * q * 1.2}px,${Math.sin(a) * q + 34}px) rotate(${i * 140}deg) scale(0)` }], { duration: 800, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => d.remove(); } };
// l'objet vole, tombe dans le bac, qui rebondit ; au dernier, le couvercle se ferme et le bac s'envole
const versBac = (o, src, a) => { const b = bacs.get(o) || creeBac(o); b.vol++; compte(b); fly(src, a, b.el); setTimeout(() => { if (bacs.get(o) !== b) return; b.vol--; range(b, src); joue(b.el, 'hop'); noise('pop'); if (compte(b) >= o.m) { b.el.classList.add('done'); noise('box'); setTimeout(() => eclats(b.el), 260); } }, calm ? 0 : 440); };
const rendBacs = () => { const z = $('orders'); if (bacRun !== run || z.children.length < 3) { bacRun = run; bacs.clear(); z.innerHTML = '<div></div><div></div><div></div>'; run.ord.forEach((o, i) => o.p ??= i); }
  for (const [o, b] of bacs) if (!run.ord.includes(o)) { bacs.delete(o); b.el.classList.add('part'); b.el.disabled = true; setTimeout(() => b.el.remove(), calm ? 0 : 420); }
  const l = z.children[2].querySelector('.lock'); if (boxesN() < 3) { if (!l) z.children[2].innerHTML = `<div class="box lock"><img alt="" src="${pigIcon[0]}"><span>2 cochons</span></div>`; } else if (l) { eclats(l); l.remove(); }
  for (const o of run.ord) if (!bacs.has(o)) { const b = creeBac(o); b.el.classList.add('arrive'); if (b.el.previousElementSibling) b.el.style.animationDelay = '.3s'; setTimeout(() => { b.el.classList.remove('arrive'); b.el.style.animationDelay = ''; }, 850); }
  const s = sauts; sauts = []; if (s.length > 2) bravo('Ouf, ça libère !'); s.forEach(([id, r, o], i) => { const t = byId(id), b = bacs.get(o); if (!b) return; b.el.querySelector('.dedans').textContent = ''; b.vol++; compte(b); setTimeout(() => { b.vol--; versBac(o, icon[t.f][t.v], r ? [r.x + r.width / 2, r.y + r.height / 2] : [vw / 2, haut]); }, calm ? 0 : 420 + i * 130); }); };
const hud = () => { const d = NIV[st.l]; if (!$('pigs').children[0].src) $('pigs').children[0].src = pigIcon[0]; $('pigs').children[1].textContent = `${run.pigs.length} / ${d.np}`;
  rendBacs();
  $('prog').firstElementChild.style.width = run.got.length / items.length * 100 + '%'; $('prog').ariaLabel = `${run.got.length} objets rangés sur ${items.length}`;
  const T = $('tray'); while (T.children.length < 7) T.append(document.createElement('div'));
  [...T.children].forEach((e, i) => { const lock = i >= slotsN(), t = !lock && run.tray[i] !== undefined && byId(run.tray[i]), cle = lock ? 'x' : t ? t.f + t.v : ''; if (e.cle === cle) return; e.cle = cle; e.className = lock ? 'lock' : ''; e.innerHTML = lock ? `<img alt="Bloquée" src="${pigIcon[0]}"><b>${i === 5 ? 1 : 3}</b>` : t ? `<img alt="${K[t.f][0]}" src="${icon[t.f][t.v]}">` : ''; });
  $('waves').style.display = st.mute ? 'none' : ''; };
const fly = (src, a, el, big) => { if (calm || !el) return; const r = el.getBoundingClientRect(), f = document.createElement('img'); f.src = src; f.className = 'fly'; f.style.left = a[0] + 'px'; f.style.top = a[1] + 'px'; document.body.append(f); const t = `translate(${r.x + r.width / 2 - a[0]}px,${r.y + r.height / 2 - a[1]}px) scale(.7)`;
  f.animate(big ? [{ transform: 'scale(.6)' }, { transform: 'translateY(-40px) scale(2.200) rotate(-10deg)', offset: .3 }, { transform: 'translateY(-40px) scale(2.200) rotate(10deg)', offset: .65 }, { transform: t }] : [{ transform: 'scale(.7)' }, { transform: 'translateY(-26px) scale(1.300)', offset: .35 }, { transform: t }], { duration: big ? 1200 : 460, easing: 'ease-in-out' }).onfinish = () => f.remove(); };
const takeItem = i => {
  if (i.above.length) { i.w = 1; i.above.forEach(a => a.w = 1); wake(1); noise('no'); return say('Enlève d\'abord ce qui est posé dessus.', 2200); }
  const o = run.ord.find(o => o.t === i.f && o.n < o.m), p = scr(i);
  if (!o && run.tray.length >= slotsN()) { i.w = 1; wake(1); noise('no'); $('tray').className = ''; void $('tray').offsetWidth; $('tray').className = 'full'; setTimeout(() => { $('full').hidden = false; }, 450); return; }
  drop(i); wake();
  const seul = o && items.filter(a => !a.gone && a.f === i.f && !a.above.length).length < 1;
  if (o) { o.n++; run.got.push(i.id); feliciter(i, o, seul); noise('tick'); hud(); versBac(o, icon[i.f][i.v], p); if (o.n === o.m) later(); }
  else { serie = 0; run.tray.push(i.id); noise('tick'); hud(); fly(icon[i.f][i.v], p, $('tray').children[run.tray.length - 1]); const reste = slotsN() - run.tray.length; if (reste < 2) say(reste ? 'Plus qu\'une place dans le plateau !' : 'Plateau plein ! Prends seulement ce que les bacs demandent.'); }
  save(); };
const takePig = p => { const a = scr(p); bravo(p.vis < .55 ? 'Œil de lynx !' : au(['Bien vu !', 'Débusqué !', 'Quel flair !']), 1); drop(p); wake(); run.pigs.push(p.n0); if (!st.al.includes(p.n0)) st.al.push(p.n0); noise('oink'); navigator.vibrate?.(30); const c = run.pigs.length;
  if (c === 2) fill(); hud(); fly(pigIcon[p.n0], a, $('pigs'), 1); say(`Groin ! C'est ${pigs[p.n0].n}. ` + (c === 1 || c === 3 ? 'Une place de plus dans le plateau !' : c === 2 ? 'Le troisième bac s\'ouvre !' : c === NIV[st.l].np ? 'Tous les cochons sont là !' : `Encore ${NIV[st.l].np - c} à trouver.`)); save(); if (c === NIV[st.l].np) check(); };
const tap = (x, y) => { idle = performance.now(); if (y < haut) return; let h = hitAt(x, y); for (const r of [6, 12]) for (let a = 0; a < 8 && !h; a++) h = hitAt(x + Math.cos(a * .785) * r, y + Math.sin(a * .785) * r); if (h) h.pig ? takePig(h) : takeItem(h); };

/* petit coup de pouce : après 30 s sans toucher, un objet utile frétille */
const target = () => { const w = items.filter(i => !i.gone && run.ord.some(o => o.t === i.f && o.n < o.m)), fr = w.filter(i => !i.above.length); if (fr.length) return fr.sort((a, b) => b.vis - a.vis)[0]; const poids = i => gene(dessus(i), i.f) + dessus(i).size * .01; let o = w.sort((a, b) => poids(a) - poids(b))[0]; if (o && o.above.length) { const d = [...dessus(o)].filter(a => !a.above.length); o = d.find(a => run.ord.some(b => b.t === a.f && b.n < b.m)) || d.find(a => run.tray.some(id => byId(id).f === a.f)) || d[0]; } return o; };
$('pigs').onclick = () => { const l = hogs.filter(h => !h.gone); if (!l.length) return say('Tous les cochons sont retrouvés.'); $('pigs').i = (($('pigs').i ?? -1) + 1) % l.length; say(l[$('pigs').i].t, 6500); };
setInterval(() => { if (mode === 'game' && !document.hidden && $('full').hidden && performance.now() - idle > 30000) { idle = performance.now(); const i = target(); if (i) { i.w = 1; wake(1); } } }, 4000);

/* ================= gestes ================= */
const ptr = new Map(); let moved = 0, multi = false, tMove = 0;
const zoomAt = (x, y, f) => { goal = null; const z = Math.max(1, Math.min(3, zoom * f)); px += (x - vw / 2) * (1 / zoom - 1 / z); py += (y - vh / 2) * (1 / zoom - 1 / z); zoom = z; lim(); wake(); };
cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); if (!ptr.size) { moved = 0; multi = false; } ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size > 1) multi = true; goal = null; elan = 0; });
cv.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; ptr.set(e.pointerId, [e.clientX, e.clientY]); if (mode !== 'game') return; const ici = performance.now(), dt = Math.max(4, ici - tMove); tMove = ici;
  if (ptr.size === 1) { moved += Math.hypot(dx, dy); if (moved < 9) return; elan = calm ? 0 : dt > 60 ? 0 : elan * .6 + dx / dt * .4; px -= dx / zoom; py -= dy / zoom; lim(); wake(); }
  else { const o = [...ptr].find(([k]) => k !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(e.clientX - o[0], e.clientY - o[1]); px -= dx / 2 / zoom; py -= dy / 2 / zoom; if (a > 10) zoomAt((e.clientX + o[0]) / 2, (e.clientY + o[1]) / 2, b / a); } });
const up = e => { if (!ptr.delete(e.pointerId)) return; if (multi || performance.now() - tMove > 80) elan = 0; elan = Math.max(-4, Math.min(4, elan)); if (e.type === 'pointerup' && !ptr.size && !multi && moved < 9 && mode === 'game') tap(e.clientX, e.clientY); };
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', e => { e.preventDefault(); if (mode === 'game') zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * .0015)); }, { passive: false });
const zb = f => { const z = Math.max(1, Math.min(3, (goal?.z || zoom) * f)); const [x, y] = bornes(z, px, py); goal = { z, x, y }; };
const glisse = s => { const [x, y] = bornes(zoom, (goal ? goal.x : px) + s * vw * .7 / zoom, py); goal = { z: zoom, x, y }; idle = performance.now(); };
$('gauche').onclick = () => glisse(-1); $('droite').onclick = () => glisse(1);
$('orders').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; const t = b.dataset.t; say(K[t][0] + ' :', 5000); $('say').append(...icon[t].map(s => { const i = new Image(); i.src = s; i.alt = ''; return i; })); };
$('zin').onclick = () => zb(1.5); $('zout').onclick = () => zb(1 / 1.5);
addEventListener('keydown', e => { if (mode !== 'game') return; const k = { ArrowLeft: [-60, 0], ArrowRight: [60, 0], ArrowUp: [0, -60], ArrowDown: [0, 60] }[e.key]; if (k) { goal = null; px += k[0] / zoom; py += k[1] / zoom; wake(); } else if (e.key === '+') zb(1.4); else if (e.key === '-') zb(.7); });
addEventListener('resize', size);

/* ================= sons ================= */
let ac; const noise = k => { if (st.mute) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const t = ac.currentTime;
  const tone = (type, f0, f1, a, d, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t + a); o.frequency.exponentialRampToValueAtTime(f1, t + a + d); g.gain.setValueAtTime(.0001, t + a); g.gain.linearRampToValueAtTime(v, t + a + .02); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); o.connect(g); if (type === 'sawtooth') { const l = ac.createOscillator(), lg = ac.createGain(), bf = ac.createBiquadFilter(); l.frequency.value = 38; lg.gain.value = 60; l.connect(lg); lg.connect(o.frequency); l.start(t + a); l.stop(t + a + d); bf.type = 'bandpass'; bf.frequency.value = 750; bf.Q.value = 1.5; g.connect(bf); bf.connect(ac.destination); } else g.connect(ac.destination); o.start(t + a); o.stop(t + a + d); };
  if (k === 'oink') { tone('sawtooth', 170, 320, 0, .16, .7); tone('sawtooth', 210, 130, .2, .26, .8); [660, 880, 1320].forEach((f, i) => tone('sine', f, f, .42 + i * .09, .22, .14)); } else if (k === 'box') [523, 659, 784].forEach((f, i) => tone('triangle', f, f, i * .08, .2, .16)); else if (k === 'pop') tone('sine', 480 * (1 + Math.min(serie, 14) * .06), 900 * (1 + Math.min(serie, 14) * .06), 0, .12, .2); else if (k === 'no') tone('square', 160, 110, 0, .15, .06); else if (k === 'slide') tone('triangle', 180, 320, 0, .18, .2); else if (k === 'turn') tone('sine', 260, 360, 0, .14, .08); else tone('sine', 420, 300, 0, .08, .12); } catch { } };

/* ================= écrans ================= */
const TOUT = /[?&]tout\b/.test(location.search), ouvert = l => TOUT || l === 0 || !!st.stars[l - 1];
const CX = [50, 22, 42, 76, 62, 28], HS = 640, ny = k => HS - 78 - k * 92;
const etoiles = n => [0, 1, 2].map(i => `<svg viewBox="0 0 24 24" class="${i < n ? 'on' : ''}"><path d="m12 2 3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z"/></svg>`).join('');
$('openAlbum').firstElementChild.src = $('charge').firstElementChild.src = pigIcon[0];
const home = () => { mode = 'home'; zoom = 1; px = py = 0; goal = null; $('home').hidden = false; $('charge').hidden = $('game').hidden = $('win').hidden = $('full').hidden = true;
  let ici = 0; while (ici < NIV.length - 1 && st.stars[ici]) ici++; $('total').textContent = Object.values(st.stars).reduce((a, b) => a + b, 0) + ' / ' + NIV.length * 3;
  $('chemin').innerHTML = '<div class="fin">D\'autres lieux arrivent…</div>' + BIOMES.map((b, i) => { const pts = [[50, HS], ...CX.map((x, k) => [i % 2 ? 100 - x : x, ny(k)]), [50, 0]], d = pts.map(([x, y], n) => n ? `C${pts[n - 1][0]} ${(pts[n - 1][1] + y) / 2} ${x} ${(pts[n - 1][1] + y) / 2} ${x} ${y}` : `M${x} ${y}`).join('');
    const l0 = i * PAR, eu = CX.reduce((s, _, k) => s + (st.stars[l0 + k] || 0), 0), ferme = !ouvert(l0);
    return `<section class="biome${ferme ? ' ferme' : ''}" style="--c:${b.c};background-image:url(${IMG.carte[b.id]})"><svg viewBox="0 0 100 ${HS}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/><path d="${d}"/></svg><h2>${b.n}<small>${eu} / ${PAR * 3} étoiles</small></h2>` + CX.map((x, k) => { const l = l0 + k, o = ouvert(l), n = st.stars[l] || 0; return `<button data-l="${l}" class="pas${l === ici ? ' ici' : ''}${n ? ' fait' : ''}" style="left:${i % 2 ? 100 - x : x}%;top:${ny(k)}px" ${o ? '' : 'disabled'} aria-label="${NIV[l].n}${o ? '' : ', verrouillé'}">${l === ici ? `<img alt="" src="${pigIcon[0]}">` : ''}<b>${o ? l + 1 : '<svg viewBox="0 0 24 24" class="cad"><path d="M7 11V8a5 5 0 0 1 10 0v3"/><rect x="5" y="11" width="14" height="10" rx="2"/></svg>'}</b>${o ? `<span>${etoiles(n)}</span>` : ''}${st.run[l]?.got.length && !n ? '<i>En cours</i>' : ''}</button>`; }).join('') + '</section>'; }).reverse().join('');
  $('chemin').querySelector('.ici')?.scrollIntoView({ block: 'center' }); };
let attente = 0;
const play = async l => { const n = ++attente, C = $('charge'); C.hidden = false; C.onclick = null; C.lastElementChild.textContent = 'On met le bazar…'; try { await preparer(l, partie(l).seed); } catch { if (n !== attente) return; C.lastElementChild.textContent = 'Pas de connexion. Touche l\'écran pour revenir au chemin.'; C.onclick = home; return; } if (n !== attente) return;
  mode = 'game'; load(l); $('charge').hidden = $('home').hidden = $('win').hidden = $('full').hidden = true; $('game').hidden = false; fit(); idle = performance.now(); wake(1); say(run.got.length ? 'Te revoilà ! Le bazar t\'attendait.' : NIV[l].k === 0 ? `Bienvenue ! ${NIV[l].b.n} a besoin de toi.` : 'Remplis les bacs. Glisse de gauche à droite pour tout voir.', 5000); };
$('chemin').onclick = e => { const b = e.target.closest('button'); if (b) play(+b.dataset.l); };
$('back').onclick = $('toHome').onclick = home;
$('go').onclick = () => st.l === NIV.length - 1 ? home() : play(st.l + 1); $('restart').onclick = () => { delete st.run[st.l]; play(st.l); };
$('putback').onclick = () => { run.back++; const t = TAS; run.tray.forEach((id, n) => { const c = t[n % t.length], p = [c[0] + 420 + (Math.random() - .5) * 90, c[1] + 60 + (Math.random() - .5) * 60]; run.fl[id] = p; toFloor(byId(id), p); }); run.tray = []; collect(); $('full').hidden = true; hud(); save(); wake(1); };
$('snd').onclick = () => { st.mute = !st.mute; save(); hud(); noise('oink'); };
$('openAlbum').onclick = () => { $('grid').innerHTML = pigs.map((p, i) => { const on = st.al.includes(i); return `<div><img alt="" class="${on ? '' : 'shade'}" src="${pigIcon[i]}"><b>${on ? p.n : 'Pas encore trouvé'}</b><p>${on ? p.t : 'Il se cache encore.'}</p></div>`; }).join(''); $('album').hidden = false; };
$('closeAlbum').onclick = () => $('album').hidden = true;

const boot = d => { let s = d && d.v === 9 && d.st; if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); if (!s) { const o = JSON.parse(localStorage.getItem('cache-cochon-8') || localStorage.getItem('cache-cochon-7') || localStorage.getItem('cache-cochon-6') || localStorage.getItem('cache-cochon-5') || localStorage.getItem('cache-cochon-4') || localStorage.getItem('cache-cochon-3') || localStorage.getItem('cache-cochon-2') || localStorage.getItem('cache-cochon-1')); if (o) s = { al: o.al || [], mute: !!o.mute }; } } catch { } if (s) st = { ...st, ...s }; size(); if (d && d.v === 9 && d.on) play(st.l); else home(); requestAnimationFrame(loop); };
window.claude?.hot?.snapshot?.(() => ({ v: 9, st, on: mode === 'game' }));
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
})();
