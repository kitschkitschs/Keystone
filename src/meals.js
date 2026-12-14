// ---------- meals (the owner, 2026-12-11 to 12-14) ----------
// Normal and Light (were Meals and Bites), and no calories anywhere. The day's counters are thin bars in hairline boxes:
// one segment per allotted item, a large meal one unbroken bar, an unused extra a grey dotted segment, named on the right.
// ONE Add meal sheet for every kind, from either bar: pick one or more usuals or recent entries (a latte and fruit log as
// one entry) or something new; Counts as fills in from the picks' usual sizes and stays editable. Entries are a list with a
// small photo, or an icon for the ones without. No times on entries, no meal tags. The food icons are my own drawn set.
// (stroke 1.5, round caps, 24 grid; Null's 12 picks in a logical order: dishes and cutlery, then foods)
const FOOD_IC = [["plate", "Plate", "<path d=\"M2.5 13h19c-1 2.4-3.5 3.5-6 3.5h-7c-2.5 0-5-1.1-6-3.5z\"/><path d=\"M9 17h6\"/>"], ["bowl", "Bowl", "<path d=\"M3 11h18a9 9 0 0 1-18 0z\"/><path d=\"M9 20.5h6\"/>"], ["mug", "Mug", "<path d=\"M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z\"/><path d=\"M16 10h1.5a2.5 2.5 0 0 1 0 5H16\"/>"], ["cutlery", "Fork and knife", "<path d=\"M6 3v5.5a2.5 2.5 0 0 0 5 0V3\"/><path d=\"M8.5 3v18\"/><path d=\"M18 21V3c-2 1.5-3 4-3 8.5h3\"/>"], ["spoon", "Spoon", "<path d=\"M12 3c1.9 0 3.5 2 3.5 4.5S13.9 12 12 12 8.5 10 8.5 7.5 10.1 3 12 3z\"/><path d=\"M12 12v9\"/>"], ["bag", "Paper bag", "<path d=\"M5.364 3.848C4 6 3 9.652 3 12.652V19a2 2 0 002 2h14a2 2 0 002-2v-5c0-2.334-1.816-4.668-2.622-7.002\"/><path d=\"M7 3h11.379a2 2 0 011.789 1.106l.723 1.447A1 1 0 0119.997 7h-8.525a2 2 0 01-1.789-1.106L8.79 4.105a2 2 0 10-3.579 1.789l2.261 4.522A5 5 0 018 12.652V21\"/>"], ["bread", "Bread", "<path d=\"M5 20v-9.2A4.8 4.8 0 0 1 8.5 6h7a4.8 4.8 0 0 1 3.5 4.8V20z\"/>"], ["apple", "Apple", "<path d=\"M12 7.5c-1.5-1-5.5-1.5-6.8 2.3-1.3 4 .8 9.6 3.8 10.6 1.3.4 2.2-.4 3-.4s1.7.8 3 .4c3-1 5.1-6.6 3.8-10.6C17.5 6 13.5 6.5 12 7.5z\"/><path d=\"M12 7.5c0-2 .5-3.5 2-4.5\"/>"], ["carrot", "Carrot", "<path d=\"M15 16a1 1 0 0 0-7-7q-4 4-5.987 12.385a.5.5 0 0 0 .602.602Q11 20 15 16l-3-3\"/><path d=\"M15 9q4 4 7 0-3-4-7 0 4-4 0-7-4 3 0 7\"/><path d=\"m8 15-2.58-2.58\"/>"], ["yoghurt", "Yoghurt cup", "<path d=\"M5 8h14l-1.4 11.2A2 2 0 0 1 15.6 21H8.4a2 2 0 0 1-2-1.8z\"/><path d=\"M4 8h16\"/>"], ["cake", "Cake", "<path d=\"M16 13H3\"/><path d=\"M16 17H3\"/><path d=\"m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6\"/><circle cx=\"9\" cy=\"7\" r=\"2\"/>"], ["icecream", "Ice cream", "<path d=\"M3.5 7.5c0-1 .8-1.5 2-1.5h13c1.2 0 2 .5 2 1.5v2h-17z\"/><path d=\"M5 9.5l1.2 10a1.2 1.2 0 0 0 1.2 1h9.2a1.2 1.2 0 0 0 1.2-1l1.2-10\"/>"]];
const foodIc = (k, n = 20) => { const x = FOOD_IC.find((y) => y[0] === k) || FOOD_IC[0]; return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${x[2]}</svg>`; };
const defIcon = (o) => { const c = mealCnt(o || {}); return c.treat ? 'cake' : c.meal ? 'plate' : c.snack ? 'apple' : 'plate'; };
const picOf = (o) => o ? (o.asset ? blobUrl(o.asset) : o.src || '') : '';
// a small square picture: my photo, else the entry's icon
const mealThumb = (o, n = 34) => { const src = picOf(o); return `<span class="mthumb" style="width:${n}px;height:${n}px">${src ? `<img src="${esc(src)}" alt="">` : foodIc((o && o.icon) || defIcon(o), Math.round(n * 0.62))}</span>`; };
// what an entry counts as, in words: Normal, Light, Large (two normal), Normal + light, 2 light ...
function sizeWord(c) { const m = c.meal || 0, l = c.snack || 0, t = c.treat || 0; const P = [];
  if (m === 2 && !l && !t) return 'Large';
  if (m) P.push(m === 1 ? 'normal' : m + ' normal'); if (l) P.push(l === 1 ? 'light' : l + ' light'); if (t) P.push(t === 1 ? 'snack' : t + ' snacks');
  const s = P.join(' + '); return s ? s[0].toUpperCase() + s.slice(1) : 'Not counted'; }
const nutCol = () => (M.pages && M.pages.food && M.pages.food.color) || (G(foodGroup()) || {}).color || '#6FA24A';
const ZERO = () => ({ meal: 0, snack: 0, treat: 0 });
const usuals = () => ((M.settings = M.settings || {}).usuals = M.settings.usuals || []);

// ---- the counters ----
function mealBars(d) { const r = dayCheck(d); const X = dayExtras(d); const ents = mealsOn(d).filter((p) => !p.nocount);
  const exOf = (f) => X.filter((x) => (x[f] || 0) > 0);
  // an 'either' extra sits on Light only when Light needs it, otherwise on Normal
  const needL = Math.max(0, r.c.snack - r.base.snack - r.ex.snack), needM = Math.max(0, r.c.meal - r.base.meal - r.ex.meal);
  const anyL = Math.min(Math.max(0, r.ex.any - needM), needL), anyM = r.ex.any - anyL;
  const bar = (k, label, reg, extra, xs, wide) => {
    const blocks = ents.map((p) => mealCnt(p)[k] || 0).filter(Boolean); const used = blocks.reduce((a, b) => a + b, 0), max = reg + extra;
    if (!max && !used) return '';
    let h = '', u = 0; blocks.forEach((n) => { h += `<i class="on${u + n > max ? ' ov' : ''}" style="flex:${n} ${n} 0"></i>`; u += n; });
    for (let i = u; i < max; i++) h += `<i class="${i >= reg ? 'ex' : ''}"></i>`;
    const note = extra ? '+' + extra + ' ' + (xs.length === 1 ? xs[0].name : 'extra') : '';
    return `<button class="mbar${used > max ? ' over' : ''}${wide ? ' wide' : ''}" data-a="mealadd" data-v="${d}" aria-label="${label}: ${used} of ${max}${note ? ', ' + esc(note) : ''}. Add meal"><span class="mbl"><span>${label}</span>${note ? `<small class="mono">${esc(note)}</small>` : ''}</span><span class="mbs" style="--nc:${nutCol()}">${h}</span></button>`; };
  const nm = bar('meal', 'Normal', r.base.meal, r.ex.meal + anyM, exOf('meal').concat(anyM ? exOf('any') : []));
  const lt = bar('snack', 'Light', r.base.snack, r.ex.snack + anyL, exOf('snack').concat(anyL ? exOf('any') : []));
  const tr = bar('treat', 'Snack', r.base.treat, r.ex.treat, exOf('treat'), true);
  const h = nm + lt + tr; return h ? `<div class="mbars${overOn(d) ? ' fgrey' : ''}">${h}</div>` : ''; }

// ---- the entries ----
const mealRow = (p, d) => `<button class="mrow" data-a="meal" data-ref="${p.id}" data-v="${d}">${mealThumb(p)}<span class="mrn">${esc(p.text || sizeWord(mealCnt(p)))}</span><span class="mono mrs">${p.nocount ? 'Not counted' : esc(sizeWord(mealCnt(p)))}</span></button>`;
const mealRows = (d) => mealsOn(d).length ? `<div class="mrows">${mealsOn(d).map((p) => mealRow(p, d)).join('')}</div>` : '';

// ---- Add meal ----
function recentMeals(d) { const U = new Set(usuals().map((u) => (u.name || '').toLowerCase())); const seen = new Set(); const out = [];
  for (let k = 0; k < 30 && out.length < 6; k++) mealsOn(addDays(d, -k)).slice().reverse().forEach((p) => { const n = (p.text || '').trim(); if (!n || p.nocount || out.length >= 6 || (p.parts || []).length > 1) return;
    const key = n.toLowerCase(); if (U.has(key) || seen.has(key)) return; seen.add(key); out.push({ id: 'r:' + p.id, name: n, icon: p.icon, asset: p.asset, src: p.src, cnt: mealCnt(p) }); });
  return out; }
function mealPool(s) { return usuals().map((u) => Object.assign({}, u, { id: 'u:' + u.id })).concat((s.news || []).map((x) => Object.assign({}, x, { id: 'n:' + x.id, name: x.name || 'Something new' })), recentMeals(s.d)); }
function mealRecount(s) { const P = mealPool(s); const c = ZERO(); s.picks.forEach((k) => { const o = P.find((x) => x.id === k); if (o) ['meal', 'snack', 'treat'].forEach((f) => { c[f] += (o.cnt || {})[f] || 0; }); }); s.cnt = c; }
const treatShown = (d, c) => dayCheck(d).treatMax > 0 || (c && c.treat > 0);
const cntField = (act, c, d) => `<div class="fld"><span class="mono">Counts as</span><div class="mcnt"><div class="mstep"><span>Normal</span>${stepper(act, '', 'meal', c.meal || 0)}</div><div class="mstep"><span>Light</span>${stepper(act, '', 'snack', c.snack || 0)}</div>${treatShown(d, c) ? `<div class="mstep"><span>Snack</span>${stepper(act, '', 'treat', c.treat || 0)}</div>` : ''}</div></div>`;
function addMealSheet(s) { const P = s.picks, U = usuals(); const pool = mealPool(s);
  const tile = (u) => `<button class="mtile" data-a="mpick" data-v="u:${u.id}" aria-pressed="${P.includes('u:' + u.id)}">${mealThumb(u, 30)}<span>${esc(u.name)}</span></button>`;
  const row = (o) => `<button class="arow mrec" data-a="mpick" data-v="${o.id}" aria-pressed="${P.includes(o.id)}" style="text-align:left;width:100%">${mealThumb(o, 30)}<span class="an">${esc(o.name)}</span><span class="mono mrs">${esc(sizeWord(o.cnt || ZERO()))}</span><span class="circ${P.includes(o.id) ? ' done' : ''}" style="--c:${nutCol()};width:20px;height:20px" aria-hidden="true"></span></button>`;
  let h = `<button class="mnewrow" data-a="mnew">${icon('camera', 18)}<span>Something new</span><small>· photo or icon</small></button>`;
  if (U.length) h += `<div class="fld"><span class="mono">Usual</span><div class="mtiles">${U.map(tile).join('')}</div></div>`;
  const rec = pool.filter((o) => !o.id.startsWith('u:'));
  if (rec.length) h += `<div class="fld"><span class="mono">Recent</span><div class="afind" style="margin-top:0">${rec.map(row).join('')}</div></div>`;
  if (!U.length && !rec.length) h += `<p class="note" style="margin-top:12px">Nothing here yet. Something new adds it; Keep as a usual puts it up here for one tap.</p>`;
  h += cntField('mcnt', s.cnt, s.d);
  const names = P.map((k) => (pool.find((x) => x.id === k) || {}).name).filter(Boolean);
  return h + `<div class="btns"><button class="btn dark" data-a="mlog" style="flex:1"${P.length ? '' : ' disabled'}>${P.length ? 'Log ' + esc(names.join(' + ').toLowerCase()) : 'Log'}</button></div>`; }
function newMealSheet(s) { const pic = picOf(s.pic);
  return `<div class="mnewtop"><label class="mphoto">${pic ? `<img src="${esc(pic)}" alt="">` : `${icon('camera', 22)}<span>Photo</span>`}<input type="file" accept="image/*" id="mnpic" hidden></label><input class="inp" id="mnname" placeholder="Name, if I like" value="${esc(s.name || '')}" autocomplete="off"></div>
    ${pic ? `<button class="soft" data-a="mnpicrm" style="margin-top:8px">Use an icon instead</button>` : `<div class="fld"><span class="mono">Or an icon</span><div class="micons">${FOOD_IC.map(([k, l]) => `<button data-a="mnicon" data-v="${k}" aria-pressed="${s.icon === k}" aria-label="${l}">${foodIc(k, 22)}</button>`).join('')}</div></div>`}
    ${cntField('mncnt', s.cnt, (s.back || {}).d || T0)}
    <button class="addbtn" data-a="mnkeep" aria-pressed="${!!s.keep}" style="margin-top:6px"><span class="circ ${s.keep ? 'done' : ''}" style="--c:var(--ink)"></span>Keep as a usual</button>
    <div class="btns"><button class="btn dark" data-a="mnadd" style="flex:1">Add</button></div>`; }
// the usuals, in the meal plan sheet: each with its picture, what it counts as, and a remove button
function usualsField() { const U = usuals();
  return `<div class="fld" style="margin-top:16px"><span class="mono">Usuals</span>${U.length ? `<div class="afind" style="margin-top:0">${U.map((u) => `<div class="arow mrec">${mealThumb(u, 30)}<span class="an">${esc(u.name)}</span><span class="mono mrs">${esc(sizeWord(u.cnt || ZERO()))}</span><button class="rm" data-a="usualrm" data-v="${u.id}" aria-label="Remove ${esc(u.name)}">${icon('x', 14)}</button></div>`).join('')}</div>` : '<p class="note">None yet. Something new, with Keep as a usual ticked, adds one.</p>'}</div>`; }
const openAddMeal = (d) => openSheet({ kind: 'addmeal', title: 'Add meal', d: d || T0, picks: [], cnt: ZERO(), news: [] });
function mealAction(act, a, ref, v) { const s = S.sheet;
  switch (act) {
    case 'mealadd': case 'mealnew': openAddMeal(v && /^\d{4}-/.test(v) && v <= T0 ? v : T0); return true;
    case 'mpick': { if (!s || s.kind !== 'addmeal') return true; const i = s.picks.indexOf(v); if (i >= 0) s.picks.splice(i, 1); else s.picks.push(v); mealRecount(s); renderLayer(); return true; }
    case 'mcnt': case 'mncnt': { if (!s || !s.cnt) return true; const f = a.dataset.f; s.cnt[f] = Math.max(0, Math.min(9, (s.cnt[f] || 0) + +v)); renderLayer(); return true; }
    case 'mnew': openSheet({ kind: 'mealnew2', title: 'Something new', back: s, icon: 'plate', cnt: { meal: 1, snack: 0, treat: 0 }, name: '', keep: false }); return true;
    case 'mnicon': if (s) { s.icon = v; renderLayer(); } return true;
    case 'mnpicrm': if (s) { delete s.pic; renderLayer(); } return true;
    case 'mnkeep': if (s) { s.keep = !s.keep; renderLayer(); } return true;
    case 'mnadd': { if (!s || !s.back) return true; const n = document.getElementById('mnname'); if (n) s.name = n.value; const b = s.back;
      const x = Object.assign({ id: uid('mn'), name: (s.name || '').trim(), cnt: Object.assign(ZERO(), s.cnt), keep: !!s.keep }, s.pic ? s.pic : { icon: s.icon || 'plate' });
      b.news = b.news || []; b.news.unshift(x); b.picks.push('n:' + x.id); mealRecount(b); S.sheet = b; renderLayer(); return true; }
    case 'mlog': { if (!s || s.kind !== 'addmeal' || !s.picks.length) return true; const pool = mealPool(s); const ps = s.picks.map((k) => pool.find((x) => x.id === k)).filter(Boolean);
      const names = ps.map((o) => o.name).filter(Boolean); const ph = ps.find((o) => o.asset || o.src); const d = s.d || T0;
      const p = Object.assign({ id: uid('p'), text: names.join(' + '), cnt: Object.assign(ZERO(), s.cnt), parts: names, tags: [] }, ph ? (ph.asset ? { asset: ph.asset } : { src: ph.src }) : { icon: (ps[0] || {}).icon || defIcon({ cnt: s.cnt }) });
      p.kind = mealKind(p);
      change(() => { (M.photos[d] = M.photos[d] || []).push(p);
        (s.news || []).filter((x) => x.keep).forEach((x) => { usuals().push(Object.assign({ id: uid('u'), name: x.name || 'Usual', cnt: Object.assign(ZERO(), x.cnt) }, x.asset ? { asset: x.asset } : x.src ? { src: x.src } : { icon: x.icon || 'plate' })); }); }, 'Logged ' + (p.text || sizeWord(p.cnt).toLowerCase()));
      S.sheet = null; render(); renderLayer(); return true; }
    case 'usualrm': { change(() => { M.settings.usuals = usuals().filter((u) => u.id !== v); }); renderLayer(); return true; }
    case 'pmicon': { mcapture(); const p = curMeal(); if (p) change(() => { p.icon = v; }); renderLayer(); return true; }
  }
  return false; }
document.addEventListener('input', (e) => { if (e.target && e.target.id === 'mnname' && S.sheet && S.sheet.kind === 'mealnew2') S.sheet.name = e.target.value; });
document.addEventListener('change', (e) => { if (e.target && e.target.id === 'mnpic' && e.target.files && e.target.files[0]) addPhoto(e.target.files[0], 'newmeal'); });
