import * as THREE from './lib/three.module.js';
import { GLTFLoader } from './lib/addons/loaders/GLTFLoader.js';

const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Tal's Google Apps Script web app (ends in /exec). Empty = the email form stays hidden. */
const SIGNUP_URL = 'https://script.google.com/macros/s/AKfycbzlGYJz20tUnsy8iVryVBXtK6Xr4RBCcLGosn3h71uSmNSbnFClUVo6zxnInU5F1BsMiQ/exec';

/* ---------- products ---------- */
const P = [
 {id:'doll',name:'בובת עילי',desc:'בובה רכה בגובה 25 ס״מ עם הפנים של עילי מהתמונה בקפוצ\'ון, כיפה סרוגה, חולצה לבנה וציציות.',price:149},
 {id:'kippah',name:'כיפה סרוגה של עילי',desc:'סרוגה בכחול וזהב, מעויינים מסביב והשם עילי בתוך הדוגמה. עם סיכה.',price:59},
 {id:'tzitzit',name:'ציצית של עילי',desc:'טלית קטן מכותנה לבנה עם פסי תכלת, ציציות בארבע הכנפות ועילי רקום בחזה.',price:89,sizes:['S','M','L','XL']},
 {id:'tallit',name:'טלית',desc:'טלית צמר עם פסים כחולים, עטרה כסופה וציציות לבנות.',price:449},
 {id:'tallitbag',name:'תיק טלית של עילי',desc:'קטיפה כחולה עם מסגרת זהב, מגן דוד והשם עילי רקום.',price:179},
 {id:'tefillin',name:'תפילין עם התיק של עילי',desc:'זוג תפילין מעור שחור עם רצועות, בתיק קטיפה עם מגן דוד והשם של עילי.',price:1890},
 {id:'torah',name:'ספר תורה',desc:'עצי חיים, רימונים מכסף, טס ומעיל קטיפה רקום: ״נתרם ע״י עילי אמיר דיין״.',price:null},
 {id:'mezuzah',name:'בית מזוזה של עילי',desc:'בית מזוזה מוזהב עם עיטורים ותווית כחולה עם השם עילי.',price:129},
 {id:'house',name:'הבית של עילי',desc:'בית מיניאטורי מאבן ירושלמית, תריסים כחולים, דקל, מזוזה ושלט ״הבית של עילי״.',price:349},
 {id:'candles',name:'פמוטים ונרות שבת',desc:'זוג פמוטי כסף גבוהים עם נרות שבת לבנים.',price:229},
 {id:'cup',name:'גביע הקידוש של עילי',desc:'גביע כסף על תחתית, חרוט ״שבת קודש · עילי״.',price:189},
 {id:'challah',name:'קרש ומפית חלה',desc:'קרש עץ ומפית רקומה ״שבת שלום״ ועילי בזהב. החלה לא כלולה.',price:119},
 {id:'dreidel',name:'סביבון עילי',desc:'סביבון לכה כחול עם נ, ג, ה, פ בזהב וידית מוזהבת.',price:39},
 {id:'tzedakah',name:'קופת צדקה של עילי',desc:'קופת עץ מבריקה עם חריץ למטבעות ושלט נחושת חרוט.',price:89},
 {id:'phone',name:'טלפון כשר של עילי',desc:'מקשים גדולים, מסך ירוק ובלי אינטרנט. על המסך: עילי, כשר למהדרין.',price:299},
 {id:'hat',name:'כובע שבת',desc:'כובע לבד שחור עם סרט ופפיון קטן בצד.',price:349,sizes:['56','57','58','59','60']},
 {id:'shirt',name:'חולצת שבת של עילי',desc:'חולצה לבנה מכופתרת עם עילי רקום בכחול על הכיס.',price:139,sizes:['S','M','L','XL','XXL']},
 {id:'hoodie',name:"הקפוצ'ון הירוק של עילי",desc:"פליז ירוק כמו של עילי, ILAY מלפנים ו״הדוס של הכיתה״ בזהב.",price:199,sizes:['S','M','L','XL','XXL']},
 {id:'mug',name:'ספל עילי',desc:'ספל קרמיקה מבריק: ILAY, עילי, וקפה לפני שחרית.',price:59},
 {id:'poster',name:'פוסטר עילי',desc:'פוסטר ממוסגר במסגרת זהב: עילי אמיר דיין, הדוס הכי אהוב בכיתה.',price:49}
];
const size = {}; P.forEach(p => { if (p.sizes) size[p.id] = p.sizes[Math.floor(p.sizes.length / 2)]; });
const fmt = n => '₪' + n.toLocaleString('en-US');
$('#cards').innerHTML = P.map(p => `
 <article class="card" id="card-${p.id}">
  <div class="pic"><b class="mono" aria-hidden="true">ILAY</b><img src="img/products/${p.id}.webp" alt="${p.name}" loading="lazy" width="640" height="640"></div>
  <div class="in">
   <h3>${p.name}</h3><p>${p.desc}</p>
   ${p.sizes ? `<div class="sizes" role="group" aria-label="מידה">${p.sizes.map(s => `<button type="button" data-p="${p.id}" data-s="${s}" aria-pressed="${size[p.id] === s}">${s}</button>`).join('')}</div>` : ''}
   <div class="buy"><strong class="${p.price ? '' : 'sm'}">${p.price ? fmt(p.price) : 'בהזמנה מיוחדת'}</strong><button class="btn" type="button" data-pre="${p.name}">להזמנה מוקדמת</button></div>
  </div>
 </article>`).join('');
document.querySelectorAll('.sizes button').forEach(b => b.addEventListener('click', () => {
 size[b.dataset.p] = b.dataset.s; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
}));
const sum = P.reduce((a, p) => a + (p.price || 0), 0);
$('#b-sum').textContent = fmt(sum); $('#b-price').textContent = fmt(Math.round(sum * .8 / 10) * 10 - 1);

/* ---------- dialog + waiting list ---------- */
const dlg = $('#soon');
let pick = 'הקולקציה של עילי';
document.addEventListener('click', e => {
 const b = e.target.closest('[data-pre]'); if (!b) return; pick = b.dataset.pre;
 $('#soon-p').textContent = b.dataset.pre + (SIGNUP_URL ? ' מגיע בקרוב. ההזמנות המוקדמות עוד לא פתוחות ואין כאן תשלום, אבל אפשר להשאיר אימייל ולקבל הודעה כשנפתח.' : ' מגיע בקרוב. ההזמנות המוקדמות עוד לא פתוחות, ואין כאן תשלום.');
 try { dlg.showModal(); } catch (_) { dlg.setAttribute('open', ''); }
});
const closeDlg = () => { try { dlg.close(); } catch (_) { dlg.removeAttribute('open'); } };
$('#soon-x').addEventListener('click', closeDlg);
$('#soon-go').addEventListener('click', () => { closeDlg(); $('#pre').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); setTimeout(() => $('#em').focus({ preventScroll: true }), RM ? 0 : 600); });
const form = $('#join'), msg = $('#join-msg'), em = $('#em'), sendB = $('#join-b');
if (!SIGNUP_URL) { form.hidden = true; $('#soon-go').hidden = true; $('.fine').textContent = 'רשימת ההמתנה באימייל תיפתח כאן בקרוב.'; }
else $('.fine').textContent = 'האימייל נשמר רק כדי לעדכן אתכם על הקולקציה של עילי. מיד אחרי ההרשמה יגיע אליכם מייל עם המקום שלכם בתור.';
form.addEventListener('submit', async e => {
 e.preventDefault(); if (!SIGNUP_URL) return;
 const v = em.value.trim();
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || v.length > 254) { msg.textContent = 'האימייל לא נראה תקין. בדקו אותו ונסו שוב.'; msg.dataset.s = 'err'; em.focus(); return; }
 sendB.disabled = true; msg.dataset.s = ''; msg.textContent = 'שומר…';
 try {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  const r = await fetch(SIGNUP_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ email: v, item: pick.slice(0, 60), website: $('#hp-site').value }), signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
  clearTimeout(t); const j = await r.json();
  if (!j || !j.ok) { if (j && j.error === 'bad_email') { msg.textContent = 'האימייל לא נראה תקין. בדקו אותו ונסו שוב.'; msg.dataset.s = 'err'; return; } throw new Error('fail'); }
  const n = Number(j.place) | 0; form.reset(); msg.dataset.s = 'ok';
  msg.textContent = j.again ? ('אתם כבר ברשימה' + (n ? ', במקום ' + n : '') + '.') : ('נרשמתם' + (n ? '! המקום שלכם בתור: ' + n : '!') + '. שלחנו לכם מייל, תבדקו גם בקידומי מכירות.');
 } catch (err) { msg.dataset.s = 'err'; msg.textContent = 'לא הצלחתי לשמור את האימייל. נסו שוב עוד רגע.'; }
 finally { sendB.disabled = false; }
});

/* ---------- background music: Hava Nagila, starts with the first tap unless muted ---------- */
const music = $('#music'), snd = $('#snd'), sndL = $('#snd-l');
music.volume = .55;
let muted = false; try { muted = localStorage.getItem('ilay-muted') === '1'; } catch (_) {}
const setUI = on => { snd.classList.toggle('on', on); snd.setAttribute('aria-pressed', on); sndL.textContent = on ? 'הבה נגילה' : 'הפעלת מוזיקה'; };
const play = () => music.play().then(() => setUI(true)).catch(() => setUI(false));
snd.addEventListener('click', e => {
 e.stopPropagation();
 if (music.paused) { muted = false; play(); } else { music.pause(); muted = true; setUI(false); }
 try { localStorage.setItem('ilay-muted', muted ? '1' : '0'); } catch (_) {}
});
const first = e => { if (e.target.closest && e.target.closest('#snd')) return; removeEventListener('pointerdown', first); removeEventListener('keydown', first); if (!muted && music.paused) play(); };
addEventListener('pointerdown', first); addEventListener('keydown', first);
play();
/* the edits keep their own sound: pause the music while an edit plays with sound */
document.querySelectorAll('.vids video').forEach(v => v.addEventListener('volumechange', () => { if (!v.muted && !v.paused) { music.pause(); setUI(false); } }));
document.querySelectorAll('.vids video').forEach(v => v.addEventListener('play', () => { if (!v.muted) { music.pause(); setUI(false); } }));

/* ---------- background videos and collage ---------- */
const bgv = $('#bgv');
if (bgv) { if (RM) { bgv.removeAttribute('src'); bgv.load(); } else new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? bgv.play().catch(() => {}) : bgv.pause()), { threshold: 0 }).observe($('.stage')); }
const tiles = $('#bg .tiles');
if (tiles && !RM) { let tk = false; addEventListener('scroll', () => { if (tk) return; tk = true; requestAnimationFrame(() => { tiles.style.transform = 'rotate(-4deg) translateY(' + (-Math.min(scrollY * .02, innerHeight * .05)) + 'px)'; tk = false; }); }, { passive: true }); }
if (!RM) { const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }), { threshold: .5 }); document.querySelectorAll('.vids video').forEach(v => vio.observe(v)); }

/* ---------- 3D: the Blender models (GLB), one scroll panel per group ---------- */
const GROUPS = { doll: ['doll'], kippah: ['kippah'], tzitzit: ['tzitzit'], tallit: ['tallit', 'tallitbag'], tefillin: ['tefillin'], torah: ['torah'], home: ['house', 'mezuzah'],
 shabbat: ['candles', 'cup', 'challah'], fun: ['dreidel', 'tzedakah'], phone: ['phone'], style: ['hat', 'shirt'], daily: ['hoodie', 'mug', 'poster'] };
const ORDER = Object.keys(GROUPS), NO = ORDER.length - 1;
const H = { doll: 2.9, kippah: .9, tzitzit: 2.6, tallit: .8, tallitbag: 1.5, tefillin: 1.6, torah: 2.9, house: 2.1, mezuzah: 2.2, candles: 2.4, cup: 1.9, challah: 1.1, dreidel: 1.8, tzedakah: 1.2,
 phone: 2.4, hat: 1.0, shirt: 2.2, hoodie: 2.0, mug: 1.25, poster: 2.0 };
const WMAX = { kippah: 2.4, tallit: 2.4, tefillin: 2.6, challah: 2.6, hat: 2.3, house: 2.4 };
const BASE = { doll: .1, kippah: .0, tzitzit: -.2, tallit: -.3, tefillin: -.3, torah: -.25, home: -.4, shabbat: -.35, fun: -.3, phone: -.3, style: -.3, daily: -.3 };

const canvas = $('#c'), stage = $('.stage');
let R = null; try { R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) {}
if (!R) { $('#loading').textContent = ''; }
else {
const small = innerWidth < 760;
R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2)); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
function envTex() {
 const s = new THREE.Scene(), box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x0a1433, side: THREE.BackSide })); box.scale.set(16, 10, 16); box.position.y = 3; s.add(box);
 const panel = (hex, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 1, 0); s.add(m); };
 panel(0xffffff, 5, 6, 3, 0, 7, 4); panel(0xffffff, 3, 3, 5, -7, 3, 2); panel(0xffe2a8, 4, 2, 5, 7, 2, -3); panel(0xffffff, 1.6, 4, 2, 4, 1, 7); panel(0x1f4fbf, 1.2, 15, 15, 0, -1.9, 0);
 const pm = new THREE.PMREMGenerator(R), t = pm.fromScene(s, .04).texture; pm.dispose(); return t;
}
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 60);
scene.environment = envTex();
scene.add(new THREE.HemisphereLight(0xffffff, 0x0b1f4d, .5));
const key = new THREE.DirectionalLight(0xfff4e6, 2.2); key.position.set(3, 7, 6); key.castShadow = true; const S = small ? 1024 : 2048; key.shadow.mapSize.set(S, S);
Object.assign(key.shadow.camera, { left: -9, bottom: -9, right: 9, top: 9, near: 1, far: 30 }); key.shadow.bias = -.0004; key.shadow.normalBias = .03; scene.add(key);
const rimB = new THREE.DirectionalLight(0x4d7bff, 1.6); rimB.position.set(-5, 2, -4); scene.add(rimB);
const rimG = new THREE.DirectionalLight(0xffc35a, .9); rimG.position.set(5, -1, -2); scene.add(rimG);
const SHT = (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d'), r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(2,6,24,.6)'); r.addColorStop(1, 'rgba(2,6,24,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(cv); })();
function ground(w, d, y) { const g = new THREE.Group(), b = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: SHT, transparent: true, depthWrite: false })); b.rotation.x = -Math.PI / 2; b.position.y = y; g.add(b);
 const c = new THREE.Mesh(new THREE.PlaneGeometry(w * 2.2, d * 2.2), new THREE.ShadowMaterial({ opacity: .25 })); c.rotation.x = -Math.PI / 2; c.position.y = y - .002; c.receiveShadow = true; g.add(c); return g; }

/* one wrapper per scroll panel; models drop in as they load */
const SCN = {};
for (const k of ORDER) { const w = new THREE.Group(), inner = new THREE.Group(); w.add(inner); w.visible = false; scene.add(w); SCN[k] = { w, inner, rot: 0, vel: 0, jump: 0, ready: false, models: {} }; }
function layout(k) {
 const o = SCN[k], ids = GROUPS[k].filter(id => o.models[id]); if (ids.length < GROUPS[k].length) return;
 const gap = .3; let tot = 0; const box = new THREE.Box3(), sz = new THREE.Vector3();
 const dims = ids.map(id => { box.setFromObject(o.models[id]); box.getSize(sz); return sz.x; });
 tot = dims.reduce((a, b) => a + b, 0) + gap * (ids.length - 1); let x = -tot / 2;
 ids.forEach((id, i) => { o.models[id].position.x += x + dims[i] / 2; x += dims[i] + gap; o.inner.add(o.models[id]); });
 box.setFromObject(o.inner); box.getSize(sz); const c = box.getCenter(new THREE.Vector3());
 o.inner.children.forEach(m => { m.position.x -= c.x; m.position.z -= c.z; });
 const fit = Math.min(1, 3.6 / Math.max(sz.x, 1e-3));
 o.inner.scale.setScalar(fit); o.w.add(ground(sz.x * 1.2 * fit + .6, sz.z * 1.6 * fit + .6, box.min.y * fit - .01));
 o.inner.position.y = 0; o.floor = box.min.y * fit; o.h = sz.y * fit; o.ready = true;
}
function prep(id, gltf) {
 const m = gltf.scene; m.traverse(n => { if (n.isMesh) { n.castShadow = n.receiveShadow = true; const mt = n.material; if (mt && mt.map) mt.map.anisotropy = 8; } });
 const box = new THREE.Box3().setFromObject(m), sz = box.getSize(new THREE.Vector3());
 let s = (H[id] || 2) / Math.max(sz.y, 1e-3); if (WMAX[id] && sz.x * s > WMAX[id]) s = WMAX[id] / sz.x;
 const piv = new THREE.Group(); m.scale.setScalar(s); m.position.set(-(box.min.x + sz.x / 2) * s, -box.min.y * s - 1.2, -(box.min.z + sz.z / 2) * s); piv.add(m); return piv;
}
const loader = new GLTFLoader();
const queue = ORDER.flatMap(k => GROUPS[k].map(id => [k, id]));
let loaded = 0, inflight = 0;
const want = () => { const i = Math.max(0, Math.round(sm)); return ORDER.map((k, j) => [k, Math.abs(j - i)]); };
function pump() {
 while (inflight < 3 && queue.length) {
  // load the panels nearest to where the reader is first
  const near = Object.fromEntries(want()); queue.sort((a, b) => near[a[0]] - near[b[0]]);
  const [k, id] = queue.shift(); inflight++;
  loader.load('models/' + id + '.glb', g => { SCN[k].models[id] = prep(id, g); layout(k); done(); }, undefined, () => { SCN[k].models[id] = new THREE.Group(); layout(k); done(); });
 }
}
function done() { inflight--; loaded++; const t = queue.length + inflight; $('#loading').style.opacity = t ? 1 : 0; if (t) $('#loading').textContent = 'טוען מוצרים בתלת מימד… ' + loaded + '/20'; pump(); }

// confetti: blue and gold stars of David drifting behind
const conf = new THREE.Group(); scene.add(conf);
const starShape = r => { const s = new THREE.Shape(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + Math.PI / 2, rr = i % 2 ? r * .58 : r; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; i ? s.lineTo(x, y) : s.moveTo(x, y); } return s; };
const sg = new THREE.ExtrudeGeometry(starShape(.16), { depth: .04, bevelEnabled: true, bevelThickness: .012, bevelSize: .01, bevelSegments: 2 });
const cm = [0xe0b23c, 0x1f4fbf, 0xffffff].map(c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .25, metalness: c === 0xe0b23c ? .8 : 0, clearcoat: .6 }));
const bits = [];
for (let i = 0; i < 34; i++) { const m = new THREE.Mesh(sg, cm[i % 3]); m.position.set((Math.random() - .5) * 14, (Math.random() - .5) * 8, -2.5 - Math.random() * 6); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); m.userData = { s: .2 + Math.random() * .6, p: Math.random() * 6, y: m.position.y }; conf.add(m); bits.push(m); }

let vw = 1, vh = 1, mobile = false;
function size() { const w = stage.clientWidth, h = stage.clientHeight; R.setSize(w, h, false); cam.aspect = w / h; mobile = cam.aspect < .9; cam.position.set(0, 0, mobile ? 9.5 : 7.4); cam.updateProjectionMatrix();
 vh = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)); vw = vh * cam.aspect; }
new ResizeObserver(size).observe(stage); size();
const story = $('#story'), big = $('#bigw');
let prog = 0, sm = 0, mx = 0, my = 0, smx = 0, smy = 0;
function onScroll() { const r = story.getBoundingClientRect(); prog = THREE.MathUtils.clamp(-r.top / innerHeight, 0, NO); }
addEventListener('scroll', onScroll, { passive: true }); onScroll();
addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
const active = () => ORDER[Math.max(0, Math.min(NO, Math.round(sm)))];
let drag = null;
canvas.addEventListener('pointerdown', e => { drag = { last: e.clientX, moved: 0, id: e.pointerId }; });
addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.last; drag.last = e.clientX; drag.moved += Math.abs(dx); const o = SCN[active()]; o.rot += dx * .012; o.vel = dx * .012; });
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
addEventListener('pointerup', e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (d.moved > 6) return;
 const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
 for (const k of ORDER) { const o = SCN[k]; if (o.w.visible && ray.intersectObject(o.inner, true).length) { o.jump = 1; break; } } });
addEventListener('pointercancel', () => drag = null);
let vis = true; new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(stage);
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function lay(k, p) { const d = ORDER.indexOf(k) - p, f = ease(Math.min(Math.abs(d), 1)), E = d >= 0 ? [1.7, -2.8, -2.5] : [-1.7, 3, -2.5], ax = mobile ? 0 : -.45, ay = mobile ? .9 : 0;
 return [(ax + (E[0] - ax) * f) * vw / 2, ay + (E[1] - ay) * f, E[2] * f, (1 - .35 * f) * (mobile ? .78 : 1), d]; }
pump();
const clock = new THREE.Clock();
R.setAnimationLoop(() => {
 const dt = Math.min(clock.getDelta(), .05), t = clock.elapsedTime;
 if (!vis) return;
 sm += (prog - sm) * Math.min(1, dt * 6); smx += (mx - smx) * Math.min(1, dt * 4); smy += (my - smy) * Math.min(1, dt * 4);
 cam.position.x = smx * .35; cam.position.y = -smy * .22; cam.lookAt(0, 0, 0);
 const q = sm / NO; big.style.transform = `translateX(${(q * 2 - 1) * -18}vw) scale(${1 + q * .1})`;
 for (const k of ORDER) {
  const o = SCN[k], [x, y, z, s, d] = lay(k, sm); o.w.visible = o.ready && Math.abs(d) < 1.05; if (!o.w.visible) continue;
  o.w.position.set(x, y, z); o.w.scale.setScalar(s);
  if (!drag || active() !== k) { o.rot += o.vel; o.vel *= .94; }
  const idle = RM ? 0 : Math.sin(t * .6) * .35;
  o.inner.rotation.y = o.rot + idle - d * Math.PI * .9 + BASE[k];
  if (o.jump > 0) { o.jump = Math.max(0, o.jump - dt * 1.25); const j = 1 - o.jump; o.inner.position.y = Math.sin(j * Math.PI) * .8; o.inner.rotation.y += j * Math.PI * 2; }
  else o.inner.position.y = RM ? 0 : Math.sin(t * 1.6 + k.length) * .06;
 }
 if (!RM) for (const b of bits) { b.rotation.x += dt * b.userData.s; b.rotation.y += dt * b.userData.s * .7; b.position.y = b.userData.y + Math.sin(t * b.userData.s + b.userData.p) * .3; }
 conf.position.y = q * 2.4; conf.rotation.y = q * .4;
 R.render(scene, cam);
});
}
