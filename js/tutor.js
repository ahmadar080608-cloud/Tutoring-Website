/* Tutor dashboard (students.html when a tutor is signed in):
   add student logins, pick who you're teaching, set and check homework, private notes, login details. */
(function(){
const { S, ORDER, LEVELS, $, $$, esc, cur, topicsFor } = TH;
const CL = window.CLOUD;

function render(dashboardHTML, bindDashboard){
  const app = $("#app"), roster = CL.roster, c = cur();
  const sel = roster.find(s => s.id === c.id);
  const sp = sel && PROFILE.shared(sel.id);
  let tab = (location.hash.slice(1) || (!roster.length ? "add" : sp && PROFILE.filled(sp) ? "homework" : "about"));
  const tabs = [["about", "About"], ["homework", "Homework"], ["progress", "Progress"], ["notes", "My notes"], ["login", "Login"]];
  app.innerHTML = `<div class="wrap">
    <div class="crumbs top"><a href="index.html">Home</a> / My students</div>
    <h1>My <span class="pen-u">students</span></h1>
    <div class="tgrid">
      <aside>
        <div class="roster">${roster.map(s => `<button class="r ${sel && s.id === sel.id ? "on" : ""}" data-pick="${s.id}"><span><b>${esc(s.name)}</b><br><small>${esc(s.username || "")}</small></span><span class="muted small" data-hwcount="${s.id}"></span><span></span></button>`).join("") || `<p class="muted">No students yet.</p>`}</div>
        <p style="margin-top:14px"><button class="btn small ${tab === "add" ? "" : "ghost"}" id="addBtn">+ Add a student</button></p>
        <p class="muted small">Whoever is picked here (also in the sidebar) is who the site saves to while you teach.</p>
      </aside>
      <section id="tmain"></section>
    </div></div>`;
  const main = $("#tmain");
  $$("[data-pick]").forEach(b => b.onclick = async () => { TH.raw.set("cur", b.dataset.pick); b.disabled = true; try { await CL.pull(b.dataset.pick); } catch(e){} location.hash = tab === "add" ? "" : tab; location.reload(); });
  $("#addBtn").onclick = () => { location.hash = "add"; showAdd(); };
  if (tab === "add" || !sel){ showAdd(); return; }

  main.innerHTML = `<div class="row-between"><div><h2 class="m0">${esc(sel.name)}</h2>${sp && PROFILE.filled(sp) ? `<p class="muted small m0">${esc(PROFILE.oneLine(sp))}</p>` : ""}</div><a class="btn small" href="index.html">Teach ${esc(sel.name.split(" ")[0])} now</a></div>
    <div class="tabs-plain">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${n}</button>`).join("")}</div><div id="tpane"></div>`;
  $$("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; history.replaceState(null, "", "#" + tab); $$("[data-tab]").forEach(x => x.classList.toggle("on", x === b)); pane(); });
  const pane = () => ({ about: aboutPane, homework: hwPane, progress: progPane, notes: notesPane, login: loginPane }[tab] || hwPane)();
  function aboutPane(){ PROFILE.form($("#tpane"), sel.id, sel.name, { onSave: () => { const o = $(".roster .on small"); } }); }
  pane();

  function progPane(){ $("#tpane").innerHTML = dashboardHTML(); bindDashboard && bindDashboard(); }

  /* ----- homework ----- */
  function hwPane(){
    const p = $("#tpane");
    const courses = ORDER.flatMap(s => Object.keys(S[s].levels).map(l => [s, l]));
    const rowHTML = (i) => `<div class="hw-item-row" data-row="${i}">
      <label>Course<select class="sel" data-c>${courses.map(([s, l]) => `<option value="${s}:${l}">${S[s].name} ${LEVELS[l]}</option>`).join("")}</select></label>
      <label>Task<select class="sel" data-k>${Object.entries(HW.KINDS).map(([k, v]) => `<option value="${k}">${v.name}</option>`).join("")}</select></label>
      <label>Topic<select class="sel" data-t></select></label>
      <label>How many<input data-n type="number" min="1" max="200" value="10"></label>
      <button class="btn ghost small" data-rm type="button" aria-label="Remove this item">✕</button></div>`;
    p.innerHTML = `<form id="hwf" class="block" style="padding:18px 20px">
        <h3 style="margin-top:0">Set homework</h3>
        <div id="rows">${rowHTML(0)}</div>
        <p><button class="more" type="button" id="addRow">+ Add another task</button></p>
        <div class="form-grid"><label>Title (optional)<input name="title" maxlength="80" placeholder="e.g. Pythagoras practice"></label>
          <label>Due<input name="due" type="date"></label></div>
        <label class="pq">Note to ${esc(sel.name.split(" ")[0])} (optional)<textarea name="note" rows="2" maxlength="600" class="notes" placeholder="e.g. Show every step on the 4-mark ones."></textarea></label>
        <button class="btn">Set homework</button> <span class="form-msg" id="hwmsg"></span>
      </form>
      <div id="hwlist"><p class="muted">Loading homework…</p></div>`;
    const lastCourse = TH.raw.get("lastHwCourse", "maths:gcse");
    const wire = row => {
      const c = $("[data-c]", row), k = $("[data-k]", row), t = $("[data-t]", row), n = $("[data-n]", row);
      c.value = lastCourse;
      const fill = () => { const [s, l] = c.value.split(":"); t.innerHTML = topicsFor(s, l, "all").map(x => `<option value="${x.id}">${esc(x.t)}</option>`).join(""); };
      const kind = () => { const K = HW.KINDS[k.value]; n.disabled = !K.needN; n.parentElement.style.visibility = K.needN ? "" : "hidden"; if (K.needN && !row.dataset.touched) n.value = K.def; };
      c.onchange = fill; k.onchange = kind; n.oninput = () => row.dataset.touched = 1; fill(); kind();
      $("[data-rm]", row).onclick = () => { if ($$("[data-row]").length > 1) row.remove(); };
    };
    wire($("[data-row]"));
    let rc = 1; $("#addRow").onclick = () => { $("#rows").insertAdjacentHTML("beforeend", rowHTML(rc++)); const rows = $$("[data-row]"), nr = rows[rows.length - 1], prev = rows[rows.length - 2];
      wire(nr); $("[data-c]", nr).value = $("[data-c]", prev).value; $("[data-c]", nr).onchange(); $("[data-t]", nr).value = $("[data-t]", prev).value; };
    $("#hwf").onsubmit = async e => {
      e.preventDefault(); const f = e.target, msg = $("#hwmsg");
      const items = $$("[data-row]").map(r => { const [s, l] = $("[data-c]", r).value.split(":"); const kind = $("[data-k]", r).value;
        return { kind, s, l, t: $("[data-t]", r).value, ...(HW.KINDS[kind].needN ? { n: Math.max(1, +$("[data-n]", r).value || 1) } : {}) }; });
      const title = f.title.value.trim() || (TH.findTopic(items[0].s, items[0].l, items[0].t) || {}).t || "Homework";
      try { msg.textContent = "Saving…"; msg.className = "form-msg";
        await CL.setHomework({ student_id: sel.id, title, note: f.note.value.trim(), items, due: f.due.value || null });
        TH.raw.set("lastHwCourse", items[0].s + ":" + items[0].l);
        msg.textContent = `Set. ${sel.name.split(" ")[0]} will see it next time they open Veloce.`; msg.className = "form-msg good"; f.reset(); $$("[data-row]").slice(1).forEach(r => r.remove()); const r0 = $("[data-row]"); delete r0.dataset.touched; $("[data-c]", r0).value = items[0].s + ":" + items[0].l; $("[data-c]", r0).onchange(); $("[data-k]", r0).onchange(); loadList();
      } catch(err){ msg.textContent = err.message; msg.className = "form-msg bad"; }
    };
    const loadList = () => CL.homework(sel.id).then(list => {
      $("#hwlist").innerHTML = list.length ? `<h3>Set for ${esc(sel.name.split(" ")[0])}</h3>` + list.map(h => { const s = HW.summary(h, sel.id);
        return `<div class="hw"><div class="row-between"><h3>${esc(h.title)}</h3><span class="small ${h.status === "done" ? "badge" : "muted"}">${h.status === "done" ? "Handed in " + new Date(h.done_at).toLocaleDateString("en-GB") : (HW.due(h.due) || "no due date")} · ${s.done} of ${s.total} done</span></div>
          ${h.note ? `<p class="muted small">Your note: ${esc(h.note)}</p>` : ""}
          <ul class="items">${h.items.map((it, i) => { const L = HW.label(it), pr = s.ps[i];
            return `<li><span class="tick ${pr.done ? "done" : ""}"></span><span>${esc(L.what)}: <a href="${TH.url(it.s, it.l, it.t)}">${esc(L.topic)}</a> <span class="muted small">${esc(L.sub)} · ${esc(pr.text)}</span></span></li>`; }).join("")}</ul>
          <button class="more" data-del="${h.id}">Delete</button></div>`; }).join("") : `<p class="muted">No homework set yet.</p>`;
      $$("[data-del]").forEach(b => b.onclick = async () => { if (!confirm("Delete this homework? It disappears for the student too.")) return; await CL.deleteHomework(b.dataset.del); loadList(); });
      const open = list.filter(h => h.status !== "done").length; const cnt = $(`[data-hwcount="${sel.id}"]`); if (cnt) cnt.textContent = open ? open + " to do" : "";
    }).catch(err => { $("#hwlist").innerHTML = `<p class="bad">Couldn't load homework: ${esc(err.message)}</p>`; });
    loadList();
  }

  /* ----- private notes ----- */
  function notesPane(){
    const p = $("#tpane");
    p.innerHTML = `<p class="muted">Only you can see these, not ${esc(sel.name.split(" ")[0])}. Good for what you covered, what to do next time, and things to tell parents.</p>
      <textarea id="tn" class="notes" rows="14" placeholder="Loading…" disabled></textarea><p class="form-msg muted small" id="tnmsg"></p>`;
    const ta = $("#tn"), msg = $("#tnmsg"); let t = null;
    CL.getNote(sel.id).then(d => { ta.value = d ? d.body : ""; ta.disabled = false; ta.placeholder = new Date().toLocaleDateString("en-GB") + ": "; msg.textContent = d ? "Last saved " + new Date(d.updated_at).toLocaleString("en-GB") : ""; })
      .catch(e => { msg.textContent = e.message; });
    ta.oninput = () => { msg.textContent = "Saving…"; clearTimeout(t); t = setTimeout(() => CL.saveNote(sel.id, ta.value).then(() => msg.textContent = "Saved").catch(e => msg.textContent = "Not saved: " + e.message), 900); };
  }

  /* ----- login details ----- */
  function loginPane(){
    const p = $("#tpane");
    p.innerHTML = `<p>${esc(sel.name.split(" ")[0])} signs in at <b>${esc(location.origin + location.pathname.replace(/[^/]*$/, ""))}login.html</b> with the username <b class="mono">${esc(sel.username)}</b>.</p>
      <form id="pwf" class="form-grid" style="max-width:560px"><label>New password for ${esc(sel.name.split(" ")[0])}<input name="pw" type="text" minlength="6" required autocomplete="off"></label><span><button class="btn ghost small" type="button" id="sug">Suggest one</button> <button class="btn small">Set password</button></span></form><p class="form-msg" id="pwmsg"></p>
      <form id="rnf" class="form-grid" style="max-width:560px;margin-top:18px"><label>Name<input name="n" value="${esc(sel.name)}" maxlength="80" required></label><span><button class="btn ghost small">Rename</button></span></form>
      <h3 style="margin-top:36px">Remove ${esc(sel.name.split(" ")[0])}</h3><p class="muted small">Deletes their login, progress and homework for good.</p><button class="btn ghost small" id="rm">Remove student</button>`;
    $("#sug").onclick = () => { $("#pwf").pw.value = suggestPassword(); };
    $("#pwf").onsubmit = async e => { e.preventDefault(); const m = $("#pwmsg"); try { await CL.setStudentPassword(sel.id, e.target.pw.value); m.textContent = "Password changed. Give it to them in your next lesson."; m.className = "form-msg good"; } catch(err){ m.textContent = err.message; m.className = "form-msg bad"; } };
    $("#rnf").onsubmit = async e => { e.preventDefault(); await CL.renameStudent(sel.id, e.target.n.value.trim()); location.reload(); };
    $("#rm").onclick = async () => { if (prompt(`Type ${sel.name} to confirm removing them and everything saved for them.`) !== sel.name) return; await CL.deleteStudent(sel.id); location.hash = ""; location.reload(); };
  }

  /* ----- add a student ----- */
  function showAdd(){
    main.innerHTML = `<h2 class="m0">Add a student</h2>
      <p class="muted">You make their login here; they don't need an email. Give them the username and password in your next lesson.</p>
      <form id="addf" class="form-grid" style="max-width:640px">
        <label>Their name<input name="n" required maxlength="80" placeholder="e.g. Sam Patel"></label>
        <label>Username<input name="u" required maxlength="30" autocapitalize="none" spellcheck="false" placeholder="e.g. sam.patel"></label>
        <label>Password<input name="p" type="text" required minlength="6" autocomplete="off"></label>
        <span><button class="btn ghost small" type="button" id="sug">Suggest one</button></span>
      </form>
      <p><button class="btn" id="addGo">Add student</button> <span class="form-msg" id="addmsg"></span></p>`;
    const f = $("#addf");
    f.n.oninput = () => { if (!f.u.dataset.touched) f.u.value = f.n.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "").slice(0, 30); };
    f.u.oninput = () => f.u.dataset.touched = 1;
    $("#sug").onclick = () => { f.p.value = suggestPassword(); };
    $("#addGo").onclick = async () => {
      const m = $("#addmsg"); if (!f.reportValidity()) return;
      m.textContent = "Creating login…"; m.className = "form-msg";
      try { const id = await CL.createStudent(f.n.value.trim(), f.u.value, f.p.value); TH.raw.set("cur", id);
        alert(`${f.n.value.trim()} is ready.\n\nUsername: ${f.u.value.trim().toLowerCase()}\nPassword: ${f.p.value}\n\nWrite these down for them now; you can set a new password later but can't see this one again.`);
        location.hash = "about"; location.reload();
      } catch(err){ m.textContent = err.message; m.className = "form-msg bad"; }
    };
  }
}
const WORDS = "acid atom bond cell coil cube flux gene iron lens mole node orbit prism quark ratio root salt sine star tide vector wave zinc".split(" ");
function suggestPassword(){ const r = n => crypto.getRandomValues(new Uint32Array(1))[0] % n; return WORDS[r(WORDS.length)] + "-" + WORDS[r(WORDS.length)] + "-" + (10 + r(90)); }

/* ---------- tutor home: who am I teaching today? ---------- */
function home(){
  const app = $("#app"), cloud = !!CL.me;
  const list = TH.students().filter(s => !(cloud && s.id === CL.me.id));
  const rec = (sid, k, d) => { try { const v = localStorage.getItem("th:" + sid + ":" + k); return v === null ? d : JSON.parse(v); } catch(e){ return d; } };
  const ago = ts => { if (!ts) return "Active: not yet"; const d = Math.floor((Date.now() - ts) / 864e5); return d <= 0 ? "Active today" : d === 1 ? "Active yesterday" : `Active ${d} days ago`; };
  const lastLocal = sid => { const a = rec(sid, "act", {}); const ks = Object.keys(a).sort(); return ks.length ? new Date(ks[ks.length - 1] + "T12:00").getTime() : 0; };
  const hr = new Date().getHours(), greet = hr < 12 ? "Good morning" : hr < 18 ? "Good afternoon" : "Good evening";
  const draw = (ov, hws) => {
    const hwOf = sid => (hws || []).filter(h => h.student_id === sid);
    const toCheck = (hws || []).filter(h => h.status === "done" && !(h.result && h.result.checked));
    const overdue = (hws || []).filter(h => h.status !== "done" && h.due && new Date(h.due + "T23:59") < Date.now());
    const info = s => { const o = ov[s.id] || {}; const p = o.profile || rec(s.id, "profile", null);
      const ex = o.examDate || (p && p.examDate) || rec(s.id, "examDate", ""); const days = ex ? Math.ceil((new Date(ex) - Date.now()) / 864e5) : null;
      return { p, days, last: o.last || lastLocal(s.id), lastTopic: o.lastTopic || rec(s.id, "lastTopic", null) }; };
    const soonest = list.map(s => [s, info(s).days]).filter(x => x[1] != null && x[1] >= 0).sort((a, b) => a[1] - b[1])[0];
    const rows = list.map(s => { const I = info(s), h = hwOf(s.id), open = h.filter(x => x.status !== "done").length, chk = h.filter(x => x.status === "done" && !(x.result && x.result.checked)).length;
      const lt = I.lastTopic && TH.findTopic(I.lastTopic.s, I.lastTopic.l, I.lastTopic.t);
      return `<div class="trow">
        <div class="tr-who"><b>${esc(s.name)}</b><small>${I.p && PROFILE.filled(I.p) ? esc(PROFILE.oneLine(I.p)) : `<a class="pen-link" href="students.html#about" data-pick-go="${s.id}" data-to="about">Fill in their profile</a>`}</small>
          ${I.p && I.p.goal ? `<small class="muted">“${esc(I.p.goal)}”</small>` : ""}</div>
        <div class="tr-stat"><b>${I.days == null ? "–" : I.days < 0 ? "Exams over" : I.days + " days"}</b><small>${I.days == null ? "No exam date" : I.days < 0 ? "" : "to first exam"}</small></div>
        <div class="tr-stat">${cloud ? `<b>${open ? open + " set" : "None set"}</b><small>${chk ? `<span class="pen">${chk} to check</span>` : h.length ? "All checked" : ""}</small>` : `<b>${esc(ago(I.last).replace(/^Active:? /, ""))}</b><small>last practice</small>`}</div>
        <div class="tr-stat">${cloud ? `<b>${esc(ago(I.last).replace(/^Active:? /, ""))}</b><small>${lt ? "Last: " + esc(lt.t) : "last active"}</small>` : `<b>${lt ? esc(lt.t) : "–"}</b><small>last topic</small>`}</div>
        <div class="tr-act"><button class="btn small" data-teach="${s.id}">Teach</button><button class="more" data-pick-go="${s.id}" data-to="${cloud ? "homework" : ""}">${cloud ? "Homework" : "Progress"}</button><button class="more" data-pick-go="${s.id}" data-to="about">Profile</button></div>
      </div>`; }).join("");
    app.innerHTML = `<div class="wrap tutor-home">
      <p class="eyebrow-t">${greet}${cloud ? ", " + esc(CL.me.name.split(" ")[0]) : ""}</p>
      <h1>Who are you <span class="pen-u">teaching</span> today?</h1>
      <p class="lede">${list.length ? `${list.length} student${list.length > 1 ? "s" : ""}.` : "No students yet."}${toCheck.length ? ` ${toCheck.length} piece${toCheck.length > 1 ? "s" : ""} of homework handed in to check.` : ""}${overdue.length ? ` ${overdue.length} overdue.` : ""}${soonest ? ` ${esc(soonest[0].name.split(" ")[0])}'s first exam is in ${soonest[1]} days.` : ""}</p>
      <section class="sec"><div class="sec-head"><h2>Your students</h2><a class="more" href="students.html#add">+ Add a student</a></div>
        ${list.length ? `<div class="ttable"><div class="trow head"><span>Student</span><span>Exams</span><span>${cloud ? "Homework" : "Practised"}</span><span>${cloud ? "Last active" : "Last topic"}</span><span></span></div>${rows}</div>` : `<p class="empty">Add your first student, then fill in their profile so the site is set up for them.</p>`}
      </section>
      ${cloud && toCheck.length ? `<section class="sec"><div class="sec-head"><h2>Handed in, to check</h2></div>${toCheck.map(h => { const s = list.find(x => x.id === h.student_id); const r = h.result || {};
        return `<div class="hw row-between"><span><b>${esc(s ? s.name : "")}</b>: ${esc(h.title)} <span class="muted small">· ${r.done != null ? `${r.done} of ${r.total} done` : ""} · handed in ${new Date(h.done_at).toLocaleDateString("en-GB")}</span></span><span class="row2" style="gap:12px"><button class="more" data-pick-go="${h.student_id}" data-to="homework">Look at it</button><button class="btn ghost small" data-checked="${h.id}">Mark as checked</button></span></div>`; }).join("")}</section>` : ""}
      ${cloud && overdue.length ? `<section class="sec"><div class="sec-head"><h2>Overdue</h2></div>${overdue.map(h => { const s = list.find(x => x.id === h.student_id); const sm = HW.summary(h, h.student_id);
        return `<div class="hw row-between"><span><b>${esc(s ? s.name : "")}</b>: ${esc(h.title)} <span class="muted small">· ${HW.due(h.due)} · ${sm.done} of ${sm.total} done so far</span></span><button class="more" data-pick-go="${h.student_id}" data-to="homework">Open</button></div>`; }).join("")}</section>` : ""}
      <section class="sec method"><div class="cols"><div><h2>For the lesson</h2><p class="muted">Pick who you're teaching first (Teach, or the box at the bottom of the menu). Everything you do is then saved to their record.</p></div>
        <ul class="tlinks"><li><a href="tools.html"><b>Whiteboard, timer and graph plotter</b></a><span class="muted">for working through questions together</span></li>
          <li><a href="exams.html?mode=full"><b>Build a paper</b></a><span class="muted">choose topics, marks and tier, then print it or do it on screen</span></li>
          <li><a href="exams.html?mode=topic"><b>Exam questions by topic</b></a><span class="muted">with mark schemes</span></li>
          <li><b>Lesson mode</b><span class="muted">press L on any page to hide the menus while you share your screen</span></li>
          ${cloud ? `<li><button class="more" id="teachMe">Teach without a student</button><span class="muted">nothing is saved to anyone's record</span></li>` : ""}</ul></div></section>
      <section class="sec" id="subjects"><div class="sec-head"><h2>All subjects</h2></div><ul class="subj-list">${ORDER.filter(k => S[k]).map(k => `<li style="--c:var(--${k})"><i class="dot-s"></i><b>${S[k].name}</b>${Object.keys(S[k].levels).map(l => `<a href="${TH.url(k, l)}">${LEVELS[l]}</a>`).join(`<span class="muted">·</span>`)}</li>`).join("")}</ul></section>
    </div>`;
    const pick = async (sid) => { TH.raw.set("cur", sid); if (cloud){ try { await CL.pull(sid); } catch(e){} } };
    $$("[data-teach]").forEach(b => b.onclick = async e => { e.preventDefault(); b.disabled = true; const sid = b.dataset.teach; await pick(sid);
      const I = info({ id: sid }), lt = I.lastTopic, c0 = I.p && I.p.courses && I.p.courses[0];
      location.href = lt && TH.findTopic(lt.s, lt.l, lt.t) ? TH.url(lt.s, lt.l, lt.t) : c0 ? TH.url(c0.s, c0.l) : "index.html#subjects"; });
    $$("[data-pick-go]").forEach(b => b.onclick = async e => { e.preventDefault(); await pick(b.dataset.pickGo); location.href = "students.html" + (b.dataset.to ? "#" + b.dataset.to : ""); });
    $$("[data-checked]").forEach(b => b.onclick = async () => { const h = hws.find(x => x.id === b.dataset.checked); b.disabled = true;
      try { await CL.updateHomework(h.id, { result: Object.assign({}, h.result || {}, { checked: true }) }); h.result = Object.assign({}, h.result || {}, { checked: true }); draw(ov, hws); } catch(err){ alert(err.message); b.disabled = false; } });
    if ($("#teachMe")) $("#teachMe").onclick = () => { TH.raw.set("cur", CL.me.id); location.href = "index.html#subjects"; };
  };
  if (!cloud){ draw({}, null); return; }
  draw(CL.cachedOverview(), CL.cachedHomework(CL.me.id + ":all"));
  Promise.all([CL.overview(), CL.homework()]).then(([ov, hws]) => { try { localStorage.setItem("veloce:hw:" + CL.me.id + ":all", JSON.stringify(hws)); } catch(e){} draw(ov, hws); }).catch(() => {});
}
window.TUTOR = { render, home };
})();
