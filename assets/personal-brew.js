// Owner records live only for the current view. Never add them to the public catalog.
function personalBrew({
  app,
  esc,
  ic,
  btn,
  goBtn,
  lead,
  endSession,
  go,
  admin,
  dialog,
  toast,
  refresh,
}) {
  const $ = (id) => document.getElementById(id);
  const stage = cupRecipe.stage;
  const stamp = (n) =>
    Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0");
  function seconds(raw) {
    const s = raw?.trim() || "";
    const m = /^(\d+):([0-5]?\d)$/.exec(s);
    const t = m
      ? Number(m[1]) * 60 + Number(m[2])
      : /^\d+(\.\d+)?$/.test(s)
        ? Number(s)
        : NaN;
    return t <= 86400 ? t : NaN;
  }
  const clock = (raw) =>
    Number.isFinite(seconds(raw)) ? stamp(Math.round(seconds(raw))) : "—";
  const measure = (v, u) => (v != null && v !== "" ? v + u : "—");
  const normalize = (s) =>
    String(s || "")
      .normalize("NFC")
      .replace(/\s/g, "")
      .toLowerCase();
  const edit = (id) => "predict?recipe=" + id;
  const compare = (id) => "recipes/compare?recipe=" + id;
  const timer = (id) => "recipes/timer/" + id;
  const label = (r) =>
    r.private
      ? '<span class="pbTag">' + ic("lock") + "나만의 레시피</span>"
      : '<span class="tag">' +
        esc((r.src?.includes("youtu") ? "유튜브 · " : "도감 · ") + r.author) +
        "</span>";
  let recipes = [],
    generation = 0,
    active = null,
    interval,
    sound,
    wake,
    state = "";
  const running = () => !!active;
  function canLeave() {
    return (
      !active ||
      confirm("추출 중이에요. 저장하지 않은 시간을 버리고 이동할까요?")
    );
  }
  window.addEventListener("beforeunload", (e) => {
    if (active) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  async function keepAwake() {
    if (!active || document.hidden || !navigator.wakeLock || wake) return;
    const run = active;
    try {
      const lock = await navigator.wakeLock.request("screen");
      if (active !== run || wake) {
        lock.release();
        return;
      }
      wake = lock;
      lock.addEventListener("release", () => {
        if (wake === lock) wake = null;
      });
    } catch {
      /* Screen wake locks are optional. */
    }
  }
  document.addEventListener("visibilitychange", () => {
    if (active && !document.hidden) {
      tick();
      keepAwake();
    }
  });
  function clear() {
    generation++;
    recipes = [];
    state = "";
    stopClock();
    sound?.close();
    sound = null;
  }
  function stopClock() {
    clearInterval(interval);
    active = null;
    wake?.release().catch(() => {});
    wake = null;
  }
  async function load(done) {
    if (!admin()) {
      done();
      return;
    }
    const ticket = ++generation;
    state = "loading";
    try {
      const data = await cupNotes.request("predictions");
      if (!admin() || ticket !== generation) return;
      recipes = data.recipes
        .filter(
          (r) =>
            r.input &&
            Array.isArray(r.input.rows) &&
            /^[a-f0-9-]{36}$/.test(r.id),
        )
        .map(own);
      state = "ready";
    } catch (e) {
      if (ticket !== generation) return;
      if (e.status === 401) return endSession();
      state = "error";
    }
    done();
  }
  function status() {
    if (state === "error")
      return (
        '<div class="help" role="alert">내 레시피를 불러오지 못했어요. ' +
        btn("다시 시도", "pbRetry", "reset", "txt") +
        "</div>"
      );
    return state === "loading"
      ? '<p class="sub" role="status">내 레시피를 불러오는 중…</p>'
      : "";
  }
  function own(record) {
    const x = record.input;
    const rows = x.mode === "steps" ? x.rows : [];
    const device = {
      Neo: "하리오 네오",
      DV02: "빈플러스 DV02",
      Melitta: "멜리타 아로마",
      V60: "하리오 V60",
      Wave: "칼리타 웨이브",
      Switch: "하리오 스위치",
      102: "칼리타 102",
      F70: "F70",
    };
    return {
      id: record.id,
      private: true,
      record,
      title: record.title,
      bean: x.name || "",
      tool: device[x.dripper] || x.cupDripper || cupRecipe.methods[x.method],
      grams: measure(x.dose, "g"),
      amount: measure(x.water, "g"),
      temp: measure(x.temp, "°C"),
      end: clock(x.end === "stop" ? x.stop : x.target),
      add:
        x.dilution === "0"
          ? "없음"
          : x.dilution
            ? measure(x.dilution, "g")
            : "—",
      count: rows.length || x.times,
      steps: rows.map((s, i) => ({
        title: stage(i),
        time: clock(s.start),
        water: measure(s.grams, "g"),
        duration: measure(s.duration, "초"),
      })),
    };
  }
  const info = (r) =>
    [r.bean || r.tool, r.grams, r.amount, r.temp, r.end]
      .filter((v) => v && v !== "—")
      .map(esc)
      .join("　");
  function bar(r) {
    const weights = r.steps.map((s) => s.water).filter((w) => w && w !== "—");
    if (!weights.length || !weights.every((w) => /^\d+(\.\d+)?g$/.test(w)))
      return "";
    return (
      '<div class="pbBar" aria-label="단계별 주입량">' +
      weights
        .map(
          (w) =>
            '<span style="flex:' + parseFloat(w) + '">' + esc(w) + "</span>",
        )
        .join("") +
      "</div>"
    );
  }
  function card(r) {
    return (
      '<article class="panel pbCard"><div class="between">' +
      label(r) +
      btn("이름 변경", "pbRename:" + r.id, "edit", "txt") +
      "</div>" +
      goBtn(esc(r.title), edit(r.id), "", "pbTitle") +
      "<small>" +
      info(r) +
      "</small>" +
      bar(r) +
      '<div class="between">' +
      goBtn("비교하기", compare(r.id), "grid", "txt") +
      goBtn("따라 내리기", timer(r.id), "clock", "btn strong") +
      "</div></article>"
    );
  }
  function filtered(filter, q) {
    if (!admin() || !["전체", "나만의 레시피", "핫", "아이스"].includes(filter))
      return [];
    return recipes.filter(
      (r) =>
        (!["핫", "아이스"].includes(filter) ||
          r.record.input.cupDrink === filter) &&
        q
          .trim()
          .split(/\s+/)
          .every((w) =>
            normalize([r.title, r.bean, r.tool].join(" ")).includes(
              normalize(w),
            ),
          ),
    );
  }
  function catalog(rows, only) {
    const pending = status();
    if (rows.length)
      return '<div class="grid pbList">' + rows.map(card).join("") + "</div>";
    return (
      pending ||
      (only
        ? '<div class="panel">표시할 개인 레시피가 없어요. ' +
          goBtn("나만의 레시피 만들기", "predict", "plus", "txt") +
          "</div>"
        : "")
    );
  }
  function bean(x) {
    const rows = recipes.filter(
      (r) => normalize(r.bean) === normalize(x.title),
    );
    if (!rows.length) return status();
    return (
      '<div class="stack"><h3>이 원두로 저장한 내 레시피</h3>' +
      rows.map(card).join("") +
      "</div>"
    );
  }
  function rename(id) {
    const r = recipes.find((x) => x.id === id);
    if (!r || !admin()) return;
    dialog(
      "레시피 이름",
      '<form id="pbName"><label>레시피 이름<input autocomplete="off" maxlength="1600" required></label><p class="hint"></p><p role="alert"></p><div class="dialogActions">' +
        btn("취소", "close") +
        '<button type="submit" class="btn strong">이름 저장</button></div></form>',
    );
    const form = $("pbName"),
      input = form.querySelector("input"),
      message = form.querySelector("[role=alert]");
    input.value = r.title;
    form.querySelector(".hint").textContent =
      [r.bean, r.grams, r.amount, r.temp].filter(Boolean).join(" · ") +
      "　원두와 연결된 컵노트는 유지돼요.";
    input.focus();
    input.select();
    form.onsubmit = async (e) => {
      e.preventDefault();
      const title = input.value.trim();
      if (!title) {
        message.textContent = "이름을 입력해 주세요.";
        return;
      }
      const submit = form.querySelector("[type=submit]");
      if (submit.disabled || !admin()) return;
      submit.disabled = true;
      const ticket = generation;
      try {
        const saved = await cupNotes.request("predictions", "PUT", {
          id,
          revision: r.record.revision,
          recipe: { ...r.record, title },
        });
        if (ticket !== generation || !admin()) return;
        r.title = r.record.title = title;
        r.record.revision = saved.revision;
        if (form.isConnected) $("modal").close();
        refresh();
        toast("레시피 이름을 저장했어요.");
      } catch (error) {
        if (ticket !== generation) return;
        if (error.status === 401) return endSession();
        message.textContent =
          error.status === 409
            ? "다른 기기에서 변경됐어요. 목록을 새로 열어 주세요."
            : "저장하지 못했어요. 다시 시도해 주세요.";
      } finally {
        submit.disabled = false;
      }
    };
  }
  function ratio(r) {
    const [d, w] = [r.grams, r.amount].map((x) =>
      /^\d+(\.\d+)?g$/.test(x) ? parseFloat(x) : 0,
    );
    return d && w ? "1 : " + Number((w / d).toFixed(2)) : "—";
  }
  function matchingGuide() {
    if (!admin() || !recipes.length) return null;
    const guide = brewPage.comparisonGuide?.();
    if (!guide || !recipes.some((r) => normalize(r.bean) === normalize(guide.name)))
      return null;
    const input = { ...cupTaste.bean(guide.name), ...guide.input };
    const plan = own({ id: "guide-" + guide.id, title: guide.name + " 원본", input });
    for (const [i, step] of plan.steps.entries()) {
      if (step.time === "—") step.time = guide.cues[i];
    }
    return { ...plan, private: false, guide, author: "원본 가이드" };
  }
  function forecastTable(a, b, headers) {
    if (!admin() || !a.record || !b.record) return "";
    const errors = [];
    const cups = [a, b].map((r) => {
      try {
        const f = r.record.input;
        const result = cupModel.forecast(f,r.guide?.rawGrams ?? null);
        if (r.guide) {
          const timed=cupModel.forecast(f);
          errors.push("원본의 빈 주입 시각을 채워 시간만으로 추정하면 원액 " + timed.m.toFixed(1) +
            " g, 최종 TDS " + timed.cup.tds_pct.toFixed(3) + "%, 수율 " + timed.cup.ey_pct.toFixed(2) + "%예요.");
        }
        return result.cup;
      } catch (e) {
        errors.push(r.title + " · " + e.message);
        return null;
      }
    });
    const row = (label, fmt) =>
      '<tr><th scope="row">' + label + '</th>' +
      cups.map((cup) => "<td>" + (cup ? fmt(cup) : "—") + "</td>").join("") + "</tr>";
    const metrics = [
      ["최종 농도", "tds_pct", 3, "%"],
      ["추출수율", "ey_pct", 2, "%"],
      ["음료량", "cup_g", 1, "g"],
      ["고형분", "solids_g", 2, "g"],
    ];
    const attributes = ["산미", "단맛", "비터", "묵직함", "떫은맛", "여운"];
    const references = [a,b].map((r, i) => {
      const f = r.record.input;
      if (!cups[i] || f.method !== "drip") return "";
      const table = cupModel.yieldReferenceTable(Number(f.dose), cups[i], f.roast);
      const evidence = cupModel.lowTasteEvidence(Number(f.dose), cups[i]);
      if (!table) return evidence ? "<p>" + esc(r.title) + "</p>" + evidence : "";
      return '<details open><summary>' + esc(r.title) +
        ' · 같은 농도에서 수율을 높이면</summary>' + table +
        '<small><a href="https://doi.org/10.1111/1750-3841.14696" target="_blank" rel="noopener noreferrer">저수율 드립 실험</a>에서 평저형 네 조건의 평균 비터는 34.74점, 기존 식을 연장한 값은 24.85점이었어요. 농도도 0.67~0.96%로 낮았어요.</small>' + evidence + '</details>';
    }).join("");
    const guide = a.guide || b.guide;
    const notes = [];
    if (guide) {
      const original = cups[a.guide ? 0 : 1];
      const personal = cups[a.guide ? 1 : 0];
      if (original && personal) {
        const delta = personal.ey_pct - original.ey_pct;
        if (Math.abs(delta) >= 0.01) {
          notes.push("내 레시피의 예상 수율이 원본보다 " + Math.abs(delta).toFixed(2) +
            "%p " + (delta > 0 ? "높아요." : "낮아요."));
        }
        const limit = normalize(a.bean) === normalize(b.bean) &&
          Number(a.record.input.dose) === Number(b.record.input.dose) &&
          cupModel.componentThreshold(original, personal);
        if (limit) {
          const pct = ratio => (100 * ratio).toFixed(2) + "%";
          notes.push("원본에 담긴 구연산 총량이 내 레시피의 약 " + pct(limit.asBrewed) +
            "면 두 잔의 구연산 농도가 같아요. 이 비율을 넘으면 원본이 더 높아요.");
          if (pct(limit.asBrewed) !== pct(limit.equalTds))
            notes.push("진한 쪽에 물을 더해 두 잔의 TDS를 맞추면 기준이 약 " + pct(limit.equalTds) + "로 바뀌어요.");
          notes.push("실제 구연산 함량과 산미 차이는 이 비율만으로 알 수 없어요.");
        }
        if (original.ey_pct < 16)
          notes.push("원본 수율이 16% 미만이라 특히 비터 차이는 방향도 달라질 수 있어요.");
      }
      notes.push("원본은 원액 약 100mL와 가수 100mL를 각각 100g으로 가정했어요. DV02 고유 효과는 반영하지 않았어요.");
    }
    notes.push("맛은 100점 척도예요. 농도 1.00~1.50%, 수율 16~24% 밖은 관능식을 연장한 추정이에요. 침지·혼합은 드립 자료로 근사하고 배전을 비우면 중배전을 가정해요.", ...errors);
    return '<table class="pbTable" aria-label="레시피별 예상 맛과 농도"><thead><tr><th>예상값</th>' + headers + '</tr></thead><tbody>' +
      metrics.map(([label, key, digits, unit]) => row(label, c => c[key].toFixed(digits) + unit)).join("") +
      row("강도 기준", c => c.tds_pct<1 || c.tds_pct>1.5 || c.ey_pct<16 || c.ey_pct>24 ? "범위 밖 추정" : "드립 관능식") +
      attributes.map(key => row(key, c => {
        const value = c.preview_0_100?.[key];
        return Number.isFinite(value) ? value.toFixed(1) : "—";
      })).join("") +
      "</tbody></table><small>" + notes.map(esc).join("<br>") + "</small>" + references;
  }
  function comparison(publicRecipes, selected) {
    const host = $("pbCompare");
    if (selected && /^[a-f0-9-]{36}$/.test(selected) && !recipes.some(r => r.id === selected)) {
      host.innerHTML = status() || (admin()
        ? "<p>저장한 레시피를 찾을 수 없어요.</p>"
        : "<p>나만의 레시피는 관리자 로그인 후 비교할 수 있어요.</p>" +
          goBtn("관리자 로그인", "my-recipes/notes", "lock"));
      return;
    }
    const guide = matchingGuide();
    const all = [...recipes, ...(guide ? [guide] : []), ...publicRecipes];
    const first = all.find((r) => r.id === selected) || all[0];
    const other =
      (guide && first?.private && normalize(first.bean) === normalize(guide.bean) && guide) ||
      (first?.private
        ? publicRecipes.find((r) => r.id === "kasuya-46")
        : recipes[0]) ||
      all.find((r) => r.id === "kasuya-46" && r !== first) ||
      all.find((r) => r !== first);
    if (!first || !other) return;
    function draw(a, b) {
      const headers = a.record && b.record && (a.guide || b.guide)
        ? [a, b].map(r => "<th>" + (r.guide ? "원본" : "내 레시피") + "</th>").join("")
        : "<th>기준</th><th>비교</th>";
      const pick = (s, r) =>
        "<label><small>" +
        s +
        '</small><select aria-label="' +
        s +
        '">' +
        all
          .map(
            (x) =>
              '<option value="' +
              x.id +
              '" ' +
              (x === r ? "selected" : "") +
              ">" +
              esc((x.private ? "내 레시피" : x.author) + " · " + x.title) +
              "</option>",
          )
          .join("") +
        "</select></label>";
      const overview = (r) =>
        "<div>" +
        label(r) +
        "<h3>" +
        esc(r.title) +
        "</h3>" +
        bar(r) +
        "<small>" +
        esc(r.tool) +
        "</small></div>";
      const entries = [
        ["원두량", (r) => r.grams],
        ["주입량", (r) => r.amount],
        ["비율", ratio],
        ["물 온도", (r) => r.temp],
        ["추출 시간", (r) => r.guide ? "약 " + r.end + " 이내"
          : r.record?.input.end === "full" && r.end !== "—" ? r.end + " 목표" : r.end],
        [
          "추출 후 가수",
          (r) =>
            r.record
              ? r.add
              : r.id === "jung-484"
                ? "100g"
                : /더|가수/.test(r.finish || "")
                  ? r.finish
                  : "—",
        ],
        [
          "주입 횟수",
          (r) =>
            measure(
              r.record
                ? r.count
                : r.steps.filter((s) => s.water && s.water !== "—").length,
              "회",
            ),
        ],
        ["원두", (r) => r.record ? r.bean || "—" : "—"],
      ];
      if (a.record && b.record) {
        const form = r=>r.record.input;
        entries.push(["배전도",r=>form(r).roast ? form(r).roast+"배전" : "중배전 가정"],
          ["생산지",r=>[form(r).country,form(r).region].filter(Boolean).join(" · ")||"—"],
          ["분쇄",r=>{
            const f=form(r);
            const unit={click:"클릭",average:" μm",d90_um:" μm (D90)",dial:"눈금"};
            return f.grind && f.grindValue ? [f.grind==="click"?f.grinder:f.grind==="dial"?"EK43":"",f.grindValue+unit[f.grind]].filter(Boolean).join(" ") : "기준 입도";
          }],
          ["추출 방식",r=>cupRecipe.methods[form(r).method]||"—"]);
        if ([a,b].some(r=>form(r).style)) entries.push(["주입 방식",r=>({drop:"점드립",pour:"푸어오버",pulse:"분할 드립"})[form(r).style]||"직접 설정"]);
        if ([a,b].some(r=>form(r).method!=="drip")) entries.push(["밸브",r=>form(r).method==="drip"?"—":form(r).valve||"시각 가정"]);
      }
      if (!a.record || !b.record) entries.push(["맛의 특징", r => r.taste || "—"]);
      const step = (s, r) =>
        !s
          ? "—"
          : [
              s.time,
              s.water && s.water !== "—" ? s.water : s.title,
              r.private && s.duration !== "—" ? s.duration : "",
            ]
              .filter(Boolean)
              .join(" · ");
      for (let i = 0; i < Math.max(a.steps.length, b.steps.length); i++)
        entries.push([i + 1 + "단계", (r) => step(r.steps[i], r)]);
      const links = (r) =>
        '<div class="stack">' +
        goBtn(
          "상세 보기",
          r.guide ? "brew?recipe=" + r.guide.id : r.private ? edit(r.id) : "item/" + r.id,
          "arrow",
          "txt",
        ) +
        (r.private
          ? goBtn("따라 내리기", timer(r.id), "clock", "btn strong")
          : /^https:\/\//.test(r.src)
            ? '<a class="txt" target="_blank" rel="noopener noreferrer" href="' +
              esc(r.src) +
              '">시연 보기 ↗</a>'
            : "") +
        "</div>";
      host.innerHTML =
        status() +
        '<div class="pbCols">' +
        pick("기준 레시피", a) +
        pick("비교 레시피", b) +
        overview(a) +
        overview(b) +
        "</div>" +
        forecastTable(a, b, headers) +
        '<table class="pbTable"><thead><tr><th>추출 조건</th>' + headers + '</tr></thead><tbody>' +
        entries
          .map(
            ([k, f]) =>
              '<tr><th scope="row">' +
              k +
              "</th><td>" +
              esc(f(a) || "—") +
              "</td><td>" +
              esc(f(b) || "—") +
              "</td></tr>",
          )
          .join("") +
        '</tbody></table><small>비율은 주입량 기준이에요. 단계마다 시작 시각과 이번 물량을 표시하고, 내 레시피는 붓는 시간도 보여요. 확인되지 않은 값은 —로 남겼어요.</small><div class="pbCols">' +
        links(a) +
        links(b) +
        "</div>";
      const [l, r] = host.querySelectorAll("select");
      const find = (el) => all.find((x) => x.id === el.value);
      l.onchange = () => draw(find(l), find(l) === b ? a : b);
      r.onchange = () => draw(find(r) === a ? b : a, find(r));
    }
    draw(first, other);
  }
  // Schedule against the audio clock, independently of UI ticks and cup-note marks.
  function pourSounds(run) {
    const toggle = $("pbSound"),
      voiceToggle = $("pbVoice"),
      test = $("pbListen"),
      hint = $("pbSoundHint"),
      voiceSlider = $("pbVoiceVolume"),
      rateSlider = $("pbVoiceRate"),
      cueSlider = $("pbCueVolume");
    const voiceKey = "kkamang.coffee.pour-voice";
    const voiceVolumeKey = voiceKey + "-volume";
    const voiceRateKey = voiceKey + "-rate";
    const cueVolumeKey = "kkamang.coffee.pour-cue-volume";
    function preference(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    }
    function savePreference(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* Keep the current levels even if browser storage is unavailable. */
      }
    }
    function level(key) {
      const stored = preference(key);
      return stored && /^(100|[1-9]?\d)$/.test(stored) ? Number(stored) : 100;
    }
    let voiceEnabled = preference(voiceKey) !== "off";
    let voiceVolume = level(voiceVolumeKey) || 100;
    const savedRate = Number(preference(voiceRateKey));
    if (
      savedRate >= Number(rateSlider.min) &&
      savedRate <= Number(rateSlider.max)
    )
      rateSlider.value = savedRate;
    // Give slower speech extra time without moving the countdown or brew clock.
    const speechStretch = () => Math.max(1, 1.1 / rateSlider.valueAsNumber);
    const weightPauseMs = 450;
    let cueVolume = level(cueVolumeKey);
    const signals =
      (Number.isFinite(run.goal)
        ? "3초 전부터 주입은 매초 짧게 한 번, 드리퍼를 들 때는 매초 낮게 두 번 울려요. "
        : "주입 3초 전부터 매초 짧게 한 번 울려요. ") +
      "시작음과 멈춤음도 카운트다운 음량을 따라요." +
      (run.rows.some((s) => !s.d)
        ? " 붓는 시간이 없는 단계는 멈춤음이 없어요."
        : "");
    let ctx,
      cueGain,
      enabled = true,
      closed = false,
      interrupted = false,
      pending = 0;
    const sounds = new Set();

    // Keep the recipe on device. Speak planned weights and the removal cue only.
    const synth = window.speechSynthesis;
    let speech,
      finishHandled = false,
      lastSpoken = 0;
    function localVoice() {
      try {
        return synth
          ?.getVoices()
          .find((v) => v.localService && /^ko(-|_|$)/i.test(v.lang));
      } catch {
        return null;
      }
    }
    // Chrome may still be loading the on-device voices on the first tap.
    localVoice();
    let finishWaiting;
    function waitForVoices() {
      return new Promise((resolve) => {
        function done() {
          clearTimeout(timeout);
          synth.removeEventListener("voiceschanged", done);
          finishWaiting = null;
          resolve();
        }
        const timeout = setTimeout(done, 900);
        finishWaiting = done;
        synth.addEventListener("voiceschanged", done);
      });
    }
    let speechWarning = "";
    function stopSpeech() {
      finishWaiting?.();
      if (!speech) return;
      const { finish } = speech;
      finish();
      synth.cancel();
    }
    function announce(index, limit) {
      const row = run.rows[index];
      return speak(
        index,
        "이번엔 " + row.g + "그램.",
        limit,
        "저울은 " + row.total + "그램까지예요.",
      );
    }
    function speak(index, text, limit, followUp) {
      const voice = localVoice();
      if (!voice || !window.SpeechSynthesisUtterance) {
        speechWarning = "기기에서 한국어 음성을 찾지 못해 신호음만 울려요.";
        render();
        return;
      }
      if (speechWarning) {
        speechWarning = "";
        render();
      }
      return new Promise((resolve) => {
        const rate = rateSlider.valueAsNumber;
        let pause;
        function finish(failed = false) {
          if (speech?.finish !== finish) return;
          clearTimeout(deadline);
          clearTimeout(pause);
          speech = null;
          if (failed) {
            speechWarning = "음성 안내가 원활하지 않아 신호음으로 안내해요.";
            render();
          }
          resolve();
        }
        const deadline = setTimeout(() => {
          finish(true);
          synth.cancel();
        }, limit);
        // Both weights share one deadline and one cancellation, including the pause.
        function say(phrase, next) {
          if (speech?.finish !== finish) return;
          try {
            const line = new SpeechSynthesisUtterance(phrase);
            line.lang = "ko-KR";
            line.voice = voice;
            line.rate = rate;
            line.volume = voiceVolume / 100;
            line.onend = () => {
              if (speech?.finish !== finish) return;
              if (next) pause = setTimeout(() => say(next), weightPauseMs);
              else finish();
            };
            line.onerror = () => finish(true);
            synth.speak(line);
          } catch {
            finish(true);
          }
        }
        speech = { index, finish };
        say(text, followUp);
      });
    }
    function guideNext(i, removalDue) {
      if (finishHandled) return;
      // A muted cue must not be replayed later when the user unmutes.
      if (removalDue) finishHandled = true;
      if (
        !enabled ||
        !voiceEnabled ||
        closed ||
        interrupted ||
        ctx?.state !== "running"
      )
        return;
      const t = (Date.now() - run.start) / 1000;
      const next = run.rows[i + 1];
      if (speech && (speech.index <= i || !next || next.start - t <= 3.25))
        stopSpeech();
      if (removalDue) {
        speak(null, run.finishCue, 7000 * speechStretch());
        return;
      }
      if (!next || lastSpoken >= i + 1) return;
      const room = next.start - t - 3.25;
      const speakingTime = room - weightPauseMs / 1000;
      // Leave the three countdown clicks unobstructed, even after a late pour.
      const stretch = speechStretch();
      if (speakingTime > 5.75 * stretch || speakingTime < 4 * stretch) return;
      if (t < afterPour(i)) return;
      lastSpoken = i + 1;
      announce(i + 1, room * 1000);
    }
    function startClock() {
      if (active === run && run.start === null) run.start = Date.now() + 3000;
    }
    function render(note) {
      toggle.textContent = enabled ? "소리 켜짐" : "소리 꺼짐";
      toggle.setAttribute("aria-pressed", String(enabled));
      voiceToggle.disabled = !enabled;
      voiceToggle.textContent =
        enabled && voiceEnabled ? "음성 켜짐" : "음성 꺼짐";
      voiceToggle.setAttribute("aria-pressed", String(enabled && voiceEnabled));
      voiceSlider.disabled = cueSlider.disabled = !enabled;
      rateSlider.disabled = !enabled || !voiceEnabled;
      const rate = rateSlider.valueAsNumber.toFixed(1);
      rateSlider.setAttribute("aria-valuetext", rate + "배");
      $("pbRateValue").value = rate + "×";
      voiceSlider.value = voiceEnabled ? voiceVolume : 0;
      cueSlider.value = cueVolume;
      $("pbVoicePercent").value = voiceSlider.value + "%";
      $("pbCuePercent").value = cueSlider.value + "%";
      test.disabled = !enabled;
      hint.textContent =
        note ||
        (!enabled
          ? "화면으로만 안내해요."
          : !voiceEnabled
            ? cueVolume
              ? signals
              : "두 음량이 모두 0%예요."
            : (speechWarning && !cueVolume
                ? "음성을 사용할 수 없고 카운트다운 음량은 0%예요."
                : speechWarning) ||
              (cueVolume
                ? "이번 물과 저울 누적량을 읽어요. " + signals
                : "음성 안내만 들려요."));
    }
    function cancel(index) {
      if (index === undefined) stopSpeech();
      for (const sound of sounds) {
        if (
          index !== undefined &&
          (sound.index !== index || sound.at <= ctx.currentTime)
        )
          continue;
        sound.osc.disconnect();
        sound.osc.stop();
        sounds.delete(sound);
      }
    }
    function tone(index, at, hz, length, offset = 0) {
      const osc = ctx.createOscillator(),
        gain = ctx.createGain();
      const sound = { index, at, osc };
      at += offset;
      osc.onended = () => sounds.delete(sound);
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(0.19, at + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.1, at + length * 0.72);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
      osc.connect(gain).connect(cueGain);
      osc.start(at);
      sounds.add(sound);
      osc.stop(at + length);
    }
    function begin(i, at) {
      tone(i, at, 1060, 0.115);
      tone(i, at, 1060, 0.115, 0.175);
    }
    function countdown(i, at, after, kind = "pour") {
      for (let n = 3; n >= 1; n--) {
        if (at - n < after) continue;
        const beat = Math.max(ctx.currentTime, at - n);
        if (kind === "lift") {
          tone(i, beat, 440, 0.135);
          tone(i, beat, 440, 0.135, 0.22);
        } else {
          tone(i, beat, 760, 0.08);
        }
      }
    }
    function afterPour(i) {
      const row = run.rows[i],
        mark = run.marks[i];
      return mark?.end ?? (mark?.start ?? row.start) + row.d + 0.52;
    }
    function schedule(i, startNow = false, first = false) {
      const row = run.rows[i],
        mark = run.marks[i];
      const t = (Date.now() - run.start) / 1000,
        now = ctx.currentTime;
      if (i === 0 && t < 0) {
        const at = now - t;
        // Allow a short delay while the browser activates audio on the first tap.
        countdown(i, at, first ? now - 0.4 : now);
        begin(i, at);
      } else if (startNow) begin(i, now);
      else if (!mark && row.start > t) {
        const at = now + row.start - t;
        // Never count over the previous pour or repeat missed cues on resume.
        countdown(i, at, Math.max(now, now + afterPour(i - 1) - t));
        begin(i, at);
      }
      if (row.d && mark?.end == null) {
        const until = Math.min(
          (mark?.start ?? row.start) + row.d,
          run.rows[i + 1]?.start ?? Infinity,
          Number.isFinite(run.goal) ? run.goal : Infinity,
        );
        if (until > t) tone(i, now + until - t, 520, 0.52);
      }
      // Keep the final clicks on the last pour's schedule so edits and mute
      // cancel them together without moving the recipe's cutoff.
      if (
        i === run.rows.length - 1 &&
        Number.isFinite(run.goal) &&
        run.goal > t
      ) {
        countdown(
          i,
          now + run.goal - t,
          Math.max(now, now + afterPour(i) - t),
          "lift",
        );
      }
    }
    function unavailable() {
      if (closed) return;
      startClock();
      enabled = false;
      cancel();
      render(
        "소리를 재생할 수 없어요. 기기 설정을 확인하고 소리를 다시 켜 주세요.",
      );
    }
    async function play(first = false) {
      if (!enabled || closed) return;
      const request = ++pending;
      cancel();
      try {
        if (!ctx) {
          ctx = new AudioContext();
          // One output gain also controls cues already scheduled for later pours.
          cueGain = ctx.createGain();
          cueGain.gain.value = cueVolume / 100;
          cueGain.connect(ctx.destination);
          ctx.onstatechange = () => {
            if (!enabled || closed || active !== run || run.start === null)
              return;
            if (ctx.state !== "running") {
              interrupted = true;
              cancel();
              render("소리가 일시 중단됐어요. 소리를 껐다 켜 주세요.");
            } else if (interrupted) {
              interrupted = false;
              render();
              play();
            }
          };
        }
        // Unlock audio and start speech in the original tap. The clock starts
        // only after the introduction, independently of the audio resume promise.
        const resumed =
          ctx.state === "running"
            ? true
            : ctx.resume().then(
                () => true,
                () => false,
              );
        if (first || !active) {
          speechWarning = "";
          render();
          if (voiceEnabled && synth?.addEventListener && !localVoice()) {
            await waitForVoices();
            if (closed || !enabled || request !== pending) return;
          }
          if (voiceEnabled) await announce(0, 7000 * speechStretch());
          if (closed || !enabled || request !== pending) return;
          if (first) startClock();
        }
        const ready = await resumed;
        if (closed || !enabled || request !== pending) return;
        if (!ready) return unavailable();
        if (active === run) {
          run.rows.forEach((row, i) => schedule(i, false, first));
        } else {
          const at = ctx.currentTime + 3;
          countdown(-1, at, at - 3);
          begin(-1, at);
          tone(-1, at + 1, 520, 0.52);
          if (Number.isFinite(run.goal)) countdown(-1, at + 5, at, "lift");
        }
      } catch {
        if (request === pending) unavailable();
      }
    }
    test.onclick = () => play();
    function setVoice(on) {
      voiceEnabled = on;
      savePreference(voiceKey, on ? "on" : "off");
      if (!on) stopSpeech();
      speechWarning = "";
      render();
    }
    voiceToggle.onclick = () => setVoice(!voiceEnabled);
    voiceSlider.oninput = () => {
      const value = voiceSlider.valueAsNumber;
      if (value > 0) {
        voiceVolume = value;
        savePreference(voiceVolumeKey, value);
      }
      setVoice(value > 0);
    };
    rateSlider.oninput = () => {
      savePreference(voiceRateKey, rateSlider.value);
      render();
    };
    cueSlider.oninput = () => {
      cueVolume = cueSlider.valueAsNumber;
      savePreference(cueVolumeKey, cueVolume);
      if (cueGain) cueGain.gain.value = cueVolume / 100;
      render();
    };
    toggle.onclick = () => {
      enabled = !enabled;
      render();
      if (!enabled) {
        pending++;
        cancel();
        startClock();
      } else play();
    };
    render();
    return {
      guideNext,
      start() {
        test.hidden = true;
        if (enabled) play(true);
        else startClock();
      },
      reset() {
        pending++;
        cancel();
        test.hidden = false;
      },
      update(i, early = false) {
        if (!enabled || ctx?.state !== "running") return;
        try {
          if (speech?.index === i) stopSpeech();
          cancel(i);
          schedule(i, early);
          const next = run.rows[i + 1];
          if (next && !run.marks[i + 1] && next.start > elapsed()) {
            cancel(i + 1);
            schedule(i + 1);
          }
        } catch {
          unavailable();
        }
      },
      close() {
        closed = true;
        cancel();
        if (ctx) ctx.close().catch(() => {});
      },
    };
  }
  function showTimer(id) {
    const r = recipes.find((x) => x.id === id);
    const heading = lead(
      r?.title || "추출 타이머",
      "Brew timer",
      goBtn("레시피 목록", "R", "back"),
    );
    if (!r) {
      app.innerHTML =
        heading +
        (status() || '<div class="panel">저장한 레시피를 찾지 못했어요.</div>');
      return;
    }
    const x = r.record.input;
    const rows =
      x.mode === "steps"
        ? x.rows.map(({ start, grams, duration }) => ({
            start: seconds(start),
            g: Number(grams),
            d: Number(duration ?? 0),
          }))
        : [];
    const goal = seconds(x.end === "stop" ? x.stop : x.target);
    let issue = "";
    if (!rows.length)
      issue =
        "단계별 입력에서 주입 순서와 시작 시각, 이번 물량을 저장해 주세요.";
    else if (
      rows.some(
        (s, i) =>
          !Number.isInteger(s.start) ||
          !Number.isFinite(s.d) ||
          s.d < 0 ||
          !Number.isFinite(s.g) ||
          s.g <= 0 ||
          (i === 0
            ? s.start !== 0
            : s.start <= rows[i - 1].start ||
              s.start < rows[i - 1].start + rows[i - 1].d),
      )
    )
      issue =
        "뜸은 0:00부터 시작해요. 각 단계의 시작 시각과 물량, 붓는 시간의 겹침을 확인해 주세요.";
    else if (
      x.water &&
      Math.abs(rows.reduce((s, p) => s + p.g, 0) - Number(x.water)) > 0.0001
    )
      issue = "총 주입량과 단계별 물량의 합을 맞춰 주세요.";
    else if (Number.isFinite(goal) && goal < rows.at(-1).start + rows.at(-1).d)
      issue = "종료 시각이 마지막 주입보다 빨라요. 시간을 확인해 주세요.";
    if (issue) {
      app.innerHTML =
        heading +
        '<div class="panel stack"><p>' +
        issue +
        "</p>" +
        goBtn("레시피 수정하기", edit(id), "edit") +
        "</div>";
      return;
    }
    let water = 0;
    const plan = rows
      .map((s, i) => {
        s.total = Number((water += s.g).toFixed(4));
        return (
          '<tr><th scope="row">' +
          stage(i) +
          "</th><td>" +
          stamp(s.start) +
          "</td><td>" +
          s.g +
          "g</td><td>" +
          s.total +
          "g</td><td>" +
          (s.d ? s.d + "초" : "—") +
          "</td></tr>"
        );
      })
      .join("");
    const valve = x.method !== "drip" && x.valve;
    app.innerHTML =
      heading +
      `<div class="pbTimer"><section class="panel stack">
      <div class="between"><span class="pbTag" id="pbStatus">추출 준비</span><small id="pbGoal"></small></div>
      <div class="pbDial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="93" fill="none" stroke="var(--wash)" stroke-width="7"/><circle id="pbArc" cx="100" cy="100" r="93" fill="none" stroke="var(--accent)" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg><div><small id="pbTimeLabel">총 추출 시간</small><strong id="pbElapsed" role="timer">0:00</strong><b id="pbPhase"></b></div></div>
      <div class="pbWater"><div><small>이번 주입량</small><strong id="pbWater"></strong></div><div><small>저울 누적량</small><strong id="pbTotal"></strong></div></div>
      <p id="pbCue"></p>${valve ? '<p class="hint">밸브 · ' + esc(valve) + "</p>" : ""}
      <div class="stack pbSoundRow"><div class="row">
        <button type="button" id="pbSound" class="pill" aria-label="전체 소리"></button>
        <button type="button" id="pbVoice" class="pill" aria-label="주입량과 드리퍼 제거 음성 안내"></button>
        <button type="button" id="pbListen" class="txt">▷ 미리 듣기</button>
      </div>
        <div class="pbLevels">
          <label for="pbVoiceVolume">음성 안내</label>
          <input id="pbVoiceVolume" type="range" min="0" max="100" step="1" value="100">
          <output for="pbVoiceVolume" id="pbVoicePercent">100%</output>
          <label for="pbVoiceRate">음성 속도</label>
          <input id="pbVoiceRate" type="range" min="0.6" max="1.5" step="0.1" value="0.8">
          <output for="pbVoiceRate" id="pbRateValue">0.8×</output>
          <label for="pbCueVolume">카운트다운</label>
          <input id="pbCueVolume" type="range" min="0" max="100" step="1" value="100">
          <output for="pbCueVolume" id="pbCuePercent">100%</output>
        </div>
      <small id="pbSoundHint" role="status"></small></div>
      <div id="pbActions" class="stack"></div></section>
      <section class="panel stack"><h2>주입 순서</h2><p class="sub">${info(r)}</p>
      <table class="pbPlan"><thead><tr><th>단계</th><th>시작</th><th>이번 물</th><th>누적</th><th>붓기</th></tr></thead><tbody>${plan}</tbody></table>
      ${Number(x.dilution) > 0 ? "<p>추출 후 가수 " + esc(x.dilution) + "g</p>" : ""}
      <div id="pbLog" class="stack"></div><div class="help">화면을 켜 두세요. 첫 물 안내와 준비 3초는 추출 시간에서 제외돼요. 속도를 바꾸면 다음 음성부터 적용돼요. 느리게 설정하면 다음 주입량을 조금 일찍 읽어요. 시간이 부족하면 신호음만 울려요. 첫 물 이후의 실제 주입 시각은 버튼을 누를 때 기록돼요. 놓친 값은 컵노트에서 수정하세요.</div>
      ${goBtn("저장한 레시피 보기", edit(id), "edit", "txt")}</section></div>`;
    const finishCue =
      x.end === "stop"
        ? "지금 드리퍼를 빼 주세요."
        : "물이 다 빠지면 드리퍼를 빼 주세요.";
    const run = { r, rows, goal, finishCue, marks: [], pour: null };
    sound = pourSounds(run);
    drawTimer(run, 0);
    $("pbActions").onclick = (e) => {
      const action = e.target.closest("[data-brew]")?.dataset.brew;
      if (!action || !admin()) return;
      if (action === "start") {
        if (active) return;
        active = run;
        run.start = null;
        $("pbTimeLabel").textContent = "첫 물까지";
        $("pbPhase").textContent = "뜸 준비";
        $("pbActions").innerHTML =
          '<button type="button" class="btn" data-brew="cancel">준비 취소</button>';
        run.key = null;
        interval = setInterval(tick, 200);
        sound.start();
        keepAwake();
      } else if (active !== run) return;
      else {
        if (
          action === "cancel" &&
          (run.start === null || Date.now() < run.start)
        ) {
          stopClock();
          sound.reset();
          $("pbTimeLabel").textContent = "총 추출 시간";
          drawTimer(run, 0);
          return;
        }
        const t = elapsed();
        if (action === "finish") {
          const actual = rows.map((s, i) => {
            const mark = run.marks[i];
            return {
              start: mark ? stamp(mark.start) : "",
              duration:
                mark?.end > mark?.start ? String(mark.end - mark.start) : "",
              grams: "",
            };
          });
          stopClock();
          sound.close();
          sound = null;
          cupNotes.fromTimer({
            recipe: r.record,
            actual,
            total: stamp(t),
            goal: r.end,
            plan: rows.map((s) => stamp(s.start)),
          });
          go("my-recipes/notes/new?timer=1");
          return;
        }
        if (action === "done") {
          if (run.pour == null) return;
          const mark = run.marks[run.pour];
          if (t <= mark.start)
            return toast("1초 이상 지난 뒤 완료를 눌러 주세요.");
          mark.end = t;
          sound.update(run.pour);
          run.pour = null;
        } else {
          const i = Number(action);
          if (!rows[i] || run.marks.slice(i).some(Boolean)) return;
          if (run.marks.some((m) => m.start >= t)) return;
          run.pour = i;
          run.marks[i] = { start: t };
          sound.update(i, t < rows[i].start);
        }
      }
      tick();
    };
  }
  // Recompute elapsed time after background throttling instead of counting ticks.
  const elapsed = () =>
    Math.min(
      86400,
      Math.max(0, Math.floor((Date.now() - active.start) / 1000)),
    );
  function tick() {
    if (!active || !$("pbActions")) return;
    if (!active.marks.length) {
      if (active.start === null) {
        $("pbTimeLabel").textContent = "첫 물 안내";
        $("pbElapsed").textContent = active.rows[0].g + "g";
        $("pbCue").textContent = "음성 안내 후 3초를 세요";
        return;
      }
      const left = Math.ceil((active.start - Date.now()) / 1000);
      if (left > 0) {
        $("pbTimeLabel").textContent = "첫 물까지";
        $("pbElapsed").textContent = left + "초";
        $("pbCue").textContent = "첫 물 " + active.rows[0].g + "g을 준비하세요";
        return;
      }
      active.pour = 0;
      active.marks[0] = { start: 0 };
      $("pbTimeLabel").textContent = "총 추출 시간";
      $("pbStatus").textContent = "추출 중";
    }
    drawTimer(active, elapsed());
  }
  function drawTimer(run, t) {
    const { rows, marks, goal, pour } = run;
    const idx = Math.max(
      rows.findLastIndex((s) => s.start <= t),
      marks.findLastIndex(Boolean),
    );
    const s = rows[idx],
      next = rows[idx + 1]?.start ?? goal;
    const mark = marks[idx],
      start = mark?.start ?? s.start;
    const over = t >= goal,
      remaining = Math.ceil(start + s.d - t);
    const waiting = mark?.end != null || remaining <= 0;
    const timedLift = run.r.record.input.end === "stop";
    const hasGoal = Number.isFinite(goal);
    // Without a target, a known final pour end can prompt a check for drainage.
    // It cannot tell us that the bed is dry or supply a missing cutoff time.
    const removalDue =
      idx === rows.length - 1 &&
      (hasGoal
        ? over
        : !timedLift && waiting && (s.d > 0 || mark?.end != null));
    if (active === run) sound.guideNext(idx, removalDue);
    $("pbGoal").textContent =
      (hasGoal
        ? (timedLift ? "드리퍼 들기 " : "목표 ") +
          stamp(Math.round(goal)) +
          "　·　"
        : "") +
      (idx + 1) +
      " / " +
      rows.length +
      "회";
    $("pbElapsed").textContent = stamp(t);
    $("pbArc").setAttribute(
      "stroke-dashoffset",
      next > s.start
        ? 100 - 100 * Math.max(0, Math.min(1, (t - s.start) / (next - s.start)))
        : 100,
    );
    $("pbPhase").textContent = over
      ? "목표 시간 경과"
      : stage(idx) +
        (waiting && s.d
          ? " · 물 빠짐"
          : s.d
            ? " · " + s.d + "초간 붓기"
            : " 주입");
    $("pbWater").textContent = s.g + "g";
    $("pbTotal").textContent = s.total + "g";
    app
      .querySelectorAll(".pbPlan tbody tr")
      .forEach((row, i) => row.classList.toggle("pbNow", i === idx));
    $("pbCue").classList.toggle(
      "pbNow",
      !!active && (over || t - s.start < 3 || next - t <= 5),
    );
    $("pbCue").textContent = !active
      ? "3초 카운트다운이 끝나면 첫 물을 부으세요"
      : removalDue
        ? run.finishCue
        : !waiting
          ? stage(idx) + " 주입 · " + remaining + "초 남음"
          : !Number.isFinite(next)
            ? timedLift
              ? "드리퍼를 들 시각이 설정되지 않았어요"
              : run.finishCue
            : (idx + 1 < rows.length
                ? stage(idx + 1) + " 주입까지 "
                : timedLift
                  ? "드리퍼를 들 때까지 "
                  : "목표 시간까지 ") + stamp(Math.ceil(next - t));
    const key = [idx, pour, mark?.start, mark?.end].join("/");
    if (run.key === key) return;
    run.key = key;
    const action = (id, title, cls = "btn strong") =>
      '<button type="button" class="' +
      cls +
      '" data-brew="' +
      id +
      '">' +
      title +
      "</button>";
    $("pbActions").innerHTML = !active
      ? action("start", ic("clock") + "추출 시작 · 3초 준비")
      : (pour != null
          ? action("done", stage(pour) + " 붓기 완료")
          : !mark
            ? action(idx, stage(idx) + " 주입 시작")
            : '<b class="pbRecorded">' + stage(idx) + " 주입 기록 완료</b>") +
        (idx + 1 < rows.length && pour == null && mark
          ? action(idx + 1, stage(idx + 1) + " 미리 시작", "btn")
          : "") +
        (pour != null && pour !== idx
          ? action(idx, stage(idx) + " 주입 시작", "btn")
          : "") +
        action(
          "finish",
          ic("cup") + "추출 종료 · 컵노트로",
          idx === rows.length - 1 && mark && pour == null
            ? "btn strong"
            : "txt",
        );
    $("pbLog").innerHTML = active
      ? "<h3>실제 기록</h3>" +
        marks
          .map(
            (x, i) =>
              '<div class="between"><b>' +
              stage(i) +
              "</b><span>" +
              stamp(x.start) +
              " 시작　·　" +
              (x.end != null
                ? x.end - x.start + "초간"
                : pour === i
                  ? "붓는 중"
                  : "시간 미기록") +
              "</span></div>",
          )
          .join("")
      : "";
  }
  return {
    clear,
    load,
    filtered,
    catalog,
    bean,
    rename,
    comparison,
    showTimer,
    canLeave,
    running,
  };
}
