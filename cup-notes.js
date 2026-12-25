// Private D1 entries never enter the public journal or search index.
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
    '<span class="ntPrivate">' + lock + "관리자 전용 · 비공개</span>";
  const link = (route, label, style = "ntLink") =>
    '<a class="' + style + '" href="#' + base + route + '">' + label + "</a>";
  const newNote = link("/new", "＋ 컵노트 쓰기", "ntAction");
  const catalog = [...beans, ...recipes, ...gear];
  let notes = [],
    admin = false,
    generation = 0,
    busy = false,
    toast = "",
    dirty = false;
  const legacy = location.origin === "https://kkamangstudio.github.io";
  const account = el.querySelector("#ntAccount");
  let invite = location.hash.startsWith("#" + base + "/setup?")
    ? new URLSearchParams(location.hash.split("?")[1]).get("invite")
    : null;
  if (invite) history.replaceState(null, "", "#" + base);
  function localNotes() {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data.filter(validNote) : [];
    } catch {
      return [];
    }
  }
  async function request(path, method = "GET", data) {
    const res = await fetch("/api/" + path, {
      method,
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      headers: data ? { "Content-Type": "application/json" } : {},
      body: data ? JSON.stringify(data) : undefined,
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok)
      throw Object.assign(new Error("요청 실패"), { status: res.status });
    return res.json();
  }
  function controls(active) {
    if (admin && !active) window.dispatchEvent(new Event("coffee-ended"));
    admin = active;
    document.querySelectorAll(".ntStart").forEach((a) => a.remove());
    if (legacy) {
      account.innerHTML = localNotes().length
        ? link("", "이 브라우저의 이전 기록", "ntButton")
        : "";
    } else {
      account.innerHTML = admin
        ? link("", "내 컵노트", "ntButton") +
          newNote +
          '<button class="ntButton" data-logout>로그아웃</button>'
        : link("", "관리자 로그인", "ntButton");
      if (admin) attach(location.hash.slice(1).split("?")[0]);
    }
  }

  const channel =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("coffee-session")
      : null;
  if (channel)
    channel.onmessage = (e) => {
      if (e.data !== "logout" || legacy) return;
      ++generation;
      controls(false);
      if (!box.hidden) {
        dirty = false;
        login("다른 탭에서 로그아웃했습니다.");
      }
    };
  async function logout() {
    if (busy || !canLeave()) return;
    busy = true;
    try {
      await request("logout", "POST", {});
      dirty = false;
      controls(false);
      channel?.postMessage("logout");
      window.dispatchEvent(new Event("coffee-logout"));
      location.replace("#my-recipes");
    } catch {
      alert("로그아웃하지 못했어요. 연결을 확인하고 다시 시도해 주세요.");
    } finally {
      busy = false;
    }
  }
  el.addEventListener("click", (e) => {
    if (e.target.closest("[data-logout]")) logout();
  });
  function login(msg = "") {
    controls(false);
    notes = [];
    const setup = !!invite;
    box.innerHTML = `<div class="ntNav"><a href="#my-recipes">← 까망의 컵노트</a></div>
      <section class="ntPaper ntSign"><div class="ntFields">
      <span class="ntPrivate">${lock} 1 / 2 · 까망커피 관리자</span>
      <h1 tabindex="-1">${setup ? "첫 패스키 등록" : "관리자 로그인"}</h1>
      <p class="ntHint">${setup ? "패스키를 저장하세요. 기기 선택 창에 QR 코드가 뜨면 휴대폰 기본 카메라로 스캔하세요. Google Authenticator는 2단계에서 사용합니다." : "등록한 패스키로 본인 확인을 해 주세요. 다른 기기의 패스키를 쓰면 휴대폰 기본 카메라로 QR 코드를 스캔하세요. Google Authenticator는 2단계에서 사용합니다."}</p>
      <button class="ntAction" id="ntLogin">${setup ? "패스키 등록하기" : "패스키로 계속"}</button>
      <div id="ntStatus" role="status" hidden></div>
      </div></section>`;
    window.scrollTo(0, 0);
    if (msg) message(msg, true);
    const button = $("#ntLogin");
    button.onclick = async () => {
      if (!window.SimpleWebAuthnBrowser?.browserSupportsWebAuthn())
        return message(
          "이 기기의 Safari 또는 Chrome에서 다시 열어 주세요.",
          true,
        );
      button.disabled = true;
      message("패스키 QR 코드가 보이면 휴대폰 기본 카메라로 스캔하세요.");
      const flow = setup ? { invite } : {};
      try {
        const optionsJSON = await request("auth/start", "POST", flow);
        if (!button.isConnected) return;
        const response = await (
          setup
            ? SimpleWebAuthnBrowser.startRegistration
            : SimpleWebAuthnBrowser.startAuthentication
        )({ optionsJSON });
        const next = await request("auth/finish", "POST", {
          ...flow,
          response,
        });
        invite = null;
        if (button.isConnected) otpStep(next);
      } catch (e) {
        if (!button.isConnected) return;
        button.disabled = false;
        message(
          e.status === 429
            ? "시도가 많아요. 1분 뒤 다시 시도해 주세요."
            : setup && e.status === 403
              ? "이미 등록했거나 링크가 만료됐어요. 공개 목록에서 관리자 로그인으로 돌아가세요."
              : e.name === "NotAllowedError"
                ? "인증을 취소했거나 시간이 지났어요. 다시 시도해 주세요."
                : "인증을 완료하지 못했어요. 등록한 패스키와 연결 상태를 확인해 주세요.",
          true,
        );
      }
    };
  }
  function otpStep(info) {
    const setup = !!info.seed;
    box.innerHTML = `<div class="ntNav"><a href="#my-recipes">← 까망의 컵노트</a></div>
      <section class="ntPaper ntSign ntOtp"><form id="ntOtpForm" class="ntFields" method="dialog">
      <span class="ntPrivate">${lock} 2 / 2 · 패스키 확인 완료</span>
      <h1>${setup ? "인증 앱 연결" : "인증 코드 입력"}</h1>
      ${
        setup
          ? `<p class="ntHint">휴대폰의 Google Authenticator에서 ＋ → QR 코드 스캔을 선택하세요. 이 코드는 다른 사람에게 보여주지 마세요.</p>
      <canvas id="ntQR" aria-label="인증 앱 등록용 QR 코드"></canvas>
      <details><summary>같은 휴대폰에서 직접 입력하기</summary>
      <p class="ntHint">인증 앱에서 시간 기반 키를 선택해 아래 키를 입력하세요.</p><code id="ntSeed"></code></details>`
          : '<p class="ntHint">Google Authenticator의 Kkamang Coffee 항목에서 6자리 코드를 확인하세요.</p>'
      }
      <label>인증 코드<input name="otp" id="ntCode" inputmode="numeric" type="text" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" required placeholder="000000"></label>
      <button class="ntAction" type="submit">${setup ? "등록하고 로그인" : "로그인"}</button>
      <div id="ntStatus" role="status" hidden></div>
      <button type="button" id="ntRetry" class="ntLink">패스키부터 다시 시작</button>
      </form></section>`;
    window.scrollTo(0, 0);
    const form = $("#ntOtpForm"),
      code = $("#ntCode"),
      submit = form.querySelector('[type="submit"]');
    if (setup) {
      $("#ntSeed").textContent = info.seed;
      CupQR.toCanvas($("#ntQR"), info.uri, { width: 224, margin: 4 }).catch(
        () => {
          if (form.isConnected)
            message("인증 앱에 직접 입력용 키를 등록해 주세요.");
        },
      );
    } else code.focus({ preventScroll: true });
    const timer = setTimeout(() => {
      if (form.isConnected)
        login("인증 시간이 지났어요. 패스키로 다시 시작해 주세요.");
    }, 300000);
    $("#ntRetry").onclick = () => {
      clearTimeout(timer);
      login();
    };
    code.oninput = () => {
      code.value = code.value.replace(/[^0-9]/g, "");
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      if (submit.disabled) return;
      submit.disabled = true;
      try {
        const result = await request("auth/otp", "POST", { code: code.value });
        if (!result.ok || !form.isConnected) return;
        clearTimeout(timer);
        controls(true);
        channel?.postMessage("login");
        window.dispatchEvent(new Event("coffee-login"));
      } catch (e) {
        if (!form.isConnected) return;
        if (e.status === 401) {
          clearTimeout(timer);
          login(
            "인증 시간이 지났거나 시도 횟수를 초과했어요. 다시 로그인해 주세요.",
          );
          return;
        }
        code.value = "";
        submit.disabled = false;
        code.focus();
        message(
          e.status === 422
            ? "올바르지 않거나 이미 쓴 코드예요. 인증 앱에 다음 코드가 뜨면 입력해 주세요."
            : e.status === 429
              ? "시도가 많아요. 1분 뒤 다시 시도해 주세요."
              : "인증을 완료하지 못했어요. 연결을 확인하고 다시 시도해 주세요.",
          true,
        );
      }
    };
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
  async function write(previous, updated) {
    if (busy || !admin) return false;
    busy = true;
    const g = generation;
    const button = updated
      ? box.querySelector('[type="submit"]')
      : $("#ntRemove");
    button.disabled = true;
    const text = button.textContent;
    button.textContent = updated ? "저장 중…" : "삭제 중…";
    const form = $("#ntForm");
    if (form) form.inert = true;
    try {
      await request("notes", !updated ? "DELETE" : previous ? "PUT" : "POST", {
        id: previous?.id,
        revision: previous?.revision,
        note: updated,
      });
      return g === generation;
    } catch (e) {
      if (g !== generation) return false;

      message(
        e.status === 409
          ? "다른 기기에서 이미 변경한 기록입니다. 입력 내용은 파일로 보관하고 목록을 다시 열어 주세요."
          : e.status === 401
            ? "로그인이 만료됐어요. 새 탭에서 관리자 로그인 후 다시 시도해 주세요."
            : "저장 결과를 확인할 수 없어요. 입력한 내용을 파일로 받은 뒤 연결과 목록을 확인해 주세요.",
        true,
      );
      return false;
    } finally {
      busy = false;
      button.disabled = false;
      button.textContent = text;
      if (form) form.inert = false;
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
    `<label>${fields[n]}<input name="${n}" type="${numeric[n] ? "number" : type}" placeholder="${safe(placeholder)}" ${numeric[n] ? 'min="' + numeric[n][0] + '" max="' + numeric[n][1] + '" step="any" inputmode="decimal"' : ""} ${list.length ? 'list="nt-' + n + '"' : ""} ${n === "date" || n === "bean" ? "required" : ""} maxlength="200" autocomplete="off">${list.length ? '<datalist id="nt-' + n + '">' + list.map(([, v]) => '<option value="' + safe(v) + '"></option>').join("") + "</datalist>" : ""}</label>`;
  const area = (n, ph) =>
    `<label>${fields[n]}<textarea name="${n}" rows="2" placeholder="${ph}" maxlength="2000"></textarea></label>`;
  function choice(v, state, group) {
    return `<button type="button" data-pick="${group}" aria-pressed="${state}" value="${v}">${v}</button>`;
  }
  // Only the just-finished brew crosses this route, never local storage or the URL.
  let timedCup = null;
  function fromTimer(cup) { timedCup = cup; }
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
  // Only copy the saved inputs. Predicted results, flavor tags and target
  // time are not observations of the cup being recorded.
  function brewFields({ title, input: x }) {
    const text = (v) => (typeof v === "string" ? v.trim() : "");
    const label = (labels, value) =>
      Object.hasOwn(labels, value) ? labels[value] : "";
    const number = (key) => {
      const v = text(x[key]);
      return v && Number.isFinite(Number(v)) && Number(v) >= 0 ? v : "";
    };
    const time = (v) =>
      /^\d+(\.\d+)?$/.test(text(v)) ? text(v) + "초" : text(v);
    const dripper = label(
      {
        V60: "하리오 V60",
        Neo: "하리오 네오",
        Switch: "하리오 스위치",
        102: "칼리타 102",
        Wave: "칼리타 웨이브",
        F70: "F70",
        DV02: "빈플러스 DV02",
      },
      x.dripper,
    );
    const filter =
      label(
        { cone: "원뿔형 종이", trap: "사다리꼴 종이", wave: x.dripper === "DV02" ? "웨이브 185 종이" : "웨이브형 종이" },
        x.filter,
      ) || text(x.filter);
    const grinder =
      x.grind === "click"
        ? label(
            { HG10a: "와블리스 HG10a", C40: "코만단테 C40", other: "기타" },
            x.grinder,
          )
        : x.grind === "dial"
          ? "EK43"
          : "";
    const value = number("grindValue");
    const grind =
      value &&
      label(
        {
          click: value + "클릭",
          average: value + " μm",
          d90_um: "D90 " + value + " μm",
          dial: value + " 눈금",
        },
        x.grind,
      );
    const pours =
      x.mode === "steps"
        ? cupRecipe.formatPours(x.rows, x.cupPours)
        : [
            number("times") && "뜸 포함 " + x.times + "회",
            number("pause") && "총 휴지시간 " + x.pause + "초",
          ]
            .filter(Boolean)
            .join(" · ");
    const extra = [
      label(
        { drip: "종이 드립", immersion: "침지식", hybrid: "침지 + 드립" },
        x.method,
      ),
      x.method !== "drip" && text(x.valve) && "밸브 " + x.valve,
      Number(number("dilution")) > 0 && "추출 후 가수 " + x.dilution + "g",
      x.end === "stop" && text(x.stop) && "드리퍼 들기 " + time(x.stop),
      text(x.target) && "목표 시간 " + time(x.target),
      label(
        { center: "가운데 주입", circle: "원형 주입", mixed: "혼합 주입" },
        x.path,
      ),
      label(
        { none: "교반 없음", swirl: "스월링", spoon: "스푼 교반" },
        x.agitation,
      ),
      number("height") && "주입 높이 " + x.height + "cm",
      text(x.minerals),
      number("hardness") && "경도 " + x.hardness + "ppm",
      number("alkalinity") && "알칼리도 " + x.alkalinity + "ppm",
    ]
      .filter(Boolean)
      .join(" · ");
    const combined = [x.cupExtra, extra && "레시피 조건 · " + extra]
      .filter(Boolean)
      .join("\n");
    const values = {
      recipe: ("나만의 레시피 · " + title).slice(0, 200),
      bean: text(x.name),
      grams: number("dose"),
      water: number("water"),
      temperature: number("temp"),
      dripper: x.cupDripper || dripper,
      filter: x.cupFilter || filter,
      grinder: grinder || x.cupGrinder,
      grind: grind || x.cupGrind,
      pours: pours || x.cupPours,
      drink: x.cupDrink,
      roast: /^\d{4}-\d{2}-\d{2}$/.test(x.roastDate) ? x.roastDate : "",
      extra: combined.length > 2000 ? x.cupExtra : combined,
    };
    return Object.fromEntries(
      Object.entries(values).filter(([key, v]) => {
        if (!v || v.length > (["pours", "extra"].includes(key) ? 2000 : 200))
          return false;
        return (
          !numeric[key] || (+v >= numeric[key][0] && +v <= numeric[key][1])
        );
      }),
    );
  }

  function grindPicker(field) {
    const unit = $("#ntGrindUnit");
    const value = $("#ntGrindValue");
    const text = $("#ntGrindText");
    const setting = cupRecipe.readGrind(field.value);
    unit.value = setting.unit;
    value.value = setting.unit === "custom" ? "" : setting.value;
    text.value = setting.unit === "custom" ? setting.value : "";
    function show() {
      value.hidden = value.disabled = unit.value === "custom";
      text.hidden = text.disabled = !value.hidden;
    }
    function update() {
      show();
      const number = value.value;
      field.value = unit.value === "custom" ? text.value : number && {
        click: number + "클릭",
        average: number + " μm",
        d90_um: "D90 " + number + " μm",
        dial: number + " 눈금",
      }[unit.value];
    }
    show();
    unit.oninput = value.oninput = text.oninput = update;
  }

  function pourEditor(f) {
    const rows = $("#ntPourRows"),
      add = $("#ntPourAdd"),
      remove = $("#ntPourRemove"),
      apply = $("#ntPourApply"),
      sum = $("#ntPourSum"),
      brief = $("#ntPourBrief"),
      memo = $("#ntPourMemo textarea");
    let summary = "",
      follow = false,
      total = "";
    const value = (row, key) =>
      row.querySelector('[data-col="' + key + '"]').value;
    function append(r = {}) {
      const name = cupRecipe.stage(rows.childElementCount);
      const row = document.createElement("div");
      row.className = "ntPourRow";
      row.innerHTML = `<b>${name}</b>
          <div><input type="hidden" data-col="start"></div>
          <input data-col="duration" type="number" inputmode="decimal" step="any" min="0" aria-label="${name} 붓는 시간(초)" placeholder="–">
          <input data-col="grams" type="number" inputmode="decimal" step="any" min="0" max="10000" aria-label="${name} 이번 물(g)" placeholder="–">
          <b class="ntPourRunning"></b>`;
      for (const el of row.querySelectorAll("input"))
        el.value = r[el.dataset.col] || "";
      brewInputs.time(
        row.querySelector('[data-col="start"]'),
        name + " 시작 시각",
      );
      rows.append(row);
      return row;
    }
    function snapshot() {
      return [...rows.children].map((row) => ({
        start: value(row, "start"),
        duration: value(row, "duration"),
        grams: value(row, "grams"),
      }));
    }
    function check(syncWater = false) {
      let running = 0;
      for (const row of rows.children) {
        const grams = value(row, "grams");
        running = grams === "" ? NaN : running + Number(grams);
        row.querySelector(".ntPourRunning").textContent = Number.isFinite(running)
          ? roundGrams(running)
          : "–";
      }
      total = Number.isFinite(running) && running > 0 ? roundGrams(running) : "";
      const valid =
        total &&
        Number(total) >= numeric.water[0] &&
        Number(total) <= numeric.water[1];
      if (valid && syncWater && follow) f.water.value = total;
      const matches = total && Number(f.water.value) === Number(total);
      if (matches) follow = true;
      apply.hidden = !valid || matches;
      sum.textContent = !total
        ? "이번 물을 적으면 누적량이 표시돼요."
        : "합계 " +
          total +
          "g" +
          (matches
            ? " · 총 주입과 일치"
            : f.water.value
              ? " · 총 주입 " + f.water.value + "g"
              : "");
      sum.parentElement.classList.toggle("matches", Boolean(matches));
      add.disabled = rows.childElementCount >= 10;
      remove.disabled =
        rows.childElementCount === 1 && !snapshot().some(r => r.start || r.duration || r.grams);
    }
    function update(changeWater) {
      const table = cupRecipe.formatPours(snapshot(), memo.value.trim());
      f.pours.value = table || summary;
      brief.hidden = !summary || !!table;
      dirty = true;
      check(changeWater);
    }
    function load() {
      const plan = cupRecipe.pourPlan(f.pours.value, f.water.value);
      summary = plan.times || plan.pause ? f.pours.value : "";
      brief.hidden = !summary;
      brief.textContent = summary
        ? summary + " · 실제 단계를 입력하면 주입표로 저장돼요."
        : "";
      memo.value = plan.cupPours || "";
      memo.parentElement.hidden = !memo.value;
      rows.replaceChildren();
      if (plan.rows) plan.rows.forEach(append);
      else
        for (let i = 0; i < Math.min(10, Number(plan.times) || 1); i++) append();
      check();
      follow =
        !f.water.value ||
        (total !== "" && Number(total) === Number(f.water.value));
    }
    rows.oninput = (e) => update(e.target.dataset.col === "grams");
    memo.oninput = () => update(false);
    f.water.oninput = () => {
      follow = !f.water.value || Number(f.water.value) === Number(total);
      check();
    };
    apply.onclick = () => {
      f.water.value = total;
      follow = true;
      dirty = true;
      check();
      add.focus({ preventScroll: true });
    };
    add.onclick = () => {
      if (rows.childElementCount >= 10) return;
      const row = append();
      check();
      row.querySelector(".brewClockField").focus();
    };
    remove.onclick = () => {
      rows.lastElementChild.remove();
      if (!rows.childElementCount) append();
      update(true);
    };
    load();
    return { load, check };
  }

  const roundGrams = (n) => String(Number(n.toFixed(4)));

  function pourTable(plan, original) {
    let running = 0;
    const lines = plan.rows.map(({ start, duration, grams }, i) => {
      running = grams === "" ? NaN : running + Number(grams);
      const time = start && !start.includes(":") ? start + "초" : start;
      const expected = original?.times[i] ? '<small style="display:block">계획 ' + safe(original.times[i]) + '</small>' : "";
      return `<tr><th scope="row">${cupRecipe.stage(i)}</th><td>${safe(time || "–")}${expected}</td><td>${safe(duration || "–")}</td><td>${safe(grams || "–")}</td><td>${Number.isFinite(running) ? roundGrams(running) : "–"}</td></tr>`;
    });
    return (
      `<table class="ntPourTable"><caption>주입 순서와 시간</caption>
        <thead><tr><th>단계</th><th>시작 시각</th><th>붓기(초)</th><th>이번 물(g)</th><th>누적(g)</th></tr></thead>
        <tbody>${lines.join("")}</tbody></table>` +
      (plan.cupPours ? `<p class="ntText">${safe(plan.cupPours)}</p>` : "")
    );
  }

  function recipePicker(form, previous, item, pours, setBrew, refresh, timed) {
    const picker = $("#ntRecipes");
    const select = $("#ntSavedRecipe"),
      button = $("#ntLoadRecipe"),
      status = $("#ntRecipeStatus");
    const f = form.elements;
    let recipeId = item?.recipeId,
      forecast = item?.forecast;
    const linked = $("#ntLinked");
    const only = $("#ntLinkOnly");
    function linkTo(recipe, imported = false) {
      if (recipeId !== recipe?.id) forecast = undefined;
      recipeId = recipe?.id;
      // Only the saved recipe's own intensities belong in the comparison.
      if (imported) {
        const values = recipe.result?.panel_0_100;
        const panel = {};
        for (const key of ["산미", "단맛", "비터", "묵직함", "여운"]) {
          const value = values?.[key];
          if (Number.isFinite(value) && value >= 0 && value <= 100)
            panel[key] = value;
        }
        forecast = Object.keys(panel).length
          ? { recipeId, revision: recipe.revision, panel }
          : undefined;
      }
      linked.hidden = !recipe;
      linked.firstElementChild.textContent = recipe ? "연결된 레시피 · " + recipe.title : "";
    }
    if (timed) linkTo(timed.recipe, true);
    linked.querySelector("button").onclick = () => {
      linkTo(null);
      refresh();
      dirty = true;
      status.textContent = "저장하면 연결만 해제돼요. 기록한 내용은 그대로 남아요.";
    };
    only.onclick = () => {
      if (!saved[select.value] || busy || !admin) return;
      linkTo(saved[select.value]);
      refresh();
      dirty = true;
      status.textContent = "추출 조건은 그대로 두고 저장할 때 이 레시피와 연결해요.";
    };
    let saved = [],
      imported = {},
      importedExtra = "";
    async function load() {
      button.disabled = true;
      select.disabled = true;
      status.textContent = "저장한 레시피를 확인하고 있어요.";
      try {
        const data = await request("predictions");
        if (!form.isConnected || !admin) return;
        saved = data.recipes.filter(
          (r) =>
            r.input &&
            Array.isArray(r.input.rows) &&
            typeof r.title === "string",
        );
        if (!saved.length) {
          picker.querySelector(".ntImport").hidden = true;
          status.innerHTML =
            '아직 저장한 레시피가 없어요. <a class="ntLink" href="#predict">나만의 레시피 만들기</a>';
          return;
        }
        select.replaceChildren(new Option("저장한 레시피 선택", ""));
        for (const [i, r] of saved.entries())
          select.add(new Option(r.title, String(i)));
        select.disabled = false;
        status.textContent =
          "원두와 추출 조건을 가져와서 실제로 내린 값으로 고칠 수 있어요.";
        button.textContent = "불러오기";
        button.onclick = apply;
        const current = saved.find(r => r.id === recipeId);
        if (current && !timed) {
          linkTo(current);
          if (item && !item.brew && !dirty) setBrew(cupTaste.settings(item, current));
          refresh();
        }
        const from = !item && new URLSearchParams(location.hash.split("?")[1]).get("recipe");
        if (from) {
          const index = saved.findIndex(r => r.id === from);
          if (index < 0) status.textContent = "레시피를 찾을 수 없어요. 목록에서 다시 선택해 주세요.";
          else if (!dirty) {
            select.value = String(index);
            button.disabled = false;
            apply();
          }
        }
      } catch (e) {
        if (!form.isConnected) return;
        status.textContent =
          e.status === 401
            ? "로그인이 만료됐어요. 새 탭에서 로그인한 뒤 다시 시도해 주세요."
            : "목록을 불러오지 못했어요. 직접 입력해도 괜찮아요.";
        button.textContent = "다시 시도";
        button.disabled = false;
        button.onclick = load;
      }
    }
    select.onchange = () => {
      button.disabled = select.value === "";
      only.hidden = !item || button.disabled;
      status.textContent =
        saved[select.value]?.title || "저장한 레시피를 선택해 주세요.";
    };
    function apply() {
      const recipe = saved[select.value];
      if (!recipe || busy || !admin) return;
      const values = brewFields(recipe);
      // Replace the previous import without discarding other handwritten notes.
      for (const [k, v] of Object.entries(imported)) {
        if (k !== "extra" && !(k in values) && f[k].value === v) values[k] = "";
      }
      const recipeExtra = values.extra || "";
      const current = f.extra.value;
      const extra =
        current === importedExtra
          ? ""
          : importedExtra && current.endsWith("\n" + importedExtra)
            ? current.slice(0, -importedExtra.length - 1)
            : current;
      values.extra = [
        extra,
        ...recipeExtra
          .split("\n")
          .filter((line) => !extra.split("\n").includes(line)),
      ]
        .filter(Boolean)
        .join("\n");
      if (values.extra.length > 2000) {
        status.textContent =
          "‘그 밖의 조건’이 너무 길어요. 내용을 줄인 뒤 다시 시도해 주세요.";
        return;
      }
      const changed = Object.keys(values).filter(
        (k) =>
          f[k].value &&
          f[k].value !== values[k] &&
          (k !== "extra" || extra !== f.extra.value),
      );
      if (
        changed.length &&
        !confirm(
          "이미 입력한 " +
            changed.map((k) => fields[k]).join(", ") +
            " 항목을 이 레시피에 맞게 바꿀까요? 시음 기록은 유지됩니다.",
        )
      )
        return;
      for (const [k, v] of Object.entries(values)) f[k].value = v;
      if ("grind" in values) grindPicker(f.grind);
      if ("pours" in values) pours.load();
      else pours.check();
      $("#ntTimed")?.remove();
      linkTo(recipe, true);
      setBrew(recipe.input);
      refresh();
      imported = values;
      importedExtra = recipeExtra;
      dirty = true;
      form.querySelector("details").open = true;
      previous();
      status.textContent =
        "추출 조건을 불러왔어요. 실제와 다른 값은 고쳐 주세요. 원본 레시피는 그대로 유지돼요.";
    }
    load();
    return () => (recipeId ? { recipeId, forecast } : {});
  }

  function edit(v, timed) {
    const scores = { ...v.scores },
      aromas = new Set(v.aromas);
    const item = v.id ? v : null;
    const id = v.id || crypto.randomUUID();

    $("#ntBody").innerHTML = `
      <div class="ntRow" style="margin:0 0 14px">
      ${v.sample ? '<span class="ntExample">입력 예시 · 실제 시음 기록이 아닙니다</span>' : privateLabel}
      ${!item && !v.sample ? link("/example", "예시 채워 보기") : link("/new", "빈 노트로 시작")}
      </div>
      <form id="ntForm" class="ntGrid" method="dialog" autocomplete="off">
        <section class="ntPaper">
          <div class="ntHero"><div><span class="ntK">01 / BREW</span><h2>한 잔의 조건</h2></div>${pic}</div>
          <div class="ntFields">
            ${
              !v.sample && !legacy
                ? `<div id="ntRecipes">
              <label for="ntSavedRecipe">나만의 레시피</label>
              <div class="ntImport">
                <select id="ntSavedRecipe" disabled><option value="">저장한 레시피 선택</option></select>
                <button id="ntLoadRecipe" type="button" class="ntButton" disabled>불러오기</button>
              </div>
              <button type="button" class="ntLink" hidden id="ntLinkOnly">추출 조건 유지하고 연결만 하기</button>
              <div class="ntHint" style="overflow-wrap:anywhere" id="ntLinked" hidden><b></b> <button class="ntLink" type="button">연결 해제</button></div>
              <p class="ntHint" id="ntRecipeStatus" role="status"></p>
            </div>`
                : ""
            }
            ${inp("bean", "원두를 고르거나 직접 입력", "text", beans)}
            <div id="ntPrior" hidden></div>
            <div class="ntPair">${inp("date", "", "date")}<label>음료<select name="drink"><option value="">선택 안 함</option><option>핫</option><option>아이스</option><option>카페오레</option></select></label></div>
            ${inp("recipe", "도감에서 찾거나 직접 입력", "text", recipes)}
            <details ${!v.sample && (v.brew || more.some((k) => v[k])) ? "open" : ""}><summary>추출 조건 더 적기<small>장비 · 분쇄도 · 물 온도 · 주입량 · 시간</small></summary>
              <div class="ntExtra">
                <div class="ntPair">
                  ${inp("roast", "", "date")}
                  <label>배전도<select name="roastLevel"><option value="">선택 안 함</option><option value="약">약배전</option><option value="중">중배전</option><option value="강">강배전</option></select></label>
                </div>
                <div class="ntPair">
                  <label>추출 방식<select name="brewMethod"><option value="">선택 안 함</option>${Object.entries(cupRecipe.methods).map(([key, name]) => `<option value="${key}">${name}</option>`).join("")}</select></label>
                  <label>종료 방식<select name="brewEnd"><option value="full">끝까지 받기</option><option value="stop">중간에 들기</option></select></label>
                </div>
                ${inp("dripper", "사용한 드리퍼", "text", gearFor("dripper"))}
                ${inp(
                  "filter",
                  "제품명과 규격 또는 린싱 여부",
                  "text",
                  gearFor("filter"),
                )}
                ${inp("grinder", "사용한 그라인더", "text", gearFor("grinder"))}
                <div class="ntMeasure" role="group" aria-label="실제 분쇄 설정">
                  실제 분쇄 설정
                  <input type="hidden" name="grind">
                  <div class="ntPair">
                    <input id="ntGrindValue" type="number" inputmode="decimal" min="0" step="any" placeholder="수치" aria-label="분쇄 수치">
                    <input id="ntGrindText" type="text" maxlength="200" placeholder="예) 조금 곱게" aria-label="분쇄 설명" hidden>
                    <select id="ntGrindUnit" aria-label="분쇄 단위">
                      <option value="click">클릭</option><option value="average">μm</option>
                      <option value="d90_um">D90 μm</option><option value="dial">눈금</option><option value="custom">직접 설명</option>
                    </select>
                  </div>
                </div>
                <div class="ntPair">${inp("grams", "예) 20")}${inp("water", "예) 300")}${inp("temperature", "예) 93")}<div class="ntMeasure">추출 시간<div><input type="hidden" name="duration"></div></div></div>
                <section id="ntPours" aria-label="주입 순서와 시간">
                  <input type="hidden" name="pours">
                  <div class="ntRow"><b>주입 순서와 시간</b><button type="button" id="ntPourAdd" class="ntLink">＋ 주입 추가</button></div>
                  ${timed ? `<div id="ntTimed" class="ntPrev">
                    <b>타이머 기록 · 목표 ${safe(timed.goal)} / 실제 ${safe(timed.total)}</b>
                    <p class="ntHint">계획한 시작 시각 · ${timed.plan.map(safe).join(" → ")}</p>
                    <p class="ntHint">누르지 않은 시간은 비워 두었어요. 실제 물량을 직접 입력하거나 계획대로 부었다면 아래 버튼을 눌러 주세요.</p>
                    <button id="ntPlannedWater" class="ntLink" type="button">빈칸에 계획한 물량 넣기</button>
                  </div>` : ""}
                  <p id="ntPourBrief" class="ntHint" hidden></p>
                  <div class="ntPourRow ntPourHead" aria-hidden="true"><span>단계</span><span>시작 시각</span><span>붓기(초)</span><span>이번 물(g)</span><span>누적(g)</span></div>
                  <div id="ntPourRows"></div>
                  <div class="ntPourTotal"><span id="ntPourSum" role="status"></span><button type="button" class="ntLink" id="ntPourApply" hidden>합계 반영</button></div>
                  <div class="ntRow"><span class="ntHint">모르는 값은 비워 두세요.</span><button type="button" id="ntPourRemove" class="ntLink">마지막 삭제</button></div>
                  <label id="ntPourMemo" hidden>기존 주입 메모<textarea rows="2" maxlength="2000"></textarea></label>
                </section>
                <label>추출 후 가수량 (g)<input name="dilution" type="number" step="any" min="0" inputmode="decimal" placeholder="추출 후 따로 더한 물"></label>
                ${area("extra", "어시스트, 얼음량, 물 빠짐 등")}
                <a class="ntLink" href="#guide/filter-flow" target="_blank" rel="noopener">필터별 물 빠짐 비교 방법 보기 (새 탭)</a>
              </div>
            </details>
            <p class="ntHint">실제로 내린 조건을 확인해 주세요. 모르는 값은 비워 둬도 좋아요.</p>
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
            <div id="ntTaste"></div>
            <div class="ntBorder">${area("next", "예) 분쇄도만 두 클릭 굵게 바꿔 보기")}</div>
          </div>
          <div class="ntSave"><button type="button" id="ntFile" class="ntLink">파일로 받기</button><button class="ntAction" type="submit">${item ? "수정 저장" : v.sample ? "예시로 저장" : "내 컵노트에 저장"}</button></div>
        </section>
      </form>`;
    const form = $("#ntForm"),
      f = form.elements;
    for (const k of Object.keys(fields)) if (v[k]) f[k].value = v[k];
    brewInputs.time(f.duration, "추출 시간");
    grindPicker(f.grind);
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
    let facts, linkedBean, manualRoast = false, editedBrew = false;
    function setBean(x) {
      linkedBean = f.bean.value.trim();
      facts = cupRecipe.beanFacts(x);
      if (!manualRoast) f.roastLevel.value = x.roast || "";
    }
    function setBrew(x) {
      manualRoast = false;
      setBean(x);
      f.brewMethod.value = x.method || "";
      f.brewEnd.value = x.end === "stop" ? "stop" : "full";
      f.dilution.value = x.dilution || "";
    }
    setBrew(cupTaste.settings(v));
    f.roastLevel.oninput = () => { manualRoast = true; };
    f.bean.oninput = () => {
      previous();
      const next = cupTaste.bean(f.bean.value.trim());
      if (next.name || (linkedBean && linkedBean !== f.bean.value.trim())) setBean(next);
    };
    f.date.oninput = previous;
    const pours = pourEditor(f);
    if (timed) {
      dirty = true;
      const plan = timed.recipe.input.rows;
      const amounts = () => [...form.querySelectorAll('#ntPourRows [data-col="grams"]')];
      amounts().forEach((el,i) => {if(plan[i]) el.placeholder = plan[i].grams;});
      $("#ntPlannedWater").onclick = () => {
        const inputs=amounts();
        for (const [i,el] of inputs.entries()) if (!el.value && plan[i]) el.value=plan[i].grams;
        inputs[0].dispatchEvent(new Event("input", { bubbles:true }));
      };
    }
    const linkedRecipe =
      $("#ntRecipes") && recipePicker(form, previous, item, pours, setBrew, refresh, timed);
    function refresh() {
      const host = $("#ntTaste");
      const opened = host.querySelector("details")?.open;
      host.innerHTML = cupTaste.render(record(), safe);
      if (opened && host.querySelector("details")) host.querySelector("details").open = true;
    }
    refresh();
    form.oninput = (event) => {
      if (event.target.id !== "ntSavedRecipe") dirty = true;
      if (["roastLevel", "brewMethod", "brewEnd", "dilution"].includes(event.target.name))
        editedBrew = true;
      if (!["first", "cool", "next", "recipe"].includes(event.target.name)) refresh();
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
      if (e.target.closest("#ntPourApply, #ntPourRemove")) refresh();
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
        refresh();
      }
    });
    function record() {
      const n = {
        id,
        sample: Boolean(v.sample),
        aromas: [...aromas],
        scores,
      };
      if (linkedRecipe) Object.assign(n, linkedRecipe());
      if (v.plan && v.plan.recipeId === n.recipeId && (!timed || $("#ntTimed"))) n.plan = v.plan;
      for (const k of Object.keys(fields)) n[k] = f[k].value.trim();
      if (v.brew || editedBrew || f.roastLevel.value || f.brewMethod.value ||
          f.dilution.value || f.brewEnd.value === "stop" || Object.keys(facts).length)
        n.brew = {
          ...facts,
          roast: f.roastLevel.value,
          method: f.brewMethod.value,
          end: f.brewEnd.value,
          dilution: f.dilution.value,
        };
      return n;
    }
    $("#ntFile").onclick = () => download(record());
    form.onsubmit = async (e) => {
      e.preventDefault();
      const n = record();
      if (!n.bean) {
        message("원두 이름을 입력해 주세요.", true);
        f.bean.focus();
        return;
      }
      if (n.pours.length > 2000) {
        message("주입 기록과 메모를 합쳐 2,000자 안으로 줄여 주세요.", true);
        form.querySelector("details").open = true;
        $("#ntPourMemo textarea").focus();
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
      if (await write(item, n)) {
        dirty = false;
        toast =
          "비공개로 " +
          (n.sample ? "예시를 " : "노트를 ") +
          "저장했어요. 다른 기기에서도 로그인하면 볼 수 있어요.";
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
      n.brew?.roast ? "- 배전도 · " + n.brew.roast + "배전" : "",
      n.brew?.method ? "- 추출 방식 · " + cupRecipe.methods[n.brew.method] : "",
      n.brew?.end === "stop" ? "- 종료 방식 · 중간에 들기" : "",
      n.brew?.dilution ? "- 추출 후 가수량 · " + n.brew.dilution + "g" : "",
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
  function offerRecipe(note) {
    const wrap = $("#ntKeep");
    if (!wrap || !admin || legacy || note.sample) return;
    const input = cupRecipe.prepare(note);
    const name = [
      note.bean,
      note.drink,
      note.grams && note.grams + "g",
      note.date,
    ]
      .filter(Boolean)
      .join(" · ");
    const reference = [
      !input.dripper && input.cupDripper,
      !input.filter && input.cupFilter,
      input.cupGrinder,
      input.cupGrind,
      input.cupPours,
      input.cupExtra,
    ].filter(Boolean);
    wrap.innerHTML = `
      <summary>나만의 레시피로 저장</summary>
      <form class="ntKeepForm">
        <label>레시피 이름<input name="title" required maxlength="300"></label>
        <label>추출 방식<select name="method" required><option value="">추출 방식 선택</option></select></label>
        <p class="ntHint">이 잔의 원두와 추출 조건만 새 레시피에 복사해요. 시음 소감과 맛 점수는 컵노트에 남습니다.</p>
        ${reference.length ? `<div class="ntPrev"><b>원문으로 보관할 조건</b><p class="ntHint">${safe(reference.join("\n"))}</p></div>` : ""}
        <div class="ntRow"><button type="button" class="ntLink">취소</button><button type="submit" class="ntAction">새 레시피 저장</button></div>
      </form>
      <div role="status" class="ntHint"></div>`;
    const form = wrap.querySelector("form"),
      f = form.elements,
      status = wrap.querySelector('[role="status"]');
    const titleInput = f.namedItem("title"),
      methodInput = f.namedItem("method");
    titleInput.value = name;
    for (const [key, value] of Object.entries(cupRecipe.methods)) {
      methodInput.add(new Option(value, key));
    }
    methodInput.value = input.method || "";
    form.querySelector('[type="button"]').onclick = () => {
      wrap.open = false;
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      if (busy || !admin || form.hidden) return;
      const title = titleInput.value.trim();
      if (!title) {
        status.textContent = "레시피 이름을 입력해 주세요.";
        titleInput.focus();
        return;
      }
      const recipe = {
        schema: 1,
        title,
        version: "컵노트 · " + note.date,
        input: { ...input, cupNoteId: note.id, method: methodInput.value },
        result: null,
      };
      const find = $("#ntSearch");
      busy = true;
      find.disabled = true;
      form.inert = true;
      status.textContent = "나만의 레시피에 저장 중…";
      try {
        const result = await request("predictions", "POST", { recipe });
        if (!wrap.isConnected || !admin) return;
        form.hidden = true;
        wrap.querySelector("summary").textContent = "나만의 레시피에 저장됨";
        const a = document.createElement("a");
        a.href = "#predict?recipe=" + encodeURIComponent(result.id);
        a.className = "ntLink";
        a.textContent = "저장한 레시피 열기";
        status.textContent = "‘" + title + "’을 저장했어요. ";
        status.append(a);
        a.focus();
      } catch (err) {
        status.textContent =
          err.status === 401
            ? "로그인이 만료됐어요. 다시 로그인해 주세요."
            : "저장을 확인하지 못했어요. 나만의 레시피 목록을 확인한 뒤 다시 시도해 주세요.";
      } finally {
        busy = false;
        find.disabled = false;
        form.inert = false;
      }
    };
  }

  function show(n) {
    const plan = cupRecipe.pourPlan(n.pours, n.water);
    const facts = more.filter((k) => n[k] && !(k === "pours" && plan.rows));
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
          facts.length
            ? `<dl class="ntFacts ntBorder">${facts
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
        ${n.plan ? '<p class="ntHint">목표 시간 ' + safe(n.plan.goal) + ' · 실제 추출 시간 ' + safe(n.duration || "미기록") + '</p>' : ""}
        ${plan.rows ? pourTable(plan,n.plan) : ""}
        ${admin && !legacy && !n.sample ? cupTaste.render(n, safe) : ""}
        ${admin && !legacy && !n.sample ? '<details id="ntKeep"></details>' : ""}
        ${matches.length ? '<div class="ntBorder"><b>도감에서 보기</b><div class="ntChoice">' + matches.map(([url, t]) => '<a class="ntLink" href="' + url + '">' + safe(t) + " →</a>").join("") + "</div></div>" : ""}
        ${same.length ? '<div class="ntBorder"><b>같은 원두, 다른 잔</b>' + same.map((x) => link("/view/" + x.id, safe(x.date) + " · " + safe(summary(x)), "ntPick")).join("") + "</div>" : ""}
        <div class="ntRow ntBorder"><div class="ntChoice">${link("/edit/" + n.id, "수정", "ntButton")}<button id="ntDownload" class="ntButton">파일로 받기</button></div><button class="ntLink" id="ntRemove">삭제</button></div>
      </div></section>`;
  }
  function listing(id) {
    $("#ntBody").innerHTML =
      `<div class="ntRow" style="margin-bottom:15px">${legacy ? "이 브라우저에만 남아 있는 이전 기록" : privateLabel + newNote}</div>
    <p class="ntHint" style="margin-bottom:16px">${legacy ? "기존 컵노트는 파일로 받을 수 있어요." : "저장한 내용은 로그인한 기기에서만 볼 수 있어요. 목록을 열거나 화면으로 돌아오면 새 기록을 불러옵니다."}</p>
    ${notes.length ? `<div class="ntGrid"><div><input type="search" id="ntSearch" aria-label="내 컵노트 검색" placeholder="원두, 레시피, 맛 검색"><div id="ntList"></div></div><div id="ntRead"></div></div>` : `<section class="ntPaper ntEmpty"><h2>첫 잔을 기록해 보세요</h2><p>기억에 남는 향이나 맛 한 가지로 시작해도 좋아요.</p><div class="ntRow">${link("/example", "예시 보기", "ntButton")}${newNote}</div></section>`}`;
    if (!notes.length) {
      if (legacy)
        $("#ntBody").textContent = "이 브라우저에 남은 컵노트가 없어요.";
      return;
    }
    let priorRecipes;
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
      if (legacy) {
        $("#ntRemove").remove();
        $("#ntRead").querySelector('a[href*="/edit/"]')?.remove();
        return;
      }
      // Older notes did not store bean settings. Use a matching revision only.
      if (!n.brew && n.forecast) {
        const host = $("#ntRead .ctTaste");
        priorRecipes ??= request("predictions").catch(() => null);
        priorRecipes.then(data => {
          if (!admin || !host?.isConnected) return;
          const recipe = data?.recipes?.find(r => r.id === n.forecast.recipeId &&
            r.revision === n.forecast.revision && r.input.name === n.bean);
          if (recipe) host.outerHTML = cupTaste.render(n, safe, { recipe });
        });
      }
      offerRecipe(n);
      $("#ntRemove").onclick = async () => {
        if (busy) return;
        if (
          confirm("이 기록을 모든 기기에서 삭제할까요?") &&
          (await write(n, null))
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
    const g = ++generation;
    if (route !== base + "/new" || !new URLSearchParams(location.hash.split("?")[1]).has("timer")) timedCup = null;
    const privatePage = route === base || route.startsWith(base + "/");
    box.hidden = !privatePage;
    dirty = false;
    notes = [];
    box.replaceChildren();
    if (!privatePage) {
      invite = null;
      if (
        !legacy &&
        (route.startsWith("my-recipes") ||
          catalog.some(([href]) => href === "#" + route))
      )
        request("session")
          .then((s) => {
            if (g === generation) controls(s.admin === true);
          })
          .catch(() => {
            if (g === generation) controls(false);
          });
      return false;
    }
    el.hidden = false;
    el.classList.remove("reading");
    document.title = "컵노트 · 까망커피";
    if (legacy) {
      notes = localNotes();
      paint(route.startsWith(base + "/view/") ? route : base, focus);
      return true;
    }
    if (invite) {
      login();
      return true;
    }
    box.innerHTML =
      '<p class="ntHint ntLoading" role="status">컵노트를 불러오는 중…</p>';
    refresh(route, focus, g, false);
    return true;
  }
  let pending = 0;
  async function refresh(route, focus, g, background) {
    const ticket = ++pending;
    try {
      if (!background) {
        const session = await request("session");
        if (g !== generation || ticket !== pending) return;
        if (!session.admin) {
          login();
          return;
        }
      }
      const result = await request("notes");
      if (g !== generation || ticket !== pending || busy) return;
      if (!Array.isArray(result.notes) || !result.notes.every(validNote))
        throw Error();
      const list = result.notes.sort((a, b) => b.date.localeCompare(a.date));
      if (!admin) controls(true);
      if (background && JSON.stringify(list) === JSON.stringify(notes)) {
        if ($("#ntStatus")?.dataset.offline) {
          delete $("#ntStatus").dataset.offline;
          message("");
        }
        return;
      }
      const query = $("#ntSearch")?.value;
      notes = list;
      paint(route, focus);
      if (query && $("#ntSearch")) {
        $("#ntSearch").value = query;
        $("#ntSearch").oninput();
      }
    } catch (e) {
      if (g !== generation || ticket !== pending) return;
      if (e.status === 401) {
        login();
        return;
      }
      if (background) {
        message("동기화가 지연되고 있어요. 연결을 확인해 주세요.", true);
        $("#ntStatus").dataset.offline = "1";
        return;
      }
      box.innerHTML =
        '<div class="ntNav"><a href="#my-recipes">← 까망의 컵노트</a></div><section class="ntPaper ntSign"><div class="ntFields"><p role="alert">컵노트를 불러오지 못했어요. 연결을 확인해 주세요.</p><button class="ntButton">다시 시도</button></div></section>';
      $("button").onclick = () => renderPage(true);
    }
  }
  function sync() {
    if (
      document.hidden ||
      legacy ||
      box.hidden ||
      !admin ||
      busy ||
      dirty ||
      $("#ntForm") ||
      $("#ntKeep[open]") ||
      !$("#ntBody")
    )
      return;
    refresh(location.hash.slice(1).split("?")[0], false, generation, true);
  }
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("online", sync);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) sync();
  });
  setInterval(sync, 30000);
  function paint(route, focus) {
    const [, , action, id] = route.split("/");
    const current = notes.find((n) => n.id === id);
    const editing =
      action === "new" ||
      action === "example" ||
      (action === "edit" && current);
    document.title = "컵노트 · 까망커피";
    box.innerHTML = `<div class="ntNav"><a href="#my-recipes">← 까망의 컵노트</a><div class="ntRow"><button type="button" id="ntTheme">낮 · 밤 전환</button>${legacy ? "" : '<button type="button" data-logout>로그아웃</button>'}</div></div>
    <div class="ntHead"><div><span class="ntK">CUP NOTES</span><h1 tabindex="-1">컵노트</h1></div>
    <div class="ntTabs">${link("/new", action === "edit" ? "컵노트 수정" : "컵노트 쓰기", "")}${link("", "내 컵노트 " + notes.length, "")}</div></div>
    <div id="ntStatus" role="status" hidden></div><div id="ntBody"></div>`;
    $(".ntTabs").children[editing ? 0 : 1].setAttribute("aria-current", "page");
    if (legacy) $(".ntTabs").remove();
    $("#ntTheme").onclick = () => document.querySelector("#theme").click();
    if (toast) message(toast);
    else if ((action === "view" || action === "edit") && !current)
      message(
        "해당 컵노트를 찾지 못했어요. 다른 기기에서 삭제했을 수 있어요.",
        true,
      );
    if (focus) {
      $("h1").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    dirty = false;
    if (action === "edit" && current) edit(current);
    else if (action === "example") edit(example());
    else if (action === "new") {
      const timed = timedCup;
      timedCup = null;
      const note = blankNote();
      if (timed) {
        const { recipe, actual, total, plan, goal } = timed;
        const x = recipe.input;
        Object.assign(note, brewFields(recipe), {
          duration: total, water: "", pours: cupRecipe.formatPours(actual),
          brew: { ...cupRecipe.beanFacts(x), roast:x.roast||"", method:x.method, end:x.end||"full", dilution:x.dilution||"" },
          plan: { recipeId:recipe.id, times:plan, goal },
        });
      }
      edit(note, timed);
    }
    else listing(id);
    toast = "";
    return true;
  }
  function attach(route) {
    if (!admin) return;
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
    if (busy) return false;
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
  controls(false);
  function setCatalog(data) {
    beans.length = recipes.length = gear.length = 0;
    gearFields.clear();
    for (const { k, href, title, type, brand, author } of data) {
      if (k === "B") beans.push([href, title]);
      if (k === "R") recipes.push([href, [author,title].filter(Boolean).join(" ")]);
      if (k === "G") {
        gearFields.set(href, new Map([["드리퍼","dripper"],["그라인더","grinder"],["종이필터","filter"]]).get(type) || "extra");
        gear.push([href, [brand,title].filter(Boolean).join(" ")]);
      }
    }
    catalog.splice(0,catalog.length,...beans,...recipes,...gear);
  }
  return { open, attach, canLeave, logout, setCatalog, request, fromTimer };
})();
