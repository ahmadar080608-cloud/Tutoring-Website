/* Tutor dashboard (students.html when a tutor is signed in):
   add student logins, pick who you're teaching, set and check homework, private notes, login details. */
(function(){
const { S, ORDER, LEVELS, $, $$, esc, cur, topicsFor } = TH;
const CL = window.CLOUD;

function render(dashboardHTML, bindDashboard){
  const app = $("#app"), roster = CL.roster, c = cur();
  const sel = roster.find(s => s.id === c.id);
  let tab = (location.hash.slice(1) || (roster.length ? "homework" : "add"));
  const tabs = [["homework", "Homework"], ["progress", "Progress"], ["notes", "My notes"], ["login", "Login"]];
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
  $$("[data-pick]").forEach(b => b.onclick = async () => { TH.raw.set("cur", b.dataset.pick); b.disabled = true; try { await CL.pull(b.dataset.pick); } catch(e){} location.hash = tab === "add" ? "homework" : tab; location.reload(); });
  $("#addBtn").onclick = () => { location.hash = "add"; showAdd(); };
  if (tab === "add" || !sel){ showAdd(); return; }

  main.innerHTML = `<div class="row-between"><h2 class="m0">${esc(sel.name)}</h2><a class="btn small" href="index.html">Teach ${esc(sel.name.split(" ")[0])} now</a></div>
    <div class="tabs-plain">${tabs.map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? "on" : ""}">${n}</button>`).join("")}</div><div id="tpane"></div>`;
  $$("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; history.replaceState(null, "", "#" + tab); $$("[data-tab]").forEach(x => x.classList.toggle("on", x === b)); pane(); });
  const pane = () => ({ homework: hwPane, progress: progPane, notes: notesPane, login: loginPane }[tab] || hwPane)();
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
        <label style="display:grid;gap:4px;font-weight:700;margin:12px 0">Note to ${esc(sel.name.split(" ")[0])} (optional)<textarea name="note" rows="2" maxlength="600" class="notes" placeholder="e.g. Show every step on the 4-mark ones."></textarea></label>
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
        msg.textContent = `Set. ${sel.name.split(" ")[0]} will see it next time they open Veloce.`; msg.className = "form-msg good"; f.reset(); loadList();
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
        location.hash = "homework"; location.reload();
      } catch(err){ m.textContent = err.message; m.className = "form-msg bad"; }
    };
  }
}
const WORDS = "acid atom bond cell coil cube flux gene iron lens mole node orbit prism quark ratio root salt sine star tide vector wave zinc".split(" ");
function suggestPassword(){ const r = n => crypto.getRandomValues(new Uint32Array(1))[0] % n; return WORDS[r(WORDS.length)] + "-" + WORDS[r(WORDS.length)] + "-" + (10 + r(90)); }
window.TUTOR = { render };
})();
