/* Veloce accounts and sync (Supabase).
   - Tutors sign in with email; students with a username their tutor made (no email needed).
   - Each student's progress is the same per-student store the site always used (localStorage "th:<id>:<key>"),
     mirrored to the "kv" table so it follows them between devices and their tutor can see it.
   - With no config, or nobody signed in, the site works exactly as before, saved in this browser only.
   Loaded before app.js. The URL and key below are public by design: row-level security in
   supabase/schema.sql decides who can read what. */
(function(){
const CONFIG = Object.assign({
  url: "https://rqnlczcfxrcuvvezunyt.supabase.co",
  key: "sb_publishable_Nk1TCEijEYFGBjaePE9lKg_e8j_46Lw",   // PASTE the publishable (or anon) key between these quotes
  studentDomain: "students.veloce.invalid"   // students' logins are username@this; ".invalid" can never receive mail
}, window.VELOCE_CONFIG || {});
const SB = CONFIG.lib || "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
const LS = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
const on = !!(CONFIG.url && CONFIG.key);
let me = on ? LS.get("veloce:me", null) : null;          // {id, role, name, username}
let roster = on ? LS.get("veloce:roster", []) : [];       // tutor's students [{id,name,username}]
const inScope = sid => !!me && (sid === me.id || roster.some(s => s.id === sid));

/* ---------- supabase client (loaded on demand) ---------- */
let clientP = null, token = null;
function client(){
  if (!on) return Promise.reject(new Error("Accounts aren't set up yet."));
  if (!clientP) clientP = import(SB).then(m => {
    const c = m.createClient(CONFIG.url, CONFIG.key, { auth: { persistSession: true, autoRefreshToken: true, storageKey: "veloce-auth" } });
    c.auth.onAuthStateChange((_e, s) => { token = s ? s.access_token : null; });
    return c;
  });
  return clientP;
}
const err = e => (e && (e.message || e.error_description)) || String(e);

/* ---------- write queue: local first, then upload ---------- */
let pending = on ? LS.get("veloce:pending", {}) : {};      // "sid|key" -> {student_id,k,v,del}
let timer = null;
function queue(sid, k, v, del){
  if (!on || !inScope(sid)) return;
  pending[sid + "|" + k] = { student_id: sid, k, v: del ? null : v, del: !!del };
  LS.set("veloce:pending", pending);
  clearTimeout(timer); timer = setTimeout(flush, 1200);
}
async function flush(){
  const items = Object.values(pending); if (!items.length) return;
  const c = await client();
  const ups = items.filter(x => !x.del).map(({student_id, k, v}) => ({ student_id, k, v, updated_at: new Date().toISOString() }));
  const dels = items.filter(x => x.del);
  try {
    if (ups.length){ const { error } = await c.from("kv").upsert(ups); if (error) throw error; }
    for (const d of dels){ const { error } = await c.from("kv").delete().eq("student_id", d.student_id).eq("k", d.k); if (error) throw error; }
    items.forEach(x => { const key = x.student_id + "|" + x.k; if (pending[key] === x) delete pending[key]; });
    LS.set("veloce:pending", pending); status("saved");
  } catch(e){ status("offline"); }
}
// Leaving the page: send what's left with a keepalive request so it isn't lost.
addEventListener("pagehide", () => {
  const ups = Object.values(pending).filter(x => !x.del).map(({student_id, k, v}) => ({ student_id, k, v, updated_at: new Date().toISOString() }));
  if (!on || !token || !ups.length) return;
  try { fetch(CONFIG.url + "/rest/v1/kv?on_conflict=student_id,k", { method: "POST", keepalive: true,
    headers: { apikey: CONFIG.key, Authorization: "Bearer " + token, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(ups) }); } catch(e){}
});
let statusEl = null;
function status(s){ statusEl = statusEl || document.getElementById("syncState"); if (statusEl) statusEl.textContent = s === "saved" ? "Saved" : s === "offline" ? "Not saved yet: offline?" : "Saving…"; }

/* ---------- pull: copy the cloud copy into this browser ---------- */
async function pull(sid){
  const c = await client();
  const { data, error } = await c.from("kv").select("k,v").eq("student_id", sid);
  if (error) throw error;
  const pre = "th:" + sid + ":"; let changed = false; const seen = new Set();
  data.forEach(r => { seen.add(r.k); if (pending[sid + "|" + r.k]) return; const s = JSON.stringify(r.v), full = pre + r.k;
    if (localStorage.getItem(full) !== s){ localStorage.setItem(full, s); changed = true; } });
  Object.keys(localStorage).filter(k => k.startsWith(pre)).forEach(k => { const kk = k.slice(pre.length);
    if (!seen.has(kk) && !pending[sid + "|" + kk]){ localStorage.removeItem(k); changed = true; } });
  return changed;
}
const curId = () => LS.get("th:cur", null);

/* ---------- sign in / out ---------- */
async function loadMe(c, uid){
  const { data: p, error } = await c.from("profiles").select("id,role,display_name,username").eq("id", uid).single();
  if (error) throw error;
  if (p.role === "pending") throw new Error("This login hasn't been set up by a tutor yet.");
  me = { id: p.id, role: p.role, name: p.display_name, username: p.username }; LS.set("veloce:me", me);
  if (me.role === "tutor"){ await loadRoster(c); } else { roster = []; LS.set("veloce:roster", []); LS.set("th:cur", me.id); }
  return me;
}
async function loadRoster(c){
  c = c || await client();
  const { data, error } = await c.from("profiles").select("id,display_name,username,created_at").eq("tutor_id", me.id).order("display_name");
  if (error) throw error;
  roster = data.map(r => ({ id: r.id, name: r.display_name, username: r.username })); LS.set("veloce:roster", roster);
  const cid = curId(); if (!inScope(cid)) LS.set("th:cur", roster[0] ? roster[0].id : me.id);
  return roster;
}
async function signIn(email, password){
  const c = await client();
  const { data, error } = await c.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw new Error(error.message === "Invalid login credentials" ? "That email and password don't match." : error.message);
  return loadMe(c, data.user.id);
}
const studentEmail = u => u.trim().toLowerCase() + "@" + CONFIG.studentDomain;
async function signInStudent(username, password){
  const c = await client();
  const { data, error } = await c.auth.signInWithPassword({ email: studentEmail(username), password });
  if (error) throw new Error(error.message === "Invalid login credentials" ? "That username and password don't match. Ask your tutor to reset it if you've forgotten." : error.message);
  return loadMe(c, data.user.id);
}
async function signUpTutor(name, email, password){
  const c = await client();
  const { data, error } = await c.auth.signUp({ email: email.trim(), password, options: { data: { role: "tutor", name: name.trim() } } });
  if (error) throw error;
  if (!data.session) return { confirm: true };
  return loadMe(c, data.user.id);
}
async function resetTutorPassword(email){
  const c = await client();
  const { error } = await c.auth.resetPasswordForEmail(email.trim(), { redirectTo: location.origin + location.pathname.replace(/[^/]*$/, "") + "login.html?reset=1" });
  if (error) throw error;
}
async function setOwnPassword(pw){ const c = await client(); const { error } = await c.auth.updateUser({ password: pw }); if (error) throw error; }
async function signOut(){
  try { await flush(); } catch(e){}
  try { const c = await client(); await c.auth.signOut(); } catch(e){}
  // Remove this account's copies from the browser so the next person on this computer can't see them.
  const ids = [me && me.id, ...roster.map(s => s.id)].filter(Boolean);
  Object.keys(localStorage).filter(k => ids.some(id => k.startsWith("th:" + id + ":"))).forEach(k => localStorage.removeItem(k));
  ["veloce:me", "veloce:roster", "veloce:pending", "th:cur"].forEach(LS.del);
  me = null; roster = []; pending = {};
}

/* ---------- tutor: students ---------- */
const USERNAME = /^[a-z0-9][a-z0-9._-]{2,29}$/;
async function createStudent(name, username, password){
  username = username.trim().toLowerCase();
  if (!USERNAME.test(username)) throw new Error("Usernames are 3–30 letters, numbers, dots, dashes or underscores.");
  if (password.length < 6) throw new Error("Passwords need at least 6 characters.");
  const c = await client();
  const { data: free, error: e1 } = await c.rpc("username_free", { uname: username });
  if (e1) throw e1; if (!free) throw new Error("That username is taken. Try adding a number.");
  const m = await import(SB);
  const tmp = m.createClient(CONFIG.url, CONFIG.key, { auth: { persistSession: false, autoRefreshToken: false, storageKey: "veloce-tmp" } });
  const { data, error } = await tmp.auth.signUp({ email: studentEmail(username), password, options: { data: { name } } });
  if (error) throw error;
  if (!data.user || !data.session) throw new Error("Supabase is asking new logins to confirm an email. Turn off 'Confirm email' in Authentication settings.");
  const { error: e2 } = await c.rpc("claim_student", { sid: data.user.id, sname: name.trim(), uname: username });
  if (e2) throw e2;
  await loadRoster(c);
  return data.user.id;
}
async function rpc(fn, args){ const c = await client(); const { data, error } = await c.rpc(fn, args); if (error) throw error; return data; }
const renameStudent = (sid, name) => rpc("rename_student", { sid, sname: name }).then(() => loadRoster());
const setStudentPassword = (sid, pw) => rpc("set_student_password", { sid, pw });
async function deleteStudent(sid){ await rpc("delete_student", { sid });
  Object.keys(localStorage).filter(k => k.startsWith("th:" + sid + ":")).forEach(k => localStorage.removeItem(k)); return loadRoster(); }

/* ---------- homework ---------- */
async function homework(sid){
  const c = await client(); let q = c.from("homework").select("*").order("created_at", { ascending: false });
  if (sid) q = q.eq("student_id", sid);
  const { data, error } = await q; if (error) throw error; LS.set("veloce:hw:" + (sid || me.id), data); return data;
}
async function setHomework(hw){ const c = await client(); const { error } = await c.from("homework").insert({ ...hw, tutor_id: me.id }); if (error) throw error; }
async function updateHomework(id, patch){ const c = await client(); const { error } = await c.from("homework").update(patch).eq("id", id); if (error) throw error; }
async function deleteHomework(id){ const c = await client(); const { error } = await c.from("homework").delete().eq("id", id); if (error) throw error; }
const handIn = (id, result) => rpc("hand_in", { hid: id, res: result });

/* ---------- tutor notes ---------- */
async function getNote(sid){ const c = await client(); const { data, error } = await c.from("tutor_notes").select("body,answers,updated_at").eq("student_id", sid).maybeSingle(); if (error) throw error; return data; }
async function saveAnswers(sid, answers){ const c = await client(); const { error } = await c.from("tutor_notes").upsert({ tutor_id: me.id, student_id: sid, answers, updated_at: new Date().toISOString() }); if (error) throw error; }
/* Tutor overview: every student's shared profile, last topic and when they last did anything. */
async function overview(){
  const c = await client(); const ids = roster.map(s => s.id); if (!ids.length) return {};
  const [a, b] = await Promise.all([
    c.from("kv").select("student_id,k,v,updated_at").in("student_id", ids).in("k", ["profile", "lastTopic", "examDate"]),
    c.from("kv").select("student_id,updated_at").in("student_id", ids).in("k", ["log", "sr", "act"])]);
  if (a.error) throw a.error; if (b.error) throw b.error;
  const out = {}; ids.forEach(id => out[id] = { last: 0 });
  a.data.forEach(r => { out[r.student_id][r.k] = r.v; });
  b.data.forEach(r => { const t = new Date(r.updated_at).getTime(); if (t > out[r.student_id].last) out[r.student_id].last = t; });
  LS.set("veloce:overview", out); return out;
}
async function saveNote(sid, body){ const c = await client(); const { error } = await c.from("tutor_notes").upsert({ tutor_id: me.id, student_id: sid, body, updated_at: new Date().toISOString() }); if (error) throw error; }

/* ---------- start-up: check the session, refresh this student's data ---------- */
async function start(){
  if (!on || !me) return;
  try {
    const c = await client();
    const { data } = await c.auth.getSession();
    if (!data.session){ await signOut(); location.href = "login.html?expired=1"; return; }
    token = data.session.access_token;
    await flush();
    if (me.role === "tutor") await loadRoster(c);
    const sid = me.role === "student" ? me.id : (curId() || me.id);
    let changed = await pull(sid);
    if (me.role === "tutor" && sid !== me.id) changed = (await pull(me.id)) || changed;   // the tutor's own settings, e.g. their extra questions
    const guard = "veloce:pulled:" + location.pathname + location.search;
    if (changed && !sessionStorage.getItem(guard)){ sessionStorage.setItem(guard, "1"); location.reload(); return; }
    sessionStorage.removeItem(guard);
    status("saved");
    document.dispatchEvent(new CustomEvent("veloce:ready"));
  } catch(e){ status("offline"); }
}

window.CLOUD = { on, get me(){ return me; }, get roster(){ return roster; }, inScope, queue, flush, pull, start,
  signIn, signInStudent, signUpTutor, signOut, resetTutorPassword, setOwnPassword,
  createStudent, renameStudent, setStudentPassword, deleteStudent, loadRoster,
  homework, setHomework, updateHomework, deleteHomework, handIn, getNote, saveNote, saveAnswers, overview,
  cachedOverview: () => LS.get("veloce:overview", {}),
  cachedHomework: sid => LS.get("veloce:hw:" + sid, []), studentDomain: CONFIG.studentDomain, client };
if (on && me) addEventListener("load", () => setTimeout(start, 0));
})();
