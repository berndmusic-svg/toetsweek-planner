(() => {
  "use strict";

  const KEY = "toetsweek2-state-v1";
  const DAYS = ["zo", "ma", "di", "wo", "do", "vr", "za"];
  const DAYS_LONG = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
  const MONTHS = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

  /* ---------- state ---------- */
  const empty = () => ({ done: {}, moved: {}, custom: [], hidden: {}, exams: {}, ls: {}, notes: {} });
  let S = load();
  let showAll = false; // planning: alleen de komende dagen, of alles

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
  const dayName = (s) => {
    const n = diffDays(today(), s);
    if (n === 0) return "Vandaag";
    if (n === 1) return "Morgen";
    return fmtLong(s).replace(/^./, (c) => c.toUpperCase());
  };

  /* ---------- data ---------- */
  const ALL_VAKKEN = [...VAKKEN, ALGEMEEN];
  const vak = (id) => ALL_VAKKEN.find((v) => v.id === id) || ALGEMEEN;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Toetsmoment: zelf ingevuld gaat voor, anders het rooster uit data.js.
  function exam(v) {
    const own = S.exams[v.id];
    if (own && own.d) return own;
    return v.dag ? { d: v.dag, tijd: v.tijd || "" } : null;
  }

  function tasks() {
    const base = TAKEN.filter((t) => !S.hidden[t.id]).map((t) => ({ ...t, d: S.moved[t.id] || t.d, orig: t.d, kind: "plan" }));
    const own = S.custom.map((t) => ({ ...t, d: S.moved[t.id] || t.d, kind: "eigen" }));
    const auto = [];
    for (const v of VAKKEN) {
      const ex = exam(v);
      if (!ex) continue;
      const id = `auto-${v.id}`;
      if (S.hidden[id]) continue;
      auto.push({ id, d: S.moved[id] || addDays(ex.d, -1), orig: addDays(ex.d, -1), vak: v.id, t: `Laatste herhaling ${v.naam}`, info: "Loop alles van dit vak nog één keer door.", waar: `Toets morgen${ex.tijd ? " om " + ex.tijd : ""}: ${v.toets}`, min: v.herhaal || 30, kind: "auto" });
    }
    return [...base, ...own, ...auto].sort((a, b) => a.d.localeCompare(b.d));
  }

  const examsOn = (d) => VAKKEN.filter((v) => exam(v)?.d === d);
  const vakOrder = () => [...VAKKEN].sort((a, b) => {
    const ea = exam(a), eb = exam(b);
    if (!ea && !eb) return 0; if (!ea) return 1; if (!eb) return -1;
    return (ea.d + ea.tijd).localeCompare(eb.d + eb.tijd);
  });

  /* ---------- ui helpers ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const view = $("#view");
  let tab = "vakken";

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  // Eén taak: vinkje, titel, waar het staat, minuten. De rest zit achter de drie puntjes.
  function taskHTML(t, opts = {}) {
    const v = vak(t.vak);
    const done = !!S.done[t.id];
    const meta = [];
    if (opts.showVak) meta.push(esc(v.naam));
    if (opts.showDate) meta.push(esc(t.d === today() ? "vandaag" : fmt(t.d)));
    if (t.min) meta.push(`${t.min} min`);
    return `<div class="task ${done ? "done" : ""}" style="--vk:${v.kleur}" data-id="${esc(t.id)}">
      <button class="check" data-act="toggle" aria-label="${done ? "Niet af" : "Afvinken"}: ${esc(t.t)}">${done ? "&#10003;" : ""}</button>
      <div class="t-body">
        <div class="t-title">${esc(t.t)}</div>
        ${t.waar && !done ? `<div class="t-waar">${esc(t.waar)}</div>` : ""}
        ${meta.length ? `<div class="t-meta">${meta.join(" &middot; ")}</div>` : ""}
      </div>
      <button class="more" data-act="more" aria-label="Meer over ${esc(t.t)}">&#8942;</button>
    </div>`;
  }

  function examHTML(v) {
    const ex = exam(v);
    return `<div class="exam" style="--vk:${v.kleur}"><b>Toets ${esc(v.naam)}</b><span>${ex.tijd ? esc(ex.tijd) : ""}</span></div>`;
  }

  /* ---------- Vakken ---------- */
  function vakProgress(id) {
    const vt = tasks().filter((t) => t.vak === id);
    const done = vt.filter((t) => S.done[t.id]).length;
    return { open: vt.length - done, done, pct: vt.length ? Math.round((done / vt.length) * 100) : 0 };
  }

  function vakCard(v, isAlg) {
    const p = vakProgress(v.id);
    const ex = isAlg ? null : exam(v);
    const vt = tasks().filter((t) => t.vak === v.id);
    const open = vt.filter((t) => !S.done[t.id]);
    const done = vt.filter((t) => S.done[t.id]);
    const sub = isAlg ? "Spullen en praktische dingen" : (ex ? `Toets ${fmt(ex.d)}${ex.tijd ? " om " + ex.tijd : ""}` : v.toets);
    let h = `<details class="vak-card" style="--vk:${v.kleur}" data-vak="${v.id}" data-key="v-${v.id}">
      <summary>
        <div class="vk-text"><div class="name">${esc(v.naam)}</div><div class="sub">${esc(sub)}</div></div>
        <div class="vk-right">${p.open ? `<span class="count">${p.open}</span>` : `<span class="count ok">&#10003;</span>`}</div>
        <div class="vk-bar"><i style="width:${p.pct}%"></i></div>
      </summary>
      <div class="vk-body">`;
    if (!isAlg) h += `<div class="toets-line">${esc(v.toets)}</div>`;
    h += open.length ? open.map((t) => taskHTML(t, { showDate: true })).join("") : `<div class="empty">Alles af voor dit vak.</div>`;
    if (done.length) h += `<details class="sub-list" data-key="d-${v.id}"><summary>Klaar (${done.length})</summary>${done.map((t) => taskHTML(t, { showDate: true })).join("")}</details>`;
    if (!isAlg) h += moreHTML(v, ex);
    h += `</div></details>`;
    return h;
  }

  function moreHTML(v, ex) {
    return `<details class="sub-list" data-key="m-${v.id}"><summary>Meer over ${esc(v.naam.toLowerCase())}</summary>
      <div class="more-body">
        <div class="lbl">Leerstof</div>
        ${v.leerstof.map((l) => {
          const planned = S.custom.filter((c) => c.ls === l.id);
          return `<div class="ls ${S.ls[l.id] ? "ok" : ""}">
            <input type="checkbox" id="ls-${l.id}" data-act="ls" data-id="${l.id}" ${S.ls[l.id] ? "checked" : ""}>
            <label for="ls-${l.id}">${esc(l.t)}${l.waar ? `<span class="ls-waar">${esc(l.waar)}${planned.length ? " &middot; gepland " + esc(fmt(planned[planned.length - 1].d)) : ""}</span>` : ""}</label>
            <button class="plan-btn" data-act="plan-ls" data-id="${l.id}" data-v="${v.id}" aria-label="${esc(l.t)} inplannen">Plan</button></div>`;
        }).join("")}
        ${v.tips?.length ? `<div class="lbl">Tip</div>${v.tips.map((t) => `<p class="tip">${esc(t)}</p>`).join("")}` : ""}
        <div class="lbl">Toetsmoment</div>
        <div class="row">
          <input class="inp" type="date" aria-label="Toetsdatum" data-act="exam-d" data-v="${v.id}" value="${esc(ex?.d || "")}" min="${TOETSWEEK.start}" max="${TOETSWEEK.eind}">
          <input class="inp" type="time" aria-label="Tijd" data-act="exam-t" data-v="${v.id}" value="${esc(ex?.tijd || "")}">
        </div>
        <div class="lbl">Notities</div>
        <textarea class="inp" data-act="note" data-v="${v.id}" aria-label="Notities" placeholder="Wat de docent nog zei">${esc(S.notes[v.id] || "")}</textarea>
        <button class="btn add-vak" data-act="add-vak" data-v="${v.id}">+ Eigen taak</button>
        <p class="src">Bron: ${esc(v.bron)}</p>
      </div></details>`;
  }

  function renderVakken() {
    let h = vakOrder().map((v) => vakCard(v, false)).join("");
    if (tasks().some((t) => t.vak === "alg")) h += vakCard(ALGEMEEN, true);
    view.innerHTML = h;
  }

  /* ---------- Planning ---------- */
  function renderPlanning() {
    const td = today();
    const list = tasks();
    let h = "";

    const late = list.filter((t) => t.d < td && !S.done[t.id]);
    if (late.length) {
      h += `<details class="sub-list late-list" data-key="late"><summary>Nog open van eerder (${late.length})</summary>${late.map((t) => taskHTML(t, { showVak: true, showDate: true })).join("")}</details>`;
    }

    const examDays = VAKKEN.map((v) => exam(v)?.d).filter(Boolean);
    let days = [...new Set([...list.map((t) => t.d), ...examDays])].filter((d) => d >= td).sort();
    const total = days.length;
    if (!showAll) days = days.filter((d) => diffDays(td, d) < 7);

    if (!days.length) h += `<div class="empty">Deze week staat er niets meer. Lekker.</div>`;
    for (const d of days) {
      const dayTasks = list.filter((t) => t.d === d);
      const mins = dayTasks.filter((t) => !S.done[t.id]).reduce((a, t) => a + (t.min || 0), 0);
      h += `<div class="day-head ${d === td ? "today" : ""}"><b>${esc(dayName(d))}</b><span>${mins ? mins + " min" : dayTasks.length ? "klaar" : ""}</span></div>`;
      h += examsOn(d).map(examHTML).join("");
      h += dayTasks.map((t) => taskHTML(t, { showVak: true })).join("");
    }
    if (total > days.length || showAll) {
      h += `<button class="btn ghost show-all" data-act="show-all">${showAll ? "Alleen deze week" : "Laat alles zien"}</button>`;
    }
    view.innerHTML = h;
  }

  /* ---------- Voortgang ---------- */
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
    const pct = all.length ? Math.round((done.length / all.length) * 100) : 0;
    const mins = done.reduce((a, t) => a + (t.min || 0), 0);

    view.innerHTML = `<section class="card big-progress">
        <div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div><b>${done.length} van ${all.length}</b><div class="sub">taken af</div></div>
      </section>
      <div class="stats">
        <div class="card stat"><b>${(Math.round(mins / 6) / 10).toLocaleString("nl-NL")}</b><span>uur geleerd</span></div>
        <div class="card stat"><b>${streak()}</b><span>dagen op rij</span></div>
      </div>
      <section class="card">
      ${vakOrder().map((v) => { const p = vakProgress(v.id); return `<div class="vrow" style="--vk:${v.kleur}"><span class="k">${esc(v.naam)}</span><div class="bar"><i style="width:${p.pct}%"></i></div></div>`; }).join("")}
      </section>
      <details class="sub-list" data-key="backup"><summary>Back-up</summary>
        <p class="sub">Je vinkjes staan alleen op deze telefoon.</p>
        <div class="row">
          <button class="btn" data-act="export">Back-up kopiëren</button>
          <button class="btn" data-act="import">Terugzetten</button>
        </div>
        <button class="btn ghost danger" data-act="reset" style="margin-top:8px;width:100%">Alles wissen</button>
      </details>`;
  }

  function renderCountdown() {
    const td = today();
    const c = $("#countdown");
    if (td < TOETSWEEK.start) {
      const n = diffDays(td, TOETSWEEK.start);
      c.innerHTML = `<b>${n}</b><small>${n === 1 ? "dag" : "dagen"}</small>`;
    } else if (td <= TOETSWEEK.eind) {
      c.innerHTML = `<b>Nu</b><small>toetsweek</small>`;
    } else {
      c.innerHTML = `<b>Klaar</b><small>&nbsp;</small>`;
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
      <div class="sub">${esc(v.naam)} &middot; ${esc(fmtLong(t.d))}${t.min ? " &middot; " + t.min + " min" : ""}</div>
      ${t.waar ? `<div class="t-waar" style="--vk:${v.kleur}">${esc(t.waar)}</div>` : ""}
      ${t.info ? `<p class="sheet-info">${esc(t.info)}</p>` : ""}
      <div class="row" style="margin-top:14px">
        <button class="btn" value="today">Naar vandaag</button>
        <button class="btn" value="tomorrow">Volgende leerdag</button>
      </div>
      <details class="sub-list"><summary>Andere dag kiezen</summary>
        <div class="row"><input class="inp" type="date" name="d" value="${t.d}" aria-label="Nieuwe datum"><button class="btn primary" value="move">Verplaats</button></div>
      </details>
      <div class="row" style="margin-top:8px">
        ${moved ? `<button class="btn ghost" value="reset">Terug naar ${esc(fmt(t.orig || t.d))}</button>` : ""}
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
    const def = defVak || (tab === "vakken" ? ($("details.vak-card[open]")?.dataset.vak || "alg") : "alg");
    const td = today();
    openSheet(`
      <h3>Eigen taak</h3>
      <div class="field"><label for="nt">Wat ga je doen?</label><input id="nt" name="t" required maxlength="120" placeholder="Bijvoorbeeld: woordjes overhoren"></div>
      <div class="row">
        <div class="field" style="flex:2"><label for="nv">Vak</label><select id="nv" name="vak">${vakOptions(def)}</select></div>
        <div class="field" style="flex:1"><label for="nm">Minuten</label><input id="nm" name="min" type="number" min="5" max="240" step="5" value="20"></div>
      </div>
      <div class="field"><label for="nd">Wanneer?</label><input id="nd" name="d" type="date" required value="${td}"></div>
      <div class="field"><label for="nw">Waar vind je het? (mag leeg)</label><input id="nw" name="waar" maxlength="160" placeholder="Bijvoorbeeld: Duitsboek blz. 90"></div>
      <div class="row"><button class="btn ghost" value="cancel" formnovalidate>Annuleren</button><button class="btn primary" value="add">Toevoegen</button></div>`,
      (act, fd) => {
        if (act !== "add") return;
        const t = String(fd.get("t") || "").trim();
        if (!t) return false;
        S.custom.push({ id: "c" + Date.now().toString(36), t, vak: fd.get("vak"), d: fd.get("d"), min: Number(fd.get("min")) || 0, info: "", waar: String(fd.get("waar") || "").trim() });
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
      <div class="sub">${esc(v.naam)}</div>
      <div class="field"><label for="pt">Wat ga je doen?</label><input id="pt" name="t" required maxlength="120" value="${esc(l.t)}"></div>
      <div class="row">
        <div class="field" style="flex:2"><label for="pd">Wanneer?</label><input id="pd" name="d" type="date" required value="${def}"></div>
        <div class="field" style="flex:1"><label for="pm">Minuten</label><input id="pm" name="min" type="number" min="5" max="240" step="5" value="20"></div>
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
      <p class="sub">Kopieer deze tekst en bewaar hem, bijvoorbeeld in een notitie.</p>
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
      <p class="sub">Plak de back-uptekst. Wat nu op deze telefoon staat, wordt vervangen.</p>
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
    showAll = false;
    document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("active", x === b));
    window.scrollTo(0, 0);
    render();
    view.focus({ preventScroll: true });
  });

  $("#fab").addEventListener("click", () => addSheet());

  // Maar één vak tegelijk open: dat houdt het scherm rustig.
  view.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.classList || !d.classList.contains("vak-card") || !d.open) return;
    view.querySelectorAll("details.vak-card[open]").forEach((x) => { if (x !== d) x.open = false; });
    requestAnimationFrame(() => d.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }, true);

  view.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    const id = el.closest(".task")?.dataset.id;
    if (act === "toggle" && id) {
      if (S.done[id]) delete S.done[id]; else S.done[id] = today();
      save();
      const y = window.scrollY; render(); window.scrollTo(0, y);
      if (S.done[id]) toast("Goed bezig");
    } else if (act === "more" && id) taskSheet(id);
    else if (act === "show-all") { showAll = !showAll; render(); }
    else if (act === "add-vak") addSheet(el.dataset.v);
    else if (act === "plan-ls") planSheet(el.dataset.id, el.dataset.v);
    else if (act === "export") exportSheet();
    else if (act === "import") importSheet();
    else if (act === "reset") {
      if (confirm("Weet je het zeker? Al je vinkjes, notities en eigen taken op deze telefoon worden gewist.")) {
        S = empty(); save(); render(); toast("Alles gewist");
      }
    }
  });

  view.addEventListener("change", (e) => {
    const el = e.target;
    const act = el.dataset.act;
    if (act === "ls") {
      if (el.checked) S.ls[el.dataset.id] = true; else delete S.ls[el.dataset.id];
      el.closest(".ls").classList.toggle("ok", el.checked);
      save();
    } else if (act === "exam-d" || act === "exam-t") {
      const v = el.dataset.v;
      const cur = exam(VAKKEN.find((x) => x.id === v)) || {};
      const ex = { d: cur.d || "", tijd: cur.tijd || "" };
      if (act === "exam-d") ex.d = el.value; else ex.tijd = el.value;
      S.exams[v] = ex;
      save(); render();
      if (act === "exam-d" && ex.d) toast(`Herhaling op ${fmt(addDays(ex.d, -1))}`);
    }
  });

  view.addEventListener("input", (e) => {
    const el = e.target;
    if (el.dataset.act === "note") { S.notes[el.dataset.v] = el.value; clearTimeout(view._n); view._n = setTimeout(save, 300); }
  });

  // Opnieuw tekenen als de app op een nieuwe dag weer naar voren komt.
  let lastDay = today();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && today() !== lastDay) { lastDay = today(); render(); }
  });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  render();
})();
