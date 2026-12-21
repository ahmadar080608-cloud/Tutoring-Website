/* Sign-in page (login.html) and the student's homework page (homework.html). */
(function(){
const { $, $$, esc, header } = TH;
const CL = window.CLOUD;

function loginPage(){
  header("login");
  const q = new URLSearchParams(location.search);
  const app = $("#app");
  if (!CL.on){ app.innerHTML = `<div class="wrap auth"><h1>Sign in</h1><p>Accounts aren't switched on yet. Everything still works, saved in this browser.</p></div>`; return; }
  if (CL.me && !q.get("reset")){ app.innerHTML = `<div class="wrap auth"><h1>You're signed in</h1><p>Signed in as <b>${esc(CL.me.name)}</b>${CL.me.role === "tutor" ? " (tutor)" : ""}.</p><p><a class="btn" href="${CL.me.role === "tutor" ? "students.html" : "homework.html"}">${CL.me.role === "tutor" ? "Go to my students" : "See my homework"}</a></p></div>`; return; }
  let mode = q.get("as") === "tutor" ? "tutor" : "student", tutorStep = "in";
  const draw = msg => {
    app.innerHTML = `<div class="wrap auth">
      <h1>Sign in to <span class="pen-u">Veloce</span></h1>
      ${q.get("expired") ? `<p class="muted">You were signed out. Sign in again to carry on.</p>` : ""}
      <div class="tabs-plain" role="tablist"><button data-m="student" class="${mode === "student" ? "on" : ""}">I'm a student</button><button data-m="tutor" class="${mode === "tutor" ? "on" : ""}">I'm a tutor</button></div>
      ${mode === "student" ? `
        <p class="muted">Use the username and password your tutor gave you.</p>
        <form id="f"><label>Username<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>
          <label>Password<input name="p" type="password" autocomplete="current-password" required></label>
          <button class="btn big">Sign in</button><p class="msg" id="msg"></p></form>
        <p class="muted small">Forgotten your password? Your tutor can set a new one for you.</p>`
      : tutorStep === "up" ? `
        <p class="muted">For tutors. You'll make logins for your students once you're in.</p>
        <form id="f"><label>Your name (students see this)<input name="n" autocomplete="name" required maxlength="60"></label>
          <label>Email<input name="e" type="email" autocomplete="email" required></label>
          <label>Password (8 or more characters)<input name="p" type="password" autocomplete="new-password" minlength="8" required></label>
          <button class="btn big">Create tutor account</button><p class="msg" id="msg"></p></form>
        <p><button class="more" data-step="in">I already have an account</button></p>`
      : tutorStep === "forgot" ? `
        <form id="f"><label>Email<input name="e" type="email" autocomplete="email" required></label>
          <button class="btn">Email me a reset link</button><p class="msg" id="msg"></p></form>
        <p><button class="more" data-step="in">Back to sign in</button></p>`
      : `
        <form id="f"><label>Email<input name="e" type="email" autocomplete="email" required></label>
          <label>Password<input name="p" type="password" autocomplete="current-password" required></label>
          <button class="btn big">Sign in</button><p class="msg" id="msg"></p></form>
        <p class="row2" style="gap:18px"><button class="more" data-step="up">New tutor? Create an account</button><button class="more" data-step="forgot">Forgotten password</button></p>`}
      <p class="muted small">Signing in saves your progress to your account, so it's there on any device. Not signed in, everything is saved in this browser only.</p>
    </div>`;
    if (msg) say(msg[0], msg[1]);
    $$("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; tutorStep = "in"; draw(); });
    $$("[data-step]").forEach(b => b.onclick = () => { tutorStep = b.dataset.step; draw(); });
    $("#f").onsubmit = async e => {
      e.preventDefault(); const f = e.target, btn = $("button", f); btn.disabled = true; say("Just a moment…");
      try {
        if (mode === "student"){ await CL.signInStudent(f.u.value, f.p.value); await CL.pull(CL.me.id); location.href = "homework.html"; return; }
        if (tutorStep === "forgot"){ await CL.resetTutorPassword(f.e.value); say("If that email has an account, a reset link is on its way.", "good"); btn.disabled = false; return; }
        if (tutorStep === "up"){ const r = await CL.signUpTutor(f.n.value, f.e.value, f.p.value);
          if (r && r.confirm){ say("Check your email to confirm your account, then sign in here.", "good"); btn.disabled = false; return; }
          location.href = "students.html#add"; return; }
        await CL.signIn(f.e.value, f.p.value); location.href = "students.html";
      } catch(err){ say(err.message || String(err), "bad"); btn.disabled = false; }
    };
  };
  const say = (t, cls) => { const m = $("#msg"); if (m){ m.textContent = t; m.className = "msg " + (cls || ""); } };
  if (q.get("reset")){
    app.innerHTML = `<div class="wrap auth"><h1>Choose a new password</h1><form id="f"><label>New password (8 or more characters)<input name="p" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn big">Save password</button><p class="msg" id="msg"></p></form></div>`;
    CL.client().then(c => c.auth.getSession()).then(({ data }) => { if (!data.session) say("This link has expired. Ask for a new one from the sign-in page.", "bad"); });
    $("#f").onsubmit = async e => { e.preventDefault(); try { await CL.setOwnPassword(e.target.p.value); say("Password changed. Signing you in…", "good");
      const c = await CL.client(); const { data } = await c.auth.getUser(); await c.auth.signOut(); location.href = "login.html?as=tutor"; } catch(err){ say(err.message, "bad"); } };
    return;
  }
  draw();
}

function homeworkPage(){
  header("homework");
  const app = $("#app");
  if (!CL.me){ app.innerHTML = `<div class="wrap auth"><h1>Homework</h1><p>Sign in with the username your tutor gave you to see your homework.</p><p><a class="btn" href="login.html">Sign in</a></p></div>`; return; }
  if (CL.me.role === "tutor"){ location.href = "students.html"; return; }
  const sid = CL.me.id;
  const draw = list => {
    const open = list.filter(h => h.status !== "done"), done = list.filter(h => h.status === "done");
    const card = h => { const s = HW.summary(h, sid);
      return `<div class="hw"><div class="row-between"><h3>${esc(h.title || "Homework")}</h3><span class="${h.status === "done" ? "badge" : "muted small"}">${h.status === "done" ? "Handed in " + new Date(h.done_at).toLocaleDateString("en-GB") : HW.due(h.due)}</span></div>
        ${h.note ? `<p class="tutor-note"><span class="hand">From your tutor</span>${esc(h.note)}</p>` : ""}
        <ul class="items">${h.items.map((it, i) => { const L = HW.label(it), p = s.ps[i];
          return `<li><span class="tick ${p.done ? "done" : ""}" aria-label="${p.done ? "Done" : "Not done"}"></span><span><a href="${HW.link(it)}"><b>${esc(L.what)}</b>: ${esc(L.topic)}</a> <span class="muted small">${esc(L.sub)} · ${esc(p.text)}</span></span></li>`; }).join("")}</ul>
        ${h.status !== "done" ? `<button class="btn ${s.done === s.total ? "" : "ghost"} small" data-hand="${h.id}">${s.done === s.total ? "Hand it in" : `Hand in now (${s.done} of ${s.total} done)`}</button>` : ""}</div>`; };
    app.innerHTML = `<div class="wrap" style="max-width:820px">
      <div class="crumbs top"><a href="index.html">Home</a> / Homework</div>
      <h1>Your <span class="pen-u">homework</span></h1>
      <p class="lede">Set by ${esc(tutor || "your tutor")}. Each item ticks itself off when you do it, so just click through and work.</p>
      ${open.length ? open.map(card).join("") : `<p class="empty">Nothing set right now. Good time for a <a href="review.html?tab=now">Do Now</a> quiz or your <a href="flashcards.html">flashcards</a>.</p>`}
      ${done.length ? `<h2 style="margin-top:40px">Handed in</h2>${done.slice(0, 12).map(card).join("")}` : ""}
    </div>`;
    $$("[data-hand]").forEach(b => b.onclick = async () => { const h = list.find(x => x.id === b.dataset.hand), s = HW.summary(h, sid);
      if (s.done < s.total && !confirm(`You've done ${s.done} of ${s.total}. Hand it in anyway?`)) return;
      b.disabled = true; try { await CL.handIn(h.id, { done: s.done, total: s.total, items: s.ps.map(p => p.text) }); CL.homework().then(draw); } catch(e){ alert(e.message); b.disabled = false; } });
  };
  let tutor = "";
  draw(CL.cachedHomework(sid));
  CL.client().then(c => c.rpc("my_tutor_name")).then(r => { tutor = r.data || ""; }).catch(() => {})
    .then(() => CL.homework()).then(draw).catch(() => {});
}
window.ACCOUNT_PAGES = { loginPage, homeworkPage };
})();
