'use strict';
const $ = s => document.querySelector(s), pag = $('#pagina'), menu = $('#menu');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mem = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k) } catch {} } };
const par = new URLSearchParams(location.search); /* per le prove: ?ora=2026-12-29T09:10&tema=scuro */

/* ---------- carta chiara o carta nera ---------- */
const sys = matchMedia('(prefers-color-scheme: dark)');
const scuro = () => { const t = par.get('tema') || mem.get('tema'); return t ? t === 'scuro' : sys.matches };
function veste() {
  document.documentElement.dataset.tema = scuro() ? 'scuro' : 'chiaro';
  $('meta[name=theme-color]').content = scuro() ? '#1c1915' : '#fdfcf9';
}
sys.addEventListener('change', () => mostra(false));

/* ---------- Google Maps ---------- */
const maps = (q, come) => /^https/.test(q) ? q : come
  ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}&travelmode=${come}`
  : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const fuori = 'target="_blank" rel="noopener"';

/* ---------- che giorno è ---------- */
function adesso(tz = 'Asia/Bangkok') {
  if (par.get('ora')) { const [g, h] = par.get('ora').split('T'); return { data: g, ora: h || '09:00' } }
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
  return { data: `${p.year}-${p.month}-${p.day}`, ora: `${p.hour}:${p.minute}` };
}
const iso = g => g.m === 'dic' ? `2026-12-${g.n}` : `2027-01-${String(g.n).padStart(2, '0')}`;
const mese = g => g.m === 'dic' ? 'dicembre' : 'gennaio';
const ora = t => t.replace(/^0/, '');
const thai = n => String(n).replace(/\d/g, d => '๐๑๒๓๔๕๖๗๘๙'[d]);

const foto = (n, alt = '', pigra = true) => `<img src="foto/${n}.webp" alt="${esc(alt)}"${pigra ? ' loading="lazy"' : ''} decoding="async">`;
const ORIZ = ['muay', 'khaosan-2', 'treno', 'suthep', 'lanterne', 'inthanon', 'pagode', 'sok', 'sok-nebbia', 'sok-case', 'barca', 'tramonto', 'mare', 'riva', 'karen', 'khaosoi', 'talatnoi'];
const figura = ([n, dove, txt], alt) => dove === 'p'
  ? `<figure class="p${ORIZ.includes(n) ? ' oriz' : ''}">${foto(n, alt)}</figure>`
  : `<figure class="${dove}"><div class="ph">${foto(n, alt)}</div><figcaption>${esc(txt)}</figcaption></figure>`;

/* ---------- dove porta un tasto ---------- */
const dove = (t, L) => {
  const q = t.maps || (L && L.maps), come = t.come || (L && L.come);
  return t.cerca ? [maps(t.cerca), 'Cerca su Maps'] : q ? [maps(q, come), come || /^https/.test(q) ? 'Portami lì' : 'Vedi su Maps'] : null;
};
const tastoChiama = (t, cls) => (t.link ? `<a class="${cls}" href="${t.link[1]}" ${fuori}>${t.link[0]}</a>` : '') + (t.chiama ? `<a class="${cls}" href="tel:${t.chiama[1]}">${t.chiama[0]}</a>` : '');
const tasti = (t, L) => {
  const d = dove(t, L);
  return d || t.chiama || t.pren ? `<div class="tasti">${d ? `<a class="tasto sen" href="${d[0]}" ${fuori}>${d[1]}</a>` : ''}${t.pren ? `<a class="tasto" href="#biglietto/${t.pren}">${t.pren === 'tdac' ? 'Il TDAC' : 'Prenotazione'}</a>` : ''}${tastoChiama(t, 'tasto')}</div>` : '';
};
const bottoneTema = () => `<button data-tema>${scuro() ? 'Carta chiara' : 'Carta nera'}</button>`;
const striscia = att => `<nav class="pieghe" aria-label="Giorni">${GIORNI.map(g => `<a href="#giorno/${g.n}" aria-label="${g.g} ${g.n} ${mese(g)}"${att === g.n ? ' aria-current="page"' : ''}>${g.n}<span class="samut" lang="th" aria-hidden="true">${thai(g.n)}</span></a>`).join('')}</nav>`;
const domani = (g, t) => g ? `<a class="domani" href="#giorno/${g.n}"><div class="ph">${foto(g.foto)}</div><div><span>${t}</span><h2>${esc(g.titolo)}</h2></div></a>` : '';

/* ---------- le mappe ---------- */
const SEGNI = {
  tempio: 'M8 1.2v2.3M8 3.5c-.5 2.6-1.4 4-2.8 5.3h5.6C9.4 7.5 8.5 6.1 8 3.5zM5.2 8.8l-1.4 2.5h8.4l-1.4-2.5M2.5 14h11',
  cibo: 'M2 7.8h12a6 6 0 0 1-12 0zM5.5 14h5M6 5.2C6 4 7 4 7 2.600M9.200 5.200c0-1.200 1-1.200 1-2.600',
  barca: 'M1.3 9.200c3.400 2.400 9 2.200 13.400-2.700-.600 3.200-1.700 5-3.200 6.300H4.200zM5 9.600V5.800h4.600v3.500',
  letto: 'M2 13V4M2 10.800h12V13M14 10.800V9a2 2 0 0 0-2-2H6.500v3.800M4.300 8.400h.01',
  treno: 'M4 2h8a1 1 0 0 1 1 1v7.500a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM3 7h10M5 11.500L3.500 14M11 11.500l1.500 2.500M5.700 9.300h.01M10.300 9.300h.01',
  aereo: 'M8 1.500c.8 0 1.100 1 1.100 2.200v2.500l5.200 3v1.500l-5.200-1.500v2.900l1.700 1.200v1L8 13.600l-2.800.7v-1l1.700-1.200V9.200l-5.200 1.500V9.200l5.200-3V3.700C6.900 2.500 7.200 1.500 8 1.500z',
  auto: 'M2 11.500V8.300l1.600-3.800h8.800L14 8.300v3.200zM2 8.300h12M4 11.500V13M12 11.500V13M4.800 10h.01M11.200 10h.01',
  acqua: 'M4 2v7M8 2v5M12 2v7M2 11.500c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M4 14.300c1.400-.9 2.600-.9 4 0s2.600.9 4 0',
  mare: 'M2 10.800c1.500-1.300 2.500-1.300 4 0s2.500 1.300 4 0 2.500-1.300 4 0M4 13.800c1.400-.9 2.600-.9 4 0s2.600.9 4 0M4.500 8a3.500 3.500 0 0 1 7 0M8 1.800v1M2.800 4.200l.8.7M13.200 4.200l-.8.7',
  monte: 'M1.500 13.500L6.300 4l3 5.600L11 7l3.500 6.500zM4.700 7.200l1.600 1.200 1.500-1.200',
  festa: 'M2.500 13.500L6 5.500l4.500 4.500zM9 5.500c0-2 1.500-1.500 1.500-3.500M11 7.500c1.500 0 1.500-1.500 3-1.500M12.500 10.500H14M13 3h.01',
  guanto: 'M4 9V5.500a3 3 0 0 1 3-3h2.500a3 3 0 0 1 3 3V8c0 1.500-1 2-1 3.500v2h-6v-2C5.500 10.500 4 10.500 4 9zM4 6.800h4M5.500 11.500h6'
};
const segnoDi = t => t.s || (t.luogo && LUOGHI[t.luogo].segno) || 'letto';
const icona = k => `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${SEGNI[k]}"/></svg>`;
/* linea tratteggiata, appena curva, da un segno all'altro */
const cammino = p => p.slice(1).map((b, i) => {
  const a = p[i], dx = b[0] - a[0], dy = b[1] - a[1];
  return `M${a[0]} ${a[1]}Q${(a[0] + dx / 2 - dy * .16).toFixed(1)} ${(a[1] + dy / 2 + dx * .16).toFixed(1)} ${b[0]} ${b[1]}`;
}).join('');
function carta(n, segni, rotta, vista) {
  const M = MAPPE[n], [y0, h] = vista || M.v, d = rotta.length > 1 ? cammino(rotta.map(k => M.pt[k])) : '';
  const punti = segni.map(x => {
    const [px, py] = M.pt[x.p], st = `left:${(px / 3.9).toFixed(2)}%;top:${((py - y0) / h * 100).toFixed(2)}%`;
    const cls = `segno${px > 215 ? ' sx' : ''}${x.fisso ? ' fisso' : ''}`, den = `<i>${icona(x.s)}</i><b>${esc(x.nome)}</b>`;
    return x.href ? `<a class="${cls}" style="${st}" href="${x.href}" aria-label="${esc(x.nome)}">${den}</a>`
      : `<button class="${cls}" style="${st}" data-punto="${x.p}" aria-label="${esc(x.nome)}"${x.ora ? ' aria-current="true"' : ''}>${den}</button>`;
  }).join('');
  return `<div data-carta="${n}" class="carta${M.mare ? ' mare' : ''}"><svg class="terreno" viewBox="0 ${y0} 390 ${h}" aria-hidden="true"><defs><pattern id="tratto" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 2H4"/></pattern></defs>${M.svg}${d ? `<path class="alone" d="${d}"/><path class="rotta" d="${d}"/>` : ''}</svg>${punti}</div>`;
}

/* ---------- la scheda del taccuino: una tappa alla volta ---------- */
let giorno = null, tp = 0;
const nomeT = t => t.luogo ? LUOGHI[t.luogo].nome : t.nome;
/* null se non è oggi, altrimenti la tappa in corso (-1 se la giornata non è cominciata) */
const inCorso = g => { const q = adesso(g.tz); if (q.data !== iso(g)) return null; let k = -1; g.tappe.forEach((t, j) => { if ((t.bk || t.t) <= q.ora) k = j }); return k };
/* la mappa segue la tappa: i viaggi lunghi si vedono sulla carta del paese o del volo */
const mappaDi = (g, t) => t.mappa || g.mappa;
const CITTA = { mxp: 'Malpensa', del: 'Delhi', bkk: 'Bangkok', siri2: 'Bangkok', cnx: 'Chiang Mai', chediluang: 'Chiang Mai', urt: 'Surat Thani', 'staz-ayu': 'Ayutthaya', diga: 'Il lago', krabi: 'Krabi', nature: 'Koh Lanta' };
const nomeP = (g, t) => /^(paese|volo)$/.test(mappaDi(g, t)) && CITTA[t.p] || nomeT(t);
function cartaDi(g) {
  const att = g.tappe[tp], n = mappaDi(g, att), T = g.tappe.filter(t => t.p && mappaDi(g, t) === n), visti = {};
  T.forEach(t => [t.da, t.p].forEach(p => { if (p && !visti[p]) visti[p] = { p, s: segnoDi(t), nome: p === t.p ? nomeP(g, t) : CITTA[p] } }));
  if (att.p) visti[att.p] = { p: att.p, s: segnoDi(att), nome: nomeP(g, att), ora: 1 };
  const rotta = T.flatMap(t => [t.da, t.p]).filter(Boolean), o = n === g.mappa && g.oltre;
  if (o) { visti[o[0]] = { p: o[0], s: 'aereo', nome: o[1], fisso: 1, href: '#giorno/' + o[2] }; rotta.push(o[0]) }
  return carta(n, Object.values(visti), rotta.filter((p, j, a) => p !== a[j - 1]), g.vista && g.vista[n]);
}
function scheda() {
  const g = giorno, t = g.tappe[tp], L = t.luogo && LUOGHI[t.luogo], n = g.tappe[tp + 1], k = inCorso(g), dopo = GIORNI[GIORNI.indexOf(g) + 1];
  const pr = Object.fromEntries((L && L.pratico) || []), ce = [['Prezzo', pr.Prezzo], ['Tempo', pr.Tempo]].filter(x => x[1]);
  return `<header><div class="su"><span>${k !== null && k === tp ? 'Adesso' : k !== null && tp === k + 1 ? 'Tra poco' : `Tappa ${tp + 1} di ${g.tappe.length}`}</span><span>${g.g} ${g.n}</span></div><time>${ora(t.t)}</time></header>
  <div class="corpo quadretti"><h2>${esc(nomeT(t))}</h2><p>${esc(t.txt)}</p></div>
  <dl class="celle">${ce.map(([a, b]) => `<div${ce.length === 1 ? ' class="larga"' : ''}><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}<div class="larga"><dt>Poi</dt><dd>${n ? `${ora(n.t)}, ${esc(nomeT(n))}` : dopo ? `Domani, ${ora(dopo.tappe[0].t)}: ${esc(nomeT(dopo.tappe[0]))}` : 'Siete a casa'}</dd></div></dl>
  ${tasti(t, L)}
  <div class="passi"><button data-passo="-1" aria-label="Tappa precedente"${tp ? '' : ' disabled'}><svg viewBox="0 0 20 20"><path d="M12.5 4l-6 6 6 6"/></svg></button>${L ? `<a href="#luogo/${t.luogo}">Leggi la scheda</a>` : `<span class="cifra">${tp + 1}/${g.tappe.length}</span>`}${!n && dopo ? `<a href="#giorno/${dopo.n}" aria-label="Vai a ${dopo.g.toLowerCase()} ${dopo.n}"><svg viewBox="0 0 20 20"><path d="M7.5 4l6 6-6 6"/></svg></a>` : `<button data-passo="1" aria-label="Tappa successiva"${n ? '' : ' disabled'}><svg viewBox="0 0 20 20"><path d="M7.5 4l6 6-6 6"/></svg></button>`}</div>`;
}
function vai(j) {
  tp = Math.max(0, Math.min(giorno.tappe.length - 1, j)); $('.scheda').innerHTML = scheda();
  const t = giorno.tappe[tp], vecchia = $('.carta'), sch = $('.scheda');
  if (vecchia.dataset.carta !== mappaDi(giorno, t)) {
    /* carte di altezza diversa: la scheda resta ferma sotto il dito */
    const y = sch.getBoundingClientRect().top; vecchia.outerHTML = cartaDi(giorno);
    return scrollBy({ top: sch.getBoundingClientRect().top - y, behavior: 'instant' });
  }
  document.querySelectorAll('.segno[data-punto]').forEach(b => {
    if (b.dataset.punto !== t.p) return b.removeAttribute('aria-current');
    const nm = nomeP(giorno, t); b.setAttribute('aria-current', 'true'); b.setAttribute('aria-label', nm);
    b.querySelector('i').innerHTML = icona(segnoDi(t)); b.querySelector('b').textContent = nm;
  });
}

/* ---------- pagine ---------- */
const P = {};
const ALTO = 'style="padding-top:calc(env(safe-area-inset-top) + 26px)"';

P.giorno = n => {
  const i = Math.max(0, GIORNI.findIndex(g => g.n === +n)), g = GIORNI[i], k = inCorso(g);
  if (giorno !== g) { giorno = g; tp = Math.max(0, k ?? 0) }
  const riga = (t, j) => {
    const L = t.luogo && LUOGHI[t.luogo], nm = nomeT(t), d = dove(t, L);
    return `<section class="tappa${k !== null && j < k ? ' passata' : ''}"><time>${ora(t.t)}</time><div><h3>${L ? `<a href="#luogo/${t.luogo}">${esc(nm)}</a>` : esc(nm)}</h3><p>${esc(t.txt)}</p>
    ${d || t.chiama || t.pren ? `<div class="link">${d ? `<a class="filo" href="${d[0]}" ${fuori}>${d[1]}</a>` : ''}${t.pren ? `<a class="filo" href="#biglietto/${t.pren}">${t.pren === 'tdac' ? 'Il TDAC' : 'Prenotazione'}</a>` : ''}${tastoChiama(t, 'filo')}</div>` : ''}</div></section>${t.foto ? `<div class="lastra">${figura(t.foto, nm)}</div>` : ''}`;
  };
  return `${striscia(g.n)}<div class="capo"><div class="su"><span>${g.g} ${g.n} ${mese(g)}</span>${bottoneTema()}</div><h1>${esc(g.titolo)}</h1>${k === null ? `<p class="frase">${esc(g.frase)}</p>` : ''}</div>
  ${cartaDi(g)}<section class="scheda" aria-live="polite">${scheda()}</section>
  <figure class="p${ORIZ.includes(g.foto) ? ' oriz' : ''}">${foto(g.foto, g.titolo)}</figure>
  <h2 class="cap">Tutta la giornata</h2><div class="righe">${g.tappe.map(riga).join('')}</div>${domani(GIORNI[i + 1], 'Il giorno dopo')}`;
};

P.oggi = () => {
  const g = GIORNI.find(g => adesso(g.tz).data === iso(g));
  return g ? P.giorno(g.n) : adesso().data > '2027-01-12' ? P.giorno(12) : P.giorno(27);
};

const dett = x => `<section class="dett"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>${x[2] ? `<a class="filo" href="${x[2]}">${x[3]}</a>` : ''}</section>`;
const voce = ([k, L]) => `<a class="voce${L.foto ? '' : ' senza'}" href="#luogo/${k}" data-q="${esc([L.nome, L.sotto, L.cosa, ...(L.mangiare || []).map(m => m[0] + ' ' + m[2])].join(' ').toLowerCase())}"><div><h3>${esc(L.nome)}</h3><p>${esc(L.cosa)}</p></div>${L.foto ? `<div class="ph">${foto(L.foto)}</div>` : ''}</a>`;
P.luoghi = () => {
  const z = [...new Set(Object.values(LUOGHI).map(l => l.zona))], T = (p, s, nome, n) => ({ p, s, nome, fisso: 1, href: '#giorno/' + n });
  return `<div class="capo" ${ALTO}><h1>Luoghi</h1><label class="campo"><span>Cerca un posto o un piatto</span><input class="cerca" type="search" placeholder=" " autocomplete="off"></label></div>
  <div data-paese>${carta('paese', [T('chediluang', 'tempio', 'Chiang Mai', 2), T('staz-ayu', 'treno', 'Ayutthaya', 1), T('siri2', 'cibo', 'Bangkok', 28), T('diga', 'barca', 'Il lago', 6), T('nature', 'mare', 'Koh Lanta', 8)], ['siri2', 'staz-ayu', 'chediluang', 'diga', 'nature'])}</div>
  ${z.map(n => `<section data-zona><h2 class="cap">${n}</h2><div class="righe">${Object.entries(LUOGHI).filter(([, l]) => l.zona === n).map(voce).join('')}</div></section>`).join('')}
  <p class="vuoto" hidden>Non c’è nella guida. <a class="vuotomaps" ${fuori}>Cercalo su Google Maps</a></p>`;
};

/* due celle per riga se i testi sono corti, altrimenti una larga */
function celle(righe) {
  const corta = r => r && r[1].length < 44; let out = '', i = 0;
  while (i < righe.length) {
    const due = corta(righe[i]) && corta(righe[i + 1]), n = due ? 2 : 1;
    out += righe.slice(i, i + n).map(([a, b]) => `<div${due ? '' : ' class="larga"'}><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join(''); i += n;
  }
  return out;
}

P.luogo = k => {
  const L = LUOGHI[k]; if (!L) return P.luoghi();
  const cerco = (x, i) => { const id = `fatto-${k}-${i}`; return `<div class="dett cerco"><input type="checkbox" id="${id}" data-fatto${mem.get(id) ? ' checked' : ''}><label for="${id}"><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></label></div>` };
  const f = L.foto2 || [], lato = ['d', 's', 'd'], fig = i => f[i] ? figura([f[i][0], lato[i], f[i][1]], L.nome) : '';
  const pr = [...(L.quando ? [['Quando', L.quando]] : []), ...(L.pratico || [])];
  return `<div class="nero"><a href="#giorno/${L.giorno}">Torna al ${L.giorno} ${L.giorno > 20 ? 'dicembre' : 'gennaio'}</a><h2 class="samut" lang="th">${L.th}</h2></div>
  ${L.foto ? `<div class="alta">${foto(L.foto, L.nome, false)}</div>` : ''}<div class="titolo"><h1>${esc(L.nome)}</h1><p>${esc(L.cosa)}</p></div>
  <section class="scheda">${pr.length ? `<dl class="celle quadretti prime">${celle(pr)}</dl>` : ''}${tasti({ pren: L.pren }, L)}</section>
  <div class="testo">${L.testo.map(t => `<p>${esc(t)}</p>`).join('')}</div>${fig(0)}
  ${L.cercalo ? `<h2 class="cap">Cercate questo</h2><div class="righe">${L.cercalo.map(cerco).join('')}</div>` : ''}
  ${L.mangiare ? `<h2 class="cap">Cosa mangiare</h2><div class="righe">${L.mangiare.map(m => `<section class="piatto"><h3>${esc(m[0])}</h3>${m[1] ? `<span lang="th">${m[1]}</span>` : ''}<p>${esc(m[2])}</p><div class="giu"><span>${esc(m[3])}</span><a class="filo" href="${maps(m[4])}" ${fuori}>Apri su Maps</a></div></section>`).join('')}</div><p class="nota">${esc(L.mangiareNota)}</p>` : ''}
  ${L.numero ? `<section class="grosso"><b>${esc(L.numero[0])}</b><p>${esc(L.numero[1])}</p></section>` : ''}
  ${L.sapere ? `<div class="testo"><p>${esc(L.sapere)}</p></div>` : ''}${fig(1)}
  ${L.attenti ? `<h2 class="cap">Occhio a</h2><div class="righe">${L.attenti.map(dett).join('')}</div>` : ''}${fig(2)}
  ${L.link ? `<p class="nota"><a class="filo" href="${L.link[1]}" ${fuori}>${esc(L.link[0])}</a></p>` : ''}
  ${L.credito ? `<p class="nota"><a class="filo" href="${L.credito[1]}" ${fuori}>${esc(L.credito[0])}</a></p>` : ''}
  ${L.insomma ? `<p class="insomma">${esc(L.insomma)}</p>` : ''}`;
};

/* ---------- codici e polizze: cifrati nel file, si aprono con la parola del gruppo ---------- */
let SEG = null, CHIAVE = null;
const daB64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function apri(parola) {
  try {
    let grezza = mem.get('chiave') && daB64(mem.get('chiave'));
    if (parola) {
      const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(parola.split('chiave/').pop().toLowerCase().split(/[^a-z]+/).filter(Boolean).join('-')), 'PBKDF2', false, ['deriveBits']);
      grezza = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: daB64(RISERVATO.s), iterations: 600000 }, base, 256));
    }
    if (!grezza) return false;
    const k = await crypto.subtle.importKey('raw', grezza, 'AES-GCM', false, ['decrypt']);
    SEG = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: daB64(RISERVATO.i) }, k, daB64(RISERVATO.d))));
    CHIAVE = k;
    if (parola) mem.set('chiave', btoa(String.fromCharCode(...grezza)));
    return true;
  } catch { return false }
}
const riserva = (dove, k) => SEG && SEG[dove][k];
const codice = (r, breve) => !r ? '' : `<div class="codice">${r.codice ? `<div><span>${esc(r.et)}</span><b>${esc(r.codice)}</b>${breve ? '' : `<span>a nome ${esc(r.nome)}</span>`}</div><button class="tasto" data-copia="${esc(r.codice)}">Copia</button>` : ''}</div>${breve ? '' : `${r.altri.length ? `<dl class="celle">${r.altri.map(([a, b]) => `<div class="larga"><dt>${esc(a)}</dt><dd class="cifra">${esc(b)}</dd></div>`).join('')}</dl>` : ''}${r.en ? `<div class="tasti"><button class="tasto" data-cart="${esc(r.codice)}" data-it="${esc(r.en)}" data-banco>Mostra al banco</button></div>` : ''}`}`;
/* i documenti: immagini cifrate in doc/, decifrate solo in memoria */
const documento = k => !!riserva('documenti', k);
const aperti = {};
const vedi = n => aperti[n] ??= fetch(`doc/${n}.json`).then(r => r.ok ? r.json() : Promise.reject()).then(daB64).then(b => crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, CHIAVE, b.slice(12))).then(d => URL.createObjectURL(new Blob([d], { type: 'image/webp' }))).catch(e => { delete aperti[n]; throw e });
const foglio = ([n, w, h], alt, cls = '') => `<figure class="foglio ${cls}"><img data-doc="${n}" width="${w}" height="${h}" alt="${esc(alt)}"></figure>`;
const chiuso = k => k && !SEG ? `<div class="tasti"><a class="tasto" href="#sblocca">Sblocca i codici</a></div>` : '';

const testata = b => `<header><div class="su"><span>${b.tipo}</span><span>${b.d}${b.fino ? ', ' + b.fino : ''}</span></div>
  ${b.a ? `<div class="tratta"><div><time>${b.oda}</time><span>${b.da}</span></div><div><time>${b.oa}</time><span>${b.a}</span></div></div>` : `<h2>${esc(b.da)}</h2>`}</header>`;
P.biglietti = () => `<div class="capo" ${ALTO}><h1>Biglietti</h1>${SEG ? '' : '<p class="frase">I codici sono qui dentro, ma chiusi: si aprono una volta sola su ogni telefono.</p><div class="tasti" style="margin-top:16px"><a class="tasto sen" href="#sblocca">Sblocca i codici</a></div>'}</div>
  ${BIGLIETTI.map(b => `<article class="scheda biglietto">${testata(b)}
  <div class="corpo quadretti"><strong>${esc(b.chi)}</strong><p>${esc(b.note)}</p></div>
  ${b.k && riserva('prenotazioni', b.k)?.codice ? codice(riserva('prenotazioni', b.k), true) : ''}
  <div class="tasti">${documento(b.k) ? `<a class="tasto sen" href="#documento/${b.id}">${b.carta || 'Apri il biglietto'}</a>` : ''}<a class="tasto${documento(b.k) ? '' : ' sen'}" href="#biglietto/${b.id}">Tutti i dettagli</a>${b.maps ? `<a class="tasto" href="${maps(b.maps, 'driving')}" ${fuori}>Portami lì</a>` : ''}</div></article>`).join('')}
  <h2 class="cap">Contanti da avere</h2><div class="righe">${CONTANTI.map(([q, n, v, id, per]) => `<a class="soldi" href="#biglietto/${id}"><span>${q}</span><h3>${n}</h3><b>${v}</b><span>${per}</span></a>`).join('')}</div>
  <p class="nota">In baht, per tutti e tre. In tutto 22.547, circa 7.520 a testa. Le altre auto, i parchi e le gite sono a parte.</p>`;

P.biglietto = id => {
  const b = BIGLIETTI.find(x => x.id === id); if (!b) return P.biglietti();
  const r = b.k && riserva('prenotazioni', b.k), g = GIORNI.find(x => x.n === b.g);
  return `<div class="capo" ${ALTO}><div class="su"><a class="filo" href="#biglietti">Tutti i biglietti</a><a class="filo" href="#giorno/${b.g}">${g.g} ${g.n} ${mese(g)}</a></div></div>
  <article class="scheda">${testata(b)}<div class="corpo quadretti"><strong>${esc(b.chi)}</strong><p>${esc(b.note)}</p></div>
  ${documento(b.k) ? `<div class="tasti"><a class="tasto sen" href="#documento/${b.id}">${b.carta || 'Apri il biglietto'}</a></div>` : ''}${codice(r)}${chiuso(b.k)}<dl class="celle">${celle(b.righe)}</dl>
  <div class="tasti">${b.maps ? `<a class="tasto${documento(b.k) ? '' : ' sen'}" href="${maps(b.maps, 'driving')}" ${fuori}>Portami lì</a>` : ''}${b.tel ? `<a class="tasto" href="tel:${b.tel}">${b.chiama || 'Chiama'}</a>` : ''}${b.wa ? `<a class="tasto" href="https://wa.me/${b.wa}" ${fuori}>WhatsApp</a>` : ''}${b.web ? `<a class="tasto" href="${b.web[1]}" ${fuori}>${b.web[0]}</a>` : ''}</div></article>
  <h2 class="cap">Da sapere</h2><div class="righe">${b.sul.map(dett).join('')}${b.booking ? dett(['Se qualcosa non torna', 'Booking risponde in italiano. Tenete pronti i numeri qui sopra.', 'tel:+390223331342', 'Chiama Booking']) : ''}</div>`;
};
let dq = 0;
P.documento = id => {
  const b = BIGLIETTI.find(x => x.id === id), k = b ? b.k : id, D = riserva('documenti', k);
  if (!D) return SEG ? P.biglietti() : P.sblocca();
  const di = v => !v || Array.isArray(v) || typeof v === 'string' ? v : v[id], x = D[dq] || D[0], q = di(x.q), sotto = di(x.s), titolo = b ? b.a ? `${b.da} - ${b.a}` : b.da : 'Polizza';
  return `<div class="capo" ${ALTO}><div class="su"><a class="filo" data-indietro href="${b ? '#biglietto/' + id : '#aiuto'}">Torna indietro</a><span>${b ? b.d : ''}</span></div><h1 class="doc">${esc(titolo)}</h1></div>
  ${D.length > 1 ? `<div class="fila"><div class="scelta">${D.map((y, i) => `<button data-dq="${i}" aria-pressed="${y === x}">${y.t}</button>`).join('')}</div></div>` : ''}
  ${q ? `<section class="passa">${foglio(q, `Codice da far leggere, ${x.t}`, q[1] > q[2] * 1.3 ? 'barre' : 'qr')}${sotto ? `<p>${esc(sotto)}</p>` : ''}</section>` : ''}
  ${di(x.p).map((p, i) => foglio(p, `${titolo}, ${x.t}, pagina ${i + 1}`)).join('')}
  <p class="nota">Si ingrandisce con due dita. Funziona anche senza rete.${b && b.avviso ? ' ' + esc(b.avviso) : ''}</p>`;
};
P.sblocca = () => `<div class="capo" ${ALTO}><h1>Codici</h1><p class="frase">${SEG ? 'Su questo telefono sono già aperti.' : 'Aprite il link che vi ha mandato Stefano, oppure incollatelo qui. Vanno bene anche le sei parole. Si fa una volta sola.'}</p>
  ${SEG ? '<div class="tasti" style="margin-top:16px"><a class="tasto sen" href="#biglietti">Vai ai biglietti</a></div>' : '<form class="apri"><label class="campo"><span>Le sei parole</span><input name="v" placeholder=" " autocomplete="off" autocapitalize="none" spellcheck="false"></label><button class="tasto sen">Apri</button><p role="status"></p></form>'}</div>
  <p class="nota">Il sito è pubblico, i codici no: senza le parole chi trova la pagina vede solo il programma.</p>`;

let chi = 0;
P.aiuto = () => {
  const p = PERSONE[chi], t0 = mem.get('tema') || '';
  return `<div class="capo" ${ALTO}><h1>Aiuto</h1></div>
  <div class="sos"><a class="sen" href="tel:1669"><span>Ambulanza<br>Gratis, giorno e notte</span><b>1669</b></a>
  <a href="tel:1155"><span>Polizia turistica<br>Parlano inglese</span><b>1155</b></a></div>
  <h2 class="cap">Assicurazione</h2><div class="fila"><div class="scelta">${PERSONE.map((x, i) => `<button data-chi="${i}" aria-pressed="${i === chi}">${x.nome}</button>`).join('')}</div></div>
  <section class="scheda"><div class="corpo quadretti">${p.tel ? `<h2>${p.compagnia}</h2><p>Se potete, chiamate prima di andare in ospedale: vi dicono loro dove, e pagano loro.</p>` : `<p>La polizza di ${p.nome} non c’è ancora nella guida.</p>`}</div>
  ${codice(riserva('polizze', p.k))}${p.tel ? chiuso(p.k) : ''}${documento('polizza-' + p.k) ? `<div class="tasti"><a class="tasto" href="#documento/polizza-${p.k}">Apri il certificato</a></div>` : ''}${p.tel ? `<div class="tasti">${p.web ? `<a class="tasto sen" href="${p.web}" ${fuori}>Chiama via internet</a>` : ''}<a class="tasto${p.web ? '' : ' sen'}" href="tel:${p.tel}">${p.web ? 'Col telefono' : 'Chiama la centrale'}</a></div>` : ''}</section>
  ${p.tel ? `<p class="nota">${p.nota || 'La eSIM ha solo internet: provate prima la chiamata via internet. La centrale risponde sempre.'} Il numero è ${p.telv}. Per i rimborsi, dopo: <a href="mailto:${p.mail}">${p.mail}</a></p>
  <div class="righe" style="margin-top:24px">${p.passi.map(dett).join('')}</div>` : ''}
  <h2 class="cap">Se qualcosa va storto</h2><div class="righe">${GUAI.map(dett).join('')}</div>
  <h2 class="cap">Ambasciata</h2><p class="sotto">Per un passaporto perso o rubato: prima la denuncia alla polizia, poi loro.</p>
  <div class="sos"><a href="tel:+66818256103"><span>Emergenze</span><b class="lungo">+66 81 825 6103</b></a></div>
  <h2 class="cap">Da mostrare</h2><p class="sotto">Toccate una frase: si apre grande, in thailandese.</p><div class="righe">${FRASI.map(f => `<button class="frase-thai" data-cart="${f[1]}" data-it="${esc(f[0])}"><b>${esc(f[0])}</b><span>${f[2]}</span></button>`).join('')}</div>
  <h2 class="cap">Carta</h2><div class="fila"><div class="scelta">${[['', 'Automatica'], ['chiaro', 'Chiara'], ['scuro', 'Nera']].map(([v, n]) => `<button data-set="${v}" aria-pressed="${t0 === v}">${n}</button>`).join('')}</div></div>
  <p class="nota">Come i libri a fisarmonica dei manoscritti siamesi: carta chiara con inchiostro nero, o carta nera con inchiostro giallo. Mappe disegnate sui dati © OpenStreetMap contributors.</p>`;
};

/* ---------- navigazione ---------- */
/* L'indietro risale di livello, non ripercorre ogni tocco: Oggi, sezione o giorno, scheda, documento.
   Sullo stesso livello la pagina si sostituisce. Al massimo tre passi, poi si esce.
   history.state: p = le pagine sotto questa, compresa; y = dove si era arrivati a leggere */
const LIVELLO = { giorno: 1, luoghi: 1, biglietti: 1, aiuto: 1, luogo: 2, biglietto: 2, sblocca: 2, documento: 3 };
const livello = h => LIVELLO[h.slice(1).split('/')[0]] || 0, qui = () => location.hash || '#oggi', pila = () => history.state?.p || [qui()];
let dopo = null, cima = false;
history.scrollRestoration = 'manual';
function vaiA(h, daMenu) {
  const p = pila(), n = p.length - 1;
  if (h === qui()) return scrollTo({ top: 0, behavior: 'smooth' });
  history.replaceState({ p, y: scrollY }, '');
  const i = p.indexOf(h), k = p.findIndex(x => livello(x) >= livello(h));
  if (i >= 0 && i < n) { cima = daMenu; return history.go(i - n) }
  if (k < 0) { history.pushState({ p: [...p, h] }, '', h); return mostra() }
  const cambia = () => { history.replaceState({ p: [...p.slice(0, k), h] }, '', h); mostra() };
  if (k === n) cambia(); else { dopo = cambia; history.go(k - n) }
}
addEventListener('popstate', () => {
  if (dopo) { const f = dopo; dopo = null; return f() }
  const y = cima ? 0 : history.state?.y || 0; cima = false; mostra(true, y);
});
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if ('indietro' in a.dataset && pila().length > 1) history.back(); else vaiA(a.hash, menu.contains(a));
});
function mostra(su = true, y = 0) {
  const ch = location.hash.match(/^#chiave\/(.+)/);
  if (ch) { history.replaceState(null, '', '#sblocca'); apri(decodeURIComponent(ch[1])).then(si => { if (si) history.replaceState(null, '', '#biglietti'); mostra() }) }
  const [r, x] = (location.hash.slice(1) || 'oggi').split('/'), f = P[r] || P.oggi;
  const disegna = () => {
    veste(); pag.innerHTML = f(x);
    const sez = { luogo: 'luoghi', giorno: 'oggi', biglietto: 'biglietti', sblocca: 'biglietti', documento: /^polizza/.test(x) ? 'aiuto' : 'biglietti' }[r] || r;
    pag.querySelectorAll('[data-doc]').forEach(i => vedi(i.dataset.doc).then(u => i.src = u, () => i.parentNode.innerHTML = '<p>Non si apre. Con la rete attiva, ricaricate la pagina.</p>'));
    menu.querySelectorAll('a').forEach(a => a.hash === '#' + sez ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const s = $('.pieghe'), c = s && s.querySelector('[aria-current]'); if (c) s.scrollLeft = c.offsetLeft - s.clientWidth / 2 + c.offsetWidth / 2;
    pag.querySelectorAll('h1,h2,h3').forEach(stringi);
    if (su) scrollTo(0, y);
  };
  if (su && document.startViewTransition && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const v = document.startViewTransition(disegna); v.ready.catch(() => {}); v.finished.catch(() => {});
  } else disegna();
}
/* i nomi lunghi si stringono quanto basta, senza spezzarsi */
function stringi(h) {
  const r = document.createRange(), s = getComputedStyle(h); r.selectNodeContents(h);
  const largo = () => r.getBoundingClientRect().width > h.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) + .5;
  let px = parseFloat(s.fontSize); while (px > 20 && largo()) h.style.fontSize = (px -= 2) + 'px';
}

const cart = $('#cartello');
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if ('cart' in d) {
    const ban = 'banco' in d;
    cart.innerHTML = `<div class="cart"><div><p class="grande${ban ? ' numero' : d.cart.length > 24 ? ' lungo' : ''}"${ban ? '' : ' lang="th"'}>${esc(d.cart)}</p>${ban ? `<p class="banco" lang="en">${esc(d.it)}</p>` : ''}</div><div><p>${ban ? '' : esc(d.it)}</p><button class="tasto sen" data-chiudi>Chiudi</button></div></div>`;
    cart.showModal();
  } else if ('copia' in d) {
    navigator.clipboard?.writeText(d.copia).then(() => { b.textContent = 'Copiato'; setTimeout(() => b.textContent = 'Copia', 1600) }, () => {});
  } else if ('chiudi' in d) cart.close();
  else if ('tema' in d) { mem.set('tema', scuro() ? 'chiaro' : 'scuro'); par.delete('tema'); mostra(false) }
  else if ('set' in d) { mem.set('tema', d.set); par.delete('tema'); mostra(false) }
  else if ('passo' in d) { vai(tp + +d.passo); const n = $(`[data-passo="${d.passo}"]`); if (n && !n.disabled) n.focus({ preventScroll: true }) }
  else if ('punto' in d) {
    /* un punto può valere per più tappe: ogni tocco passa alla successiva */
    const T = giorno.tappe, n = mappaDi(giorno, T[tp]), qui = T.map((t, j) => t.p === d.punto && mappaDi(giorno, t) === n ? j : -1).filter(j => j >= 0);
    if (!qui.length) return;
    vai(T[tp].p === d.punto ? qui.find(j => j > tp) ?? qui[0] : qui[0]);
  }
  else if ('chi' in d) { chi = +d.chi; mostra(false) }
  else if ('installa' in d) { inst.hidden = true; invito?.prompt(); invito = null }
  else if ('noinstalla' in d) { inst.hidden = true; mem.set('noinstalla', '1') }
  else if ('dq' in d) { dq = +d.dq; mostra(false) }
});
document.addEventListener('change', e => {
  if ('fatto' in e.target.dataset) { mem.set(e.target.id, e.target.checked ? '1' : '') }
});
document.addEventListener('submit', async e => {
  if (!e.target.matches('.apri')) return; e.preventDefault();
  const st = e.target.querySelector('[role=status]'); st.textContent = 'Un attimo…';
  if (await apri(e.target.elements.v.value)) vaiA('#biglietti'); else st.textContent = 'Non sono queste. Ricontrollate le parole: sono sei, senza accenti.';
});
document.addEventListener('input', e => {
  if (!e.target.matches('.cerca')) return;
  const q = e.target.value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll('.voce').forEach(f => { const si = f.dataset.q.includes(q); f.style.display = si ? '' : 'none'; f.classList.toggle('via', !si); n += si });
  document.querySelectorAll('[data-zona]').forEach(z => z.hidden = !z.querySelector('.voce:not(.via)'));
  $('[data-paese]').hidden = !!q; $('.vuoto').hidden = n > 0; $('.vuotomaps').href = maps(q + ' Thailand');
});
document.fonts.ready.then(() => pag.querySelectorAll('h1,h2,h3').forEach(stringi));
mostra(false); /* la prima volta subito, senza transizione */
apri().then(si => si && mostra(false));
/* invito a installare: Android lo fa con un tocco, su iPhone si puo' solo spiegare come */
const inst = $('#installa'), daApp = matchMedia('(display-mode:standalone)').matches || navigator.standalone, iphone = /iPhone|iPad|iPod/.test(navigator.userAgent);
let invito = null;
const invita = (spiega = iphone) => {
  if (daApp || mem.get('noinstalla')) return;
  inst.innerHTML = `<div><b>Mettetela sul telefono</b><p>${iphone ? 'In Safari toccate Condividi, poi “Aggiungi alla schermata Home”. Se l’app chiede le sei parole, incollate il link.' : spiega ? 'Aprite il link in Chrome, non dentro WhatsApp. Poi i tre puntini in alto e “Aggiungi a schermata Home”.' : 'Si apre come un’app, anche senza rete.'}</p></div><div class="tasti">${spiega ? '' : '<button class="tasto sen" data-installa>Installa</button>'}<button class="tasto" data-noinstalla>${spiega ? 'Ho capito' : 'Non ora'}</button></div>`;
  inst.hidden = false;
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invito = e; invita(false) });
addEventListener('appinstalled', () => { inst.hidden = true });
if (iphone) invita(); else if (/Android/.test(navigator.userAgent)) setTimeout(() => invito || invita(true), 5000); /* chi non riceve l'invito dal browser: gli si spiega il menu */
/* aggiornamenti: si cercano ogni volta che si riapre l'app, e la pagina si ricarica da sola */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const gia = navigator.serviceWorker.controller; let fatto = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (gia && !fatto) { fatto = true; location.reload() } });
  navigator.serviceWorker.register('sw.js').then(r => document.addEventListener('visibilitychange', () => document.hidden || r.update().catch(() => {}))).catch(() => {});
}
