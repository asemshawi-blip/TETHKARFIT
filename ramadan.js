/* تحدي رمضان 30 يومًا — نقاط وشارات التزام فقط، بلا جوائز.
   التبويب مخفي افتراضيًا عن المتدربات، ويظهر للمشرف دائمًا مع معاينة كاملة للمهام والنقاط والشارات لا تُحفظ ولا تصل إلى المتدربات.
   المشرف يتحكم بالإظهار/الإخفاء وتاريخ البدء عبر app_settings (k='ramadan')،
   فيُظهَر التحدي مع بدء رمضان. تقدّم كل متدربة يُحفظ على جهازها فقط
   (localStorage)، فلا تُكتب بيانات جديدة عن المتدربات في Supabase. */
(function () {
  const TASKS = [
    ["workout", "🏋️", "تمرين اليوم", "تمرينك المقرر أو نشاط خفيف يناسب يومك"],
    ["iftar", "🍽️", "فطور متوازن", "إفطار متوازن: بروتين وخضار وكربوهيدرات معتدلة"],
    ["suhoor", "🌙", "السحور", "سحور مشبع ببروتين وألياف وماء"],
    ["water", "💧", "شرب الماء", "وزّعي الماء بين الإفطار والسحور"],
    ["walk", "🚶‍♀️", "المشي", "مشي خفيف بعد الإفطار أو حسب طاقتك"],
    ["sleep", "😴", "النوم", "نوم كافٍ ومنتظم قدر الإمكان"]
  ];
  const BADGES = [[60, "🌙", "بداية الالتزام"], [420, "⭐", "أسبوع الالتزام"], [900, "🔥", "نصف الطريق"], [1800, "🏆", "إتمام التحدي"]];
  let cfg = null, viewDay = null, loaded = false, loading = null, previewProg = {};
  const $id = id => document.getElementById(id);
  const isCoach = () => typeof S !== "undefined" && !!S.coach;
  const safeStart = () => (cfg && /^\d{4}-\d{2}-\d{2}$/.test(cfg.start || "")) ? cfg.start : "";
  const shown = () => !!(cfg && cfg.enabled && safeStart()); const isPreview = () => isCoach() && (!shown() || curDay() < 1);
  function today0() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function curDay() {
    const s = safeStart(); if (!s) return 0;
    return Math.floor((today0() - new Date(s + "T00:00:00")) / 864e5) + 1;
  }
  const key = () => "rm30_" + (typeof S !== "undefined" && S.me ? S.me : "guest");
  function prog() { try { return JSON.parse(localStorage.getItem(key()) || "{}"); } catch (e) { return {}; } }
  function save(p) { try { localStorage.setItem(key(), JSON.stringify(p)); } catch (e) {} }
  function points(p) {
    let n = 0;
    Object.values(p).forEach(d => { if (d && typeof d === "object") TASKS.forEach(t => { if (d[t[0]]) n += 10; }); });
    return n;
  }
  function loadCfg() {
    if (loaded) return Promise.resolve();
    if (loading) return loading;
    loading = (async () => {
      try {
        const { data } = await sb.from("app_settings").select("v").eq("k", "ramadan").maybeSingle();
        cfg = data && data.v ? JSON.parse(data.v) : { enabled: false, start: "" };
      } catch (e) { cfg = { enabled: false, start: "" }; }
      loaded = true;
    })();
    return loading;
  }
  const bar = (pct, label) => `<div style="margin:10px 0"><div class="mut">${label} — ${pct}%</div><div style="height:12px;background:#ffffff1f;border-radius:8px;overflow:hidden"><div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--a),var(--b));border-radius:8px;transition:width .3s"></div></div></div>`;
  function coachBox() {
    if (!isCoach()) return "";
    return `<div class="card"><h3>⚙️ إعدادات المشرف — تحدي رمضان</h3>
      <label style="display:flex;gap:8px;align-items:center;font-size:15px;color:#fff"><input id="rm_en" type="checkbox" style="width:auto" ${cfg && cfg.enabled ? "checked" : ""}> إظهار تبويب التحدي للمتدربات</label>
      <label>تاريخ أول يوم رمضان</label><input id="rm_start" type="date" value="${safeStart()}">
      <button class="btn" onclick="rmSave()">حفظ الإعدادات</button>
      <p class="mut">التبويب مخفي عن المتدربات افتراضيًا وتظهر لك وحدك معاينة كاملة لا تصل إلى المتدربات، وتجربة مهامها لا تُحفظ، وخيار الإظهار منفصل تمامًا عنها. فعّله مع بدء رمضان بعد تحديد تاريخ اليوم الأول، ويمكنك إخفاؤه في أي وقت بإلغاء الخيار والحفظ. تقدّم كل متدربة محفوظ على جهازها، ولا يظهر هنا.</p></div>`;
  }
  function view() {
    const main = document.querySelector("#app main"); if (!main) return;
    document.querySelectorAll("#app nav .tab").forEach(b => b.classList.toggle("on", b.id === "rmTab"));
    if (!loaded) {
      main.innerHTML = `<h2>🌙 تحدي رمضان 30 يومًا</h2><div class="card"><p class="mut">جارٍ التحميل…</p></div>`;
      loadCfg().then(view); return;
    }
    const cd = curDay(), preview = isPreview(), p = preview ? previewProg : prog(), pts = points(p), done = pts / 10;
    let h = `<h2>🌙 تحدي رمضان 30 يومًا</h2>`; if (preview) h += '<div class="card"><p><b>👁️ معاينة المشرف فقط</b></p><p class="mut">' + (shown() ? "التحدي ظاهر للمتدربات لكنه لم يبدأ بعد؛ هذه معاينة كاملة لك وحدك." : "التحدي مخفي حاليًا عن المتدربات؛ هذه معاينة كاملة لك وحدك.") + ' جرّب الأيام والمهام والنقاط والشارات بحرية — تجربتك هنا لا تُحفظ ولا تغيّر بيانات أي متدربة. إعدادات الإظهار للمتدربات منفصلة وتوجد أسفل المعاينة.</p></div>';
    if (!shown() && !preview) {
      h += `<div class="card"><p>التحدي مخفي حاليًا عن المتدربات 🌙</p><p class="mut">لن يظهر تبويبه لهن حتى تُظهريه من إعدادات المشرف مع بدء رمضان: مهام يومية بسيطة، ونقاط وشارات التزام فقط — بلا جوائز.</p></div>` + coachBox();
      main.innerHTML = h; return;
    }
    if (cd < 1 && !preview) {
      h += `<div class="card"><p>يبدأ التحدي بعد ${1 - cd} ${1 - cd === 1 ? "يوم" : "أيام"} 🌙</p><p class="mut">أول يوم: ${safeStart()}. استعدي لمهام يومية: تمرين، فطور متوازن، سحور، ماء، مشي، ونوم — بنقاط وشارات التزام فقط.</p></div>` + coachBox();
      main.innerHTML = h; return;
    }
    const last = preview ? 30 : Math.min(cd, 30), ended = !preview && cd > 30;
    if (viewDay === null || viewDay > last || viewDay < 1) viewDay = preview ? 1 : last;
    const dayP = p[viewDay] || {}, dayDone = TASKS.filter(t => dayP[t[0]]).length;
    h += `<div class="card" style="text-align:center">
      <div class="big">${preview ? "👁️ معاينة المشرف" : ended ? "انتهى التحدي 🎉" : "اليوم " + cd + "<small> من 30</small>"}</div>
      <p class="mut">⭐ نقاطك: <b style="color:#fff">${pts}</b> من 1800 · مهام منجزة: ${done} من 180</p>
      ${bar(Math.round(done / 180 * 100), "تقدمك في التحدي كاملًا")}
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:12px">
      ${BADGES.map(b => `<div style="background:#ffffff12;border-radius:12px;padding:10px 14px;opacity:${pts >= b[0] ? 1 : .35}"><div style="font-size:26px">${b[1]}</div><b>${b[2]}</b><br><span class="mut">${b[0]} نقطة</span></div>`).join("")}
      </div><p class="mut">شارات التزام فقط — بلا جوائز 🌙</p></div>`;
    h += `<div class="chips">${Array.from({ length: last }, (_, i) => i + 1).map(d => `<button class="chip ${d === viewDay ? "on" : ""}" onclick="rmDay(${d})">يوم ${d}${d === cd ? " · اليوم" : ""}</button>`).join("")}</div>`;
    h += `<div class="card"><h3>مهام اليوم ${viewDay}</h3>${bar(Math.round(dayDone / 6 * 100), "تقدم هذا اليوم")}
      ${TASKS.map(t => {
        const on = !!dayP[t[0]];
        return `<div class="row"><div><b>${t[1]} ${t[2]}</b><br><span class="mut">${t[3]}</span></div><button class="btn ${on ? "" : "alt"}" ${ended ? "disabled" : ""} onclick="rmToggle('${t[0]}')">${on ? "تم ✓" : "إتمام"}</button></div>`;
      }).join("")}
      <p class="mut">كل مهمة بـ10 نقاط، ويمكنك إتمام مهام أيام سابقة من أزرار الأيام أعلاه. زر «تم ✓» يلغي الإتمام عند النقر مجددًا.</p></div>`;
    h += coachBox();
    main.innerHTML = h;
  }
  window.rmDay = d => { viewDay = d; view(); };
  window.rmToggle = k => {
    const preview = isPreview(), p = preview ? previewProg : prog(); p[viewDay] = p[viewDay] || {};
    p[viewDay][k] = !p[viewDay][k]; if (!preview) save(p); view();
  };
  window.rmSave = async () => {
    const en = $id("rm_en").checked, st = $id("rm_start").value;
    if (en && !st) return alert("حدّدي تاريخ أول يوم رمضان قبل الإظهار");
    const { error } = await sb.from("app_settings").upsert([{ k: "ramadan", v: JSON.stringify({ enabled: en, start: st }) }]);
    if (error) return alert(error.message);
    cfg = { enabled: en, start: st }; viewDay = null;
    alert(en ? "أصبح تبويب تحدي رمضان ظاهرًا للمتدربات 🌙" : "أصبح تبويب تحدي رمضان مخفيًا عن المتدربات");
    view();
  };
  function addTab() {
    const nav = document.querySelector("#app nav");
    if (!nav || $id("rmTab")) return;
    const b = document.createElement("button");
    b.className = "tab"; b.id = "rmTab"; b.textContent = "🌙 تحدي رمضان";
    b.onclick = () => { viewDay = null; view(); };
    nav.appendChild(b);
  }
  function inject() {
    if (!document.querySelector("#app nav") || $id("rmTab")) return;
    if (isCoach()) { addTab(); return; }
    /* المتدربة: لا يظهر التبويب إلا بعد أن يُظهره المشرف مع تاريخ البدء */
    loadCfg().then(() => { if (shown()) addTab(); });
  }
  new MutationObserver(inject).observe(document.getElementById("app"), { childList: true });
  inject();
})();
