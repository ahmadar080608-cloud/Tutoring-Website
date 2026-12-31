/* Learning-science features, built on the research in "How students learn best":
   - warm-up retrieval on the previous topic and quick checks inside lessons
   - worked examples revealed one step at a time, and "explain it back" prompts
   - Do Now: short, mixed (interleaved) retrieval across topics already met
   - mistake log (confident-but-wrong answers flagged first), brain-dump "blurt" tool
   - plan: exam date, weekly goal, what to review next (spacing), mastery ladder and calibration */
(function () {
  const T = window.TH, { $, $$, esc, fmt, S, ORDER, LEVELS, store, url, shuffle, questionsFor, prepare, mark, msText, questionHTML, topicsFor, findTopic, isDone, conf, cur, ic } = T;
  const autoQ = q => q.type === "mcq" || q.type === "num";

  /* ---------- a small one-question-at-a-time quiz ---------- */
  function quiz(box, items, opt = {}) {
    let i = 0, score = 0, max = 0; const res = [];
    const draw = () => {
      if (i >= items.length) {
        const pct = max ? Math.round(100 * score / max) : 0;
        box.innerHTML = `<div class="quiz-done"><b>${score} / ${max}</b> <span class="muted">(${pct}%)</span>
          <ul class="quiz-sum">${res.map(r => `<li class="${r.ok ? "ok-li" : "bad-li"}">${r.ok ? "✓" : "✗"} ${esc(r.label)}</li>`).join("")}</ul>
          ${opt.after ? opt.after(score, max) : ""}</div>`;
        opt.onDone && opt.onDone(score, max, res); return;
      }
      const it = items[i], q = it.q;
      box.innerHTML = `<div class="quiz-q question" data-k="0"><div class="quiz-top"><span class="muted small">Question ${i + 1} of ${items.length}</span>${opt.hideTopic ? "" : `<span class="badge">${esc(it.label)}</span>`}</div>
        ${questionHTML(q, i)}
        <div class="conf-row"><span>How sure are you?</span><button type="button" data-conf="2">Sure</button><button type="button" data-conf="1">Unsure</button><button type="button" data-conf="0">Guessing</button></div>
        <div class="qactions"><button class="btn small" data-check>Check</button><span class="verdict"></span></div>
        <div class="ms" hidden><b>Mark scheme:</b> ${fmt(msText(q))}</div></div>`;
      const div = $(".quiz-q", box), v = $(".verdict", div); T.bindConf(div);
      const finish = (ok, got) => {
        res.push({ ok, label: it.label }); score += got; max += q.m;
        T.recordAttempt(it.s, it.l, it.t, ok, { q, c: T.confOf(div) }); T.track(ok ? 10 : 2);
        div.classList.toggle("right", ok); div.classList.toggle("wrong", !ok);
        if (opt.hideTopic) v.insertAdjacentHTML("beforeend", ` <span class="badge">${esc(it.label)}</span>`);
        const nx = document.createElement("button"); nx.className = "btn small"; nx.textContent = i + 1 < items.length ? "Next →" : "Finish";
        nx.onclick = () => { i++; draw(); }; $(".qactions", div).appendChild(nx); $("[data-check]", div).remove();
      };
      $("[data-check]", div).onclick = () => {
        let inp; if (q.type === "mcq") { const c = $("input:checked", div); if (!c) { v.textContent = "Pick an option first."; return; } inp = c.value; } else inp = ($(".ansbox", div) || {}).value || "";
        const m = mark(q, inp); $(".ms", div).hidden = false;
        if (m === null) {
          v.innerHTML = `Compare with the mark scheme: <button class="btn small" data-self="1">Got it</button> <button class="btn small ghost" data-self="0">Not yet</button>`;
          $$("[data-self]", v).forEach(b => b.onclick = () => { const ok = b.dataset.self === "1"; v.innerHTML = ok ? `<span class="ok">✓ Got it</span>` : `<span class="bad">✗ Added to your mistake log</span>`; finish(ok, ok ? q.m : 0); });
          return;
        }
        v.innerHTML = m ? `<span class="ok">✓ Correct</span>` : `<span class="bad">✗ Not quite. Read the mark scheme; this one's saved to your mistake log</span>`; finish(!!m, m || 0);
      };
    };
    draw();
  }
  const pick = (s, l, t, n, onlyAuto) => shuffle(questionsFor(s, l, t, { gen: 3 }).map(prepare)).filter(q => !onlyAuto || autoQ(q)).slice(0, n)
    .map(q => ({ q, s, l, t, label: (findTopic(s, l, t) || {}).t || t }));

  /* ---------- topic page: warm-up, key terms, checks, steps, explain-back ---------- */
  function topic(s, l, id) {
    const ts = topicsFor(s, l), i = ts.findIndex(t => t.id === id), prev = i > 0 ? ts[i - 1] : null;
    const w = $("#warmup");
    if (w && prev) {
      const items = pick(s, l, prev.id, 3, true);
      if (items.length) {
        w.innerHTML = `<div class="block warm"><div class="row-between"><h2>Warm-up · 3 questions on last topic</h2><button class="more" id="wgo">Start</button></div>
          <p class="muted small" style="margin:.2em 0 0">Recalling <b>${esc(prev.t)}</b> before learning something new makes both stick better. No notes!</p><div id="wq"></div></div>`;
        $("#wgo").onclick = () => { $("#wgo").remove(); quiz($("#wq"), items, { hideTopic: false }); };
      }
    }
    const c = $("#checkself");
    if (c) {
      const items = pick(s, l, id, 2, true);
      if (items.length) {
        c.innerHTML = `<div class="block check"><div class="row-between"><h2>Check yourself</h2><button class="more" id="cgo">Try 2 questions</button></div><p class="muted small" style="margin:.2em 0 0">Cover the notes above, then answer from memory.</p><div id="cq"></div></div>`;
        $("#cgo").onclick = () => { $("#cgo").remove(); quiz($("#cq"), items); };
      }
    }
    $$("[data-step]").forEach(b => b.onclick = () => {
      const hid = $$(".steps li[hidden]", b.closest(".block")); if (hid.length) hid[0].hidden = false;
      if (hid.length <= 1) { b.textContent = "All steps shown"; b.disabled = true; }
    });
    const ex = $("#explain");
    if (ex) {
      const key = `explain:${s}:${l}:${id}`; $("#exta").value = store.get(key, "");
      $("#exta").oninput = e => store.set(key, e.target.value);
      $("#exgo").onclick = () => { $("#excmp").hidden = false; T.track(2); };
    }
    const sk = $("#skip"); if (sk) sk.onclick = () => { const b = $('[data-tab="practise"]'); b && b.click(); scrollTo({ top: 0, behavior: "smooth" }); };
  }

  /* ---------- review page ---------- */
  function touchedTopics(filterS) {
    const lg = store.get("log", []), last = {};
    lg.forEach(x => { last[x.k] = Math.max(last[x.k] || 0, x.ts); });
    const out = [];
    ORDER.forEach(s => { if (filterS && filterS !== s) return; Object.keys(S[s].levels).filter(l => T.studies(s, l)).forEach(l => topicsFor(s, l, "all").forEach(t => {
      const k = `${s}:${l}:${t.id}`; if (last[k] || isDone(s, l, t.id)) out.push({ s, l, t, last: last[k] || 0, m: T.mastery(s, l, t.id), r: conf(s, l, t.id) });
    })); });
    return out;
  }
  function doNowItems(filterS) {
    const tops = touchedTopics(filterS);
    // Topics the tutor asked them to focus on come up even if they haven't touched them yet.
    const prof = store.get("profile", null), focus = ((prof && prof.focus) || []).filter(f => S[f.s] && (!filterS || f.s === filterS));
    const fts = focus.map(f => { const t = TH.findTopic(f.s, f.l, f.t); return t && (tops.find(y => y.s === f.s && y.l === f.l && y.t.id === f.t) || { s: f.s, l: f.l, t, m: 0, last: 0 }); }).filter(Boolean);
    fts.forEach(x => { if (!tops.includes(x)) tops.push(x); });
    if (!tops.length) return [];
    const now = Date.now(), wk = 7 * 864e5, lastT = store.get("lastTopic", null);
    const recent = tops.filter(x => now - x.last < wk), older = tops.filter(x => now - x.last >= wk).sort((a, b) => a.m - b.m || a.last - b.last);
    const plan = [];
    if (lastT) { const x = tops.find(y => y.s === lastT.s && y.l === lastT.l && y.t.id === lastT.t); if (x) plan.push(x, x); }
    shuffle(fts.slice()).slice(0, 2).forEach(x => plan.push(x));
    shuffle(recent).slice(0, 3).forEach(x => plan.push(x));
    older.slice(0, 3).forEach(x => plan.push(x));
    while (plan.length < 8) plan.push(tops[Math.floor(Math.random() * tops.length)]);
    const items = []; const seen = new Set();
    plan.slice(0, 8).forEach(x => { const c = pick(x.s, x.l, x.t.id, 4, items.filter(y => !autoQ(y.q)).length >= 2).find(y => !seen.has(y.q.q)); if (c) { seen.add(c.q.q); c.label = `${S[x.s].name} · ${x.t.t}`; items.push(c); } });
    return shuffle(items);
  }
  function review() {
    const tab0 = T.qs.get("tab") || "now";
    $("#app").innerHTML = `<div class="page-head"><div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / Review</div><h1>Review</h1>
      <p>Short, regular recall beats long rereading. Do a quick mixed quiz, fix past mistakes, or empty your head onto the page and check what you missed.</p></div></div>
      <div class="wrap" style="padding-top:20px"><div class="tabbar big">${[["now", "Do Now"], ["mistakes", "Mistake log"], ["blurt", "Blurt"], ["plan", "Plan & progress"]].map(([k, n]) => `<button data-tab="${k}" class="${k === tab0 ? "on" : ""}">${n}</button>`).join("")}</div><div id="pane"></div></div>`;
    const show = k => { $$(".tabbar button").forEach(b => b.classList.toggle("on", b.dataset.tab === k)); history.replaceState(null, "", "review.html?tab=" + k); ({ now: paneNow, mistakes: paneMistakes, blurt: paneBlurt, plan: panePlan })[k](); };
    $$(".tabbar button").forEach(b => b.onclick = () => show(b.dataset.tab)); show(tab0);
  }
  function paneNow() {
    const p = $("#pane");
    p.innerHTML = `<div class="block"><div class="row-between"><h2>Do Now · 8 mixed questions</h2><select id="dnS" class="sel"><option value="">All subjects</option>${T.mySubjects().map(k => `<option value="${k}">${S[k].name}</option>`).join("")}</select></div>
      <p class="muted small">Questions come from your last lesson, the past week and older topics, mixed together and without topic labels until you answer. Mixing makes you work out <i>which</i> method to use, the skill exams test.</p><div id="dn"></div><div class="row-center"><button class="btn big" id="dnGo">Start Do Now</button></div></div>`;
    $("#dnGo").onclick = () => {
      const items = doNowItems($("#dnS").value);
      if (!items.length) { $("#dn").innerHTML = `<p class="empty">Nothing to review yet. Open a topic and answer some questions, or mark topics as taught, and they'll start appearing here.</p>`; return; }
      $("#dnGo").parentElement.remove(); quiz($("#dn"), items, { hideTopic: true, after: () => `<p class="muted small">Anything you got wrong is in your <a href="review.html?tab=mistakes">mistake log</a>. Come back tomorrow for another set: spacing it out is what makes it stick.</p>` });
    };
  }
  function paneMistakes() {
    const p = $("#pane"), ms = store.get("mistakes", []), open = ms.filter(m => !m.fixed), fixed = ms.filter(m => m.fixed);
    open.sort((a, b) => (b.c === 2) - (a.c === 2) || b.ts - a.ts);
    p.innerHTML = `<div class="block"><h2>Mistake log · ${open.length} to fix</h2><p class="muted small">Every question you get wrong lands here. Answers you were <b>sure</b> about but got wrong come first: correcting a confident mistake is one of the fastest ways to learn. Retry each until it's right.</p>
      ${open.length ? open.map((m, i) => `<div class="mist" data-i="${ms.indexOf(m)}"><div class="row-between"><span><b>${esc(S[m.s] ? S[m.s].name : m.s)} · ${esc((findTopic(m.s, m.l, m.t) || {}).t || m.t)}</b> ${m.c === 2 ? `<span class="badge r">Confident but wrong</span>` : ""}</span><span class="muted small">${new Date(m.ts).toLocaleDateString("en-GB")}</span></div>
        <div class="mq">${fmt((m.q.q || "").slice(0, 400))}</div><div class="row2"><button class="btn small" data-retry>Retry</button><a class="btn small ghost" href="${url(m.s, m.l, m.t)}">Open topic</a></div><div class="retry"></div></div>`).join("") : `<p class="empty">No mistakes to fix. Nice!</p>`}
      ${fixed.length ? `<p class="muted small">${fixed.length} mistake${fixed.length > 1 ? "s" : ""} fixed so far.</p>` : ""}</div>`;
    $$(".mist").forEach(d => { const m = ms[+d.dataset.i]; $("[data-retry]", d).onclick = () => {
      const q = m.q; quiz($(".retry", d), [{ q, s: m.s, l: m.l, t: m.t, label: "Retry" }], { onDone: sc => { if (sc >= q.m * 0.6) { const all = store.get("mistakes", []); const x = all.find(y => y.ts === m.ts && y.sig === m.sig); if (x) { x.fixed = 1; store.set("mistakes", all); } } } });
    }; });
  }
  function paneBlurt() {
    const p = $("#pane"), last = store.get("lastTopic", null);
    const opts = T.mySubjects().map(s => T.myLevels(s).map(l => `<optgroup label="${S[s].name} ${LEVELS[l]}">${topicsFor(s, l, "all").filter(t => t.p && t.p.length).map(t => `<option value="${s}|${l}|${t.id}" ${last && last.s === s && last.l === l && last.t === t.id ? "selected" : ""}>${esc(t.t)}</option>`).join("")}</optgroup>`).join("")).join("");
    p.innerHTML = `<div class="block"><h2>Blurt · brain dump</h2><p class="muted small">Pick a topic, start the timer and write down <b>everything</b> you remember without looking. Then check your page against the key points and see what's missing. It's harder than rereading, which is exactly why it works.</p>
      <div class="row2"><select id="bt" class="sel">${opts}</select><select id="bm" class="sel"><option value="3">3 minutes</option><option value="5" selected>5 minutes</option><option value="10">10 minutes</option></select><button class="btn" id="bgo">Start</button></div>
      <div id="bz" hidden><div class="row-between"><b id="btime" class="timer"></b><button class="btn small ghost" id="bstop">I'm done, check it</button></div><textarea id="bta" class="notes" rows="12" placeholder="Write everything you can remember: definitions, equations, diagrams in words, examples…"></textarea></div><div id="bres"></div></div>`;
    let tm = null;
    $("#bgo").onclick = () => {
      const [s, l, t] = $("#bt").value.split("|"); let left = +$("#bm").value * 60; $("#bz").hidden = false; $("#bres").innerHTML = ""; $("#bta").value = ""; $("#bta").focus();
      const tick = () => { $("#btime").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; if (left-- <= 0) stop(); };
      clearInterval(tm); tick(); tm = setInterval(tick, 1000);
      const stop = () => {
        clearInterval(tm); const tp = findTopic(s, l, t), text = $("#bta").value.toLowerCase();
        const pts = tp.p.map(x => { const key = (x.match(/\*\*(.+?)\*\*/g) || []).map(y => y.replace(/\*\*/g, "").toLowerCase()); const hit = key.length ? key.some(k => text.includes(k.split(/[ (]/)[0])) : false; return { x, hit }; });
        $("#bres").innerHTML = `<h3 style="margin-top:16px">Tick what you included</h3><p class="muted small">Ones that look covered are pre-ticked from key words, so adjust them honestly.</p>
          <div class="blurt-list">${pts.map((o, i) => `<label class="chk"><input type="checkbox" data-b="${i}" ${o.hit ? "checked" : ""}> ${fmt(o.x)}</label>`).join("")}</div>
          <div class="row2"><button class="btn" id="bsave">Save result</button><a class="btn ghost" href="${url(s, l, t)}">Reread the missing points</a></div><p id="bsum" class="muted"></p>`;
        $("#bsave").onclick = () => { const n = $$("[data-b]").filter(x => x.checked).length; const all = store.get("blurts", []); all.unshift({ s, l, t, n, of: pts.length, ts: Date.now() }); store.set("blurts", all.slice(0, 100));
          T.recordAttempt(s, l, t, n / pts.length >= .7, {}); T.track(5); $("#bsum").textContent = `Saved: ${n} of ${pts.length} key points recalled. Try the same topic again in a few days.`; };
      };
      $("#bstop").onclick = stop;
    };
  }
  function nextReviews() {
    const dte = T.daysToExam(), gap = dte && dte > 0 ? Math.max(1, Math.min(14, Math.round(dte * 0.15))) : 7;
    const tops = touchedTopics(), now = Date.now();
    const due = tops.filter(x => x.last && (now - x.last) / 864e5 >= (x.m >= 4 ? gap * 2 : x.m >= 3 ? gap : Math.max(1, gap / 2))).sort((a, b) => a.m - b.m || a.last - b.last);
    const weak = tops.filter(x => x.m <= 2 || x.r === "r").sort((a, b) => a.m - b.m);
    return { gap, due, weak };
  }
  function ladder(s, l) {
    const ts = topicsFor(s, l), cnt = [0, 0, 0, 0, 0]; ts.forEach(t => cnt[T.mastery(s, l, t.id)]++);
    return { cnt, total: ts.length, html: `<div class="ladder" title="${T.LEVELS_M.map((n, i) => `${n}: ${cnt[i]}`).join(" · ")}">${[4, 3, 2, 1].map(i => cnt[i] ? `<span class="lv${i}" style="flex:${cnt[i]}"></span>` : "").join("")}${cnt[0] ? `<span class="lv0" style="flex:${cnt[0]}"></span>` : ""}</div>` };
  }
  function calibration() {
    const lg = store.get("log", []).filter(x => x.c != null), b = [0, 1, 2].map(c => { const a = lg.filter(x => x.c === c); return { n: a.length, acc: a.length ? Math.round(100 * a.reduce((s, x) => s + x.ok, 0) / a.length) : null }; });
    return `<div class="calib">${[["Sure", 2], ["Unsure", 1], ["Guessing", 0]].map(([n, c]) => `<div class="cb"><span>${n}</span><div class="hbar"><span style="width:${b[c].acc || 0}%"></span></div><b>${b[c].acc == null ? "–" : b[c].acc + "%"}</b><small class="muted">${b[c].n} answers</small></div>`).join("")}</div>
      <p class="muted small">If “Sure” isn't near 100%, some things feel known but aren't yet. Those are the ones to test, not reread.</p>`;
  }
  function panePlan() {
    const p = $("#pane"), r = nextReviews(), dte = T.daysToExam(), wd = T.weekDays(), wg = T.weekGoal();
    const sr = store.get("sr", {}), dueCards = Object.values(sr).filter(x => x.due <= Date.now()).length;
    const late = new Date().getHours() >= 23 || new Date().getHours() < 5;
    const row = x => `<li><a href="${url(x.s, x.l, x.t.id)}">${esc(S[x.s].name)} · ${esc(x.t.t)}</a> <span class="mtag m${x.m}">${T.LEVELS_M[x.m]}</span>${x.last ? ` <span class="muted small">last practised ${(d => d < 1 ? "today" : d < 2 ? "yesterday" : d + " days ago")(Math.floor((Date.now() - x.last) / 864e5))}</span>` : ""}</li>`;
    p.innerHTML = `${late ? `<div class="block nudge">It's late. Sleep is when today's learning gets stored, so a good night now will do more than another hour of revision.</div>` : ""}
      <div class="grid two"><div class="block"><h2>Exam date & weekly goal</h2>
        <label class="mini-label">Next exam date<input type="date" id="ed" class="sel" value="${T.examDate()}"></label>
        <label class="mini-label">Days a week to practise<select id="wg" class="sel">${[2, 3, 4, 5, 6, 7].map(n => `<option ${n === wg ? "selected" : ""}>${n}</option>`).join("")}</select></label>
        <p>${dte != null ? `<b>${dte} days</b> to go. ` : ""}This week: <b>${wd} of ${wg} days</b> done, ${T.attemptsThisWeek()} questions answered.</p>
        <p class="muted small">Short sessions on most days beat one long cram. Missing a day is fine: the goal is weekly, not a streak.</p></div>
      <div class="block"><h2>Today</h2><ul class="points">
        <li><a href="review.html?tab=now">Do Now</a>: 8 mixed questions (about 10 minutes)</li>
        <li><a href="flashcards.html">${dueCards} flashcard${dueCards === 1 ? "" : "s"} due</a></li>
        <li><a href="review.html?tab=mistakes">${store.get("mistakes", []).filter(m => !m.fixed).length} mistakes to fix</a></li></ul>
        <p class="muted small">Review gap right now: about every ${r.gap} day${r.gap > 1 ? "s" : ""}${dte ? ", shrinking as the exam gets closer" : ""}.</p></div></div>
      <div class="grid two"><div class="block"><h2>Due for review (spacing)</h2>${r.due.length ? `<ol class="points">${r.due.slice(0, 10).map(row).join("")}</ol>` : `<p class="muted">Nothing due yet.</p>`}</div>
      <div class="block"><h2>Weakest topics</h2>${r.weak.length ? `<ol class="points">${r.weak.slice(0, 10).map(row).join("")}</ol>` : `<p class="muted">No weak topics yet.</p>`}</div></div>
      <div class="block"><h2>Mastery by course</h2><p class="muted small">A topic is <b>Mastered</b> only after high accuracy on <b>two different days</b>, because remembering it later is what counts, not getting it right straight after reading.</p>
        ${ORDER.map(s => Object.keys(S[s].levels).map(l => { const g = ladder(s, l); return g.cnt.slice(1).some(Boolean) ? `<div class="lad-row"><span>${S[s].name} ${LEVELS[l]}</span>${g.html}<small class="muted">${g.cnt[4]} mastered / ${g.total}</small></div>` : ""; }).join("")).join("") || `<p class="muted">Answer some questions to start your ladder.</p>`}
        <div class="lad-key">${[4, 3, 2, 1, 0].map(i => `<span><i class="lv${i}"></i>${T.LEVELS_M[i]}</span>`).join("")}</div></div>
      <div class="block"><h2>How well do you know what you know?</h2>${calibration()}</div>`;
    $("#ed").onchange = e => { store.set("examDate", e.target.value); panePlan(); };
    $("#wg").onchange = e => { store.set("weekGoal", +e.target.value); panePlan(); };
  }

  /* ---------- the lesson player: a full lesson in stages (Rosenshine / I do – we do – you do) ---------- */
  function lesson(box, s, l, id) {
    const t = findTopic(s, l, id); if (!t) return;
    if (window.FULL && FULL.get(s, l, id)) { FULL.mount(box, s, l, id); return; }
    const ts = topicsFor(s, l), i = ts.findIndex(x => x.id === id), prev = i > 0 ? ts[i - 1] : null, next = i >= 0 && i + 1 < ts.length ? ts[i + 1] : null;
    const plain = x => String(x || "").replace(/\*\*/g, "");
    const pts = t.p || [], terms = [...new Set(pts.flatMap(x => (x.match(/\*\*(.+?)\*\*/g) || []).map(y => y.replace(/\*\*/g, ""))))].filter(k => k.length > 3 && !/^(add|subtract|multiply|divide|always|never|only|not|same|both|must|more|less|half|double|equal|different)$/i.test(k));
    const used = new Set();
    const take = (n, onlyAuto, from) => { const pool = shuffle(questionsFor(s, l, from || id, { gen: 4 }).map(prepare)).filter(q => !used.has(q.q) && (!onlyAuto || autoQ(q)));
      const out = pool.slice(0, n); out.forEach(q => used.add(q.q)); return out.map(q => ({ q, s, l, t: from || id, label: t.t })); };
    const an = T.anims(t);
    const paras = (t.x || t.s || "").split("\n").filter(Boolean);
    const sents = paras.join(" ").match(/[^.!?]+[.!?]+(\s|$)/g) || [paras.join(" ")];
    const half = Math.ceil(sents.length / 2);
    const chunks = [];
    chunks.push({ h: "The big idea", body: `<p>${fmt(sents.slice(0, half).join(" ").trim())}</p>` });
    if (sents.length > half) chunks.push({ h: "Going further", body: `<p>${fmt(sents.slice(half).join(" ").trim())}</p>` });
    for (let k = 0; k < pts.length; k += 2) chunks.push({ h: `Key idea${pts.length > 2 ? ` ${k / 2 + 1}` : ""}`, body: `<ul class="points">${pts.slice(k, k + 2).map(x => `<li>${fmt(x)}</li>`).join("")}</ul>` });
    // Every animation sits in the lesson: each goes beside the idea it matches best, and any left over share one step.
    const words = x => new Set((plain(String(x)).toLowerCase().match(/[a-z]{4,}/g) || []).map(w => w.slice(0, 5)));
    const rest = an.slice(1).map(a => ({ a, w: words((window.ANIMS[a] || {}).title || "") })), pairs = [];
    chunks.forEach((c, k) => { const w = words(c.body.replace(/<[^>]+>/g, " ")); rest.forEach(r => { const n = [...r.w].filter(x => w.has(x)).length; if (n) pairs.push([n / r.w.size, k, r]); }); });
    pairs.sort((x, y) => y[0] - x[0] || x[1] - y[1]).forEach(([, k, r]) => { if (!r.used && !chunks[k].anim){ chunks[k].anim = r.a; r.used = 1; } });
    const spare = rest.filter(r => !r.used).map(r => r.a);
    if (an.length) chunks.splice(Math.min(2, chunks.length), 0, { h: "See it", anim: an[0], body: `<p class="muted small">Before you press or move anything, say what you think will happen.</p>` });
    if (spare.length) chunks.push({ h: spare.length > 1 ? "More to see" : "See it another way", anims: spare, body: "" });
    if (t.an) chunks.push({ h: "Think of it like this", body: `<p>${fmt(t.an)}</p>` });
    const teach = [];
    chunks.forEach((c, k) => { teach.push({ kind: "teach", name: c.h, c }); if (k % 2 === 1 && k < chunks.length - 1) teach.push({ kind: "check", name: "Quick check" }); });
    const goals = pts.slice(0, 4).map(x => plain(x).split(/[;:]|\. /)[0].replace(/\.$/, ""));
    const stages = [
      { kind: "goals", name: "Goals" },
      { kind: "starter", name: "Starter" },
      ...teach,
      t.ex ? { kind: "ido", name: "Worked example" } : null,
      { kind: "wedo", name: "Your turn, with help" },
      { kind: "youdo", name: "Practice" },
      { kind: "exit", name: "Exit ticket" },
      { kind: "summary", name: "Summary" }].filter(Boolean);
    const key = `lessonStage:${s}:${l}:${id}`;
    let at = Math.min(store.get(key, 0), stages.length - 1);
    const go = n => { at = Math.max(0, Math.min(stages.length - 1, n)); store.set(key, at); draw(); box.scrollIntoView({ behavior: "smooth", block: "start" }); };
    const nav = (label = "Continue") => `<div class="ls-nav">${at ? `<button class="btn ghost" data-back>← Back</button>` : "<span></span>"}${at < stages.length - 1 ? `<button class="btn" data-next>${label} →</button>` : ""}</div>`;
    function draw() {
      const st = stages[at];
      if (st.kind === "summary") store.set(`lessonDone:${s}:${l}:${id}`, Date.now());
      const bar = `<div class="ls-top"><div class="ls-steps" role="list">${stages.map((x, k) => `<button role="listitem" class="ls-dot ${k < at ? "past" : ""} ${k === at ? "now" : ""}" data-jump="${k}" title="${esc(x.name)}" aria-label="Stage ${k + 1}: ${esc(x.name)}"></button>`).join("")}</div><span class="muted small">Step ${at + 1} of ${stages.length} · <b>${esc(st.name)}</b></span></div>`;
      let body = "";
      if (st.kind === "goals") body = `<h2>${esc(t.t)}</h2><p class="lede">${esc(t.s || "")}</p>
        ${goals.length ? `<p class="label">In this lesson</p><ul class="goals">${goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul>` : ""}
        ${terms.length ? `<p class="label">Words you'll meet</p><div class="term-chips">${terms.map(k => `<span class="term">${esc(k)}</span>`).join("")}</div>` : ""}
        <p class="muted small">${stages.length} short steps. Your place is saved if you stop. Keep a pen and paper ready; writing working out helps it stick.</p>${nav("Start the lesson")}
        <p class="small"><button class="more" data-jumpkind="exit">Know this already? Go straight to the exit ticket →</button></p>`;
      else if (st.kind === "starter") body = prev ? `<h2>Starter: what do you remember?</h2><p>Three quick questions on <b>${esc(prev.t)}</b>, from memory. Getting some wrong is fine. Trying to remember is what strengthens it.</p><div id="lsq"></div>${nav()}`
        : `<h2>Starter: what do you already know?</h2><p>Before we begin, jot down anything you already know about <b>${esc(t.t)}</b>, or a question you'd like answered.</p><textarea class="notes" rows="3" placeholder="Anything you know…"></textarea>${nav()}`;
      else if (st.kind === "teach") body = `<h2>${esc(st.c.h)}</h2>${st.c.body}${st.c.anim ? `<div class="sim ls-sim" data-anim="${st.c.anim}"></div>` : ""}${st.c.anims ? `${st.c.anims.length > 1 ? `<div class="ls-pick">${st.c.anims.map((x, k) => `<button class="btn ghost small ${k ? "" : "on"}" data-sim="${x}">${esc((window.ANIMS[x] || {}).title || "Animation " + (k + 1))}</button>`).join("")}</div>` : ""}<div id="lssim"></div>` : ""}${nav()}`;
      else if (st.kind === "check") body = `<h2>Quick check</h2><p class="muted">Cover what you've just read and answer from memory.</p><div id="lsq"></div>${nav()}`;
      else if (st.kind === "ido") { const steps = t.ex.split("\n").filter(x => x.trim());
        body = `<h2>Worked example</h2><p class="muted">Watch how it's done. Before each step appears, say what you think comes next.</p><ol class="steps mono">${steps.map((x, k) => `<li ${k > 0 ? "hidden" : ""}>${fmt(x)}</li>`).join("")}</ol>
          ${steps.length > 1 ? `<button class="btn small ghost" data-step>Show next step</button>` : ""}${t.mis ? `<div class="warnbox"><b>Watch out for</b><ul>${t.mis.map(m => `<li>${fmt(m)}</li>`).join("")}</ul></div>` : ""}${nav()}`; }
      else if (st.kind === "wedo") body = `<h2>Your turn, with help</h2><p class="muted">Try this one. If you get stuck, take a hint, then check against the full method.</p><div id="lswe"></div>${nav()}`;
      else if (st.kind === "youdo") body = `<h2>Practice</h2><p class="muted">Now on your own. They start easy and get harder. Say how sure you are before checking each answer.</p><div id="lsq"></div><div class="fl-more no-print"><b>Want more?</b><button class="btn" id="lsmore">+ 5 more questions</button></div>${nav()}`;
      else if (st.kind === "exit") body = `<h2>Exit ticket</h2><p class="muted">Three final questions to see how secure this is.</p><div id="lsq"></div>${nav("Finish")}`;
      else if (st.kind === "summary") body = `<h2>Summary</h2><p class="label">Key points</p><ul class="points">${pts.map(x => `<li>${fmt(x)}</li>`).join("")}</ul>
        <p class="label">Explain it back</p><p class="muted small">In two or three sentences, explain this topic to a friend. Then compare with the key points above.</p><textarea class="notes" id="lsexp" rows="3"></textarea>
        <p class="label">Homework</p><ul class="points"><li>Flashcards for this topic: <button class="more" data-tab-go="cards">study them now →</button></li><li>Tomorrow: a <a href="review.html?tab=now">Do Now</a> quiz brings this topic back.</li><li>In 3–4 days: <a href="review.html?tab=blurt">blurt</a> everything you remember about ${esc(t.t)}.</li></ul>
        <div class="ls-nav"><button class="btn ghost" data-back>← Back</button><span class="row2" style="margin:0">${isDone(s, l, id) ? `<span class="badge">Marked as taught</span>` : `<button class="btn ghost" data-taught>Mark as taught</button>`}${next ? `<a class="btn" href="${url(s, l, next.id)}">Next lesson: ${esc(next.t)} →</a>` : ""}</span></div>`;
      box.innerHTML = `<div class="lesson-card">${bar}<div class="ls-body">${body}</div></div>`;
      $$("[data-jump]", box).forEach(b => b.onclick = () => go(+b.dataset.jump));
      $$("[data-jumpkind]", box).forEach(b => b.onclick = () => go(stages.findIndex(x => x.kind === b.dataset.jumpkind)));
      const nb = $("[data-next]", box); if (nb) nb.onclick = () => go(at + 1);
      const bb = $("[data-back]", box); if (bb) bb.onclick = () => go(at - 1);
      const sb = $("[data-step]", box); if (sb) sb.onclick = () => { const h = $$(".steps li[hidden]", box); if (h.length) h[0].hidden = false; if (h.length <= 1) { sb.textContent = "All steps shown"; sb.disabled = true; } };
      const tg = $("[data-tab-go]", box); if (tg) tg.onclick = () => { const b = document.querySelector(`.tab-row [data-tab="${tg.dataset.tabGo}"]`); b && b.click(); };
      const tk = $("[data-taught]", box); if (tk) tk.onclick = () => { const b = document.querySelector("#done"); if (b) b.click(); tk.outerHTML = `<span class="badge">Marked as taught</span>`; };
      const ex = $("#lsexp", box); if (ex) { const k2 = `explain:${s}:${l}:${id}`; ex.value = store.get(k2, ""); ex.oninput = e => store.set(k2, e.target.value); }
      const sim = $(".ls-sim", box); if (sim && window.KIT) KIT.mount(sim, sim.dataset.anim, "h3");
      if (st.c && st.c.anims && window.KIT){ const put = x => { $("#lssim", box).innerHTML = `<div class="sim ls-sim"></div>`; KIT.mount($(".ls-sim", box), x, "h3"); $$("[data-sim]", box).forEach(b => b.classList.toggle("on", b.dataset.sim === x)); }; $$("[data-sim]", box).forEach(b => b.onclick = () => put(b.dataset.sim)); put(st.c.anims[0]); }
      const qb = $("#lsq", box);
      if (qb) {
        let items = [];
        if (st.kind === "starter" && prev) items = take(3, true, prev.id).map(x => ({ ...x, label: prev.t }));
        else if (st.kind === "check") items = take(1, true);
        else if (st.kind === "youdo") items = take(5, false).sort((a, b) => (a.q.d || 1) - (b.q.d || 1));
        else if (st.kind === "exit") items = take(3, true).concat(take(3, false)).slice(0, 3);
        if (items.length) quiz(qb, items, { after: (sc, mx) => st.kind === "exit" ? (sc >= mx * .8 ? `<p class="ok">Secure for today. It'll come back in Do Now so it stays that way.</p>` : sc >= mx * .5 ? `<p>Nearly there. Have another look at the worked example and the Exam questions tab.</p>` : `<p class="bad">Not secure yet. Go back through the lesson or read the Notes tab, then try the Exam questions tab.</p>`) : "" });
        else qb.innerHTML = `<p class="muted">No questions for this step yet.</p>`;
      }
      const mo = $("#lsmore", box); if (mo) mo.onclick = () => { const add = take(5, false).sort((a, b) => (a.q.d || 1) - (b.q.d || 1)); if (!add.length) { mo.disabled = true; mo.textContent = "That's all of them for this topic"; return; } const d = document.createElement("div"); d.className = "ls-extra"; mo.parentNode.before(d); quiz(d, add); d.scrollIntoView({ behavior: "smooth", block: "start" }); };
      const we = $("#lswe", box);
      if (we) {
        const it = take(1, true)[0] || take(1, false)[0];
        if (!it) we.innerHTML = `<p class="muted">No guided question for this topic yet.</p>`;
        else { const ms = msText(it.q), hint = String(ms).split(/\n|→|;|\. /)[0];
          we.innerHTML = `<div class="hintbar"><button class="btn small ghost" id="hint1">Show a hint</button><span id="hinttxt" class="muted" hidden><b>Hint:</b> ${fmt(hint)}</span></div><div id="weq"></div>`;
          $("#hint1", we).onclick = () => { $("#hinttxt", we).hidden = false; $("#hint1", we).remove(); };
          quiz($("#weq", we), [it]); }
      }
    }
    draw();
  }
  window.LEARN = { lesson, topic, review, quiz, ladder, calibration, nextReviews, doNowItems };
})();
