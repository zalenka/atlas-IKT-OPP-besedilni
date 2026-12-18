/* atlasIKT za OPP – usmerjanje, prikazi, iskanje, kviz in nastavitve.
   Brez zunanjih knjižnic in omrežnih zahtev. Podatki so v mapi data/. */
(function () {
  'use strict';

  const A = window.ATLAS || { poglavja: [], pojmi: [], poti: [], primeri: [] };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Omejeno oblikovanje v podatkih: **krepko**, *ležeče*, [besedilo](#/pojem/id) ali zunanja povezava.
  function fmt(s) {
    let t = esc(s);
    t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>');
    t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, txt, url) => {
      const zunanja = /^https?:/i.test(url);
      if (!zunanja && !/^#\//.test(url)) return txt;
      return `<a href="${url}"${zunanja ? ' rel="noopener noreferrer"' : ''}>${txt}</a>`;
    });
    return t;
  }
  const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const collator = new Intl.Collator('sl', { sensitivity: 'base' });

  /* ---------- Priprava podatkov ---------- */
  const poglavja = A.poglavja;
  const pojmi = A.pojmi;
  const poPoglavju = new Map(poglavja.map(p => [p.id, p]));
  const poId = new Map();
  for (const p of poglavja) { p.pojmi = []; for (const s of p.skupine) s.pojmi = []; }
  for (const c of pojmi) {
    if (poId.has(c.id)) console.warn('Podvojen id pojma:', c.id);
    poId.set(c.id, c);
    const p = poPoglavju.get(c.p);
    if (!p) { console.warn('Neznano poglavje', c.p, c.id); continue; }
    const s = p.skupine.find(x => x.id === c.s);
    if (!s) { console.warn('Neznana skupina', c.s, c.id); continue; }
    s.pojmi.push(c);
  }
  // Vrstni red: po poglavjih, skupinah in vrstnem redu v datoteki.
  const zaporedje = [];
  for (const p of poglavja) for (const s of p.skupine) s.pojmi.forEach((c, i) => {
    c.koda = `${p.oznaka}-${s.id}${i + 1}`; c.pogl = p; c.skup = s; p.pojmi.push(c); zaporedje.push(c);
  });
  for (const c of pojmi) for (const r of (c.rel || [])) if (!poId.has(r)) console.warn('Neznana povezava', c.id, '→', r);
  // Povratne povezave
  for (const c of pojmi) c.nazaj = [];
  for (const c of pojmi) for (const r of (c.rel || [])) { const t = poId.get(r); if (t && !(t.rel || []).includes(c.id) && !t.nazaj.includes(c.id)) t.nazaj.push(c.id); }

  /* ---------- Shramba ---------- */
  const KLJUC = 'atlas-ikt-opp.v1';
  let shramba = { ogledani: [], nastavitve: {} };
  let shrambaDeluje = true;
  try { const s = JSON.parse(localStorage.getItem(KLJUC) || 'null'); if (s && typeof s === 'object') shramba = { ogledani: Array.isArray(s.ogledani) ? s.ogledani : [], nastavitve: s.nastavitve || {} }; } catch { shrambaDeluje = false; }
  const ogledani = new Set(shramba.ogledani.filter(id => poId.has(id)));
  function shrani() {
    try { localStorage.setItem(KLJUC, JSON.stringify({ ogledani: [...ogledani], nastavitve: shramba.nastavitve })); shrambaDeluje = true; } catch { shrambaDeluje = false; }
  }

  /* ---------- Nastavitve prikaza ---------- */
  const privzeto = { velikost: '100', tema: 'svetla', pisava: false, razmiki: false, gibanje: false };
  function uporabiNastavitve() {
    const n = { ...privzeto, ...shramba.nastavitve };
    const h = document.documentElement;
    h.style.fontSize = (['100', '125', '150', '200'].includes(String(n.velikost)) ? n.velikost : '100') + '%';
    h.dataset.tema = ['svetla', 'temna', 'kontrast-svetel', 'kontrast-temen'].includes(n.tema) ? n.tema : 'svetla';
    h.dataset.pisava = n.pisava ? 'sans' : 'serif';
    h.dataset.razmiki = n.razmiki ? 'da' : 'ne';
    h.dataset.gibanje = n.gibanje ? 'ne' : 'da';
    const f = $('#prikaz form');
    if (f) {
      $$('input[name="velikost"]', f).forEach(i => { i.checked = i.value === String(n.velikost); });
      $$('input[name="tema"]', f).forEach(i => { i.checked = i.value === h.dataset.tema; });
      f.pisava.checked = !!n.pisava; f.razmiki.checked = !!n.razmiki; f.gibanje.checked = !!n.gibanje;
    }
  }
  uporabiNastavitve();
  const prikaz = $('#prikaz');
  $('#prikaz-gumb').addEventListener('click', () => { uporabiNastavitve(); prikaz.showModal(); });
  prikaz.addEventListener('change', e => {
    const t = e.target, n = shramba.nastavitve;
    if (t.type === 'radio') n[t.name] = t.value; else n[t.name] = t.checked;
    shrani(); uporabiNastavitve(); napovej('Nastavitev prikaza je uporabljena.');
  });
  $('#prikaz-privzeto').addEventListener('click', () => { shramba.nastavitve = {}; shrani(); uporabiNastavitve(); napovej('Uporabljene so privzete nastavitve prikaza.'); });

  /* ---------- Splošno ---------- */
  function napovej(sporocilo) { const el = $('#napoved'); el.textContent = ''; setTimeout(() => { el.textContent = sporocilo; }, 60); }
  const meniGumb = $('#meni-gumb'), meni = $('#glavni-meni');
  meniGumb.addEventListener('click', () => { const odprt = meni.classList.toggle('odprt'); meniGumb.setAttribute('aria-expanded', String(odprt)); });
  $('#preseneti').addEventListener('click', () => {
    const neogledani = zaporedje.filter(c => !ogledani.has(c.id));
    const nabor = neogledani.length ? neogledani : zaporedje;
    location.hash = '#/pojem/' + nabor[Math.floor(Math.random() * nabor.length)].id;
  });
  $('#ponastavi-napredek').addEventListener('click', () => {
    if (!confirm('Ponastavim seznam pregledanih pojmov v tem brskalniku? Nastavitve prikaza ostanejo.')) return;
    ogledani.clear(); shrani(); izrisi(); napovej('Napredek je ponastavljen.');
  });

  const povPojem = c => `#/pojem/${c.id}`;
  const povPoglavje = p => `#/poglavje/${p.id}`;
  function zeton(c, s = {}) {
    const og = ogledani.has(c.id);
    const dodatki = [c.poskus ? 's poskusom' : '', c.globlje ? 'poglobitev' : '', og ? 'pregledano' : ''].filter(Boolean).join(', ');
    return `<a class="zeton${c.globlje ? ' globlje' : ''}${og ? ' ogledan' : ''}" href="${povPojem(c)}">${og ? '<span class="kljuka" aria-hidden="true">✓</span>' : ''}${esc(c.t)}${c.poskus ? ' <span class="oznaka-poskus" aria-hidden="true">▶</span>' : ''}${s.pogl ? ` <span class="drugo-poglavje">${esc(c.pogl.oznaka)}</span>` : ''}${dodatki ? `<span class="sr-only"> (${dodatki})</span>` : ''}</a>`;
  }
  function stejOgledane(seznam) { return seznam.filter(c => ogledani.has(c.id)).length; }
  function drobtine(deli) {
    return `<nav class="drobtine" aria-label="Drobtine"><ol>${deli.map((d, i) => i === deli.length - 1 ? `<li aria-current="page">${esc(d[0])}</li>` : `<li><a href="${d[1]}">${esc(d[0])}</a></li>`).join('')}</ol></nav>`;
  }

  /* ---------- Prikazi ---------- */
  function zemljevid() {
    const skupaj = zaporedje.length, og = stejOgledane(zaporedje);
    const poskusi = zaporedje.filter(c => c.poskus).length;
    return {
      naslov: 'Zemljevid učne snovi', nav: 'zemljevid',
      html: `<div class="zemljevid-glava">
        <div class="uvod"><h1 tabindex="-1">Zemljevid učne snovi</h1>
        <p>${skupaj} pojmov iz ${poglavja.length} predavanj predmeta IKT v izobraževanju oseb s posebnimi potrebami. Vsak pojem ima razlago, primer, pogosto past in povezave z drugimi predavanji.</p>
        <ul class="legenda"><li><span class="oznaka-poskus" aria-hidden="true">▶</span> poskus, ki ga lahko spreminjate (${poskusi})</li><li><span class="zeton globlje" aria-hidden="true">poglobitev</span> izbirna poglobitev ali dodatek</li><li><span class="zeton ogledan" aria-hidden="true"><span class="kljuka">✓</span> pregledano</span> pregledano: ${og} od ${skupaj}</li></ul></div>
        <form class="iskalnik" role="search" data-iskalnik><label for="iskanje-domov">Poiščite pojem</label><div class="iskalnik-vrsta"><input type="search" id="iskanje-domov" name="q" autocomplete="off" placeholder="npr. kontrast, žeton, SETT"><button class="gumb" type="submit">Išči</button></div></form>
      </div>
      <div class="zemljevid">${poglavja.map(p => `<section class="pokrajina" aria-labelledby="z-${p.id}">
        <div class="pokrajina-glava"><span class="pokrajina-oznaka" aria-hidden="true">${esc(p.oznaka)}</span>
        <h2 id="z-${p.id}"><a href="${povPoglavje(p)}"><span class="sr-only">${esc(p.oznaka)}: </span>${esc(p.naslov)}</a></h2>
        <p class="pokrajina-napredek">Pregledano ${stejOgledane(p.pojmi)} od ${p.pojmi.length}</p></div>
        ${p.skupine.filter(s => s.pojmi.length).map(s => `<div class="skupina"><h3>${esc(s.naslov)}</h3><ul class="zetoni">${s.pojmi.map(c => `<li>${zeton(c)}</li>`).join('')}</ul></div>`).join('')}
      </section>`).join('')}</div>`
    };
  }

  function poglavje(id) {
    const p = poPoglavju.get(id);
    if (!p) return ni();
    const i = poglavja.indexOf(p), prej = poglavja[i - 1], nasl = poglavja[i + 1];
    return {
      naslov: `${p.oznaka} ${p.naslov}`, nav: 'zemljevid',
      html: `${drobtine([['Zemljevid', '#/'], [`${p.oznaka} ${p.naslov}`]])}
      <header class="poglavje-glava"><span class="pokrajina-oznaka" aria-hidden="true">${esc(p.oznaka)}</span>
      <h1 tabindex="-1"><span class="sr-only">${esc(p.oznaka)}: </span>${esc(p.naslov)}</h1>
      <p>${fmt(p.opis)}</p>
      <p class="pokrajina-napredek">${p.pojmi.length} pojmov, pregledano ${stejOgledane(p.pojmi)}.${p.vodic ? ` Celotna razlaga z vajami: <a href="${esc(p.vodic.datoteka)}">${esc(p.vodic.naslov)}</a>.` : ''}</p></header>
      ${p.cilji && p.cilji.length ? `<section class="cilji" aria-labelledby="cilji-${p.id}"><h2 id="cilji-${p.id}">Po študiju poglavja znate</h2><ul>${p.cilji.map(c => `<li>${fmt(c)}</li>`).join('')}</ul></section>` : ''}
      ${p.skupine.filter(s => s.pojmi.length).map(s => `<section aria-labelledby="sk-${p.id}-${s.id}"><div class="skupina-naslov"><h2 id="sk-${p.id}-${s.id}">${esc(s.naslov)}</h2><span>${esc(p.oznaka)}-${esc(s.id)}</span></div>
        <ul class="seznam-pojmov">${s.pojmi.map(c => `<li><div class="kartica${c.globlje ? ' globlje' : ''}"><span class="koda">${esc(c.koda)}${c.poskus ? ' · ▶ poskus' : ''}${c.globlje ? ' · poglobitev' : ''}${ogledani.has(c.id) ? ' · ✓ pregledano' : ''}</span><h3><a href="${povPojem(c)}">${esc(c.t)}</a></h3><p>${fmt(c.d)}</p></div></li>`).join('')}</ul></section>`).join('')}
      <nav class="listanje" aria-label="Sosednji predavanji">${prej ? `<a href="${povPoglavje(prej)}"><small>Prejšnje predavanje</small>← ${esc(prej.oznaka)} ${esc(prej.naslov)}</a>` : '<span></span>'}${nasl ? `<a href="${povPoglavje(nasl)}" style="text-align:right"><small>Naslednje predavanje</small>${esc(nasl.oznaka)} ${esc(nasl.naslov)} →</a>` : ''}</nav>`
    };
  }

  function pojem(id) {
    const c = poId.get(id);
    if (!c) return ni();
    const novo = !ogledani.has(c.id);
    ogledani.add(c.id); if (novo) shrani();
    const i = zaporedje.indexOf(c), prej = zaporedje[i - 1], nasl = zaporedje[i + 1];
    const povezani = [...(c.rel || []), ...c.nazaj].map(r => poId.get(r)).filter(Boolean);
    const isto = povezani.filter(x => x.p === c.p), drugo = povezani.filter(x => x.p !== c.p);
    const seznam = arr => `<ul>${arr.map(x => `<li><a href="${povPojem(x)}">${esc(x.t)}</a>${x.p !== c.p ? ` <span class="drugo-poglavje">${esc(x.pogl.oznaka)}</span>` : ''}<small>${fmt(skrajsaj(x.d, 90))}</small></li>`).join('')}</ul>`;
    const vPoteh = (A.poti || []).filter(pt => pt.koraki.includes(c.id));
    return {
      naslov: c.t, nav: 'zemljevid',
      html: `${drobtine([['Zemljevid', '#/'], [`${c.pogl.oznaka} ${c.pogl.naslov}`, povPoglavje(c.pogl)], [c.skup.naslov, povPoglavje(c.pogl) + '/' + c.skup.id], [c.t]])}
      <article class="pojem" aria-labelledby="naslov-pojma">
        <header class="pojem-glava">
          <div class="koda-vrsta"><span class="koda" title="Lega v atlasu: predavanje ${esc(c.pogl.oznaka)}, skupina ${esc(c.skup.id)}">${esc(c.koda)}</span>${c.poskus ? '<span class="znacka poskus">▶ poskus</span>' : ''}${c.globlje ? '<span class="znacka globlje">poglobitev</span>' : ''}</div>
          <h1 id="naslov-pojma" tabindex="-1">${esc(c.t)}</h1>
          ${c.aka && c.aka.length ? `<p class="sopomenke">Tudi: ${c.aka.map(esc).join(', ')}</p>` : ''}
          <p class="definicija">${fmt(c.d)}</p>
        </header>
        <div class="pojem-telo">
          <section class="razlaga" aria-label="Razlaga">${(c.r || []).map(x => `<p>${fmt(x)}</p>`).join('')}</section>
          ${c.poskus && window.POSKUSI && window.POSKUSI[c.poskus] ? `<section class="poskus-okvir" aria-labelledby="poskus-naslov"><h2 id="poskus-naslov">▶ Poskus: ${esc(window.POSKUSI[c.poskus].naslov)}</h2><div data-poskus="${esc(c.poskus)}"></div></section>` : ''}
          ${c.pr ? `<section class="okvir primer" aria-labelledby="primer-naslov"><h2 id="primer-naslov">Primer</h2>${[].concat(c.pr).map(x => `<p>${fmt(x)}</p>`).join('')}</section>` : ''}
          ${c.past ? `<section class="okvir past" aria-labelledby="past-naslov"><h2 id="past-naslov">Pogosta past</h2><p>${fmt(c.past)}</p></section>` : ''}
        </div>
        <aside class="stran-pojma" aria-label="Povezave in viri">
          ${isto.length ? `<section><h2>Povezano v ${esc(c.pogl.oznaka)}</h2>${seznam(isto)}</section>` : ''}
          ${drugo.length ? `<section><h2>Povezano v drugih predavanjih</h2>${seznam(drugo)}</section>` : ''}
          ${vPoteh.length ? `<section><h2>V učnih poteh</h2><ul>${vPoteh.map(pt => `<li><a href="#/pot/${pt.id}">${esc(pt.naslov)}</a></li>`).join('')}</ul></section>` : ''}
          <section><h2>Vir v gradivu</h2><p>${fmt(c.vir || c.pogl.oznaka)}${c.pogl.vodic ? `<br><a href="${esc(c.pogl.vodic.datoteka)}">${esc(c.pogl.vodic.naslov)}</a>` : ''}</p>
          ${c.lit && c.lit.length ? `<ul>${c.lit.map(l => `<li>${l.u ? `<a href="${esc(l.u)}" rel="noopener noreferrer">${esc(l.t)}</a>` : esc(l.t)}</li>`).join('')}</ul>` : ''}</section>
        </aside>
        <nav class="listanje" aria-label="Sosednja pojma">${prej ? `<a href="${povPojem(prej)}"><small>Prejšnji pojem</small>← ${esc(prej.t)}</a>` : '<span></span>'}${nasl ? `<a href="${povPojem(nasl)}" style="text-align:right"><small>Naslednji pojem</small>${esc(nasl.t)} →</a>` : ''}</nav>
      </article>`,
      po: () => { $$('[data-poskus]').forEach(el => { try { window.POSKUSI[el.dataset.poskus].izrisi(el); } catch (e) { el.innerHTML = '<p>Poskusa ni bilo mogoče prikazati v tem brskalniku.</p>'; console.error(e); } }); }
    };
  }
  function skrajsaj(s, n) { s = String(s || ''); if (s.length <= n) return s; const x = s.slice(0, n); return x.slice(0, x.lastIndexOf(' ')) + ' …'; }

  function poti() {
    const P = A.poti || [];
    return {
      naslov: 'Učne poti', nav: 'poti',
      html: `<div class="uvod"><h1 tabindex="-1">Učne poti</h1><p>Pot poveže pojme iz več predavanj v smiselno zaporedje. Na koncu poti preverite razumevanje s kratkim kvizom.</p></div>
      <ul class="poti">${P.map(pt => { const cs = pt.koraki.map(k => poId.get(k)).filter(Boolean); const og = stejOgledane(cs); return `<li><div class="pot-kartica"><h2><a href="#/pot/${pt.id}">${esc(pt.naslov)}</a></h2><p>${fmt(pt.opis)}</p><p>${cs.length} korakov, pregledano ${og}. Predavanja: ${[...new Set(cs.map(c => c.pogl.oznaka))].join(', ')}</p><div class="merilo" aria-hidden="true"><span style="width:${cs.length ? Math.round(100 * og / cs.length) : 0}%"></span></div></div></li>`; }).join('')}</ul>`
    };
  }

  function pot(id) {
    const pt = (A.poti || []).find(x => x.id === id);
    if (!pt) return ni();
    const cs = pt.koraki.map(k => poId.get(k)).filter(Boolean);
    return {
      naslov: pt.naslov, nav: 'poti',
      html: `${drobtine([['Učne poti', '#/poti'], [pt.naslov]])}
      <div class="uvod"><h1 tabindex="-1">${esc(pt.naslov)}</h1><p>${fmt(pt.opis)}</p>${pt.vprasanje ? `<p><strong>Vodilno vprašanje:</strong> ${fmt(pt.vprasanje)}</p>` : ''}</div>
      <ol class="koraki">${cs.map(c => `<li class="${ogledani.has(c.id) ? 'ogledan' : ''}"><a href="${povPojem(c)}">${esc(c.t)}</a> <span class="drugo-poglavje">${esc(c.pogl.oznaka)}</span>${ogledani.has(c.id) ? '<span class="sr-only"> (pregledano)</span>' : ''}<p>${fmt(c.d)}</p></li>`).join('')}</ol>
      <div class="vrsta-gumbov"><a class="gumb" href="#/kviz/pot-${pt.id}">Preverite pot s kvizom</a><span class="stanje-kviza">Pregledano ${stejOgledane(cs)} od ${cs.length} korakov.</span></div>`
    };
  }

  /* ---------- Kviz ---------- */
  let kviz = null;
  function zakrij(besedilo, c) {
    let t = besedilo;
    const besede = [c.t, ...(c.aka || [])].filter(x => x && x.length > 2).sort((a, b) => b.length - a.length);
    for (const b of besede) {
      const vzorec = new RegExp(b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      t = t.replace(vzorec, '…');
    }
    return t;
  }
  function premesaj(a) { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
  function novKviz(obseg) {
    let nabor;
    if (obseg.startsWith('pot-')) { const pt = (A.poti || []).find(x => 'pot-' + x.id === obseg); nabor = pt ? pt.koraki.map(k => poId.get(k)).filter(Boolean) : zaporedje; }
    else if (obseg !== 'vse' && poPoglavju.has(obseg)) nabor = poPoglavju.get(obseg).pojmi;
    else { obseg = 'vse'; nabor = zaporedje; }
    const n = Math.min(obseg.startsWith('pot-') ? 6 : 10, nabor.length);
    const vprasanja = premesaj(nabor).slice(0, n).map(c => {
      const isto = c.pogl.pojmi.filter(x => x !== c), drugi = zaporedje.filter(x => x !== c && x.p !== c.p);
      const motilci = premesaj(isto).slice(0, 3);
      while (motilci.length < 3) { const x = drugi[Math.floor(Math.random() * drugi.length)]; if (!motilci.includes(x)) motilci.push(x); }
      return { c, moznosti: premesaj([c, ...motilci]), izbira: null };
    });
    kviz = { obseg, vprasanja, i: 0, tocke: 0, koncan: false };
  }
  function obsegIme(o) {
    if (o === 'vse') return 'vsa predavanja';
    if (o.startsWith('pot-')) { const pt = (A.poti || []).find(x => 'pot-' + x.id === o); return pt ? 'učna pot ' + pt.naslov : o; }
    const p = poPoglavju.get(o); return p ? `${p.oznaka} ${p.naslov}` : o;
  }
  function kvizPrikaz(obseg) {
    if (!kviz || (obseg && kviz.obseg !== obseg)) novKviz(obseg || 'vse');
    const izbira = `<form class="kviz-izbira" data-kviz-obseg><div><label for="kviz-obseg">Obseg kviza</label><br><select id="kviz-obseg" name="obseg"><option value="vse">Vsa predavanja</option>${poglavja.map(p => `<option value="${p.id}">${esc(p.oznaka)} ${esc(p.naslov)}</option>`).join('')}${(A.poti || []).map(pt => `<option value="pot-${pt.id}">Učna pot: ${esc(pt.naslov)}</option>`).join('')}</select></div><button class="gumb drugotni" type="submit">Začni nov kviz</button></form>`;
    let telo;
    if (kviz.koncan) {
      telo = `<div class="vprasanje"><h2>Rezultat: ${kviz.tocke} od ${kviz.vprasanja.length}</h2><p>Rezultat je namenjen samopreverjanju in se ne shrani. Pri pojmih, ki ste jih zamenjali, preberite razlago in primer, nato poskusite znova.</p>
      <ul>${kviz.vprasanja.map(v => `<li>${v.izbira === v.c ? '✓' : '×'} <a href="${povPojem(v.c)}">${esc(v.c.t)}</a>${v.izbira !== v.c ? ` (izbrali ste: ${esc(v.izbira ? v.izbira.t : '—')})` : ''}</li>`).join('')}</ul>
      <div class="vrsta-gumbov"><button type="button" class="gumb" data-kviz-znova>Nov kviz z istim obsegom</button></div></div>`;
    } else {
      const v = kviz.vprasanja[kviz.i], odgovorjeno = !!v.izbira;
      telo = `<div class="vprasanje"><p class="stanje-kviza">Vprašanje ${kviz.i + 1} od ${kviz.vprasanja.length} · obseg: ${esc(obsegIme(kviz.obseg))}</p>
      <p class="vprasanje-opis">${fmt(zakrij(v.c.d, v.c))}</p>
      <form data-kviz-odgovor><fieldset><legend>Kateri pojem opisuje besedilo?</legend>
      ${v.moznosti.map((m, j) => `<label class="moznost${odgovorjeno ? (m === v.c ? ' pravilna' : (m === v.izbira ? ' napacna' : '')) : ''}"><input type="radio" name="m" value="${j}" ${odgovorjeno ? 'disabled' : ''} ${v.izbira === m ? 'checked' : ''}><span>${esc(m.t)}${odgovorjeno && m === v.c ? ' (pravilno)' : ''}${odgovorjeno && m === v.izbira && m !== v.c ? ' (vaša izbira)' : ''}</span></label>`).join('')}
      </fieldset>
      ${odgovorjeno ? `<div class="odziv${v.izbira === v.c ? '' : ' napacno'}" id="kviz-odziv"><p><strong>${v.izbira === v.c ? 'Pravilno.' : `Opis velja za pojem »${esc(v.c.t)}«.`}</strong> ${v.izbira !== v.c ? `Izbrali ste »${esc(v.izbira.t)}«: ${fmt(v.izbira.d)}` : ''}</p>${v.c.past ? `<p>Pazite na past: ${fmt(v.c.past)}</p>` : ''}<p><a href="${povPojem(v.c)}">Preberite pojem ${esc(v.c.t)}</a></p></div>
      <div class="vrsta-gumbov"><button type="button" class="gumb" data-kviz-naprej>${kviz.i + 1 < kviz.vprasanja.length ? 'Naslednje vprašanje' : 'Pokaži rezultat'}</button></div>`
      : `<div class="vrsta-gumbov"><button type="submit" class="gumb">Preveri odgovor</button></div>`}
      </form></div>`;
    }
    return {
      naslov: 'Kviz', nav: 'kviz',
      html: `<div class="kviz"><div class="uvod"><h1 tabindex="-1">Kviz pojmov</h1><p>Preberite opis in izberite pojem, ki mu ustreza. Ime pojma je v opisu zakrito. Časovne omejitve ni; odgovor lahko premislite pred preverjanjem.</p></div>${izbira}${telo}</div>`,
      po: () => {
        const sel = $('#kviz-obseg'); if (sel) sel.value = kviz.obseg;
        $('[data-kviz-obseg]')?.addEventListener('submit', e => { e.preventDefault(); novKviz(sel.value); izrisi({ fokus: '.vprasanje-opis, .vprasanje h2' }); });
        $('[data-kviz-odgovor]')?.addEventListener('submit', e => {
          e.preventDefault(); const izb = e.target.querySelector('input[name="m"]:checked');
          if (!izb) { napovej('Najprej izberite enega od pojmov.'); e.target.querySelector('input[name="m"]').focus(); return; }
          const v = kviz.vprasanja[kviz.i]; v.izbira = v.moznosti[Number(izb.value)]; if (v.izbira === v.c) kviz.tocke++;
          izrisi({ fokus: '#kviz-odziv', brezNaslova: true });
        });
        $('[data-kviz-naprej]')?.addEventListener('click', () => { kviz.i++; if (kviz.i >= kviz.vprasanja.length) kviz.koncan = true; izrisi({ fokus: '.vprasanje-opis, .vprasanje h2', brezNaslova: true }); });
        $('[data-kviz-znova]')?.addEventListener('click', () => { novKviz(kviz.obseg); izrisi({ fokus: '.vprasanje-opis', brezNaslova: true }); });
      }
    };
  }

  /* ---------- Kazalo ---------- */
  function kazalo() {
    const vnosi = [];
    for (const c of zaporedje) {
      vnosi.push({ ime: c.t, c });
      for (const a of (c.aka || [])) vnosi.push({ ime: a, c, glej: true });
    }
    vnosi.sort((a, b) => collator.compare(a.ime, b.ime));
    const crka = s => { const z = s.trim().charAt(0).toUpperCase(); return /[A-ZČŠŽ]/.test(z) ? z : (/[0-9]/.test(z) ? '0–9' : z); };
    const skupine = new Map();
    for (const v of vnosi) { const k = crka(v.ime); if (!skupine.has(k)) skupine.set(k, []); skupine.get(k).push(v); }
    const kljuci = [...skupine.keys()];
    return {
      naslov: 'Kazalo pojmov', nav: 'kazalo',
      html: `<div class="uvod"><h1 tabindex="-1">Kazalo pojmov</h1><p>Vsi pojmi po abecedi, skupaj s kraticami in sopomenkami. Kratica vodi na pojem, pri katerem je razložena.</p></div>
      <nav aria-label="Črke kazala"><ul class="crke">${kljuci.map(k => `<li><a href="#kazalo-${encodeURIComponent(k)}" data-sidro>${esc(k)}</a></li>`).join('')}</ul></nav>
      ${kljuci.map(k => `<section class="kazalo-crka" aria-labelledby="kazalo-${esc(k)}"><h2 id="kazalo-${esc(k)}" tabindex="-1">${esc(k)}</h2><ul>${skupine.get(k).map(v => `<li>${v.glej ? `${esc(v.ime)} <small>glej</small> <a href="${povPojem(v.c)}">${esc(v.c.t)}</a>` : `<a href="${povPojem(v.c)}">${esc(v.ime)}</a>`} <small>${esc(v.c.pogl.oznaka)}</small></li>`).join('')}</ul></section>`).join('')}`,
      po: () => { $$('[data-sidro]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); if (t) { t.scrollIntoView(); t.focus(); } })); }
    };
  }

  /* ---------- Iskanje ---------- */
  function isci(q) {
    const z = norm(q).trim();
    if (!z) return [];
    const deli = z.split(/\s+/).filter(Boolean);
    const rez = [];
    for (const c of zaporedje) {
      const naslov = norm(c.t), akaSeznam = (c.aka || []).map(norm), aka = akaSeznam.join(' '), def = norm(c.d), tekst = norm([...(c.r || []), ...[].concat(c.pr || []), c.past || ''].join(' '));
      let tocke = 0, vsi = true;
      for (const d of deli) {
        let t = 0;
        if (naslov === d) t += 50; if (naslov.startsWith(d)) t += 20; if (naslov.includes(d)) t += 12;
        if (akaSeznam.includes(d)) t += 40; if (aka.includes(d)) t += 10; if (def.includes(d)) t += 5; if (tekst.includes(d)) t += 2;
        if (!t) vsi = false; tocke += t;
      }
      if (vsi && tocke) rez.push({ c, tocke });
    }
    return rez.sort((a, b) => b.tocke - a.tocke || collator.compare(a.c.t, b.c.t));
  }
  function poudari(besedilo, q) {
    const deli = norm(q).split(/\s+/).filter(x => x.length > 1);
    if (!deli.length) return fmt(besedilo);
    const izvirnik = String(besedilo), n = norm(izvirnik);
    const oznake = new Array(izvirnik.length).fill(false);
    for (const d of deli) { let i = n.indexOf(d); while (i > -1) { for (let k = i; k < i + d.length; k++) oznake[k] = true; i = n.indexOf(d, i + d.length); } }
    let out = '', v = false;
    for (let i = 0; i < izvirnik.length; i++) { if (oznake[i] && !v) { out += '<mark>'; v = true; } if (!oznake[i] && v) { out += '</mark>'; v = false; } out += esc(izvirnik[i]); }
    return out + (v ? '</mark>' : '');
  }
  function iskanje(q) {
    const rez = isci(q);
    return {
      naslov: q ? `Iskanje: ${q}` : 'Iskanje', nav: 'iskanje',
      html: `<div class="uvod"><h1 tabindex="-1">Iskanje po atlasu</h1></div>
      <form class="iskalnik" role="search" data-iskalnik style="max-width:40rem"><label for="iskanje-polje">Iskalni izraz</label><div class="iskalnik-vrsta"><input type="search" id="iskanje-polje" name="q" value="${esc(q)}" autocomplete="off"><button class="gumb" type="submit">Išči</button></div><p class="stanje-kviza" style="margin-top:.4rem">Iskanje upošteva imena, kratice, opise in razlage. Šumniki niso obvezni.</p></form>
      <p id="iskanje-stanje" role="status">${q ? (rez.length ? `Najdenih pojmov: ${rez.length}.` : `Za »${esc(q)}« ni zadetkov. Poskusite s krajšim izrazom ali kratico, npr. WCAG, TTS ali CC.`) : 'Vpišite izraz in izberite Išči.'}</p>
      <ul class="zadetki">${rez.slice(0, 60).map(r => `<li><a href="${povPojem(r.c)}">${poudari(r.c.t, q)}</a> <span class="drugo-poglavje">${esc(r.c.pogl.oznaka)} · ${esc(r.c.skup.naslov)}</span><p>${poudari(r.c.d, q)}</p></li>`).join('')}</ul>`,
      po: () => { const p = $('#iskanje-polje'); if (p && !q) setTimeout(() => p.focus(), 0); }
    };
  }

  /* ---------- Učni primeri ---------- */
  function liki() {
    const P = A.primeri || [];
    const skupine = [...new Set(P.map(x => x.skupina))];
    return {
      naslov: 'Učni primeri', nav: 'liki',
      html: `<div class="uvod"><h1 tabindex="-1">Izmišljeni učni primeri</h1><p>Predavanja in vaje uporabljajo izmišljene učence, ob katerih isti problem pogledamo z več strani. Isto ime se lahko v različnih gradivih nanaša na drugačen opis; zato je pri vsakem primeru navedeno, kje nastopa. Opisi niso pravila za skupine učencev z enako oviranostjo.</p></div>
      ${skupine.map(sk => `<section><h2>${esc(sk)}</h2><ul class="liki">${P.filter(x => x.skupina === sk).map(x => `<li><div class="lik"><h3>${esc(x.ime)}</h3><p class="kje">${esc(x.kje)}</p><p>${fmt(x.opis)}</p>${x.pojmi && x.pojmi.length ? `<ul class="zetoni" aria-label="Povezani pojmi">${x.pojmi.map(id => poId.get(id)).filter(Boolean).map(c => `<li>${zeton(c, { pogl: true })}</li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul></section>`).join('')}`
    };
  }

  function oAtlasu() {
    return {
      naslov: 'O atlasu', nav: 'o-atlasu',
      html: `<div class="besedilo">${(A.oAtlasu || '<h1 tabindex="-1">O atlasu</h1>')}
      <h2>Predavanja in razširjena gradiva</h2>
      <div class="tabela-ovoj"><table><caption>Predavanja, zajeta v atlasu</caption><thead><tr><th scope="col">Oznaka</th><th scope="col">Predavanje</th><th scope="col">Pojmi</th><th scope="col">Celotno gradivo</th></tr></thead><tbody>
      ${poglavja.map(p => `<tr><th scope="row">${esc(p.oznaka)}</th><td><a href="${povPoglavje(p)}">${esc(p.naslov)}</a></td><td>${p.pojmi.length}</td><td>${(p.gradiva || (p.vodic ? [p.vodic] : [])).map(g => `<a href="${esc(g.datoteka)}">${esc(g.naslov)}</a>`).join('<br>')}</td></tr>`).join('')}
      </tbody></table></div>
      <h2>Vaš napredek</h2><p>Pregledanih pojmov: ${ogledani.size} od ${zaporedje.length}. ${shrambaDeluje ? 'Seznam je shranjen samo v tem brskalniku.' : 'Brskalnik ne dovoljuje lokalnega shranjevanja, zato napredek velja do zaprtja strani.'}</p>
      <div class="vrsta-gumbov"><button type="button" class="gumb drugotni" data-ponastavi>Ponastavi napredek</button></div></div>`,
      po: () => { $('[data-ponastavi]')?.addEventListener('click', () => $('#ponastavi-napredek').click()); }
    };
  }

  function ni() {
    return { naslov: 'Strani ni', nav: '', html: `<div class="uvod"><h1 tabindex="-1">Strani ni mogoče najti</h1><p>Povezava je morda zastarela. Pojem poiščite na <a href="#/">zemljevidu</a>, v <a href="#/kazalo">kazalu</a> ali z <a href="#/iskanje">iskanjem</a>.</p></div>` };
  }

  /* ---------- Usmerjanje ---------- */
  let prejsnjaPot = null;
  function razcleni() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [pot, poizvedba] = h.split('?');
    const deli = pot.split('/').filter(Boolean);
    const q = new URLSearchParams(poizvedba || '').get('q') || '';
    return { deli, q, kljuc: h };
  }
  function izrisi(moz = {}) {
    const { deli, q, kljuc } = razcleni();
    let v;
    switch (deli[0] || '') {
      case '': v = zemljevid(); break;
      case 'poglavje': v = poglavje(deli[1]); break;
      case 'pojem': v = pojem(deli[1]); break;
      case 'poti': v = poti(); break;
      case 'pot': v = pot(deli[1]); break;
      case 'kviz': v = kvizPrikaz(deli[1]); break;
      case 'kazalo': v = kazalo(); break;
      case 'iskanje': v = iskanje(q); break;
      case 'liki': v = liki(); break;
      case 'o-atlasu': v = oAtlasu(); break;
      default: v = ni();
    }
    const main = $('#vsebina');
    main.innerHTML = v.html;
    document.title = `${v.naslov} – atlasIKT za OPP`;
    $$('[data-nav]').forEach(a => { if (a.dataset.nav === v.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('[data-iskalnik]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const val = f.q.value.trim(); const cilj = '#/iskanje?q=' + encodeURIComponent(val); if (location.hash === cilj) izrisi(); else location.hash = cilj; }));
    if (v.po) v.po();
    meni.classList.remove('odprt'); meniGumb.setAttribute('aria-expanded', 'false');
    // Sidro skupine v poglavju (#/poglavje/p06/E)
    if (deli[0] === 'poglavje' && deli[2]) { const t = document.getElementById(`sk-${deli[1]}-${deli[2]}`); if (t) { t.setAttribute('tabindex', '-1'); t.scrollIntoView(); t.focus(); prejsnjaPot = kljuc; return; } }
    if (moz.fokus) { const f = $(moz.fokus); if (f) { f.setAttribute('tabindex', '-1'); f.focus(); } }
    else if (prejsnjaPot !== null && prejsnjaPot !== kljuc) { window.scrollTo(0, 0); const h1 = $('h1', main); if (h1) h1.focus(); }
    if (!moz.brezNaslova && prejsnjaPot !== null && prejsnjaPot !== kljuc) napovej(v.naslov);
    prejsnjaPot = kljuc;
  }
  window.addEventListener('hashchange', () => izrisi());
  // Povezave na skupine: #/poglavje/p06/E vodijo na isti prikaz.
  izrisi();
  window.ATLAS_API = { poId, zaporedje, poglavja, isci };
})();
