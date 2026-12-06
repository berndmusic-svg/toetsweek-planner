(() => {
  "use strict";

  const KEY = "toetsweek2-state-v1";
  const DAYS = ["zo", "ma", "di", "wo", "do", "vr", "za"];
  const DAYS_LONG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const MONTHS = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

  /* ---------- state ---------- */
  const empty = () => ({ done: {}, moved: {}, custom: [], hidden: {}, exams: {}, ls: {}, notes: {}, filter: "alle", hideDone: false });
  let S = load();

  function load() {
    try { return Object.assign(empty(), JSON.parse(localStorage.getItem(KEY)) || {}); }
    catch { return empty(); }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

  /* ---------- dates ---------- */
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  // Donderdag en zaterdag zijn geen leerdagen (tot de toetsweek): schuif door naar de eerstvolgende leerdag.
  const leerdag = (s) => { const vrij = TOETSWEEK.vrijeDagen || []; let d = s; while (d < TOETSWEEK.start && vrij.includes(parse(d).getDay())) d = addDays(d, 1); return d; };
  const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 86400000);
  const override = new URLSearchParams(location.search).get("vandaag");
  const today = () => (override && /^\d{4}-\d{2}-\d{2}$/.test(override) ? override : iso(new Date()));
  const fmt = (s) => { const d = parse(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  const fmtLong = (s) => { const d = parse(s); return `${DAYS_LONG[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`; };
  function isoWeek(s) {
    const d = parse(s); d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
    const w1 = new Date(d.getFullYear(), 0, 4);
    return 1 + Math.round(((d - w1) / 86400000 - 3 + ((w1.getDay() + 6) % 7)) / 7);
  }
  const relDay = (s) => {
    const n = diffDays(today(), s);
    if (n === 0) return "vandaag";
    if (n === 1) return "morgen";
    if (n === -1) return "gisteren";
    return n > 0 ? `over ${n} dagen` : `${-n} dagen geleden`;
  };

  /* ---------- data ---------- */
  const ALL_VAKKEN = [...VAKKEN, ALGEMEEN];
  const vak = (id) => ALL_VAKKEN.find((v) => v.id === id) || ALGEMEEN;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function tasks() {
    const base = TAKEN.filter((t) => !S.hidden[t.id]).map((t) => ({ ...t, d: S.moved[t.id] || t.d, orig: t.d, kind: "plan" }));
    const own = S.custom.map((t) => ({ ...t, d: S.moved[t.id] || t.d, kind: "eigen" }));
    const auto = [];
    for (const v of VAKKEN) {
      const ex = S.exams[v.id];
      if (!ex || !ex.d) continue;
      const id = `auto-${v.id}`;
      if (S.hidden[id]) continue;
      auto.push({ id, d: S.moved[id] || addDays(ex.d, -1), vak: v.id, t: `Laatste herhaling ${v.naam}`, info: `Toets ${fmtLong(ex.d)}${ex.tijd ? " om " + ex.tijd : ""}. Loop alles bij Vakken nog een keer door.`, min: 45, kind: "auto" });
    }
    return [...base, ...own, ...auto].sort((a, b) => a.d.localeCompare(b.d) || (b.deadline ? 1 : 0) - (a.deadline ? 1 : 0));
  }

  const examsOn = (d) => VAKKEN.filter((v) => S.exams[v.id] && S.exams[v.id].d === d);

  /* ---------- ui helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const view = $("#view");
  let tab = "vakken";

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function taskHTML(t, opts = {}) {
    const v = vak(t.vak);
    const done = !!S.done[t.id];
    const late = !done && t.d < today();
    return `<div class="task ${done ? "done" : ""}" style="--vk:${v.kleur}" data-id="${esc(t.id)}">
      <button class="check" data-act="toggle" aria-label="${done ? "Niet af" : "Afvinken"}: ${esc(t.t)}">${done ? "&#10003;" : ""}</button>
      <div class="t-body">
        <div class="t-title">${esc(t.t)}</div>
        <div class="t-meta">
          <span class="chip vak">${esc(v.kort)}</span>
          ${t.min ? `<span class="chip">${t.min} min</span>` : ""}
          ${t.deadline ? `<span class="chip deadline">deadline</span>` : ""}
          ${late ? `<span class="chip late">${esc(fmt(t.d))}</span>` : ""}
          ${opts.showDate && !late ? `<span class="chip">${esc(fmt(t.d))}</span>` : ""}
          ${t.kind === "eigen" ? `<span class="chip">eigen taak</span>` : ""}
        </div>
        ${t.waar ? `<div class="t-waar"><b>Waar:</b> ${esc(t.waar)}</div>` : ""}
        ${t.info ? `<div class="t-info">${esc(t.info)}</div>` : ""}
      </div>
      <button class="more" data-act="more" aria-label="Opties voor ${esc(t.t)}">&#8942;</button>
    </div>`;
  }

  function examHTML(v, ex) {
    return `<div class="task" style="--vk:${v.kleur}">
      <div class="check" style="background:${v.kleur}" aria-hidden="true">&#9998;</div>
      <div class="t-body"><div class="t-title">Toets ${esc(v.naam)}</div>
      <div class="t-meta"><span class="chip vak">${esc(v.kort)}</span>${ex.tijd ? `<span class="chip">${esc(ex.tijd)}</span>` : ""}</div>
      <div class="t-info">${esc(v.toets)}</div></div><span></span></div>`;
  }

  /* ---------- views ---------- */
  function renderPlanning() {
    const td = today();
    let list = tasks();
    if (S.filter !== "alle") list = list.filter((t) => t.vak === S.filter);
    if (S.hideDone) list = list.filter((t) => !S.done[t.id]);

    const chips = [{ id: "alle", kort: "Alle", kleur: "#7c9cff" }, ...ALL_VAKKEN]
      .map((v) => `<button class="chip ${S.filter === v.id ? "vak" : ""}" style="--vk:${v.kleur};min-height:36px;padding:6px 12px" data-act="filter" data-v="${v.id}">${esc(v.kort)}</button>`).join("");

    let h = `<div class="row" style="gap:6px;margin:6px 0 8px;overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px">${chips}</div>
      <label class="small muted" style="display:flex;gap:8px;align-items:center;margin:4px 4px 0">
        <input type="checkbox" data-act="hidedone" ${S.hideDone ? "checked" : ""} style="width:20px;height:20px"> Afgevinkte taken verbergen
      </label>`;

    // Always show exam days in the planning, too.
    const days = [...new Set([...list.map((t) => t.d), ...VAKKEN.filter((v) => S.exams[v.id]?.d && (S.filter === "alle" || S.filter === v.id)).map((v) => S.exams[v.id].d)])].sort();
    let lastWeek = null;
    for (const d of days) {
      const w = isoWeek(d);
      if (w !== lastWeek) {
        lastWeek = w;
        const mon = addDays(d, -((parse(d).getDay() + 6) % 7));
        const sun = addDays(mon, 6);
        const label = sun >= TOETSWEEK.start && mon <= TOETSWEEK.eind ? "toetsweek" : (w === 52 || w === 53 ? "kerstvakantie" : "");
        h += `<div class="week-head">Week ${w}${label ? " &middot; " + label : ""}</div>`;
      }
      const dayTasks = list.filter((t) => t.d === d);
      const mins = dayTasks.filter((t) => !S.done[t.id]).reduce((a, t) => a + (t.min || 0), 0);
      h += `<div class="day-head ${d === td ? "today" : ""}" ${d === td ? 'id="today-anchor"' : ""}>
        <b>${esc(fmtLong(d))}${d === td ? " &middot; vandaag" : ""}</b><span class="muted">${mins ? mins + " min" : ""}</span></div>`;
      h += examsOn(d).filter((v) => S.filter === "alle" || S.filter === v.id).map((v) => examHTML(v, S.exams[v.id])).join("");
      h += dayTasks.map((t) => taskHTML(t)).join("");
    }
    if (!days.length) h += `<div class="empty">Geen taken in deze selectie.</div>`;
    view.innerHTML = h;
    const a = $("#today-anchor");
    if (a) requestAnimationFrame(() => a.scrollIntoView({ block: "start" }));
  }

  function vakProgress(v) {
    const ls = v.leerstof.length ? v.leerstof.filter((l) => S.ls[l.id]).length / v.leerstof.length : 0;
    const vt = tasks().filter((t) => t.vak === v.id);
    const tk = vt.length ? vt.filter((t) => S.done[t.id]).length / vt.length : 0;
    return { ls, tk, combined: Math.round(((ls + tk) / 2) * 100) };
  }

  function vakTasksHTML(vakId) {
    const vt = tasks().filter((t) => t.vak === vakId);
    const open = vt.filter((t) => !S.done[t.id]);
    const done = vt.filter((t) => S.done[t.id]);
    let h = `<div class="sec-h"><b>Te doen</b><span class="muted small">${open.length} open &middot; ${done.length} af</span></div>`;
    h += open.length ? open.map((t) => taskHTML(t, { showDate: true })).join("") : `<div class="empty small">Niets meer open voor dit vak.</div>`;
    if (done.length) h += `<details class="done-list" data-key="d-${vakId}"><summary>Afgerond (${done.length})</summary>${done.map((t) => taskHTML(t, { showDate: true })).join("")}</details>`;
    h += `<button class="btn add-vak" data-act="add-vak" data-v="${vakId}">+ Eigen taak toevoegen</button>`;
    return h;
  }

  function renderVakken() {
    const td = today();
    const toGo = diffDays(td, TOETSWEEK.start);
    const ordered = VAKKEN.filter((v) => S.exams[v.id]?.d).sort((a, b) => (S.exams[a.id].d + (S.exams[a.id].tijd || "")).localeCompare(S.exams[b.id].d + (S.exams[b.id].tijd || "")));
    let h = `<section class="card ${ordered.length ? "" : "notice"}">
      <b>${toGo > 0 ? `Toetsweek begint ${esc(fmtLong(TOETSWEEK.start))}` : "Toetsweek"}</b>
      ${ordered.length
        ? `<div style="margin-top:8px">${ordered.map((v) => `<div class="ls" style="--vk:${v.kleur}"><span class="chip vak">${v.kort}</span><label>${esc(fmtLong(S.exams[v.id].d))}${S.exams[v.id].tijd ? " &middot; " + esc(S.exams[v.id].tijd) : ""}</label></div>`).join("")}</div>`
        : `<p class="muted small" style="margin:6px 0 0">T/m ${esc(fmtLong(TOETSWEEK.eind))}. Het rooster per dag is nog niet bekend. Vul bij elk vak de toetsdatum in zodra je hem weet: de app plant dan zelf een laatste herhaling op de dag ervoor.</p>`}
      <p class="muted small" style="margin:8px 0 0">Klap een vak open, vink af wat je gedaan hebt en plan zelf leerstof in.</p>
    </section>`;

    for (const v of VAKKEN) {
      const p = vakProgress(v);
      const ex = S.exams[v.id] || {};
      const openN = tasks().filter((t) => t.vak === v.id && !S.done[t.id]).length;
      h += `<details class="card vak-card" style="--vk:${v.kleur}" data-vak="${v.id}" data-key="v-${v.id}">
        <summary class="vak-top">
          <div class="ring" style="--p:${p.combined};--c:${v.kleur}"><span>${p.combined}%</span></div>
          <div style="min-width:0">
            <div class="name">${esc(v.naam)}</div>
            <div class="small muted">${esc(v.toets)}</div>
            <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap">${ex.d ? `<span class="chip">toets ${esc(fmt(ex.d))}</span>` : ""}<span class="chip">${openN} te doen</span>${v.status !== "bevestigd" ? `<span class="status ${v.status}">${v.status}</span>` : ""}</div>
          </div>
          <span class="chev" aria-hidden="true">&#9654;</span>
        </summary>
        ${vakTasksHTML(v.id)}
        <div class="sec-h"><b>Leerstof: wat beheers je al?</b></div>
        ${v.leerstof.map((l) => {
          const planned = S.custom.filter((c) => c.ls === l.id);
          return `<div class="ls ${S.ls[l.id] ? "ok" : ""}">
            <input type="checkbox" id="ls-${l.id}" data-act="ls" data-id="${l.id}" ${S.ls[l.id] ? "checked" : ""}>
            <label for="ls-${l.id}">${esc(l.t)}${planned.length ? ` <span class="chip">gepland ${esc(fmt(planned[planned.length - 1].d))}</span>` : ""}${l.waar ? `<span class="ls-waar">${esc(l.waar)}</span>` : ""}</label>
            <button class="plan-btn" data-act="plan-ls" data-id="${l.id}" data-v="${v.id}" aria-label="${esc(l.t)} inplannen">Plan</button></div>`;
        }).join("")}
        <div class="row" style="margin-top:12px">
          <div class="field" style="flex:2;margin:0"><label for="ex-${v.id}">Toetsdatum</label>
            <input type="date" id="ex-${v.id}" data-act="exam-d" data-v="${v.id}" value="${esc(ex.d || "")}" min="${TOETSWEEK.start}" max="${TOETSWEEK.eind}"></div>
          <div class="field" style="flex:1;margin:0"><label for="ext-${v.id}">Tijd</label>
            <input type="time" id="ext-${v.id}" data-act="exam-t" data-v="${v.id}" value="${esc(ex.tijd || "")}"></div>
        </div>
        ${v.tips?.length ? `<ul class="tips">${v.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <div class="field"><label for="nt-${v.id}">Notities</label>
          <textarea id="nt-${v.id}" data-act="note" data-v="${v.id}" placeholder="Bijvoorbeeld: wat de docent nog zei">${esc(S.notes[v.id] || "")}</textarea></div>
        <div class="src">Bron: ${esc(v.bron)}</div>
      </details>`;
    }
    const algOpen = tasks().filter((t) => t.vak === "alg" && !S.done[t.id]).length;
    h += `<details class="card vak-card" style="--vk:${ALGEMEEN.kleur}" data-vak="alg" data-key="v-alg">
        <summary class="vak-top"><div style="min-width:0"><div class="name">Algemeen</div><div class="small muted">Rooster en toetsstof Engels navragen, laatste check</div>
        <div style="margin-top:4px"><span class="chip">${algOpen} te doen</span></div></div><span class="chev" aria-hidden="true">&#9654;</span></summary>
        ${vakTasksHTML("alg")}
      </details>`;
    h += `<p class="muted small" style="margin:14px 4px">Techniek, muziek, kunstvakken en LO: in itslearning niets gevonden voor deze toetsweek.</p>`;
    view.innerHTML = h;
  }

  function streak() {
    const days = new Set(Object.values(S.done).filter((x) => typeof x === "string"));
    let d = today();
    if (!days.has(d)) d = addDays(d, -1);
    let n = 0;
    while (days.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }

  function renderVoortgang() {
    const all = tasks();
    const done = all.filter((t) => S.done[t.id]);
    const allLs = VAKKEN.flatMap((v) => v.leerstof);
    const okLs = allLs.filter((l) => S.ls[l.id]).length;
    const pT = all.length ? Math.round((done.length / all.length) * 100) : 0;
    const pL = allLs.length ? Math.round((okLs / allLs.length) * 100) : 0;
    const mins = done.reduce((a, t) => a + (t.min || 0), 0);
    const toGo = Math.max(0, diffDays(today(), TOETSWEEK.start));

    let h = `<section class="card" style="display:flex;gap:16px;align-items:center;justify-content:space-around">
        <div style="text-align:center"><div class="ring" style="--p:${pT};width:88px;height:88px"><span style="width:70px;height:70px;font-size:18px">${pT}%</span></div><div class="small muted" style="margin-top:6px">taken af</div></div>
        <div style="text-align:center"><div class="ring" style="--p:${pL};--c:#34d399;width:88px;height:88px"><span style="width:70px;height:70px;font-size:18px">${pL}%</span></div><div class="small muted" style="margin-top:6px">leerstof beheerst</div></div>
      </section>
      <div class="stats">
        <div class="card stat"><b>${done.length}/${all.length}</b><span>taken</span></div>
        <div class="card stat"><b>${(Math.round(mins / 6) / 10).toLocaleString("nl-NL")}</b><span>uur geleerd</span></div>
        <div class="card stat"><b>${streak()}</b><span>dagen op rij</span></div>
      </div>
      <h2>Per vak</h2><section class="card">
      ${VAKKEN.map((v) => { const p = vakProgress(v); return `<div class="vrow" style="--vk:${v.kleur}"><span class="k">${v.kort}</span><div class="bar"><i style="width:${p.combined}%"></i></div><span class="pct">${p.combined}%</span></div>`; }).join("")}
      <p class="small muted" style="margin:6px 0 0">Per vak: gemiddelde van afgevinkte taken en beheerste leerstof.</p>
      </section>
      <h2>Nog ${toGo} ${toGo === 1 ? "dag" : "dagen"} tot de toetsweek</h2>
      <section class="card">
        <b>Back-up</b>
        <p class="small muted" style="margin:4px 0 10px">Je voortgang staat alleen op dit apparaat. Maak af en toe een back-up, of zet hem over naar een ander apparaat.</p>
        <div class="row">
          <button class="btn" data-act="export">Back-up kopiëren</button>
          <button class="btn" data-act="import">Back-up terugzetten</button>
        </div>
        <div class="row" style="margin-top:8px"><button class="btn ghost danger" data-act="reset">Alles wissen</button></div>
      </section>`;
    view.innerHTML = h;
  }

  function renderCountdown() {
    const td = today();
    const c = $("#countdown");
    if (td < TOETSWEEK.start) {
      const n = diffDays(td, TOETSWEEK.start);
      c.innerHTML = `<b>${n}</b><small>${n === 1 ? "dag" : "dagen"} tot toetsweek</small>`;
    } else if (td <= TOETSWEEK.eind) {
      c.innerHTML = `<b>Nu</b><small>toetsweek</small>`;
    } else {
      c.innerHTML = `<b>Klaar</b><small>toetsweek voorbij</small>`;
    }
  }

  const TITLES = { planning: "Planning", vakken: "Vakken", voortgang: "Voortgang" };
  function render() {
    renderCountdown();
    $("#title").textContent = TITLES[tab];
    const open = [...document.querySelectorAll("details[open][data-key]")].map((d) => d.dataset.key);
    ({ planning: renderPlanning, vakken: renderVakken, voortgang: renderVoortgang })[tab]();
    open.forEach((k) => { const d = document.querySelector(`details[data-key="${k}"]`); if (d) d.open = true; });
  }

  /* ---------- sheets ---------- */
  const sheet = $("#sheet");
  const sheetForm = $("#sheet-form");

  function openSheet(html, onSubmit) {
    sheetForm.innerHTML = `<div class="grabber"></div>${html}`;
    sheetForm.onsubmit = (e) => {
      const btn = e.submitter;
      if (btn && btn.value === "cancel") return;
      if (onSubmit(btn ? btn.value : "", new FormData(sheetForm)) === false) e.preventDefault();
    };
    sheet.showModal();
  }
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  function vakOptions(sel) {
    return ALL_VAKKEN.map((v) => `<option value="${v.id}" ${v.id === sel ? "selected" : ""}>${esc(v.naam)}</option>`).join("");
  }

  function taskSheet(id) {
    const t = tasks().find((x) => x.id === id);
    if (!t) return;
    const v = vak(t.vak);
    const moved = !!S.moved[id];
    openSheet(`
      <h3>${esc(t.t)}</h3>
      <div class="small muted">${esc(v.naam)} &middot; ${esc(fmtLong(t.d))}</div>
      ${t.info ? `<p class="muted">${esc(t.info)}</p>` : ""}
      <div class="row" style="margin-top:12px">
        <button class="btn" value="today">Naar vandaag</button>
        <button class="btn" value="tomorrow">Volgende leerdag</button>
      </div>
      <div class="field"><label for="mv">Verplaats naar datum</label><input type="date" id="mv" name="d" value="${t.d}"></div>
      <div class="row">
        <button class="btn primary" value="move">Verplaatsen</button>
      </div>
      <div class="row" style="margin-top:8px">
        ${moved && t.kind !== "eigen" ? `<button class="btn ghost" value="reset">Terug naar ${esc(fmt(t.orig || addDays(S.exams[t.vak]?.d || t.d, -1)))}</button>` : ""}
        <button class="btn ghost danger" value="delete">${t.kind === "eigen" ? "Verwijderen" : "Verbergen"}</button>
        <button class="btn ghost" value="cancel" formnovalidate>Sluiten</button>
      </div>`, (act, fd) => {
      if (act === "today") S.moved[id] = today();
      else if (act === "tomorrow") S.moved[id] = leerdag(addDays(t.d, 1));
      else if (act === "move") { const d = fd.get("d"); if (d) S.moved[id] = d; }
      else if (act === "reset") delete S.moved[id];
      else if (act === "delete") {
        if (t.kind === "eigen") S.custom = S.custom.filter((x) => x.id !== id);
        else S.hidden[id] = true;
        delete S.moved[id];
      }
      save(); render();
      if (act === "delete") toast(t.kind === "eigen" ? "Taak verwijderd" : "Taak verborgen");
      else if (act) toast(`Verplaatst naar ${fmt(S.moved[id] || t.orig || t.d)}`);
    });
  }

  function addSheet(defVak) {
    const def = defVak || (tab === "vakken" ? ($("details.vak-card[open]")?.dataset.vak || "alg") : (S.filter !== "alle" ? S.filter : "alg"));
    openSheet(`
      <h3>Taak toevoegen</h3>
      <div class="field"><label for="nt">Wat ga je doen?</label><input id="nt" name="t" required maxlength="120" placeholder="Bijvoorbeeld: woordjes K2 overhoren"></div>
      <div class="row">
        <div class="field" style="flex:2"><label for="nv">Vak</label><select id="nv" name="vak">${vakOptions(def)}</select></div>
        <div class="field" style="flex:1"><label for="nm">Minuten</label><input id="nm" name="min" type="number" min="5" max="240" step="5" value="30"></div>
      </div>
      <div class="field"><label for="nd">Datum</label><input id="nd" name="d" type="date" required value="${today()}"></div>
      <div class="field"><label for="nw">Waar vind je het? (mag leeg)</label><input id="nw" name="waar" maxlength="160" placeholder="Bijvoorbeeld: Duitsboek blz. 90 t/m 92"></div>
      <div class="field"><label for="ni">Toelichting (mag leeg)</label><input id="ni" name="info" maxlength="200"></div>
      <div class="row"><button class="btn ghost" value="cancel" formnovalidate>Annuleren</button><button class="btn primary" value="add">Toevoegen</button></div>`,
      (act, fd) => {
        if (act !== "add") return;
        const t = String(fd.get("t") || "").trim();
        if (!t) return false;
        S.custom.push({ id: "c" + Date.now().toString(36), t, vak: fd.get("vak"), d: fd.get("d"), min: Number(fd.get("min")) || 0, info: String(fd.get("info") || "").trim(), waar: String(fd.get("waar") || "").trim() });
        save(); render(); toast("Taak toegevoegd");
      });
  }

  function planSheet(lsId, vakId) {
    const v = vak(vakId);
    const l = v.leerstof.find((x) => x.id === lsId);
    const td = today();
    const def = td < TOETSWEEK.start ? leerdag(addDays(td, 1)) : td;
    openSheet(`
      <h3>Inplannen</h3>
      <div class="small muted">${esc(v.naam)}</div>
      <div class="field"><label for="pt">Wat ga je doen?</label><input id="pt" name="t" required maxlength="120" value="${esc("Leren: " + l.t)}"></div>
      <div class="row">
        <div class="field" style="flex:2"><label for="pd">Wanneer?</label><input id="pd" name="d" type="date" required value="${def}"></div>
        <div class="field" style="flex:1"><label for="pm">Minuten</label><input id="pm" name="min" type="number" min="5" max="240" step="5" value="30"></div>
      </div>
      <div class="row"><button class="btn ghost" value="cancel" formnovalidate>Annuleren</button><button class="btn primary" value="add">Inplannen</button></div>`,
      (act, fd) => {
        if (act !== "add") return;
        const t = String(fd.get("t") || "").trim();
        if (!t || !fd.get("d")) return false;
        S.custom.push({ id: "c" + Date.now().toString(36), t, vak: vakId, d: fd.get("d"), min: Number(fd.get("min")) || 0, info: "", waar: l.waar || "", ls: lsId });
        save(); render(); toast(`Ingepland op ${fmt(fd.get("d"))}`);
      });
  }

  function exportSheet() {
    const data = JSON.stringify(S);
    openSheet(`
      <h3>Back-up</h3>
      <p class="small muted">Kopieer deze tekst en bewaar hem, bijvoorbeeld in een notitie of stuur hem naar jezelf.</p>
      <div class="field"><textarea id="bk" readonly style="min-height:140px">${esc(data)}</textarea></div>
      <div class="row"><button class="btn ghost" value="cancel" formnovalidate>Sluiten</button><button class="btn primary" value="copy">Kopiëren</button></div>`,
      (act) => {
        if (act !== "copy") return;
        const done = () => toast("Gekopieerd");
        if (navigator.clipboard) navigator.clipboard.writeText(data).then(done, () => { $("#bk").select(); document.execCommand("copy"); done(); });
        else { $("#bk").select(); document.execCommand("copy"); done(); }
      });
  }

  function importSheet() {
    openSheet(`
      <h3>Back-up terugzetten</h3>
      <p class="small muted">Plak de back-uptekst. Je huidige voortgang op dit apparaat wordt vervangen.</p>
      <div class="field"><textarea name="bk" required style="min-height:140px"></textarea></div>
      <div class="row"><button class="btn ghost" value="cancel" formnovalidate>Annuleren</button><button class="btn primary" value="import">Terugzetten</button></div>`,
      (act, fd) => {
        if (act !== "import") return;
        try {
          const obj = JSON.parse(fd.get("bk"));
          if (typeof obj !== "object" || !obj.done) throw new Error();
          S = Object.assign(empty(), obj); save(); render(); toast("Back-up teruggezet");
        } catch { toast("Dit is geen geldige back-up"); return false; }
      });
  }

  /* ---------- events ---------- */
  document.querySelector(".tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-tab]");
    if (!b) return;
    tab = b.dataset.tab;
    document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("active", x === b));
    window.scrollTo(0, 0);
    render();
    view.focus({ preventScroll: true });
  });

  $("#fab").addEventListener("click", () => addSheet());

  view.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    const id = el.closest(".task")?.dataset.id;
    if (act === "toggle" && id) {
      if (S.done[id]) delete S.done[id]; else S.done[id] = today();
      save();
      const y = window.scrollY; render(); window.scrollTo(0, y);
      if (S.done[id] && navigator.vibrate) navigator.vibrate(15);
    } else if (act === "more" && id) taskSheet(id);
    else if (act === "filter") { S.filter = el.dataset.v; save(); render(); }
    else if (act === "add-vak") addSheet(el.dataset.v);
    else if (act === "plan-ls") planSheet(el.dataset.id, el.dataset.v);
    else if (act === "export") exportSheet();
    else if (act === "import") importSheet();
    else if (act === "reset") {
      if (confirm("Weet je het zeker? Al je vinkjes, notities en eigen taken op dit apparaat worden gewist.")) {
        S = empty(); save(); render(); toast("Alles gewist");
      }
    }
  });

  view.addEventListener("change", (e) => {
    const el = e.target;
    const act = el.dataset.act;
    if (act === "hidedone") { S.hideDone = el.checked; save(); render(); }
    else if (act === "ls") {
      if (el.checked) S.ls[el.dataset.id] = true; else delete S.ls[el.dataset.id];
      el.closest(".ls").classList.toggle("ok", el.checked);
      save(); refreshRing(el.closest("details"));
    } else if (act === "exam-d" || act === "exam-t") {
      const v = el.dataset.v;
      const ex = S.exams[v] || {};
      if (act === "exam-d") ex.d = el.value; else ex.tijd = el.value;
      if (!ex.d && !ex.tijd) delete S.exams[v]; else S.exams[v] = ex;
      save();
      const open = [...document.querySelectorAll("details[open]")].map((d) => d.dataset.vak);
      render();
      open.forEach((o) => { const d = document.querySelector(`details[data-vak="${o}"]`); if (d) d.open = true; });
      if (act === "exam-d" && ex.d) toast(`Herhaling gepland op ${fmt(addDays(ex.d, -1))}`);
    }
  });

  view.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.act === "note") { S.notes[el.dataset.v] = el.value; clearTimeout(view._n); view._n = setTimeout(save, 300); }
  });

  function refreshRing(det) {
    if (!det) return;
    const v = VAKKEN.find((x) => x.id === det.dataset.vak);
    const p = vakProgress(v);
    const r = det.querySelector(".ring");
    r.style.setProperty("--p", p.combined);
    r.querySelector("span").textContent = p.combined + "%";
  }

  // Re-render when the app comes back to the foreground on a new day.
  let lastDay = today();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && today() !== lastDay) { lastDay = today(); render(); }
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  render();
})();
