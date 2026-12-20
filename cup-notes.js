// Personal entries stay in this browser and never enter the public journal or search index.
const cupNotes = (() => {
  const base = "my-recipes/notes",
    key = "kkamang.coffee.cup-notes.v1";
  const el = document.querySelector("#journal");
  const box = el.querySelector(".notebook");
  const $ = (s) => box.querySelector(s);
  const safe = (x) =>
    String(x ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const now = () => {
    const t = new Date();
    return new Date(+t - t.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
  };
  const beans = [...beanLibrary.profiles].map(([id, v]) => [
    "#bean/" + id,
    v.title,
  ]);
  const recipes = recipeLibrary.searchEntries
    .filter((v) => v.href.startsWith("#recipe/"))
    .map((v) => [v.href, v.title]);
  const gearFields = new Map([
    ["#equipment/dv02", "dripper"],
    ["#equipment/v60-neo-01", "dripper"],
    ["#equipment/kalita-102", "dripper"],
    ["#equipment/hario-switch", "dripper"],
    ["#equipment/wave-185-filter", "filter"],
    ["#equipment/assist", "extra"],
    ["#equipment/hg10a", "grinder"],
    ["#equipment/nostro", "extra"],
  ]);
  const gear = equipmentLibrary.searchEntries
    .filter((v) => gearFields.has(v.href))
    .map((v) => [v.href, v.title]);
  const gearFor = (field) =>
    gear.filter(([href]) => gearFields.get(href) === field);
  const flavors = [
    "꽃",
    "감귤",
    "베리",
    "사과",
    "견과류",
    "초콜릿",
    "꿀",
    "캐러멜",
    "차",
    "향신료",
  ];
  const axes = ["산미", "단맛", "쓴맛", "바디", "여운"];
  const lock =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></svg>';
  const pic =
    '<svg class="ntPic" viewBox="0 0 300 230" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">' +
    equipmentLibrary.art.device("neo") +
    "</svg>";
  const privateLabel =
    '<span class="ntPrivate">' + lock + "이 브라우저에만 저장 · 비공개</span>";
  const link = (route, label, style = "ntLink") =>
    '<a class="' + style + '" href="#' + base + route + '">' + label + "</a>";
  const newNote = link("/new", "＋ 컵노트 쓰기", "ntAction");
  const catalog = [...beans, ...recipes, ...gear];
  let notes = [],
    storageError = false,
    toast = "",
    dirty = false;
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (!Array.isArray(data) || !data.every(validNote)) throw Error();
      notes = data;
      storageError = false;
    } catch {
      notes = [];
      storageError = true;
    }
  }
  function validNote(n) {
    return (
      n &&
      typeof n.id === "string" &&
      /^[a-f0-9-]{36}$/.test(n.id) &&
      typeof n.date === "string" &&
      typeof n.bean === "string" &&
      Object.keys(fields).every((k) => typeof n[k] === "string") &&
      Array.isArray(n.aromas) &&
      n.aromas.every((t) => flavors.includes(t)) &&
      n.scores &&
      typeof n.scores === "object" &&
      Object.entries(n.scores).every(
        ([k, v]) => axes.includes(k) && Number.isInteger(v) && v >= 1 && v <= 5,
      )
    );
  }
  function message(text, err = false) {
    const area = $("#ntStatus");
    area.className = "ntAlert" + (err ? " err" : "");
    area.hidden = !text;
    area.textContent = text;
    if (err) area.scrollIntoView({ block: "center" });
  }
  // Merge independent additions and refuse stale edits from another tab.
  function write(previous, updated) {
    read();
    if (storageError) {
      message(
        "저장 공간을 열 수 없어요. 브라우저 설정을 확인하거나 파일로 내려받으세요.",
        true,
      );
      return false;
    }
    if (
      previous &&
      JSON.stringify(previous) !==
        JSON.stringify(notes.find((n) => n.id === previous.id))
    ) {
      message(
        "다른 탭에서 이 노트가 변경됐어요. 입력한 내용은 파일로 보관한 뒤 목록을 다시 열어 주세요.",
        true,
      );
      return false;
    }
    const list = notes.filter((n) => n.id !== previous?.id);
    if (updated) list.unshift(updated);
    list.sort((a, b) => b.date.localeCompare(a.date));
    try {
      localStorage.setItem(key, JSON.stringify(list));
      notes = list;
      return true;
    } catch {
      message(
        "브라우저가 저장을 차단했거나 공간이 부족해요. 입력한 내용은 파일로 내려받을 수 있어요.",
        true,
      );
      return false;
    }
  }
  const example = () => ({
    sample: true,
    date: now(),
    bean: "예가체프 G2",
    recipe: "카스야 테츠 · 4:6 메소드 핫",
    drink: "핫",
    grams: "20",
    water: "300",
    temperature: "93",
    duration: "3:30",
    dripper: "하리오 V60 네오 01",
    filter: "V60 01",
    pours: "50 / 70 / 60 / 60 / 60",
    first: "첫 모금에 귤처럼 산뜻한 향이 났다.",
    cool: "미지근해지니 꿀 같은 단맛이 남고 끝은 홍차처럼 깔끔했다.",
    aromas: ["감귤", "꿀", "차"],
    scores: { 산미: 4, 단맛: 3, 쓴맛: 1, 바디: 2, 여운: 4 },
    next: "첫 물을 60g으로 늘리고 두 번째 물을 60g으로 줄여 산미를 비교해 보기.",
  });
  const fields = {
    date: "추출일",
    bean: "원두",
    drink: "음료",
    recipe: "기준 레시피",
    roast: "로스팅일",
    dripper: "드리퍼",
    filter: "필터",
    grinder: "그라인더",
    grind: "실제 분쇄 설정",
    grams: "원두량 (g)",
    water: "총 주입 (g)",
    temperature: "물 온도 (°C)",
    duration: "추출 시간",
    pours: "주입 순서와 시간",
    extra: "그 밖의 조건",
    first: "첫 모금",
    cool: "식은 뒤",
    next: "다음 잔에서 바꿀 한 가지",
  };
  const numeric = {
    grams: [0.1, 1000],
    water: [0.1, 10000],
    temperature: [0, 100],
  };
  const units = { grams: "g", water: "g", temperature: "°C" };
  const more = [
    "roast",
    "dripper",
    "filter",
    "grinder",
    "grind",
    "grams",
    "water",
    "temperature",
    "duration",
    "pours",
    "extra",
  ];
  const inp = (n, placeholder = "", type = "text", list = []) =>
    `<label>${fields[n]}<input name="${n}" type="${numeric[n] ? "number" : type}" placeholder="${safe(placeholder)}" ${numeric[n] ? 'min="' + numeric[n][0] + '" max="' + numeric[n][1] + '" step="any"' : ""} ${list.length ? 'list="nt-' + n + '"' : ""} ${n === "date" || n === "bean" ? "required" : ""} maxlength="200" autocomplete="off">${list.length ? '<datalist id="nt-' + n + '">' + list.map(([, v]) => '<option value="' + safe(v) + '"></option>').join("") + "</datalist>" : ""}</label>`;
  const area = (n, ph) =>
    `<label>${fields[n]}<textarea name="${n}" rows="2" placeholder="${ph}" maxlength="2000"></textarea></label>`;
  function choice(v, state, group) {
    return `<button type="button" data-pick="${group}" aria-pressed="${state}" value="${v}">${v}</button>`;
  }
  function blankNote() {
    const note = { date: now(), aromas: [], scores: {} };
    const from = new URLSearchParams(location.hash.split("?")[1]).get("from");
    const entry = catalog.find(([href]) => href === "#" + from);
    if (entry) {
      const field =
        gearFields.get(entry[0]) || (beans.includes(entry) ? "bean" : "recipe");
      note[field] = entry[1];
    }
    return note;
  }
  function edit(v) {
    const scores = { ...v.scores },
      aromas = new Set(v.aromas);
    const item = v.id ? v : null;

    $("#ntBody").innerHTML = `
      <div class="ntRow" style="margin:0 0 14px">
      ${v.sample ? '<span class="ntExample">입력 예시 · 실제 시음 기록이 아닙니다</span>' : privateLabel}
      ${!item && !v.sample ? link("/example", "예시 채워 보기") : link("/new", "빈 노트로 시작")}
      </div>
      <form id="ntForm" class="ntGrid" method="dialog" autocomplete="off">
        <section class="ntPaper">
          <div class="ntHero"><div><span class="ntK">01 / BREW</span><h2>한 잔의 조건</h2></div>${pic}</div>
          <div class="ntFields">
            ${inp("bean", "원두를 고르거나 직접 입력", "text", beans)}
            <div id="ntPrior" hidden></div>
            <div class="ntPair">${inp("date", "", "date")}<label>음료<select name="drink"><option value="">선택 안 함</option><option>핫</option><option>아이스</option><option>카페오레</option></select></label></div>
            ${inp("recipe", "도감에서 찾거나 직접 입력", "text", recipes)}
            <details ${!v.sample && more.some((k) => v[k]) ? "open" : ""}><summary>추출 조건 더 적기<small>장비 · 분쇄도 · 물 온도 · 주입량 · 시간</small></summary>
              <div class="ntExtra">
                ${inp("roast", "", "date")}
                ${inp("dripper", "사용한 드리퍼", "text", gearFor("dripper"))}
                ${inp(
                  "filter",
                  "제품명과 규격 또는 린싱 여부",
                  "text",
                  gearFor("filter"),
                )}
                ${inp("grinder", "사용한 그라인더", "text", gearFor("grinder"))}
                ${inp("grind", "클릭 수 또는 측정한 입도(μm)")}
                <div class="ntPair">${inp("grams", "예) 20")}${inp("water", "예) 300")}${inp("temperature", "예) 93")}${inp("duration", "분:초")}</div>
                ${inp("pours", "예) 0:00 50g / 0:45 70g")}
                ${area("extra", "어시스트, 가수량, 얼음량, 물 빠짐 등")}
                <a class="ntLink" href="#guide/filter-flow" target="_blank" rel="noopener">필터별 물 빠짐 비교 방법 보기 (새 탭)</a>
              </div>
            </details>
            <p class="ntHint">기억나는 것만 남기세요. 기준 레시피를 골라도 실제 추출 조건은 직접 적은 값만 저장해요.</p>
          </div>
        </section>
        <section class="ntPaper">
          <div class="ntFields">
            <div><span class="ntK">02 / TASTING</span><h2>어떤 향과 맛이 났나요?</h2></div>
            <div class="ntStage">
              <div class="ntChoice" role="group" aria-label="떠오른 향미">${flavors.map((x) => choice(x, aromas.has(x), "tag")).join("")}</div>
              <div class="ntPair">${area("first", "입에 닿자마자 떠오른 향이나 맛")}${area("cool", "조금 뒤에 달라진 맛과 여운")}</div>
            </div>
            <div class="ntBorder">
              <div class="ntRow"><b>느낀 강도</b><small>1 약함 · 5 강함</small></div>
              ${axes.map((a, i) => `<div class="ntScale" role="group" aria-label="${a} 강도"><b>${a}</b>${[1, 2, 3, 4, 5].map((t) => choice(t, scores[a] === t, i)).join("")}</div>`).join("")}
              <small>비워 둬도 좋아요. 선택한 숫자를 다시 누르면 지워져요.</small>
            </div>
            <div class="ntBorder">${area("next", "예) 분쇄도만 두 클릭 굵게 바꿔 보기")}</div>
          </div>
          <div class="ntSave"><button type="button" id="ntFile" class="ntLink">파일로 받기</button><button class="ntAction" type="submit">${item ? "수정 저장" : v.sample ? "예시로 저장" : "내 컵노트에 저장"}</button></div>
        </section>
      </form>`;
    const form = $("#ntForm"),
      f = form.elements;
    for (const k of Object.keys(fields)) if (v[k]) f[k].value = v[k];
    function previous() {
      const prev = notes.find(
        (n) =>
          !v.sample &&
          n.bean === f.bean.value.trim() &&
          n.id !== v.id &&
          n.date <= f.date.value &&
          !n.sample,
      );
      const a = $("#ntPrior");
      a.hidden = !prev;
      if (prev)
        a.innerHTML = `<div class="ntPrev"><b>같은 원두 · ${safe(prev.date)}</b><p>${safe(prev.next ? "다음 잔 계획 · " + prev.next : summary(prev))}</p></div>`;
    }
    previous();
    f.bean.oninput = previous;
    f.date.oninput = previous;
    form.oninput = () => {
      dirty = true;
    };
    form.addEventListener(
      "invalid",
      (e) => {
        const d = e.target.closest("details");
        if (d) d.open = true;
      },
      true,
    );
    function draw() {
      for (const btn of box.querySelectorAll(".ntScale button")) {
        const a = axes[+btn.dataset.pick];
        btn.setAttribute("aria-pressed", scores[a] === +btn.value);
        btn.setAttribute("aria-label", a + " " + btn.value + "단계");
        btn.classList.toggle("on", scores[a] > +btn.value);
      }
    }
    draw();
    form.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pick]");
      if (!btn) return;
      dirty = true;
      if (btn.dataset.pick === "tag") {
        if (aromas.has(btn.value)) aromas.delete(btn.value);
        else aromas.add(btn.value);
        btn.setAttribute("aria-pressed", aromas.has(btn.value));
      } else {
        const k = axes[+btn.dataset.pick];
        if (scores[k] === +btn.value) delete scores[k];
        else scores[k] = +btn.value;
        draw();
      }
    });
    function record() {
      const n = {
        id: v.id || crypto.randomUUID(),
        sample: Boolean(v.sample),
        aromas: [...aromas],
        scores,
      };
      for (const k of Object.keys(fields)) n[k] = f[k].value.trim();
      return n;
    }
    $("#ntFile").onclick = () => download(record());
    form.onsubmit = (e) => {
      e.preventDefault();
      const n = record();
      if (!n.bean) {
        message("원두 이름을 입력해 주세요.", true);
        f.bean.focus();
        return;
      }
      if (n.roast && n.roast > n.date) {
        message("로스팅일을 추출일과 같거나 앞선 날짜로 고쳐 주세요.", true);
        form.querySelector("details").open = true;
        f.roast.focus();
        return;
      }
      if (
        !n.first &&
        !n.cool &&
        !n.aromas.length &&
        !Object.keys(scores).length &&
        !n.next &&
        !more.some((k) => n[k])
      ) {
        message(
          "향미를 하나 고르거나 추출 조건, 시음 소감 중 하나를 적어 주세요.",
          true,
        );
        return;
      }
      if (write(item, n)) {
        dirty = false;
        toast =
          "이 브라우저에 " +
          (n.sample ? "예시를 " : "노트를 ") +
          "저장했어요. 까망의 컵노트에는 공개되지 않아요.";
        location.hash = base + "/view/" + n.id;
      }
    };
  }
  const summary = (n) =>
    n.first ||
    n.cool ||
    n.aromas.join(" · ") ||
    n.next ||
    n.recipe ||
    "추출 기록";
  const intensity = (n) =>
    axes
      .filter((a) => n.scores[a])
      .map((a) => a + " " + n.scores[a] + "/5")
      .join(" · ");
  function download(n) {
    const lines = [
      "# " + (n.sample ? "[예시] " : "") + (n.bean || "컵노트"),
      "",
      ...Object.keys(fields)
        .filter((k) => n[k])
        .map((k) => "- " + fields[k] + " · " + n[k]),
      n.aromas.length ? "- 향미 · " + n.aromas.join(", ") : "",
      intensity(n) ? "- 강도 · " + intensity(n) : "",
    ];
    const url = URL.createObjectURL(
      new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "컵노트 " + (n.date || now()) + ".md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  function show(n) {
    const same = notes.filter(
      (x) => x.bean === n.bean && x.id !== n.id && !!n.sample === !!x.sample,
    );
    const matches = catalog.filter(([href, v]) =>
      href.startsWith("#bean/")
        ? n.bean === v
        : href.startsWith("#recipe/")
          ? n.recipe === v
          : [n.dripper, n.filter, n.grinder, n.extra].includes(v),
    );
    const kv = (k) =>
      n[k] ? `<div class="ntText"><b>${fields[k]}</b>${safe(n[k])}</div>` : "";
    return `<section class="ntPaper"><div class="ntHero"><div><span class="ntK">${n.sample ? "예시 · " : ""}${safe(n.date)} · ${safe(n.drink || "한 잔")}</span><h2>${safe(n.bean)}</h2></div></div>
      <div class="ntFields">
        ${n.recipe ? "<b>" + safe(n.recipe) + "</b>" : ""}
        ${n.aromas.length ? '<div class="ntBadges">' + n.aromas.map((t) => "<span>" + safe(t) + "</span>").join("") + "</div>" : ""}
        ${kv("first")}${kv("cool")}
        ${intensity(n) ? '<p class="ntHint">' + safe(intensity(n)) + "</p>" : ""}
        ${n.next ? '<div class="ntPrev">' + kv("next") + "</div>" : ""}
        ${
          more.some((k) => n[k])
            ? `<dl class="ntFacts ntBorder">${more
                .filter((k) => n[k])
                .map(
                  (k) =>
                    "<div><dt>" +
                    fields[k] +
                    "</dt><dd>" +
                    safe(n[k]) +
                    (units[k] || "") +
                    "</dd></div>",
                )
                .join("")}</dl>`
            : ""
        }
        ${matches.length ? '<div class="ntBorder"><b>도감에서 보기</b><div class="ntChoice">' + matches.map(([url, t]) => '<a class="ntLink" href="' + url + '">' + safe(t) + " →</a>").join("") + "</div></div>" : ""}
        ${same.length ? '<div class="ntBorder"><b>같은 원두, 다른 잔</b>' + same.map((x) => link("/view/" + x.id, safe(x.date) + " · " + safe(summary(x)), "ntPick")).join("") + "</div>" : ""}
        <div class="ntRow ntBorder"><div class="ntChoice">${link("/edit/" + n.id, "수정", "ntButton")}<button id="ntDownload" class="ntButton">파일로 받기</button></div><button class="ntLink" id="ntRemove">삭제</button></div>
      </div></section>`;
  }
  function listing(id) {
    $("#ntBody").innerHTML =
      `<div class="ntRow" style="margin-bottom:15px">${privateLabel}${newNote}</div>
    <p class="ntHint" style="margin-bottom:16px">같은 브라우저 프로필을 쓰는 사람도 노트를 볼 수 있어요. 사이트 데이터를 지우면 노트도 사라져요. 보관할 노트는 Markdown 파일로 받아 두세요.</p>
    ${notes.length ? `<div class="ntGrid"><div><input type="search" id="ntSearch" aria-label="내 컵노트 검색" placeholder="원두, 레시피, 맛 검색"><div id="ntList"></div></div><div id="ntRead"></div></div>` : `<section class="ntPaper ntEmpty"><h2>첫 잔을 기록해 보세요</h2><p>기억에 남는 향이나 맛 한 가지로 시작해도 좋아요.</p><div class="ntRow">${link("/example", "예시 보기", "ntButton")}${newNote}</div></section>`}`;
    if (storageError) {
      $(".ntEmpty").hidden = true;
      return;
    }
    if (!notes.length) return;
    const find = $("#ntSearch");
    function results() {
      const q = find.value.toLowerCase().trim();
      const filtered = notes.filter((n) =>
        [...Object.keys(fields).map((k) => n[k]), ...n.aromas]
          .join(" ")
          .toLowerCase()
          .includes(q),
      );
      const n =
        filtered.find((x) => x.id === id) || (!id || q ? filtered[0] : null);
      $("#ntList").innerHTML =
        filtered
          .map(
            (x) =>
              `<a href="#${base}/view/${x.id}" class="ntPick" ${x === n ? 'aria-current="true"' : ""}><small>${x.sample ? "예시 · " : ""}${safe(x.date)} · ${safe(x.drink || "추출 기록")}</small><strong>${safe(x.bean)}</strong><span class="ntHint">${safe(summary(x))}</span></a>`,
          )
          .join("") || "<p>일치하는 노트가 없어요.</p>";
      $("#ntRead").innerHTML = n ? show(n) : "";
      if (!n) return;
      $("#ntDownload").onclick = () => download(n);
      $("#ntRemove").onclick = () => {
        if (
          confirm("선택한 노트를 이 브라우저에서 삭제할까요?") &&
          write(n, null)
        ) {
          toast = "선택한 노트를 삭제했어요.";
          go("");
        }
      };
    }
    find.oninput = results;
    results();
    if (
      id &&
      $("#ntRead").hasChildNodes() &&
      matchMedia("(max-width:850px)").matches
    ) {
      const reader = $("#ntRead");
      if (toast) reader.before($("#ntStatus"));
      (toast ? $("#ntStatus") : reader).scrollIntoView();
    }
  }
  function go(s) {
    if (location.hash === "#" + base + s) renderPage(true);
    else location.hash = base + s;
  }
  function open(route, focus) {
    const privatePage = route === base || route.startsWith(base + "/");
    box.hidden = !privatePage;
    if (!privatePage) {
      dirty = false;
      box.replaceChildren();
      notes = [];
      return false;
    }
    el.hidden = false;
    el.classList.remove("reading");
    read();
    const [, , action, id] = route.split("/");
    const current = notes.find((n) => n.id === id);
    const editing =
      action === "new" ||
      action === "example" ||
      (action === "edit" && current);
    document.title = "컵노트 · 까망커피";
    box.innerHTML = `<div class="ntNav"><a href="#my-recipes">← 까망의 컵노트</a><button type="button" id="ntTheme">낮 · 밤 전환</button></div>
    <div class="ntHead"><div><span class="ntK">CUP NOTES</span><h1 tabindex="-1">컵노트</h1></div>
    <div class="ntTabs">${link("/new", action === "edit" ? "컵노트 수정" : "컵노트 쓰기", "")}${link("", "내 컵노트 " + notes.length, "")}</div></div>
    <div id="ntStatus" role="status" hidden></div><div id="ntBody"></div>`;
    $(".ntTabs").children[editing ? 0 : 1].setAttribute("aria-current", "page");
    $("#ntTheme").onclick = () => document.querySelector("#theme").click();
    if (storageError)
      message(
        "이 브라우저에서는 저장된 노트를 열 수 없어요. 작성 후 파일로 받아 주세요.",
        true,
      );
    else if (toast) message(toast);
    else if ((action === "view" || action === "edit") && !current)
      message("이 브라우저에서 해당 컵노트를 찾지 못했어요.", true);
    if (focus) {
      $("h1").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    dirty = false;
    if (action === "edit" && current) edit(current);
    else if (action === "example") edit(example());
    else if (action === "new") edit(blankNote());
    else listing(id);
    toast = "";
    return true;
  }
  function attach(route) {
    const name = "#" + route;
    const entry = catalog.find(([k]) => name === k);
    const article = document.querySelector(
      ":is(#bean-library,#equipment-library,#recipe-library):not([hidden]) article",
    );
    if (!entry || !article || article.querySelector(".ntStart")) return;
    const a = document.createElement("a");
    a.className = "action ntStart";
    a.href = "#" + base + "/new?from=" + encodeURIComponent(route);
    a.textContent =
      "이 " +
      (name.startsWith("#bean/")
        ? "원두"
        : name.startsWith("#recipe/")
          ? "레시피"
          : "장비") +
      "로 컵노트 쓰기 →";
    article.append(a);
  }
  function canLeave() {
    return (
      !dirty ||
      confirm("작성 중인 내용이 저장되지 않았어요. 이 화면에서 나갈까요?")
    );
  }
  window.addEventListener("beforeunload", (e) => {
    if (dirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  return { open, attach, canLeave };
})();
