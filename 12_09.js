'use strict';
/* MISSIONpossible – kattintható prototípus (Tech4Study)
   Minden adat a memóriában él; a "Demó visszaállítása" gomb újratölti az alapállapotot. */

const ME = 'Kata';
const COMPS = ['Problémamegoldás','Logikai gondolkodás','Digitális készségek','Mérnöki gondolkodás','Mesterséges intelligencia',
  'Kritikus gondolkodás','Csapatmunka','Kommunikáció','Kreativitás','Önismeret','Szervezőkészség','Tudásmegosztás'];
const MODES = ['Egyéni','Páros','Csapat'];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);

let S;

function initState() {
  S = {
    role: 'guest',
    filter: 'all',
    q: '',
    cats: [
      { id: 'stem', name: 'STEM', icon: '🔬', color: '#a77bff' },
      { id: 'soft', name: 'Soft skill', icon: '🤝', color: '#ff4fa3' },
      { id: 'hybrid', name: 'Hybrid', icon: '🚀', color: '#ff8a2b' },
    ],
    mentors: [
      { id: 'r1', name: 'Dr. Nagy Réka' },
      { id: 'r2', name: 'Szabó Gergő' },
      { id: 'r3', name: 'Kovács Márta' },
    ],
    me: 'r1', // a bejelentkezett mentor
    missions: [
      { id: 1, name: 'Spagettihíd-kihívás', cat: 'stem', mentor: 'r1', mode: 'Csapat', time: '90 perc', budget: 30,
        comps: ['Mérnöki gondolkodás', 'Problémamegoldás', 'Csapatmunka'],
        desc: 'Építsetek 3–4 fős csapatban hidat spagettiből és ragasztószalagból, amely minél nagyobb terhelést bír el 40 cm fesztávon. Előbb tervezzetek, aztán építsetek, végül terheljétek tönkre!',
        conditions: 'A híd áthidal 40 cm-t, és legalább egy tesztterhelést kibír. Mellékelni kell a tervrajzot és a mérési eredményt.',
        proof: 'Fotó a hídról + rövid jegyzőkönyv (mekkora terhelést bírt, mit változtatnátok).' },
      { id: 2, name: 'Logikai rejtvényvadászat', cat: 'stem', mentor: 'r1', mode: 'Egyéni', time: '30 perc', budget: 15,
        comps: ['Logikai gondolkodás', 'Problémamegoldás'],
        desc: 'Oldj meg 10 logikai feladatot (sorozatok, kódfejtés, igaz/hamis állítások), és mindegyiknél írd le a gondolatmeneted egy mondatban.',
        conditions: 'Legalább 8 jó megoldás, mind indoklással.',
        proof: 'Megoldólap szöveges indoklással.' },
      { id: 3, name: 'Az első weboldalam', cat: 'stem', mentor: 'r1', mode: 'Egyéni', time: '120 perc', budget: 35,
        comps: ['Digitális készségek', 'Kreativitás'],
        desc: 'Készíts egyoldalas bemutatkozó weboldalt HTML-lel és CSS-sel. Legyen rajta cím, legalább egy kép, lista és egy saját színvilág.',
        conditions: 'Az oldal működik, szabályosan megnyílik, és tartalmazza a kért elemeket.',
        proof: 'A kód linkje (pl. CodePen) vagy a lefuttatott oldal képernyőképe.' },
      { id: 4, name: 'MI-tényellenőr', cat: 'stem', mentor: 'r1', mode: 'Egyéni', time: '45 perc', budget: 20,
        comps: ['Mesterséges intelligencia', 'Kritikus gondolkodás'],
        desc: 'Kérdezz meg egy MI-eszközt 5 tényről egy témában, majd keress megbízható forrást mindegyikhez. Hol tévedett? Hol volt pontos?',
        conditions: '5 állítás, mindegyikhez forrás és „igaz / részben igaz / hamis" értékelés.',
        proof: 'Táblázat vagy lista a kérdésekkel, válaszokkal és forrásokkal.' },
      { id: 5, name: 'Konyhai kísérlet', cat: 'stem', mentor: 'r1', mode: 'Páros', time: '60 perc', budget: 20,
        comps: ['Problémamegoldás', 'Kommunikáció'],
        desc: 'Tervezzetek és végezzetek el párban egy biztonságos természettudományos kísérletet otthoni anyagokból, majd magyarázzátok el, mi történt és miért.',
        conditions: 'Hipotézis, kivitelezés, tanulság. A kísérlet biztonságos, felnőtt jelenlétében történik.',
        proof: 'Max. 2 perces videó vagy fotósorozat rövid magyarázattal.' },
      { id: 6, name: 'Tudásmegosztó mini-óra', cat: 'soft', mentor: 'r2', mode: 'Egyéni', time: '40 perc', budget: 25,
        comps: ['Tudásmegosztás', 'Kommunikáció'],
        desc: 'Tarts egy 10 perces mini-órát valamiről, amiben jó vagy (játék, rajzolás, programozás, főzés…) legalább 3 társadnak.',
        conditions: 'Legalább 3 résztvevő, és mindegyiktől egy mondatos visszajelzés.',
        proof: 'Fotó vagy rövid leírás + a résztvevők visszajelzései.' },
      { id: 7, name: 'Csapatszerződés', cat: 'soft', mentor: 'r2', mode: 'Csapat', time: '45 perc', budget: 15,
        comps: ['Csapatmunka', 'Szervezőkészség'],
        desc: 'Írjatok közös szabályokat a csapatotoknak: ki mit vállal, hogyan döntötök, mit tesztek, ha vita van. Mindenki írja alá!',
        conditions: 'Minden tagnak van szerepe, és legalább 3 közös szabály szerepel.',
        proof: 'A csapatszerződés fotója vagy szövege.' },
      { id: 8, name: 'Önismereti napló', cat: 'soft', mentor: 'r2', mode: 'Egyéni', time: '7 nap × 10 perc', budget: 20,
        comps: ['Önismeret'],
        desc: '7 napon át írj naponta 3 mondatot: mi ment jól, mi nehéz, miben fejlődtél. A végén foglald össze, mit tanultál magadról.',
        conditions: 'Mind a 7 nap kitöltve + záró összegzés.',
        proof: 'A napló szövege (a mentor bizalmasan kezeli).' },
      { id: 9, name: 'Szervezz osztályprogramot!', cat: 'soft', mentor: 'r2', mode: 'Csapat', time: '180 perc', budget: 40,
        comps: ['Szervezőkészség', 'Kommunikáció', 'Csapatmunka'],
        desc: 'Találjatok ki és szervezzetek meg egy közös programot az osztálynak: időpont, költség, feladatok, meghívó.',
        conditions: 'A program lezajlik, minimum 10 résztvevővel, készül költségvetés és feladatlista.',
        proof: 'Szervezési terv + fotó + 3 résztvevő visszajelzése.' },
      { id: 10, name: 'Interjú-detektív', cat: 'soft', mentor: 'r2', mode: 'Páros', time: '60 perc', budget: 20,
        comps: ['Kommunikáció', 'Kritikus gondolkodás'],
        desc: 'Készítsetek interjút egy szakemberrel a munkájáról. Előre írjatok 8 jó kérdést, a végén pedig foglaljátok össze a 3 legfontosabb tanulságot.',
        conditions: '8 kérdés, rögzített válaszok, 3 tanulság.',
        proof: 'Interjújegyzet vagy hangfelvétel-összefoglaló.' },
      { id: 11, name: 'Robot a rendetlenségre', cat: 'hybrid', mentor: 'r3', mode: 'Csapat', time: '240 perc', budget: 60,
        comps: ['Mérnöki gondolkodás', 'Csapatmunka', 'Kreativitás', 'Problémamegoldás'],
        desc: 'Tervezzetek meg csapatban egy robotot, amely megoldja egy hétköznapi rendetlenségi problémát (pl. szétszórt tollak, cipők). Rajz, működési leírás, szerepek.',
        conditions: 'Tervrajz + alkatrészlista + működési leírás, és minden csapattagnak azonosítható szerepe van.',
        proof: 'Tervdokumentum + 2 perces bemutató videó vagy prezentáció.' },
      { id: 12, name: 'Startup-pitch 2 percben', cat: 'hybrid', mentor: 'r3', mode: 'Csapat', time: '150 perc', budget: 50,
        comps: ['Kreativitás', 'Kommunikáció', 'Digitális készségek'],
        desc: 'Találjatok ki egy fiataloknak szóló termék- vagy szolgáltatásötletet, készítsetek hozzá diát, és adjátok elő 2 percben.',
        conditions: 'Probléma → megoldás → egyedi érték világosan megjelenik, a bemutató 2–3 perces.',
        proof: 'Prezentáció + felvétel vagy mentori jelenlét.' },
      { id: 13, name: 'Hétköznapi probléma, kreatív megoldás', cat: 'hybrid', mentor: 'r3', mode: 'Páros', time: '120 perc', budget: 45,
        comps: ['Problémamegoldás', 'Kreativitás', 'Kritikus gondolkodás'],
        desc: 'Találjatok egy valós problémát az iskolában vagy a környéken, kérdezzétek meg az érintetteket, és dolgozzatok ki + teszteljetek egy megoldást.',
        conditions: 'Min. 3 megkérdezett, egy kipróbált megoldás és tanulságok.',
        proof: 'Rövid beszámoló (probléma, interjúk, megoldás, tanulság) + fotó.' },
    ],
    subs: [
      { id: 1, student: ME, missionId: 2, status: 'approved', proof: 'Megoldólap feltöltve.', feedback: 'Pontos, szépen indokoltál!', credited: true },
      { id: 2, student: ME, missionId: 8, status: 'approved', proof: 'A napló 7 napja.', feedback: 'Nagyon őszinte, gratulálok!', credited: true },
      { id: 3, student: ME, missionId: 3, status: 'submitted', proof: 'https://codepen.io/pelda/kata-oldal', feedback: '', credited: false },
      { id: 4, student: ME, missionId: 6, status: 'accepted', proof: '', feedback: '', credited: false },
      { id: 5, student: 'Bence', missionId: 1, status: 'submitted', proof: 'A híd 2,4 kg-ot bírt, fotó mellékelve. A csapat: Bence, Máté, Zsófi.', feedback: '', credited: false },
      { id: 6, student: 'Dani', missionId: 4, status: 'submitted', proof: '5 állításból 3 volt pontos, 1 részben igaz, 1 hamis. Források: KSH, Wikipédia, NASA.', feedback: '', credited: false },
      { id: 7, student: 'Lilla', missionId: 12, status: 'submitted', proof: 'Ötlet: „TanulóTárs" app. Dia + felvétel linkje: bit.ly/lilla-pitch', feedback: '', credited: false },
    ],
    tx: [
      { id: 'tx-1', student: ME, subId: 1, missionId: 2, amount: 15, date: '2026-11-20' },
      { id: 'tx-2', student: ME, subId: 2, missionId: 8, amount: 20, date: '2026-12-02' },
    ],
    nextMission: 14, nextSub: 8,
  };
}

/* ---------- segédfüggvények ---------- */
const mission = id => S.missions.find(m => m.id === +id);
const cat = id => S.cats.find(c => c.id === id) || { id, name: id, icon: '⭐', color: '#ffc933' };
const mentor = id => S.mentors.find(m => m.id === id);
const mySub = mid => S.subs.find(s => s.student === ME && s.missionId === +mid);
const balance = who => S.tx.filter(t => t.student === who).reduce((a, t) => a + t.amount, 0);
const pending = who => S.subs.filter(s => s.student === who && s.status === 'submitted').reduce((a, s) => a + mission(s.missionId).budget, 0);
const level = b => Math.floor(b / 50) + 1;
const levelName = l => ['Újonc', 'Felfedező', 'Alkotó', 'Csapatjátékos', 'Mester', 'Legenda'][Math.min(l - 1, 5)];

const STATUS = {
  accepted: { label: 'Vállalva', cls: 'info' },
  submitted: { label: 'Ellenőrzésre vár', cls: 'warn' },
  returned: { label: 'Visszaküldve javításra', cls: 'danger' },
  approved: { label: 'Jóváhagyva · Budget jóváírva', cls: 'ok' },
};
const statusBadge = s => s ? `<span class="badge ${STATUS[s.status].cls}">${STATUS[s.status].label}</span>` : '';
const catBadge = c => { const k = cat(c); return `<span class="badge" style="--c:${esc(k.color)}">${esc(k.icon)} ${esc(k.name)}</span>`; };
const coin = n => `<span class="reward"><span class="coin" aria-hidden="true">B</span>${n}<span class="sr" style="position:absolute;left:-999px"> Budget</span></span>`;

function compScores(who) {
  const res = {};
  COMPS.forEach(c => {
    const all = S.missions.filter(m => m.comps.includes(c));
    const max = all.reduce((a, m) => a + m.budget, 0);
    const got = all.filter(m => S.subs.some(s => s.student === who && s.missionId === m.id && s.status === 'approved')).reduce((a, m) => a + m.budget, 0);
    res[c] = { got, max, pct: max ? Math.round(got / max * 100) : 0 };
  });
  return res;
}

let toastTimer;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3600);
}

/* ---------- nézetek ---------- */
function viewLanding() {
  const ex = S.missions.slice(0, 3);
  return `
  <section class="hero">
    <div>
      <span class="eyebrow">Tech4Study · Missions</span>
      <h1>Teljesíts küldetéseket. <span>Lépj szintet.</span></h1>
      <p class="lead">Mi lenne, ha a tanulás izgalmas küldetésekből állna? Vállalj kihívásokat egyedül, párban vagy csapatban, szerezz <strong>Budgeteket</strong>, és nézd, ahogy nő a tudásod!</p>
      <div class="slogan" aria-label="Jelmondat"><span>Fedezz fel!</span><span>Alkoss!</span><span>Működj együtt!</span><span>Lépj szintet!</span></div>
      <div class="row">
        <button class="btn btn-primary" data-act="open-auth" data-mode="register" type="button">Csatlakozom</button>
        <a class="btn btn-ghost" href="#/catalog">Küldetések böngészése</a>
      </div>
    </div>
    <div class="hero-card" aria-hidden="true">
      <div class="muted small">Példa-egyenleg</div>
      <div class="big-b"><span class="coin">B</span> 120</div>
      ${ex.map(m => `<div class="mini-mission"><span>${esc(cat(m.cat).icon)} ${esc(m.name)}</span><span class="reward"><span class="coin">B</span>${m.budget}</span></div>`).join('')}
    </div>
  </section>

  <section class="block">
    <h2>Háromféle küldetés</h2>
    <div class="grid g3">
      ${S.cats.map(c => `<article class="card cat-card" style="--c:${esc(c.color)}"><div class="ico" aria-hidden="true">${esc(c.icon)}</div><h3>${esc(c.name)} missions</h3>
        <p class="muted">${{ stem: 'Természettudomány, technológia, mérnöki tervezés, logika és mesterséges intelligencia.', soft: 'Csapatmunka, kommunikáció, kreativitás, önismeret, szervezés és tudásmegosztás.', hybrid: 'Összetett kihívások: szakmai tudás és személyes kompetenciák együtt.' }[c.id] || 'Új küldetéskategória.'}</p>
        <a href="#/catalog" data-filter="${esc(c.id)}">${S.missions.filter(m => m.cat === c.id).length} küldetés →</a></article>`).join('')}
    </div>
  </section>

  <section class="block">
    <h2>Így működik</h2>
    <div class="steps-row">
      <div class="step-card"><h3>Válassz</h3><p class="muted">Böngéssz a küldetések között, és szűrj típus szerint.</p></div>
      <div class="step-card"><h3>Teljesíts</h3><p class="muted">Vállald egyedül vagy csapatban, és oldd meg a feladatot.</p></div>
      <div class="step-card"><h3>Igazold</h3><p class="muted">Küldd be a bizonyítékot, a mentorod ellenőrzi és visszajelez.</p></div>
      <div class="step-card"><h3>Szintet lépsz</h3><p class="muted">Jóváhagyás után megkapod a Budgetet, és fejlődik a profilod.</p></div>
    </div>
  </section>

  <section class="block">
    <h2>Mindenkinek van helye</h2>
    <div class="grid g3">
      <div class="card flat"><h3>👤 Diák</h3><p class="muted">Küldetések vállalása, teljesítés igazolása, Budget-egyenleg és kompetenciaprofil.</p></div>
      <div class="card flat"><h3>🛡️ Mentoradmin</h3><p class="muted">A hozzá rendelt teljesítések ellenőrzése, jóváhagyás vagy visszaküldés visszajelzéssel.</p></div>
      <div class="card flat"><h3>⚙️ Főadmin</h3><p class="muted">Új küldetések, Budget-értékek, kategóriák és mentorok kezelése – újraprogramozás nélkül.</p></div>
    </div>
    <p class="callout" style="margin-top:20px">💡 <strong>Demó-tipp:</strong> a jobb felső „Demó-nézet" menüvel válthatsz Diák, Mentoradmin és Főadmin között. Próbáld ki: vállalj és küldj be egy küldetést diákként, majd hagyd jóvá mentorként!</p>
  </section>`;
}

function viewDashboard() {
  const b = balance(ME), lv = level(b), into = b % 50;
  const subs = S.subs.filter(s => s.student === ME);
  const active = subs.filter(s => s.status !== 'approved');
  const done = subs.filter(s => s.status === 'approved').length;
  const sc = compScores(ME);
  const weak = Object.entries(sc).sort((a, b) => a[1].pct - b[1].pct).slice(0, 3).map(e => e[0]);
  const rec = S.missions.filter(m => !mySub(m.id) && m.comps.some(c => weak.includes(c))).slice(0, 3);
  return `
  <div class="page-head"><div><span class="eyebrow">Diák-dashboard</span><h1 style="font-size:2.2rem">Szia, ${ME}! 👋</h1><p class="muted">Ma is van mit felfedezni.</p></div>
    <a class="btn btn-primary" href="#/catalog">Új küldetést keresek</a></div>
  <div class="grid g4">
    <div class="card stat"><span class="l">Egyenleg</span><span class="n"><span class="coin">B</span> ${b}</span><span class="muted small">+${pending(ME)} B ellenőrzésre vár</span></div>
    <div class="card stat"><span class="l">Szint</span><span class="n">${lv}</span><span class="muted small">${levelName(lv)}</span></div>
    <div class="card stat"><span class="l">Teljesített</span><span class="n">${done}</span><span class="muted small">küldetés</span></div>
    <div class="card stat"><span class="l">Folyamatban</span><span class="n">${active.length}</span><span class="muted small">küldetés</span></div>
  </div>
  <div class="card" style="margin-top:18px"><div class="row between"><strong>Következő szintig</strong><span class="muted">${into} / 50 B</span></div>
    <div class="bar" role="progressbar" aria-valuenow="${into}" aria-valuemin="0" aria-valuemax="50" aria-label="Szint előrehaladás"><i style="width:${into * 2}%"></i></div></div>
  <div class="grid g2" style="margin-top:18px">
    <section class="card"><h2 style="font-size:1.3rem">Küldetéseim</h2>
      ${subs.length ? `<ul class="list">${subs.map(s => { const m = mission(s.missionId); return `<li><div><a href="#/mission/${m.id}"><strong>${esc(m.name)}</strong></a><br>${statusBadge(s)}</div>${coin(m.budget)}</li>`; }).join('')}</ul>` : '<p class="empty">Még nem vállaltál küldetést.</p>'}
    </section>
    <section class="card"><h2 style="font-size:1.3rem">Ajánlott neked</h2>
      <p class="muted small">Ezekben a kompetenciákban érdemes erősödnöd: ${weak.map(esc).join(', ')}.</p>
      ${rec.length ? `<ul class="list">${rec.map(m => `<li><div><a href="#/mission/${m.id}"><strong>${esc(m.name)}</strong></a><br>${catBadge(m.cat)} <span class="muted small">${esc(m.time)}</span></div>${coin(m.budget)}</li>`).join('')}</ul>` : '<p class="empty">Nincs több ajánlat – nagyszerű munka!</p>'}
    </section>
  </div>`;
}

function missionCard(m) {
  const s = S.role === 'student' ? mySub(m.id) : null;
  const k = cat(m.cat);
  return `<a class="card m-card" href="#/mission/${m.id}" style="--c:${esc(k.color)}">
    <div class="row between">${catBadge(m.cat)}${statusBadge(s)}</div>
    <h3>${esc(m.name)}</h3>
    <p>${esc(m.desc.length > 120 ? m.desc.slice(0, 117) + '…' : m.desc)}</p>
    <div class="m-meta"><span>👥 ${esc(m.mode)}</span><span>⏱ ${esc(m.time)}</span></div>
    <div class="m-foot"><div>${m.comps.slice(0, 2).map(c => `<span class="tag">${esc(c)}</span>`).join('')}</div>${coin(m.budget)}</div>
  </a>`;
}

function viewCatalog() {
  const q = S.q.trim().toLowerCase();
  const list = S.missions.filter(m => (S.filter === 'all' || m.cat === S.filter) && (!q || (m.name + ' ' + m.desc + ' ' + m.comps.join(' ')).toLowerCase().includes(q)));
  return `
  <div class="page-head"><div><span class="eyebrow">Küldetéskatalógus</span><h1 style="font-size:2.2rem">Válassz küldetést!</h1></div>
    <div class="search"><label for="q" class="muted small">Keresés</label><input id="q" type="search" placeholder="pl. robot, csapat, MI…" value="${esc(S.q)}"></div></div>
  <div class="chips" role="group" aria-label="Szűrés küldetéstípus szerint" style="margin-bottom:20px">
    <button class="chip" data-act="filter" data-id="all" aria-pressed="${S.filter === 'all'}" type="button">Mind (${S.missions.length})</button>
    ${S.cats.map(c => `<button class="chip" data-act="filter" data-id="${esc(c.id)}" aria-pressed="${S.filter === c.id}" type="button">${esc(c.icon)} ${esc(c.name)} (${S.missions.filter(m => m.cat === c.id).length})</button>`).join('')}
  </div>
  <p class="muted" id="count" aria-live="polite">${list.length} találat</p>
  <div class="grid g3" id="mlist">${list.map(missionCard).join('') || '<p class="empty">Nincs ilyen küldetés. Próbálj másik keresést!</p>'}</div>`;
}

function stepper(s) {
  const labels = ['Meghirdetve', 'Vállalva', 'Beküldve', 'Jóváhagyva', 'Budget jóváírva'];
  let idx = 0, bad = false;
  if (s) { idx = { accepted: 1, submitted: 2, returned: 2, approved: 4 }[s.status]; bad = s.status === 'returned'; }
  return `<ol class="stepper" aria-label="A küldetés állapota">${labels.map((l, i) => {
    const cls = s && s.status === 'approved' ? 'done' : i < idx ? 'done' : i === idx ? 'now' + (bad ? ' bad' : '') : '';
    return `<li class="${cls}"${i === idx ? ' aria-current="step"' : ''}>${l}</li>`;
  }).join('')}</ol>`;
}

function actionPanel(m, s) {
  if (S.role === 'guest') return `<div class="callout">A küldetés vállalásához jelentkezz be.</div><p><button class="btn btn-primary" data-act="open-auth" data-mode="login" type="button">Belépés</button></p>`;
  if (S.role !== 'student') return `<div class="callout">Ezt a nézetet a diákok látják így. A teljesítések ellenőrzését a <a href="#/mentor">mentori felületen</a> végezheted.</div>`;
  if (!s) return `<p class="muted">Készen állsz? Ha vállalod, megjelenik a „Küldetéseim" között.</p>
    <button class="btn btn-lime" data-act="accept" data-id="${m.id}" type="button">🚀 Vállalom a küldetést</button>`;
  const fb = s.feedback ? `<div class="callout ${s.status === 'returned' ? 'danger' : 'ok'}"><strong>Mentori visszajelzés:</strong><br>${esc(s.feedback)}</div>` : '';
  if (s.status === 'submitted') return `<div class="callout warn">⏳ A beküldött teljesítésedet a mentor ellenőrzi.</div><div class="proof">${esc(s.proof)}</div>`;
  if (s.status === 'approved') return `<div class="callout ok">🎉 Jóváhagyva! <strong>${m.budget} B</strong> jóváírva az egyenlegeden. Ugyanezt a küldetést nem lehet újra beküldeni.</div>${fb}<p style="margin-top:12px"><a class="btn btn-ghost" href="#/budget">Budget-egyenlegem</a></p>`;
  return `${fb}
    <form data-form="submit" data-id="${m.id}" class="stack" style="margin-top:10px">
      ${m.mode !== 'Egyéni' ? `<div class="field"><label for="team">Társ(ak) neve</label><input id="team" name="team" type="text" placeholder="pl. Bence, Zsófi"></div>` : ''}
      <div class="field"><label for="proof">Teljesítés igazolása</label>
        <textarea id="proof" name="proof" required placeholder="Írd le röviden, mit csináltál, vagy illessz be egy linket…">${esc(s.status === 'returned' ? s.proof : '')}</textarea>
        <span class="muted small">Elvárt igazolás: ${esc(m.proof)}</span></div>
      <button class="btn btn-primary" type="submit">${s.status === 'returned' ? 'Újra beküldöm' : 'Beküldöm teljesítésre'}</button>
    </form>`;
}

function viewMission(id) {
  const m = mission(id); if (!m) return `<p class="empty">Ez a küldetés nem található. <a href="#/catalog">Vissza a katalógushoz</a></p>`;
  const s = S.role === 'student' ? mySub(m.id) : null;
  const k = cat(m.cat);
  return `
  <p><a href="#/catalog">← Vissza a katalógushoz</a></p>
  <div class="page-head"><div>${catBadge(m.cat)}<h1 style="font-size:2.2rem;margin-top:10px">${esc(m.name)}</h1></div>${coin(m.budget)}</div>
  ${S.role === 'student' || S.role === 'guest' ? stepper(s) : ''}
  <div class="detail">
    <div class="stack">
      <section class="card" style="border-top:4px solid ${esc(k.color)}"><h2 style="font-size:1.3rem">A feladat</h2><p>${esc(m.desc)}</p>
        <h3>Teljesítési feltételek</h3><p>${esc(m.conditions)}</p>
        <h3>Igazolás módja</h3><p class="muted">${esc(m.proof)}</p></section>
      <section class="card flat"><h3>Fejlesztett kompetenciák</h3>${m.comps.map(c => `<span class="tag">${esc(c)}</span>`).join('')}</section>
    </div>
    <aside class="stack">
      <section class="card"><dl class="kv"><dt>Jelleg</dt><dd>${esc(m.mode)}</dd><dt>Időigény</dt><dd>${esc(m.time)}</dd><dt>Jutalom</dt><dd>${m.budget} B</dd><dt>Mentor</dt><dd>${esc(mentor(m.mentor)?.name || '–')}</dd></dl></section>
      <section class="card">${actionPanel(m, s)}</section>
    </aside>
  </div>`;
}

function viewBudget() {
  const mine = S.tx.filter(t => t.student === ME).slice().reverse();
  return `
  <div class="page-head"><div><span class="eyebrow">Saját Budget</span><h1 style="font-size:2.2rem">Egyenleged</h1></div></div>
  <div class="grid g3">
    <div class="card stat"><span class="l">Jelenlegi egyenleg</span><span class="n"><span class="coin">B</span> ${balance(ME)}</span></div>
    <div class="card stat"><span class="l">Ellenőrzésre váró</span><span class="n">+${pending(ME)}</span><span class="muted small">jóváhagyás után kerül jóváírásra</span></div>
    <div class="card stat"><span class="l">Jóváírt tételek</span><span class="n">${mine.length}</span></div>
  </div>
  <section class="card" style="margin-top:18px"><h2 style="font-size:1.3rem">Tranzakciók</h2>
    ${mine.length ? `<div class="tbl-wrap"><table><thead><tr><th>Dátum</th><th>Küldetés</th><th>Összeg</th></tr></thead><tbody>
      ${mine.map(t => `<tr><td>${esc(t.date)}</td><td><a href="#/mission/${t.missionId}">${esc(mission(t.missionId).name)}</a></td><td class="amt plus">+${t.amount} B</td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">Még nincs jóváírt Budget.</p>'}
  </section>
  <p class="callout" style="margin-top:18px">🔒 Egy teljesítés egyszer jutalmazható: a jóváírás egyedi azonosítóhoz kötött, ezért ugyanazt a beküldést kétszer nem lehet kifizetni.</p>`;
}

function viewProfile() {
  const sc = compScores(ME);
  const rows = Object.entries(sc).sort((a, b) => b[1].pct - a[1].pct);
  const low = rows.filter(r => r[1].pct < 25).slice(-3).reverse();
  return `
  <div class="page-head"><div><span class="eyebrow">Kompetenciaprofil</span><h1 style="font-size:2.2rem">Így fejlődsz</h1></div></div>
  <div class="grid g2">
    <section class="card"><h2 style="font-size:1.3rem">Erősségeid és fejlődésed</h2>
      ${rows.map(([c, v]) => `<div class="comp ${v.pct < 25 ? 'low' : ''}"><div class="row between"><span>${esc(c)}</span><strong>${v.pct}%</strong></div>
        <div class="bar" role="progressbar" aria-label="${esc(c)}" aria-valuenow="${v.pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${v.pct}%"></i></div></div>`).join('')}
    </section>
    <section class="card"><h2 style="font-size:1.3rem">Fejlődési területek</h2>
      <p class="muted">Itt van még a legtöbb felfedeznivalód:</p>
      ${low.map(([c]) => { const next = S.missions.find(m => m.comps.includes(c) && !mySub(m.id)); return `<div class="callout warn" style="margin-bottom:10px"><strong>${esc(c)}</strong>${next ? `<br>Próbáld ki: <a href="#/mission/${next.id}">${esc(next.name)}</a>` : ''}</div>`; }).join('') || '<p class="empty">Minden területen jól állsz!</p>'}
    </section>
  </div>`;
}

function viewMentor() {
  const mm = mentor(S.me);
  const mine = S.missions.filter(m => m.mentor === S.me);
  const subs = S.subs.filter(s => mine.some(m => m.id === s.missionId));
  const queue = subs.filter(s => s.status === 'submitted');
  const hist = subs.filter(s => s.status === 'approved' || s.status === 'returned');
  const card = s => {
    const m = mission(s.missionId);
    return `<article class="card sub-card ${s.status === 'approved' ? 'done' : s.status === 'returned' ? 'back' : ''}">
      <div class="row between"><div><strong>${esc(s.student)}</strong> · ${esc(m.name)}</div>${statusBadge(s)}</div>
      <div class="proof">${esc(s.proof) || '–'}</div>
      <p class="muted small"><strong>Teljesítési feltétel:</strong> ${esc(m.conditions)}</p>
      ${s.status === 'submitted' ? `<div class="field"><label for="fb-${s.id}">Visszajelzés a diáknak</label><textarea id="fb-${s.id}" placeholder="Pl.: Szuper munka! / Kérlek, egészítsd ki a forrásokkal…"></textarea></div>
        <div class="row"><button class="btn btn-lime" data-act="approve" data-id="${s.id}" type="button">✔ Jóváhagyás (+${m.budget} B)</button>
        <button class="btn btn-danger" data-act="return" data-id="${s.id}" type="button">↩ Visszaküldés</button></div>` : `<p class="muted small">Visszajelzés: ${esc(s.feedback) || '–'}</p>`}
    </article>`;
  };
  return `
  <div class="page-head"><div><span class="eyebrow">Mentori ellenőrzőfelület</span><h1 style="font-size:2.2rem">Szia, ${esc(mm.name)}!</h1></div>
    <div class="chip-balance">📥 ${queue.length} ellenőrzésre vár</div></div>
  <div class="grid g2" style="align-items:start">
    <section class="stack"><h2 style="font-size:1.3rem">Beküldött teljesítések</h2>
      ${queue.map(card).join('') || '<div class="card empty">🎉 Minden teljesítést átnéztél.</div>'}
      ${hist.length ? `<h2 style="font-size:1.3rem;margin-top:26px">Korábban elbírált</h2>${hist.map(card).join('')}` : ''}</section>
    <section class="card"><h2 style="font-size:1.3rem">Hozzám rendelt küldetések</h2>
      <ul class="list">${mine.map(m => `<li><div><a href="#/mission/${m.id}">${esc(m.name)}</a><br>${catBadge(m.cat)}</div><span class="badge mute">${S.subs.filter(s => s.missionId === m.id && s.status === 'submitted').length} várakozik</span></li>`).join('')}</ul>
    </section>
  </div>`;
}

function viewAdmin() {
  const total = S.tx.reduce((a, t) => a + t.amount, 0);
  const awaiting = S.subs.filter(s => s.status === 'submitted').length;
  return `
  <div class="page-head"><div><span class="eyebrow">Adminisztrációs felület</span><h1 style="font-size:2.2rem">Rendszer-áttekintés</h1></div></div>
  <div class="grid g4">
    <div class="card stat"><span class="n">${S.missions.length}</span><span class="l">küldetés</span></div>
    <div class="card stat"><span class="n">${S.mentors.length}</span><span class="l">mentoradmin</span></div>
    <div class="card stat"><span class="n">${awaiting}</span><span class="l">ellenőrzésre vár</span></div>
    <div class="card stat"><span class="n">${total} B</span><span class="l">eddig kiosztva</span></div>
  </div>

  <section class="card" style="margin-top:18px"><h2 style="font-size:1.3rem">Küldetések kezelése</h2>
    <p class="muted small">A Budget-érték módosítása csak a későbbi jóváírásokra vonatkozik.</p>
    <div class="tbl-wrap"><table><thead><tr><th>Küldetés</th><th>Kategória</th><th>Budget</th><th>Mentor</th></tr></thead><tbody>
    ${S.missions.map(m => `<tr><td><a href="#/mission/${m.id}">${esc(m.name)}</a></td><td>${catBadge(m.cat)}</td>
      <td><input type="number" min="0" step="5" value="${m.budget}" data-change="budget" data-id="${m.id}" aria-label="${esc(m.name)} Budget-értéke"></td>
      <td><select data-change="mentor" data-id="${m.id}" aria-label="${esc(m.name)} mentora">${S.mentors.map(x => `<option value="${x.id}" ${x.id === m.mentor ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></td></tr>`).join('')}
    </tbody></table></div></section>

  <section class="card" style="margin-top:18px"><h2 style="font-size:1.3rem">Új küldetés létrehozása</h2>
    <form data-form="newMission" class="grid g2">
      <div class="field"><label for="nName">Név</label><input id="nName" name="name" type="text" required></div>
      <div class="field"><label for="nCat">Kategória</label><select id="nCat" name="cat">${S.cats.map(c => `<option value="${esc(c.id)}">${esc(c.icon)} ${esc(c.name)}</option>`).join('')}</select></div>
      <div class="field" style="grid-column:1/-1"><label for="nDesc">Feladat leírása</label><textarea id="nDesc" name="desc" required></textarea></div>
      <div class="field" style="grid-column:1/-1"><label>Fejlesztett kompetenciák</label><div class="check-grid">${COMPS.map(c => `<label><input type="checkbox" name="comps" value="${esc(c)}"> ${esc(c)}</label>`).join('')}</div></div>
      <div class="field"><label for="nMode">Jelleg</label><select id="nMode" name="mode">${MODES.map(x => `<option>${x}</option>`).join('')}</select></div>
      <div class="field"><label for="nTime">Várható időigény</label><input id="nTime" name="time" type="text" placeholder="pl. 60 perc" required></div>
      <div class="field"><label for="nBudget">Megszerezhető Budget</label><input id="nBudget" name="budget" type="number" min="5" step="5" value="20" required></div>
      <div class="field"><label for="nMentor">Mentor</label><select id="nMentor" name="mentor">${S.mentors.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></div>
      <div class="field"><label for="nCond">Teljesítés feltételei</label><textarea id="nCond" name="conditions" required></textarea></div>
      <div class="field"><label for="nProof">Igazolás módja</label><textarea id="nProof" name="proof" required></textarea></div>
      <div style="grid-column:1/-1"><button class="btn btn-primary" type="submit">Küldetés közzététele</button> <span class="muted small">Azonnal megjelenik a diákok katalógusában – nincs szükség fejlesztésre.</span></div>
    </form></section>

  <div class="grid g2" style="margin-top:18px;align-items:start">
    <section class="card"><h2 style="font-size:1.3rem">Kategóriák</h2>
      <div class="chips" style="margin-bottom:14px">${S.cats.map(c => `<span class="badge" style="--c:${esc(c.color)}">${esc(c.icon)} ${esc(c.name)}</span>`).join('')}</div>
      <form data-form="newCat" class="row"><label for="cn" class="sr" style="position:absolute;left:-999px">Kategória neve</label><input id="cn" name="name" type="text" placeholder="Új kategória neve" required style="flex:1;min-width:160px"><button class="btn btn-ghost" type="submit">Hozzáadás</button></form></section>
    <section class="card"><h2 style="font-size:1.3rem">Mentoradminok</h2>
      <ul class="list">${S.mentors.map(x => `<li>${esc(x.name)} <span class="badge mute">${S.missions.filter(m => m.mentor === x.id).length} küldetés</span></li>`).join('')}</ul>
      <form data-form="newMentor" class="row" style="margin-top:10px"><label for="mn" class="sr" style="position:absolute;left:-999px">Mentor neve</label><input id="mn" name="name" type="text" placeholder="Új mentor neve" required style="flex:1;min-width:160px"><button class="btn btn-ghost" type="submit">Hozzáadás</button></form></section>
  </div>

  <section class="card" style="margin-top:18px"><h2 style="font-size:1.3rem">Hogyan működik a rendszer?</h2>
    <ol class="muted"><li>A főadmin létrehozza a küldetést, megadja a Budgetet és kijelöli a mentort.</li>
    <li>A diák vállalja → igazolást küld be → a mentor jóváhagyja vagy visszaküldi.</li>
    <li>Jóváhagyáskor egyetlen, a beküldéshez kötött tranzakció jön létre, így <strong>kétszeres jutalmazás nem lehetséges</strong>.</li>
    <li>A jóváírt Budget egyenleget és kompetenciaprofilt frissít.</li></ol></section>`;
}

/* ---------- navigáció és útvonalak ---------- */
const ROUTES = {
  '': () => viewLanding(), catalog: () => viewCatalog(), mission: a => viewMission(a),
  dashboard: () => viewDashboard(), budget: () => viewBudget(), profile: () => viewProfile(),
  mentor: () => viewMentor(), admin: () => viewAdmin(),
};
const NEED = { dashboard: 'student', budget: 'student', profile: 'student', mentor: 'mentor', admin: 'admin' };
const HOME = { guest: '#/', student: '#/dashboard', mentor: '#/mentor', admin: '#/admin' };

function renderNav(page) {
  const items = {
    guest: [['#/catalog', 'Küldetések']],
    student: [['#/dashboard', 'Dashboard'], ['#/catalog', 'Küldetések'], ['#/budget', 'Budget'], ['#/profile', 'Profil']],
    mentor: [['#/mentor', 'Ellenőrzés'], ['#/catalog', 'Küldetések']],
    admin: [['#/admin', 'Admin'], ['#/catalog', 'Küldetések']],
  }[S.role];
  const cur = '#/' + (page === 'mission' ? 'catalog' : page);
  $('#nav').innerHTML = items.map(([h, l]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('') +
    (S.role === 'guest' ? `<button type="button" data-act="open-auth" data-mode="login">Belépés</button>` : '');
  const chip = $('#balanceChip');
  chip.hidden = S.role !== 'student';
  if (S.role === 'student') chip.innerHTML = `<span class="coin">B</span> ${balance(ME)}`;
  $('#roleSelect').value = S.role;
}

function render(focus = true) {
  const [page = '', arg] = location.hash.replace(/^#\/?/, '').split('/');
  if (!ROUTES[page]) { location.hash = '#/'; return; }
  if (NEED[page] && S.role !== NEED[page]) { location.hash = HOME[S.role]; return; }
  renderNav(page);
  $('#main').innerHTML = ROUTES[page](arg);
  if (focus) { window.scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
  document.title = 'MISSIONpossible – Tech4Study';
}

function setRole(r) {
  S.role = r;
  if (location.hash === HOME[r]) render(); else location.hash = HOME[r];
}

/* ---------- műveletek ---------- */
function approve(id) {
  const s = S.subs.find(x => x.id === +id);
  const fb = $(`#fb-${id}`)?.value.trim();
  if (!s || s.credited || S.tx.some(t => t.subId === s.id)) { toast('Ez a teljesítés már jóvá lett írva – kétszeres jutalmazás nincs.'); return render(false); }
  const m = mission(s.missionId);
  s.status = 'approved'; s.credited = true; s.feedback = fb || 'Szép munka!';
  S.tx.push({ id: 'tx-' + (S.tx.length + 1) + '-' + s.id, student: s.student, subId: s.id, missionId: m.id, amount: m.budget, date: today() });
  toast(`Jóváhagyva: ${s.student} +${m.budget} B jóváírva.`);
  render(false);
}
function sendBack(id) {
  const s = S.subs.find(x => x.id === +id);
  const fb = $(`#fb-${id}`)?.value.trim();
  if (!fb) { toast('Visszaküldéshez kérjük, írj visszajelzést a diáknak.'); $(`#fb-${id}`)?.focus(); return; }
  s.status = 'returned'; s.feedback = fb;
  toast('Visszaküldve javításra.'); render(false);
}

document.addEventListener('click', e => {
  const f = e.target.closest('[data-filter]');
  if (f) { S.filter = f.dataset.filter; }
  const el = e.target.closest('[data-act]'); if (!el) return;
  const { act, id } = el.dataset;
  if (act === 'open-auth') { setAuthMode(el.dataset.mode || 'login'); $('#authDlg').showModal(); }
  else if (act === 'close-auth') $('#authDlg').close();
  else if (act === 'filter') { S.filter = id; render(false); }
  else if (act === 'accept') {
    if (!mySub(id)) { S.subs.push({ id: S.nextSub++, student: ME, missionId: +id, status: 'accepted', proof: '', feedback: '', credited: false }); toast('Küldetés vállalva! Sok sikert! 🚀'); }
    render(false);
  }
  else if (act === 'approve') approve(id);
  else if (act === 'return') sendBack(id);
  else if (act === 'reset') { initState(); location.hash = '#/'; render(); toast('A demó visszaállt az alapállapotra.'); }
});

document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    S.q = e.target.value;
    const q = S.q.trim().toLowerCase();
    const list = S.missions.filter(m => (S.filter === 'all' || m.cat === S.filter) && (!q || (m.name + ' ' + m.desc + ' ' + m.comps.join(' ')).toLowerCase().includes(q)));
    $('#mlist').innerHTML = list.map(missionCard).join('') || '<p class="empty">Nincs ilyen küldetés. Próbálj másik keresést!</p>';
    $('#count').textContent = list.length + ' találat';
  }
});

document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'roleSelect') return setRole(t.value);
  if (t.dataset.change === 'budget') { mission(t.dataset.id).budget = Math.max(0, +t.value || 0); toast('Budget-érték mentve.'); }
  if (t.dataset.change === 'mentor') { mission(t.dataset.id).mentor = t.value; toast('Mentor hozzárendelve.'); }
});

document.addEventListener('submit', e => {
  const form = e.target.closest('form[data-form]'); if (!form) return;
  e.preventDefault();
  const d = new FormData(form), type = form.dataset.form;
  if (type === 'submit') {
    const s = mySub(form.dataset.id);
    const team = d.get('team') ? `Csapat/pár: ${d.get('team')}\n` : '';
    s.proof = team + d.get('proof'); s.status = 'submitted'; s.feedback = '';
    toast('Beküldve! A mentor hamarosan ellenőrzi.'); render(false);
  } else if (type === 'newMission') {
    const comps = d.getAll('comps');
    if (!comps.length) { toast('Válassz legalább egy kompetenciát!'); return; }
    S.missions.push({ id: S.nextMission++, name: d.get('name'), cat: d.get('cat'), mentor: d.get('mentor'), mode: d.get('mode'), time: d.get('time'),
      budget: +d.get('budget'), comps, desc: d.get('desc'), conditions: d.get('conditions'), proof: d.get('proof') });
    toast('Új küldetés közzétéve – már látható a katalógusban!'); render(false);
  } else if (type === 'newCat') {
    const n = d.get('name').trim(); const colors = ['#ffc933', '#ff6a2b', '#5ee2a0', '#a77bff'];
    S.cats.push({ id: 'c' + Date.now(), name: n, icon: '⭐', color: colors[S.cats.length % colors.length] });
    toast('Kategória hozzáadva.'); render(false);
  } else if (type === 'newMentor') {
    S.mentors.push({ id: 'r' + Date.now(), name: d.get('name').trim() });
    toast('Mentor hozzáadva – most már hozzárendelhetsz küldetéseket.'); render(false);
  }
});

/* belépés / regisztráció (demó) */
function setAuthMode(m) {
  $$('.tab').forEach(t => { const on = t.dataset.auth === m; t.classList.toggle('active', on); t.setAttribute('aria-selected', on); });
  $$('.reg-only').forEach(x => x.hidden = m !== 'register');
  $('#authSubmit').textContent = m === 'register' ? 'Regisztráció' : 'Belépés';
  $('#authDlg').dataset.mode = m;
}
$$('.tab').forEach(t => t.addEventListener('click', () => setAuthMode(t.dataset.auth)));
$('#authForm').addEventListener('submit', e => {
  e.preventDefault();
  $('#authDlg').close();
  setRole('student');
  toast(`Üdv a fedélzeten, ${ME}! 🚀`);
});
$('#authDlg').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });

window.addEventListener('hashchange', () => render());
initState();
render(false);
