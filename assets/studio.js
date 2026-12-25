"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    app = $("app"),
    modal = $("modal"),
    esc = (x) =>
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
  const paths = {
    search: "M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0",
    moon: "M20.8 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 10.8 11Z",
    sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5",
    down: "m6 9 6 6 6-6",
    right: "m9 5 7 7-7 7",
    back: "M20 12H4m7-7-7 7 7 7",
    arrow: "M3 12h17m-7-7 7 7-7 7",
    plus: "M12 4v16M4 12h16",
    minus: "M4 12h16",
    close: "M5 5l14 14M5 19 19 5",
    edit: "M4 16 17 3l4 4L8 20l-5 1 1-5Zm10-10 4 4",
    trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15m-9 4v7m4-7v7",
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    book: "M12 6Q8 3 2 5v14q5-2 10 1 5-3 10-1V5q-6-2-10 1V20",
    chart: "M3 3v18h18M7 15v-4m5 4V5m5 10V8",
    eye: "M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
    user: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a8 6 0 0 1 16 0v2",
    lock: "M5 10h14v11H5zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3",
    cup: "M3 6h14v7q0 5-5 5H8q-5 0-5-5ZM17 8h2a3 3 0 0 1 0 6h-2M2 21h18",
    checked: "m5 12 4 4L20 5",
    reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
    save: "M4 3h13l4 4v14H4zM8 3v6h8V3M8 21v-7h9v7",
    file: "M5 3h10l4 4v14H5zM14 3v6h5M8 13h8m-8 4h6",
    up: "m6 15 6-6 6 6",
    more: "M5 12h.01M12 12h.01M19 12h.01",
  };
  const ic = (n) =>
    n
      ? '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
        paths[n] +
        '"/></svg>'
      : "";
  const btn = (s, cmd, i = "", cls = "btn") =>
      '<button type="button" class="' +
      cls +
      '" data-act="' +
      cmd +
      '">' +
      ic(i) +
      s +
      "</button>",
    icon = (s, cmd, i) =>
      '<button type="button" class="icon" title="' +
      s +
      '" aria-label="' +
      s +
      '" data-act="' +
      cmd +
      '">' +
      ic(i) +
      "</button>",
    goBtn = (s, to, i = "", c = "btn") => btn(s, "go:" + to, i, c);
  const names = {
      home: "홈",
      B: "원두",
      G: "장비",
      R: "레시피",
      J: "컵노트",
      T: "티",
    },
    kinds = ["B", "G", "R"],
    roasts = ["라이트", "미디엄 라이트", "미디엄", "미디엄 다크", "다크"],
    en = {
      B: "Coffee beans",
      G: "Equipment",
      R: "Recipes",
      J: "Cup notes",
      T: "Tea",
    };
  let items = [],
    admin = false,
    mode = "home",
    part = "",
    section = "",
    area = "B",
    filter = "",
    query = "",
    country = "에티오피아",
    zone = "전체",
    zoom = 1,
    form = null,
    tab = 0,
    dirty = false,
    back = "",
    timer,
    trash = [],
    qBack = {},
    viewBefore = "";
  const studio = $("studio"),
    legacy = location.origin === "https://kkamangstudio.github.io";
  const original = new Map(),
    pics = { logo: "./assets/kkamang-coffee.webp" };
  const D = { P: recipeLibrary.profiles };
  for (const x of beanLibrary.originals) {
    pics[x.id] = "./assets/beans/" + x.id + ".webp";
    original.set(x.id, x);
  }
  for (const lib of [equipmentLibrary, recipeLibrary]) {
    for (const x of lib.originals) {
      original.set(x.id, x);
      const svg = lib
        .ill(x)
        .split("<svg")[1]
        .split("</svg>")[0]
        .replace(/<text .*?<\/text>/g, "");
      pics[x.id] =
        "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg"' + svg + "</svg>",
        );
    }
  }
  const pathsByMode = {
    B: "guide/beans",
    G: "equipment",
    R: "recipes",
    J: "my-recipes",
    T: "tea",
    guide: "know",
    compare: "recipes/compare",
    predict: "predict",
    note: "my-recipes/notes/new",
  };
  const equipmentRoutes = equipmentLibrary.routes;
  const reverseGear = new Map(
    Object.entries(equipmentRoutes).map(([key, v]) => [v, key]),
  );
  const href = (x) =>
    ({ B: "bean/", G: "equipment/", R: "recipe/", J: "my-recipes/" })[x.k] +
    (x.k === "G" ? equipmentRoutes[x.id] || x.id : x.id);
  const logs = journal.entries.map((x) => ({
    ...x,
    k: "J",
    status: "공개",
    group: x.kind,
    desc: x.memo || x.summary,
    steps: [],
    origins: [],
    links: x.links.map((a) => {
      const id = a.url.split("/")[1];
      return reverseGear.get(id) || id;
    }),
  }));
  let afterLogin = "",
    editVersion = null,
    version = null,
    ready = false,
    saving = false,
    processing = false,
    requestId = 0,
    hasSession = false,
    guestPreview = false,
    photoData = null;
  const sessions =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("coffee-session")
      : null;
  const updates =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("coffee-catalog")
      : null;
  const manageModes = ["manage", "trash", "edit"];
  function normalizeItem(x) {
    const a = x.origins || [];
    return {
      ...x,
      origins: a,
      country: a.length > 1 ? "블렌드" : a[0] || "",
      group: x.roaster || x.brand || x.author || "",
      steps: x.steps || [],
      tags: x.tags || "",
      photo: x.image ? "/api/catalog/image/" + x.id + "?v=" + version : "",
    };
  }
  async function api(method = "GET", data) {
    const res = await fetch(
      "/api/catalog" + (guestPreview ? "?public=1" : ""),
      {
        method,
        signal: AbortSignal.timeout(25000),
        cache: "no-store",
        redirect: "error",
        credentials: "same-origin",
        headers: data ? { "Content-Type": "application/json" } : {},
        body: data ? JSON.stringify(data) : undefined,
      },
    );
    if (!res.ok) throw Object.assign(Error("catalog"), { status: res.status });
    return res.json();
  }
  async function load(redraw = true) {
    const n = ++requestId;
    try {
      const data = legacy ? { items: [] } : await api();
      if (n !== requestId) return;
      if (!redraw && !saving && mode === "edit" && data.admin) return;
      if (data.admin !== true && !guestPreview && admin) {
        endSession();
        return;
      }
      admin = !guestPreview && data.admin === true;
      hasSession = admin || guestPreview;
      version = data.version;
      const all = data.items.map(normalizeItem);
      items = [...all.filter((x) => !x.deleted), ...logs];
      trash = all.filter((x) => x.deleted);
      cupNotes.setCatalog(
        items
          .filter((x) => x.k !== "J" && visible(x))
          .map((x) => ({ ...x, href: "#" + href(x) })),
      );
      ready = true;
      if (redraw) route();
      else header();
    } catch (e) {
      if (n !== requestId) return;
      console.error("도감 불러오기 실패", e.message);
      if (!ready) {
        header();
        app.innerHTML = empty(
          "도감을 불러오지 못했어요.",
          btn("다시 시도", "reload", "reset"),
        );
      } else toast("연결을 확인한 뒤 다시 시도해 주세요.");
      return false;
    }
    return true;
  }
  function endSession() {
    requestId++;
    admin = hasSession = guestPreview = dirty = false;
    form = photoData = version = null;
    trash = [];
    items = [];
    ready = false;
    $("overlay").hidden = true;
    $("menu").replaceChildren();
    cupNotes.setCatalog([]);
    modal.close();
    modal.replaceChildren();
    $("toast").hidden = true;
    app.innerHTML = '<div class="loading"></div>';
    header();
    if (manageModes.includes(mode) || mode === "item" || mode === "private")
      history.replaceState(null, "", "#my-recipes");
    load();
  }
  async function mutate(method, data, next, message, undo = "") {
    if (!admin || saving || processing) return;
    saving = true;
    modal.close();
    app.inert = true;
    app.classList.add("busy");
    try {
      await api(method, {
        ...data,
        version: mode === "edit" ? editVersion : version,
      });
      if (!admin) return;
      dirty = false;
      photoData = null;
      form = null;
      updates?.postMessage("changed");
      const synced = await load(false);
      if (!synced) {
        location.replace("#manage/" + area);
        location.reload();
        return;
      }
      const destination = next || "manage/" + area;
      delete qBack[destination];
      if (location.hash === "#" + destination) route();
      else location.hash = destination;
      toast(message, undo);
    } catch (e) {
      if (e.status === 401) {
        endSession();
        toast("로그인이 만료됐어요. 다시 로그인해 주세요.");
        return;
      }
      const msg =
        e.status === 409
          ? "다른 화면에서 먼저 변경했어요. 입력한 내용을 복사한 뒤 새로고침해 주세요."
          : e.status === 400
            ? "이름, 링크, 입력 길이와 추출 단계를 확인해 주세요."
            : e.status === 413
              ? "사진이 너무 큽니다. 더 작은 사진으로 다시 시도해 주세요."
              : "저장을 확인하지 못했어요. 연결을 확인하고 다시 시도해 주세요.";
      if ($("err")) {
        $("err").innerText = msg;
        $("err").hidden = false;
        $("err").scrollIntoView({ block: "center" });
      } else toast(msg);
    } finally {
      saving = false;
      app.inert = false;
      app.classList.remove("busy");
    }
  }
  function save(status) {
    if (!form || !admin) return;
    if (processing)
      return toast("사진을 준비하고 있어요. 잠시만 기다려 주세요.");
    syncForm();
    const entry = structuredClone(form);
    delete entry.photo;
    entry.status = status;
    entry.steps.forEach((s) => {
      if (/^\d+(\.\d+)?$/.test(s.water)) s.water += "g";
    });
    mutate(
      by(entry.id) ? "PUT" : "POST",
      { id: entry.id, entry, photo: photoData },
      "manage/" + area,
      status === "초안" ? "초안을 저장했어요." : status + " 상태로 저장했어요.",
    );
  }
  function removeNow(id) {
    const x = by(id);
    if (!x) return;
    mutate(
      "DELETE",
      { id },
      "manage/" + x.k,
      "휴지통으로 이동했어요.",
      btn("되돌리기", "recover:" + id, "", ""),
    );
  }
  function recover(id) {
    mutate(
      "PATCH",
      { id },
      mode === "trash" ? "trash" : "manage/" + area,
      "도감에 복원했어요.",
    );
  }
  async function photo(input) {
    const file = input.files[0],
      target = form;
    if (!file || processing) return;
    if (
      file.size > 16 * 1024 * 1024 ||
      !/^image\/(webp|jpeg|png)$/.test(file.type)
    ) {
      input.value = "";
      return toast("16MB 이하 JPG, PNG, WebP 사진을 선택하세요.");
    }
    processing = true;
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 1280 / bitmap.width, 960 / bitmap.height);
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas
        .getContext("2d")
        .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      let uri = canvas.toDataURL("image/webp", 0.84);
      if (!uri.startsWith("data:image/webp;")) {
        const raw = canvas.toDataURL("image/jpeg", 0.8);
        if (!raw.startsWith("data:image/jpeg;")) throw Error();
        uri = raw;
      }
      if (uri.length > 418000) {
        uri = canvas.toDataURL(uri.split(";")[0].slice(5), 0.56);
      }
      if (uri.length > 418000) throw Error();
      if (form !== target || !admin) return;
      photoData = uri.split(",")[1];
      change("photo", uri);
    } catch {
      input.value = "";
      toast("사진을 준비하지 못했어요. 더 작은 이미지를 선택하세요.");
    } finally {
      processing = false;
    }
  }

  const defaultImage =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="300" viewBox="0 0 600 300"><rect width="600" height="300" fill="#eee1cb"/><g stroke="#976e4e" stroke-width="3" fill="none"><path d="M247 108h85v42q0 34-33 34h-19q-33 0-33-34zM332 116q49 0 21 33l-21 6M235 195h128M278 95q8-9-3-18t0-16m26 34q8-9-3-18t0-16"/></g><text x="300" y="229" text-anchor="middle" font-size="19" fill="#74492d" font-family="sans-serif">까망커피</text></svg>',
    );
  const by = (id) => items.find((x) => x.id === id),
    visible = (x) => x?.status === "공개" && !x.deleted,
    list = (k) => items.filter((x) => x.k === k && visible(x)),
    related = (x) =>
      items.filter(
        (y) => visible(y) && (x.links.includes(y.id) || y.links.includes(x.id)),
      ),
    picture = (x) =>
      x.photo ||
      pics[x.id] ||
      pics[x.bean] ||
      (x.id === "g2-kalita" ? pics["yirgacheffe-g2"] : defaultImage),
    img = (x) => '<img alt="" src="' + picture(x) + '">',
    title = (x) => esc(x.title || "제목 없는 초안"),
    tag = (x) =>
      esc(
        x.k === "B"
          ? [x.country, roasts[x.level] || "배전 미정"]
              .filter(Boolean)
              .join(" · ")
          : x.k === "G"
            ? [x.brand, x.type].filter(Boolean).join(" · ")
            : x.k === "R"
              ? [x.author, x.kind].filter(Boolean).join(" · ")
              : x.date + " · " + x.kind,
      ),
    caption = (x) =>
      esc(
        x.k === "B"
          ? x.tags.split(/,\s*/).slice(0, 3).join(" · ")
          : x.k === "G"
            ? x.key + " · " + x.value
            : x.k === "R"
              ? [x.grams, x.temp, x.end].filter(Boolean).join("　")
              : x.summary,
      ),
    badge = (x) =>
      '<span class="badge ' +
      (visible(x) ? "" : "draft") +
      '">' +
      x.status +
      "</span>";
  const lead = (s, e, acts = "") =>
      '<div class="between lead"><div><div class="kicker">' +
      e +
      "</div><h1>" +
      esc(s) +
      "</h1></div>" +
      acts +
      "</div>",
    crumb = (k, s) =>
      '<div class="crumb">' +
      goBtn("홈", "home", "", "txt") +
      ic("right") +
      goBtn(names[k] + " 도감", k, "", "txt") +
      ic("right") +
      "<strong>" +
      esc(s) +
      "</strong></div>",
    empty = (s, a = "") =>
      '<div class="panel empty">' +
      ic("book") +
      "<h3>" +
      s +
      "</h3>" +
      a +
      "</div>";
  $("brand").src = pics.logo;
  function header() {
    const active =
      mode === "reference"
        ? viewBefore.includes("equipment")
          ? "G"
          : viewBefore.includes("bean")
            ? "B"
            : viewBefore.includes("recipe/")
              ? "R"
              : viewBefore.includes("my-recipes")
                ? "J"
                : "guide"
        : mode === "private"
          ? "J"
          : mode === "follow"
            ? "R"
            : mode === "item"
              ? by(part)?.k
              : mode === "edit"
                ? form?.k
                : mode === "manage"
                  ? area
                  : mode;
    const nav = studio.querySelector("nav");
    if (!nav.children.length)
      nav.innerHTML = Object.entries(names)
        .map(
          ([k, v]) =>
            "<button " +
            (k === active ? 'aria-current="page" class="on"' : "") +
            ' data-act="go:' +
            k +
            '">' +
            v +
            "</button>",
        )
        .join("");
    Array.from(nav.children).forEach((n, i) => {
      const activeNow = Object.keys(names)[i] === active;
      n.classList.toggle("on", activeNow);
      if (activeNow) n.setAttribute("aria-current", "page");
      else n.removeAttribute("aria-current");
    });
    $("actions").innerHTML =
      btn(
        "추출 도구" + ic("down"),
        "tools",
        "",
        "txt " + (["guide", "predict", "compare"].includes(mode) ? "on" : ""),
      ) +
      icon("통합 검색", "search", "search") +
      icon(
        "낮과 밤 전환",
        "theme",
        document.documentElement.classList.contains("dark") ? "sun" : "moon",
      ) +
      '<button aria-label="' +
      (admin ? "관리자 메뉴" : "방문자 메뉴") +
      '" data-act="menu" class="btn acct"><b>' +
      (admin ? "K" : ic("user")) +
      "</b><span>" +
      (admin ? "관리자" : "방문자") +
      "</span>" +
      ic("down") +
      "</button>";
  }
  $("overlay").onclick = () => ($("overlay").hidden = true);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      $("overlay").hidden = true;
      if (modal.open) {
        e.preventDefault();
        modal.close();
      }
    }
  });
  function dialog(s, body) {
    modal.innerHTML =
      '<div class="between" style="margin-bottom:15px"><h2>' +
      s +
      "</h2>" +
      icon("닫기", "close", "close") +
      "</div>" +
      body;
    if (!modal.open) modal.showModal();
  }
  function toast(s, action = "") {
    clearTimeout(timer);
    $("toast").innerHTML = s + action;
    $("toast").hidden = false;
    timer = setTimeout(() => ($("toast").hidden = true), 4100);
  }
  function leave(fn) {
    dialog(
      "편집을 끝낼까요?",
      '<p>저장하지 않은 변경 사항이 사라집니다.</p><br><div class="actions">' +
        btn("계속 편집", "close") +
        '<button class="btn strong" id="discard">나가기</button></div>',
    );
    $("discard").onclick = () => {
      dirty = false;
      modal.close();
      fn();
    };
  }
  studio.querySelector(".logo").onclick = (e) => {
    e.preventDefault();
    go("home");
  };
  function theme() {
    $("theme").click();
    syncTheme();
  }
  function syncTheme() {
    const dark = document.documentElement.classList.contains("night");
    document.documentElement.classList.toggle("dark", dark);
    const frame = $("calculator");
    if (frame?.contentDocument)
      frame.contentDocument.documentElement.classList.toggle(
        "studioDark",
        dark,
      );
    header();
  }
  function menu(el, t) {
    const o = $("overlay"),
      m = $("menu"),
      r = el.getBoundingClientRect();
    m.innerHTML =
      t === "tools"
        ? goBtn("추출 가이드", "guide", "book", "hover") +
          goBtn("레시피 예상 맛", "predict", "chart", "hover") +
          goBtn("레시피 비교", "compare", "grid", "hover")
        : "<small>" +
          (admin
            ? "관리자 로그인 상태"
            : guestPreview
              ? "방문자 미리보기"
              : "까망커피") +
          "</small>" +
          (admin
            ? goBtn("도감 관리", "manage/" + area, "grid", "hover") +
              goBtn("내 컵노트", "my-recipes/notes", "book", "hover") +
              goBtn("휴지통", "trash", "trash", "hover") +
              btn("방문자로 보기", "preview", "eye", "hover")
            : guestPreview
              ? btn("관리자 화면으로", "preview", "user", "hover")
              : goBtn("관리자 로그인", "my-recipes/notes", "lock", "hover")) +
          (hasSession ? btn("로그아웃", "logout", "lock", "hover") : "");
    o.hidden = false;
    m.style.top = r.bottom + 7 + "px";
    m.style.right = Math.max(10, innerWidth - r.right) + "px";
    m.querySelector("button").focus();
  }
  function previewRole() {
    if (!hasSession) return;
    if (dirty) return leave(previewRole);
    if (!cupNotes.canLeave()) return;
    if (
      manageModes.includes(mode) ||
      mode === "private" ||
      (mode === "item" && !visible(by(part)))
    )
      history.replaceState(null, "", "#" + pathsByMode[area]);
    guestPreview = !guestPreview;
    if (guestPreview) {
      admin = false;
      trash = [];
      items = items.filter(visible);
      form = null;
      app.replaceChildren();
    }
    load();
  }
  function go(v) {
    if (saving) return;
    if (dirty) return leave(() => go(v));
    if (v.startsWith("item/")) {
      const x = by(v.slice(5));
      if (x) v = href(x);
    } else if (v.startsWith("follow/"))
      v = v
        .replace("follow/", "recipe/")
        .replace(/^recipe\/([^/]+)/, "recipe/$1/steps");
    else v = Object.hasOwn(pathsByMode, v) ? pathsByMode[v] : v;
    if (location.hash === "#" + v) route();
    else location.hash = v;
  }
  function openItem(id) {
    qBack[viewBefore] = { filter, query, scroll: scrollY };
    go("item/" + id);
  }
  function hideOld() {
    for (const id of [
      "landing",
      "journal",
      "bean-library",
      "equipment-library",
      "recipe-library",
      "coffee-brew-guide",
    ])
      $(id).hidden = true;
    cupNotes.open("", false);
  }
  function route() {
    if (!ready) return;
    if (dirty) {
      const target = location.hash.slice(1);
      history.replaceState(null, "", "#" + viewBefore);
      return leave(() => go(target));
    }
    modal.close();
    modal.replaceChildren();
    $("overlay").hidden = true;
    $("menu").replaceChildren();
    const v = location.hash.slice(1) || "home",
      path = v.split("?")[0];
    viewBefore = v;
    form = null;
    photoData = null;
    const found = items.find((x) => href(x) === path);
    let dest = Object.keys(pathsByMode).find(
      (k) => pathsByMode[k] === path && k !== "note",
    );
    if (path === "my-recipes/notes" || path.startsWith("my-recipes/notes/"))
      dest = "private";
    else if (found) dest = "item/" + found.id;
    else if (/^recipe\/[^/]+\/steps/.test(path))
      dest = "follow/" + path.split("/")[1] + "/" + (path.split("/")[3] || "0");
    else if (!dest && /^(manage|edit|trash|home)(\/|$)/.test(path)) dest = path;
    const alias = recipeAliases.get(location.hash);
    if (alias) {
      go(alias);
      return;
    }
    if (!dest) dest = "reference";
    [mode, part, section] = dest.split("/");
    if (!admin && manageModes.includes(mode)) {
      if (!guestPreview) afterLogin = path;
      go(guestPreview ? "home" : "my-recipes/notes");
      return;
    }
    if (mode !== "private") afterLogin = "";
    if (kinds.includes(mode)) area = mode;
    if (mode === "item" && kinds.includes(found?.k)) area = found.k;
    if (mode === "manage" || mode === "edit")
      area = kinds.includes(part) ? part : "B";
    filter = qBack[v]?.filter || "";
    query = qBack[v]?.query || "";
    if (mode !== "private") hideOld();
    app.replaceChildren();
    document.title =
      (names[mode] ||
        {
          manage: "도감 관리",
          edit: "도감 편집",
          item: by(part)?.title,
          guide: "추출 가이드",
          predict: "레시피 예상 맛",
          compare: "레시피 비교",
          trash: "휴지통",
          follow: "추출 순서",
        }[mode] ||
        "홈") + " · 까망커피";
    if (mode === "private") {
      if (guestPreview) {
        go("J");
        return;
      }
      for (const id of [
        "landing",
        "bean-library",
        "equipment-library",
        "recipe-library",
        "coffee-brew-guide",
      ])
        $(id).hidden = true;
      journal.open(path, true);
    } else if (mode === "reference") {
      const ref = path.replace(/^reference\//, "");
      const base = items.find((x) => href(x) === ref);
      if (
        /^reference\//.test(path) &&
        (!base || !visible(base) || (base.k !== "J" && !original.has(base.id)))
      )
        app.innerHTML = empty(
          "공개 자료를 찾지 못했어요.",
          goBtn("홈으로", "home"),
        );
      else if (
        !base &&
        (/^(bean|recipe|my-recipes)\//.test(ref) ||
          (/^equipment\//.test(ref) && !/^equipment\/(basics|match)/.test(ref)))
      )
        app.innerHTML = empty(
          "공개 자료를 찾지 못했어요.",
          goBtn("홈으로", "home"),
        );
      else {
        if (base)
          app.innerHTML =
            '<div class="nav-ref">' +
            goBtn("상세 화면으로", href(base), "back", "txt") +
            (base.edited
              ? '<p class="hint">최초 발행 당시의 자료입니다. 최신 내용은 상세 화면에서 확인하세요.</p>'
              : "") +
            "</div>";
        renderReference(false, publicEntries());
        if ($("landing").hidden === false) {
          $("landing").hidden = true;
          app.innerHTML = empty(
            "페이지를 찾지 못했어요.",
            goBtn("홈으로", "home"),
          );
        }
        for (const node of document.querySelectorAll(
          '#journal a[href^="#"],#coffee-brew-guide a[href^="#"],#bean-library a[href^="#"],#equipment-library a[href^="#"],#recipe-library a[href^="#"]',
        )) {
          const url = node.hash.slice(1);
          if (
            /^bean\/|^recipe\/[^/]+$|^equipment\/[^/]+$/.test(url) &&
            !["equipment/match", "equipment/basics"].includes(url)
          ) {
            node.hidden = !items.some((x) => visible(x) && href(x) === url);
          }
        }
      }
    } else if (mode === "edit") {
      if (section !== "new" && (!by(section) || by(section).k !== area))
        go("manage/" + area);
      else editorStart();
    } else if (mode === "item") detail(by(part));
    else if (mode === "home") home();
    else if (mode === "manage" || kinds.includes(mode) || mode === "J")
      library();
    else if (mode === "trash") bin();
    else if (mode === "predict") predictor();
    else tools();
    header();
    window.scrollTo(0, qBack[v]?.scroll || 0);
  }
  function predictor() {
    app.innerHTML =
      '<iframe title="레시피 예상 맛" id="calculator" src="./predict/?inside=1' +
      (guestPreview ? "&amp;public=1" : "") +
      '"></iframe>';
    const frame = $("calculator");
    frame.onload = () => {
      if (!frame.isConnected) return;
      const doc = frame.contentDocument;
      const style = doc.createElement("style");
      style.textContent =
        "html,body{background:transparent!important}header{display:none!important}main{margin:0 auto!important;width:100%!important;max-width:none!important;padding-inline:0!important}.heading{margin-top:24px!important}html.studioDark{filter:invert(.9) hue-rotate(180deg);background:#fff7ed!important}html.studioDark img{filter:invert(1) hue-rotate(180deg)}";
      doc.head.append(style);
      doc
        .querySelectorAll('a[href^="../"]')
        .forEach((a) => (a.target = "_top"));
      syncTheme();
      const resizer = new ResizeObserver(() => {
        if (!frame.isConnected) return resizer.disconnect();
        frame.style.height =
          Math.ceil(doc.body.getBoundingClientRect().height + 40) + "px";
      });
      resizer.observe(doc.body);
      doc.addEventListener("click", (e) => {
        if (e.target.closest("#calculate,#result-tab,#input-tab,#back"))
          scrollTo(0, 0);
      });
    };
  }

  const row = (x, no = false) =>
    '<button class="entry" data-act="open:' +
    x.id +
    '">' +
    (no ? "" : img(x)) +
    "<div><b>" +
    title(x) +
    "</b><small>" +
    caption(x) +
    "</small></div>" +
    ic("right") +
    "</button>";
  const areas = {
    에티오피아: [603, 224, 741, 196, "ETH", "아프리카", "Ethiopia"],
    콜롬비아: [307, 238, 188, 288, "COL", "남아메리카", "Colombia"],
    브라질: [370, 281, 485, 344, "BRA", "남아메리카", "Brazil"],
    코스타리카: [278, 219, 161, 168, "CRI", "북아메리카", "Costa Rica"],
  };
  const fromCountry = (n) => list("B").filter((b) => b.origins.includes(n));
  function pick(n) {
    country = n;
    home();
  }
  let lastSmall = innerWidth < 711;
  window.addEventListener("resize", () => {
    const small = innerWidth < 711;
    if (lastSmall === small) return;
    lastSmall = small;
    if (ready && mode === "home") {
      zoom = 1;
      home();
    }
  });
  function home() {
    const places = Object.keys(areas).filter(
      (n) => zone === "전체" || areas[n][5] === zone,
    );
    if (!places.includes(country)) country = places[0];
    const data = areas[country],
      bs = fromCountry(country);
    const extra = [...new Set(list("B").flatMap((x) => x.origins))].filter(
      (n) => !Object.hasOwn(areas, n),
    );
    const coords = places.map((n) => {
      let [x, y, l, h] = areas[n];
      if (innerWidth < 711) {
        if (n === "코스타리카") {
          l = 242;
          h = 118;
        }
        if (n === "콜롬비아") {
          l = 238;
          h = 329;
        }
        if (n === "브라질") {
          l = 520;
          h = 360;
        }
        if (n === "에티오피아") {
          l = 740;
          h = 180;
        }
      }
      return { n, x, y, l, h };
    });
    const map =
      '<div class="globe" style="width:' +
      (innerWidth < 711 ? 124 : 104) * zoom +
      '%">' +
      $("mapArt").innerHTML +
      '<svg class="leaders" viewBox="0 0 1000 430"><path stroke="var(--accent)" opacity=".6" stroke-dasharray="6 6" d="M0 179H1000M0 319H1000"/>' +
      coords
        .map(
          (c) =>
            '<path d="M' + c.x + " " + c.y + " L" + c.l + " " + c.h + '"/>',
        )
        .join("") +
      "</svg>" +
      coords
        .map(({ n, x, y, l, h }) =>
          ["pin", "pinlabel"]
            .map(
              (v, i) =>
                '<button data-act="pick:' +
                n +
                '" aria-label="' +
                n +
                " 원두 " +
                fromCountry(n).length +
                '종" aria-pressed="' +
                (country === n) +
                '" ' +
                (!i ? 'tabindex="-1"' : "") +
                'class="' +
                v +
                (country === n ? " chosen" : "") +
                '" style="left:' +
                (i ? l : x) / 10 +
                "%;top:" +
                (i ? h : y) / 4.3 +
                '%">' +
                (i ? n + " <span>" + fromCountry(n).length + "</span>" : "") +
                "</button>",
            )
            .join(""),
        )
        .join("") +
      "</div>";
    app.innerHTML =
      lead(
        "원두 세계지도",
        "Coffee atlas",
        '<div class="links">' +
          ["전체", "남아메리카", "북아메리카", "아프리카"]
            .map((n) =>
              btn(n, "zone:" + n, "", "pill " + (zone === n ? "chosen" : "")),
            )
            .join("") +
          "</div>",
      ) +
      '<div class="atlas"><div class="map">' +
      map +
      '<svg class="compass" viewBox="0 0 60 72" fill="none" stroke="currentColor"><text x="30" y="10" fill="currentColor" stroke="none" font-family="Georgia" text-anchor="middle" font-size="12">N</text><circle cx="30" cy="41" r="20"/><path d="M30 14l4 23 22 4-22 4-4 23-4-23-22-4 22-4Z"/><path fill="currentColor" d="M30 14v27h-4ZM30 41h26l-22 4ZM30 41v27l-4-23ZM30 41H4l22-4Z"/></svg><div class="legend"><span><i></i>원두 산지</span><span class="second"><i class="band"></i>커피 벨트</span></div><div class="mapTools">' +
      icon("지도 축소", "zoom:out", "minus") +
      icon("지도 확대", "zoom:in", "plus") +
      '</div></div><div class="country"><div class="between"><span class="tag">' +
      data[5] +
      '</span><span class="eng">' +
      data[6] +
      '</span></div><h2 style="margin-top:5px">' +
      country +
      "</h2>" +
      (bs[0] ? '<img class="shot" alt="" src="' + picture(bs[0]) + '">' : "") +
      '<section><div class="between"><b>이 산지의 원두 <span class="tag">' +
      bs.length +
      "</span></b>" +
      goBtn("도감 보기" + ic("right"), "B", "", "txt") +
      "</div>" +
      (bs.map((x) => row(x)).join("") || "<p>공개된 원두가 없어요.</p>") +
      "</section></div></div>" +
      (extra.length && zone === "전체"
        ? '<div class="links line"><strong>그 밖의 산지</strong>' +
          extra
            .map((n, i) => btn(esc(n), "country:" + i, "", "pill"))
            .join("") +
          "</div>"
        : "") +
      '<div class="between section"><h2>도감 둘러보기</h2>' +
      (admin ? goBtn("도감 관리", "manage/" + area, "grid", "txt") : "") +
      '</div><div class="grid shelf">' +
      kinds
        .map(
          (k, i) =>
            '<button class="card" data-act="go:' +
            k +
            '"><img alt="" src="' +
            pics[["winter-breath", "neo", "kasuya-46"][i]] +
            '"><div class="pad"><div class="between"><h3>' +
            names[k] +
            " 도감<small>" +
            list(k).length +
            "</small></h3>" +
            ic("arrow") +
            "</div></div></button>",
        )
        .join("") +
      '</div><div class="between section"><h2>최근 컵노트</h2>' +
      goBtn("전체 보기" + ic("right"), "J", "", "txt") +
      '</div><div class="panel">' +
      list("J")
        .slice(0, 3)
        .map((x) => row(x))
        .join("") +
      "</div>";
    document.querySelector("#map-" + data[4])?.classList.add("mark");
  }
  const findBox = (ph, ev = "local") =>
    '<label class="search">' +
    ic("search") +
    '<input type="search" placeholder="' +
    ph +
    '" aria-label="' +
    ph +
    '" value="' +
    esc(ev === "local" ? query : "") +
    '" data-search="' +
    ev +
    '"></label>';
  function keywords(x) {
    return [
      x.title,
      x.group,
      x.desc,
      x.tags,
      x.country,
      x.type,
      x.taste,
      ...x.origins,
      x.region,
      x.process,
      x.blurb,
      x.value,
      x.kind,
      x.tool,
      x.summary,
      x.grind,
      x.microns,
      x.grindText,
      x.roaster,
      roasts[x.level],
      ...x.steps.map((s) => s.title),
    ].join(" ");
  }
  function matches(x, q) {
    const text = normalize(keywords(x));
    return q
      .trim()
      .split(/\s+/)
      .every((w) => text.includes(normalize(w)));
  }
  function publicEntries() {
    return items
      .filter(visible)
      .map((x) => ({
        href: "#" + href(x),
        title: x.title,
        summary: x.desc,
        keywords: keywords(x),
      }));
  }
  function searchAll() {
    dialog(
      "통합 검색",
      findBox("원두, 장비, 레시피, 컵노트", "all") + '<div id="matches"></div>',
    );
    findAll("");
    modal.querySelector("input").focus();
  }
  function findAll(q) {
    const found = items.filter((x) => visible(x) && matches(x, q));
    const guides = guideEntries().filter((x) =>
      q
        .trim()
        .split(/\s+/)
        .every((w) =>
          normalize([x.title, x.summary, x.keywords].join(" ")).includes(
            normalize(w),
          ),
        ),
    );
    $("matches").innerHTML = q
      ? found.map((x) => row(x)).join("") +
          guides
            .map((g) => goBtn(esc(g.title), g.href.slice(1), "book", "entry"))
            .join("") || empty("일치하는 자료가 없어요.")
      : '<small>추천 검색어</small><div class="links" style="margin-top:10px">' +
        ["겨울숨", "V60", "디카페인", "4:6"]
          .map((x) => btn(x, "quick:" + x, "", "pill"))
          .join("") +
        "</div>";
  }
  function filters(k) {
    return mode === "manage"
      ? ["전체", "공개", "초안", "비공개"]
      : k === "B"
        ? ["전체", "싱글 오리진", "블렌드", "디카페인"]
        : k === "G"
          ? ["전체", ...new Set(list(k).map((x) => x.type))]
          : k === "R"
            ? ["전체", "핫", "아이스", "단맛", "산미 · 향", "기본 · 범용"]
            : ["전체", "겨울숨", "예가체프", "디카페인"];
  }
  function library() {
    const manage = mode === "manage",
      k = manage ? area : mode,
      j = k === "J";
    app.innerHTML =
      lead(
        manage ? "도감 관리" : names[k] + (j ? "" : " 도감"),
        manage ? "Library manager" : en[k],
        '<div class="actions">' +
          (j
            ? '<span class="ntNew actions" id="studioAccount">' +
              (admin
                ? goBtn("내 컵노트", "my-recipes/notes", "book") +
                  goBtn("컵노트 쓰기", "note", "plus", "btn strong")
                : guestPreview
                  ? ""
                  : goBtn(
                      legacy ? "이전 기록" : "관리자 로그인",
                      "my-recipes/notes",
                      "lock",
                    )) +
              "</span>"
            : admin
              ? (manage
                  ? goBtn("휴지통", "trash", "trash")
                  : goBtn("관리", "manage/" + k, "grid")) +
                goBtn(
                  names[k] + " 등록",
                  "edit/" + k + "/new",
                  "plus",
                  "btn strong",
                )
              : "") +
          "</div>",
      ) +
      (manage
        ? '<div class="editornav">' +
          kinds
            .map((n) =>
              goBtn(
                names[n] + " " + items.filter((x) => x.k === n).length,
                "manage/" + n,
                "",
                n === area ? "on" : "",
              ),
            )
            .join("") +
          "</div>"
        : "") +
      '<div class="between filters"><div id="filters" class="links"></div>' +
      findBox(names[k] + " 검색") +
      '</div><div id="results"></div>';
    results();
  }
  function results() {
    const manage = mode === "manage",
      k = manage ? area : mode,
      f = filter || "전체";
    $("filters").innerHTML = filters(k)
      .map((x, i) =>
        btn(esc(x), "filter:" + i, "", "pill " + (f === x ? "chosen" : "")),
      )
      .join("");
    const rows = items.filter(
      (x) =>
        x.k === k &&
        (manage || visible(x)) &&
        matches(x, query) &&
        (f === "전체" ||
          (manage
            ? f === x.status
            : k === "B"
              ? f === "싱글 오리진"
                ? x.origins.length === 1
                : f === "블렌드"
                  ? x.origins.length > 1
                  : matches(x, f)
              : k === "G"
                ? x.type === f
                : k === "R"
                  ? x.mode.includes(f) || x.taste === f
                  : matches(x, f))),
    );
    $("results").innerHTML =
      '<div class="between" style="margin:19px 0 13px"><small>' +
      rows.length +
      "개" +
      (manage ? " · 관리자 전용" : "") +
      "</small>" +
      (manage
        ? goBtn("공개 도감 보기" + ic("arrow"), k, "", "txt")
        : k === "R"
          ? '<div class="links">' +
            goBtn("예상 맛", "predict", "chart", "txt") +
            goBtn("레시피 비교" + ic("arrow"), "compare", "", "txt") +
            "</div>"
          : k === "G"
            ? '<div class="links">' +
              goBtn("장비 상식", "equipment/basics", "book", "txt") +
              goBtn(
                "호환 필터 찾기" + ic("arrow"),
                "equipment/match",
                "",
                "txt",
              ) +
              "</div>"
            : k === "B"
              ? '<div class="links">' +
                goBtn("원두 상식", "guide/beans/basics", "book", "txt") +
                goBtn("산지 지도" + ic("arrow"), "home", "", "txt") +
                "</div>"
              : "") +
      "</div>" +
      (!rows.length
        ? empty(
            "조건에 맞는 글이 없어요.",
            btn("검색과 필터 초기화", "reset", "reset"),
          )
        : manage
          ? '<div class="panel" style="padding-block:5px">' +
            rows
              .map(
                (x) =>
                  '<div class="manageItem">' +
                  row(x) +
                  badge(x) +
                  '<div class="row">' +
                  goBtn("수정", "edit/" + k + "/" + x.id, "edit") +
                  btn("삭제", "removeAsk:" + x.id, "trash", "btn danger") +
                  "</div></div>",
              )
              .join("") +
            "</div>"
          : '<div class="grid">' +
            rows
              .map(
                (x) =>
                  '<button class="card" data-act="open:' +
                  x.id +
                  '">' +
                  img(x) +
                  '<div class="pad"><span class="tag">' +
                  tag(x) +
                  '</span><div class="between"><h3>' +
                  title(x) +
                  "</h3>" +
                  ic("right") +
                  '</div><div class="sub">' +
                  caption(x) +
                  '</div><div class="line sub">' +
                  esc(
                    x.k === "R"
                      ? x.taste
                      : x.k === "J"
                        ? x.tag || x.kind
                        : x.k === "G"
                          ? x.blurb || x.brand
                          : x.roaster,
                  ) +
                  "</div></div></button>",
              )
              .join("") +
            "</div>");
  }
  const stat = (k, v) =>
    '<div class="stat"><small>' +
    k +
    "</small><b>" +
    esc(v || "—") +
    "</b></div>";
  const facts = (arr) =>
    (arr || [])
      .filter((a) => a[1])
      .map(
        ([k, v]) =>
          '<div class="fact"><span>' +
          esc(k) +
          "</span><b>" +
          esc(v) +
          "</b></div>",
      )
      .join("");
  function detail(x, preview = false) {
    if (!x || (!visible(x) && !admin)) {
      app.innerHTML = empty("볼 수 없는 글입니다.", goBtn("홈으로", "home"));
      return;
    }
    const k = x.k,
      j = k === "J",
      r = k === "R",
      b = k === "B",
      pairs = preview
        ? items.filter((y) => visible(y) && x.links.includes(y.id))
        : related(x);
    const steps = x.steps || [];
    const html =
      '<div class="split"><article class="detail">' +
      img(x) +
      '<div class="body"><span class="tag">' +
      tag(x) +
      '</span><h2 style="margin-top:6px">' +
      title(x) +
      "</h2><p>" +
      esc(x.desc) +
      "</p>" +
      (b
        ? '<div class="links line">' +
          x.tags
            .split(",")
            .filter(Boolean)
            .map((t) => '<span class="badge">' + esc(t.trim()) + "</span>")
            .join("") +
          "</div>" +
          facts([
            ["로스터", x.roaster],
            ["산지", x.origins.join(" · ")],
            ["지역", x.region],
            ["배전", roasts[x.level]],
            ["가공", x.process],
            ["포장 중량", x.weight],
            ["분쇄 안내", x.grindText],
          ])
        : r
          ? '<div class="stats line">' +
            [
              ["원두", x.grams],
              ["물", x.amount],
              ["온도", x.temp],
              ["추출 시간", x.end],
            ]
              .map((a) => stat(...a))
              .join("") +
            "</div>" +
            facts([
              ["시연", x.author],
              ["도구", x.tool],
              ["분쇄도", x.grind],
              ["입도", x.microns ? x.microns + " μm" : ""],
              ["준비", x.prep],
            ])
          : j
            ? '<p class="line">' + esc(x.setup) + "</p>" + facts(x.stats)
            : facts([[x.key, x.value], ...(x.facts || [])])) +
      (steps.length
        ? '<h3 style="margin:24px 0 16px">' +
          (r ? "추출 순서" : "사용법") +
          "</h3>" +
          steps
            .map(
              (s, i) =>
                '<div class="step"><strong>' +
                esc(s.time || String(i + 1).padStart(2, "0")) +
                "</strong><div><b>" +
                esc(s.title) +
                "</b>" +
                (s.water
                  ? "<em>이번 " +
                    esc(s.water) +
                    "　·　누적 " +
                    esc(s.total) +
                    "</em>"
                  : "") +
                "<p>" +
                esc(s.action) +
                "</p></div></div>",
            )
            .join("")
        : "") +
      (x.tip || x.finish
        ? '<div class="help">' + esc(x.tip || x.finish) + "</div>"
        : "") +
      (/^https:\/\//.test(x.src)
        ? '<div class="line"><a class="tag" rel="noopener noreferrer" target="_blank" href="' +
          esc(x.src) +
          '">' +
          (b ? "공식 구매처" : r ? "유튜브 시연" : "공식 자료") +
          " ↗</a></div>"
        : "") +
      '</div></article><aside class="stack">' +
      (!preview ? extras(x) : "") +
      (r && steps.length && !preview
        ? goBtn("한 단계씩 따라 내리기", "follow/" + x.id, "cup", "btn strong")
        : "") +
      [...kinds, "J"]
        .filter((n) => n !== k && pairs.some((y) => y.k === n))
        .map(
          (n) =>
            '<div class="panel"><h3>' +
            {
              J: "관련 컵노트",
              G: "관련 장비",
              B: "어울리는 원두",
              R: "어울리는 레시피",
            }[n] +
            "</h3>" +
            pairs
              .filter((y) => y.k === n)
              .map((y) =>
                preview ? '<p class="line">' + title(y) + "</p>" : row(y),
              )
              .join("") +
            "</div>",
        )
        .join("") +
      "</aside></div>";
    if (preview) return html;
    app.innerHTML =
      (j
        ? '<div class="crumb">' +
          goBtn("컵노트 목록", "J", "back", "txt") +
          "</div>"
        : crumb(k, x.title)) +
      '<div class="between" style="margin-bottom:20px">' +
      goBtn("목록으로", visible(x) ? k : "manage/" + k, "back", "txt") +
      (admin && !j
        ? '<div class="actions">' +
          badge(x) +
          goBtn("수정", "edit/" + k + "/" + x.id, "edit") +
          btn("삭제", "removeAsk:" + x.id, "trash", "btn danger") +
          "</div>"
        : "") +
      "</div>" +
      html;
  }
  function removeAsk(id) {
    if (!admin) return;
    const x = by(id),
      links = related(x);
    dialog(
      "휴지통으로 이동할까요?",
      '<div class="stack"><h3>' +
        title(x) +
        "</h3><p>공개 목록에서 사라집니다. 휴지통에서 복원할 수 있어요.</p>" +
        (links.length
          ? '<div class="help">연결된 글 ' +
            links.length +
            "개는 유지하고 이 항목으로 가는 링크만 숨겨요.<br>" +
            links.slice(0, 3).map(title).join(" · ") +
            (links.length > 3 ? " 외" : "") +
            "</div>"
          : "") +
        '<div class="actions">' +
        btn("취소", "close") +
        btn("휴지통으로 이동", "removeNow:" + id, "trash", "btn strong") +
        "</div></div>",
    );
  }
  function bin() {
    app.innerHTML =
      lead(
        "휴지통",
        "Deleted entries",
        goBtn("도감 관리", "manage/" + area, "back"),
      ) +
      (trash.length
        ? '<div class="panel">' +
          trash
            .map(
              (x) =>
                '<div class="manageItem"><div class="grow">' +
                names[x.k] +
                " · " +
                title(x) +
                "</div>" +
                btn("복원", "recover:" + x.id, "reset") +
                "</div>",
            )
            .join("") +
          "</div>"
        : empty("휴지통이 비어 있어요."));
  }
  function editorStart() {
    $("toast").hidden = true;
    editVersion = version;
    const orig = by(section);
    if (orig && orig.k !== area) return go(area);
    form = orig
      ? structuredClone(orig)
      : {
          id: "new",
          k: area,
          title: "",
          desc: "",
          brand: "",
          author: "",
          roaster: "",
          country: "",
          origins: [],
          links: [],
          tags: "",
          level: "",
          type: "드리퍼",
          key: "호환 필터",
          value: "",
          kind: "V60",
          mode: ["핫"],
          taste: "기본 · 범용",
          status: "초안",
          steps: area === "B" ? [] : [{ title: "", action: "" }],
        };
    form.location = form.origins.join(", ");
    form.tempMode = form.mode?.join(" · ");
    form.process ??= form.facts?.find((a) => a[0] === "가공법")?.[1] || "";

    tab = 0;
    dirty = false;
    editor();
  }
  const field = (id, name, placeholder = "", options = null) =>
    "<label>" +
    name +
    (Array.isArray(options)
      ? '<select  id="f-' +
        id +
        '">' +
        options
          .map(
            (o) =>
              "<option " +
              (String(form[id] ?? "") === o ? "selected" : "") +
              ">" +
              esc(o) +
              "</option>",
          )
          .join("") +
        "</select>"
      : options === "text"
        ? '<textarea id="f-' +
          id +
          '" placeholder="' +
          esc(placeholder) +
          '" >' +
          esc(form[id]) +
          "</textarea>"
        : '<input id="f-' +
          id +
          '" placeholder="' +
          esc(placeholder) +
          '" value="' +
          esc(form[id]) +
          '" >') +
    "</label>";
  const cols = (a, b) => '<div class="cols">' + a + b + "</div>";
  function change(k, v) {
    form[k] = v;
    dirty = true;
    syncForm();
    if ($("snapshot")) $("snapshot").innerHTML = sideCard();
    else editor();
    $("err").hidden = true;
  }
  function syncForm() {
    if (area === "B") {
      form.origins = form.location
        .split(/[,，]/)
        .map((a) => a.trim())
        .filter(Boolean);
      form.country =
        form.origins.length > 1 ? "블렌드" : form.origins[0] || "산지 미정";
      form.level = roasts.indexOf(form.roast);
    } else if (area === "R") {
      form.mode = form.tempMode.split(" · ");
    }
    form.group = form.roaster || form.brand || form.author || "";
  }
  function sideCard() {
    return (
      '<div class="card" style="transform:none">' +
      img(form) +
      '<div class="pad"><div class="tag">' +
      tag(form) +
      "</div><h3>" +
      title(form) +
      '</h3><div class="sub">' +
      caption(form) +
      "</div></div></div>"
    );
  }
  function basic() {
    const x = form,
      k = area;
    return (
      field(
        "title",
        names[k] + " 이름 *",
        k === "B" ? "예가체프 G2" : k === "G" ? "V60 네오 01" : "4:6 메소드 핫",
      ) +
      (k === "B"
        ? cols(
            field("roaster", "로스터", "로스터 이름"),
            field("roast", "배전도", "", ["배전 미정", ...roasts]),
          ) +
          cols(
            field("location", "산지 국가", "콜롬비아, 에티오피아"),
            field("region", "지역 · 농장", "지역이나 농장 이름"),
          )
        : k === "G"
          ? cols(
              field("brand", "브랜드", "하리오"),
              field("type", "분류", "", [
                "드리퍼",
                "종이필터",
                "그라인더",
                "드립포트",
                "어시스트",
                "기타",
              ]),
            ) + field("blurb", "한 줄 특징", "장비의 가장 큰 특징")
          : cols(
              field("author", "시연자", "카스야 테츠"),
              field("kind", "추출 도구", "V60"),
            ) +
            cols(
              field("tempMode", "음료", "", [
                "핫",
                "아이스",
                "핫 · 아이스",
                "핫 · 아이스 · 카페오레",
              ]),
              field("taste", "맛의 방향", "", [
                ...new Set(Object.values(D.P).map((a) => a[0])),
              ]),
            )) +
      field(
        "desc",
        "소개 *",
        "처음 보는 사람도 이해할 수 있게 특징을 적어 주세요.",
        "text",
      ) +
      field(
        "src",
        k === "B"
          ? "공식 구매처 링크"
          : k === "R"
            ? "유튜브 시연 링크 *"
            : "공식 제품 링크",
        "https://…",
      ) +
      '<label>대표 그림 또는 사진<input type="file" accept="image/jpeg,image/webp,image/png" ></label><small>사진은 저장할 때 크기를 줄여 등록합니다.</small>'
    );
  }
  function details() {
    if (area === "B")
      return (
        field("tags", "향미", "레드체리, 바닐라, 카카오") +
        cols(
          field("process", "가공 방식", "워시드"),
          field("weight", "포장 중량", "200g"),
        ) +
        field(
          "grindText",
          "분쇄 가이드",
          "기구와 입도(μm)를 원문 기준으로 적어 주세요.",
          "text",
        ) +
        "<small>확인되지 않은 값은 비워 두세요. 산지 국가를 쉼표로 구분하면 여러 산지에 연결됩니다.</small>"
      );
    const r = area === "R";
    return (
      (r
        ? cols(
            field("grams", "원두량", "20g"),
            field("amount", "총 주입량", "300g"),
          ) +
          cols(
            field("temp", "물 온도", "93°C"),
            field("end", "추출 시간", "3:30"),
          ) +
          field("tool", "필요한 장비와 필터", "V60 · 원뿔 필터") +
          cols(
            field("grind", "분쇄 설정", "그라인더와 클릭 수"),
            field("microns", "입도 (μm)", "확인된 경우만 입력"),
          ) +
          field(
            "prep",
            "시작 전 준비",
            "필터를 헹구고 저울을 0g에 맞춥니다.",
            "text",
          ) +
          field("finish", "마무리", "", "text")
        : cols(
            field("key", "호환 정보 항목", "호환 필터"),
            field("value", "호환 제품 · 규격", "V60 01"),
          ) + field("tip", "사용 팁", "주의할 점")) +
      '<div class="between line"><h3>' +
      (r ? "추출 순서" : "사용법") +
      "</h3>" +
      btn("단계 추가", "add", "plus") +
      "</div>" +
      form.steps
        .map(
          (s, i) =>
            '<div class="panel stack"><div class="between"><b>' +
            (i + 1) +
            '단계</b><div class="row">' +
            (i ? icon("위로 이동", "move:" + i + ",-1", "up") : "") +
            (i < form.steps.length - 1
              ? icon("아래로 이동", "move:" + i + ",1", "down")
              : "") +
            icon("단계 삭제", "move:" + i + ",0", "trash") +
            "</div></div>" +
            stepField(i, "title", "단계명") +
            (r
              ? cols(
                  stepField(i, "time", "시각"),
                  stepField(i, "water", "이번 주입량 (g)"),
                ) +
                '<b id="sum' +
                i +
                '" class="tag">저울 누적량　' +
                esc(s.total || "—") +
                "</b>"
              : "") +
            stepField(i, "action", "할 일", true) +
            "</div>",
        )
        .join("") +
      btn("단계 추가", "add", "plus")
    );
  }
  function stepField(i, k, s, large = false) {
    const a = large ? "textarea" : "input",
      v = esc(form.steps[i][k]);
    return (
      "<label>" +
      s +
      "<" +
      a +
      ' data-step="' +
      i +
      ":" +
      k +
      '" ' +
      (large ? ">" + v + "</textarea>" : 'value="' + v + '">') +
      "</label>"
    );
  }
  function setStep(i, k, v) {
    form.steps[i][k] = v;
    dirty = true;
    if (k === "water") totals();
  }
  function totals() {
    if (area !== "R") return;
    let sum = 0;
    form.steps.forEach((s, i) => {
      const v = (s.water || "").trim().match(/^(\d+(?:\.\d+)?)\s*g?$/i);
      if (v) sum += Number(v[1]);
      s.total = sum ? Number(sum.toFixed(2)) + "g" : "—";
      if ($("sum" + i)) $("sum" + i).textContent = "저울 누적량　" + s.total;
    });
  }
  function addStep() {
    form.steps.push({ title: "", action: "" });
    dirty = true;
    editor();
    document
      .querySelectorAll(".edit .stack .panel input")
      .forEach((n, i, all) => {
        if (i === all.length - (area === "R" ? 3 : 1)) n.focus();
      });
  }
  function moveStep(i, n) {
    const [s] = form.steps.splice(i, 1);
    if (n) form.steps.splice(i + n, 0, s);
    dirty = true;
    totals();
    editor();
  }
  function linksEdit() {
    return (
      '<div class="help">선택한 글의 상세 화면에도 이 글이 연결됩니다. 공개된 글끼리만 방문자에게 보여요.</div>' +
      (area === "R" ? ["B", "G"] : ["R"])
        .map(
          (k) =>
            "<h3>" +
            names[k] +
            ' 연결</h3><div class="cols">' +
            list(k)
              .map(
                (x) =>
                  '<label class="check"><input type="checkbox" ' +
                  (form.links.includes(x.id) ? "checked" : "") +
                  ' data-link="' +
                  x.id +
                  '">' +
                  title(x) +
                  "</label>",
              )
              .join("") +
            "</div>",
        )
        .join("")
    );
  }
  function linkChange(id, on) {
    dirty = true;
    form.links = form.links.filter((v) => v !== id);
    if (on) form.links.push(id);
    $("linkcount").textContent = form.links.length + "개 연결";
  }
  function setTab(i) {
    tab = i;
    editor();
    scrollTo(0, 0);
  }
  function editor() {
    const k = area,
      f = form,
      isNew = !by(f.id),
      tabs = [
        "기본 정보",
        k === "B" ? "향미 · 분쇄" : k === "G" ? "호환 · 사용법" : "추출 순서",
        "도감 연결",
        "미리보기",
      ];
    f.roast ??= roasts[f.level] || "배전 미정";
    if (f.level === "") f.level = -1;
    app.innerHTML =
      '<div class="edit">' +
      crumb(k, isNew ? "새 글" : f.title) +
      lead(
        names[k] + (isNew ? " 등록" : " 수정"),
        isNew ? "New entry" : "Edit entry",
        '<div class="row">' +
          badge(f) +
          goBtn("편집 취소", "manage/" + k, "close", "txt") +
          "</div>",
      ) +
      '<div class="editornav">' +
      tabs
        .map((n, i) => btn(n, "tab:" + i, "", tab === i ? "on" : ""))
        .join("") +
      '</div><div class="help error" role="alert" id="err" hidden></div>' +
      (tab === 3
        ? detail(f, true)
        : '<div class="split"><div class="panel stack">' +
          (tab === 0 ? basic() : tab === 1 ? details() : linksEdit()) +
          '</div><div class="side stack"><div class="between"><h3>목록 미리보기</h3><small id="linkcount">' +
          f.links.length +
          '개 연결</small></div><div id="snapshot">' +
          sideCard() +
          '</div><div class="help">초안은 관리자만 볼 수 있어요. 공개할 때는 도감과 연결된 화면을 함께 확인하세요.</div></div></div>') +
      '<div class="editbar between"><div class="row">' +
      (tab < 3
        ? btn("다음" + ic("right"), "tab:" + (tab + 1), "", "txt")
        : btn("편집으로", "tab:0", "back", "txt")) +
      '</div><div class="actions">' +
      (visible(f)
        ? btn("비공개", "confirmSave:비공개", "lock")
        : btn("초안 저장", "save:초안", "save")) +
      btn(
        visible(f) ? "변경 저장" : "공개하기",
        "confirmSave:공개",
        "checked",
        "btn strong",
      ) +
      "</div></div></div>";
  }
  function confirmSave(status) {
    if (!admin) return;
    const f = form;
    if (
      status === "공개" &&
      (!f.title.trim() ||
        !f.desc.trim() ||
        (area === "R" &&
          !/^https:\/\/(?:www\.|m\.)?(?:youtube\.com|youtu\.be)\//.test(
            f.src || "",
          )))
    ) {
      setTab(0);
      $("err").hidden = false;
      $("err").textContent =
        "이름과 소개를 입력해 주세요." +
        (area === "R" ? " 레시피에는 유튜브 시연 링크도 필요합니다." : "");
      $("err").style.marginBottom = "16px";
      return;
    }
    dialog(
      status === "공개" ? "도감에 공개할까요?" : "비공개로 전환할까요?",
      '<div class="stack"><b>' +
        title(f) +
        "</b><p>" +
        (status === "공개"
          ? "방문자가 이 글을 읽을 수 있습니다."
          : "목록과 연결된 글에서 숨기고 관리자만 볼 수 있습니다.") +
        '</p><div class="actions">' +
        btn("취소", "close") +
        btn("확인", "save:" + status, "checked", "btn strong") +
        "</div></div>",
    );
  }
  function choose(id, arr, index = 0, callback = "") {
    return (
      '<select aria-label="' +
      id +
      '" id="' +
      id +
      '" data-select="' +
      callback +
      '">' +
      arr
        .map(
          (x, i) =>
            '<option value="' +
            x.id +
            '" ' +
            (i === index ? "selected" : "") +
            ">" +
            title(x) +
            "</option>",
        )
        .join("") +
      "</select>"
    );
  }
  function tools() {
    if (mode === "T")
      app.innerHTML =
        lead("티", "Tea") +
        empty(
          "아직 등록된 티가 없어요.",
          '<p class="sub">차마다 산지와 원료, 물 온도와 우림 시간을 정리할 공간이에요.</p>',
        );
    else if (mode === "compare") {
      const rows = list("R");
      app.innerHTML =
        lead(
          "레시피 비교",
          "Compare recipes",
          goBtn("레시피 목록", "R", "back"),
        ) +
        '<div class="cols">' +
        [0, 1]
          .map(
            (n) =>
              '<div class="stack">' +
              choose(
                "비교" + n,
                rows,
                n
                  ? Math.max(
                      0,
                      rows.findIndex((x) => x.id === "kasuya-46"),
                    )
                  : 0,
                "compare",
              ) +
              '<div id="compare' +
              n +
              '"></div></div>',
          )
          .join("") +
        "</div>";
      comparison();
    } else if (mode === "guide") {
      app.innerHTML =
        lead(
          "추출 가이드",
          "Brew guide",
          goBtn("레시피 예상 맛", "predict", "chart"),
        ) +
        '<div class="split"><section class="panel stack"><h2>내 장비로 조합하기</h2><label>원두' +
        choose("원두", list("B"), 0, "guide") +
        "</label><label>드리퍼" +
        choose(
          "드리퍼",
          list("G").filter((v) => v.type === "드리퍼"),
          1,
          "guide",
        ) +
        '</label><div id="guideFit"></div></section><div class="panel"><h3>함께 볼 레시피</h3><div id="guideRecipe"></div></div></div>';
      matchGear();
      appendGuides();
    } else if (mode === "follow") {
      const x = by(part);
      if (!x || !visible(x) || x.k !== "R") return go("R");
      const i = Number(section || 0),
        s = x.steps[i];
      if (!s) return go("item/" + x.id);
      app.innerHTML =
        lead(
          x.title,
          "Follow recipe",
          goBtn("레시피로", "item/" + x.id, "back"),
        ) +
        '<div class="panel stack long" style="margin:auto"><div class="between"><b class="tag">' +
        (i + 1) +
        " / " +
        x.steps.length +
        " 단계</b><b>" +
        esc(s.time) +
        '</b></div><progress style="width:100%;accent-color:var(--accent)" value="' +
        (i + 1) +
        '" max="' +
        x.steps.length +
        '"></progress>' +
        (i === 0 && x.prep
          ? '<div class="help">준비 · ' + esc(x.prep) + "</div>"
          : "") +
        "<h2>" +
        esc(s.title) +
        '</h2><div class="stats">' +
        stat("이번 주입량", s.water) +
        stat("저울 누적량", s.total) +
        "</div><p>" +
        esc(s.action) +
        "</p>" +
        (i === x.steps.length - 1 && x.finish
          ? '<div class="help">' + esc(x.finish) + "</div>"
          : "") +
        '<div class="between">' +
        (i
          ? goBtn("이전", "follow/" + x.id + "/" + (i - 1), "back")
          : "<span></span>") +
        (i < x.steps.length - 1
          ? goBtn(
              "다음 단계",
              "follow/" + x.id + "/" + (i + 1),
              "arrow",
              "btn strong",
            )
          : goBtn("완료", "item/" + x.id, "checked", "btn strong")) +
        "</div></div>";
    } else go("home");
  }
  function comparison() {
    for (let n = 0; n < 2; n++) {
      let x = by($("비교" + n).value);
      $("compare" + n).innerHTML = !x
        ? empty("레시피가 없어요.")
        : '<div class="detail">' +
          img(x) +
          '<div class="body stack"><h3>' +
          title(x) +
          '</h3><div class="stats">' +
          [
            ["원두", x.grams],
            ["주입량", x.amount],
            ["물 온도", x.temp],
            ["시간", x.end],
            ["단계", x.steps.length + "회"],
            ["특징", x.taste],
          ]
            .map((v) => stat(...v))
            .join("") +
          "</div>" +
          goBtn("상세 보기", "item/" + x.id, "arrow") +
          "</div></div>";
    }
  }
  function matchGear() {
    const g = by($("드리퍼").value),
      b = by($("원두").value);
    if (!g || !b) {
      $("guideRecipe").textContent = "공개된 원두와 드리퍼가 필요해요.";
      return;
    }
    $("guideFit").innerHTML =
      '<div class="help"><b>' +
      esc(g.key) +
      "　" +
      esc(g.value) +
      "</b><p>" +
      esc(g.tip || g.desc) +
      "</p></div>";
    const matched = related(g).filter(
      (x) => x.k === "R" && related(b).includes(x),
    );
    $("guideRecipe").innerHTML =
      matched.map((x) => row(x)).join("") ||
      '<p class="sub">이 조합에 연결된 레시피가 없어요. 다른 장비를 선택해 보세요.</p>';
  }
  function extras(x) {
    if (!visible(x)) return "";
    let s = "";
    if (x.k !== "J" && admin)
      s += goBtn(
        "이 " + names[x.k] + "로 컵노트 쓰기",
        "my-recipes/notes/new?from=" + encodeURIComponent(href(x)),
        "cup",
      );
    if (x.k === "J" || original.has(x.id))
      s += goBtn(
        (x.edited ? "최초 발행본 · " : "") +
          {
            J: "추출 기록 전체 보기",
            B: "원두 상세 자료와 출처",
            G: "사용 그림과 공식 자료",
            R: "시연 영상 구간과 해설",
          }[x.k],
        "reference/" + href(x),
        "book",
      );
    return s;
  }
  function appendGuides() {
    const guides = [
      ["brew", "그라인더와 추출 순서"],
      ["guide/water", "물 온도"],
      ["guide/beans/basics", "원두 상식"],
      ["equipment/basics", "장비 상식"],
      ["guide/technique", "추출 기법"],
      ["guide/assist", "어시스트 사용법"],
      ["guide/grinder", "분쇄도"],
      ["guide/dripper", "드리퍼"],
      ["guide/filter", "필터 선택"],
      ["guide/filter-flow", "필터별 물 빠짐"],
      ["equipment/match", "필터 호환표"],
    ];
    app.insertAdjacentHTML(
      "beforeend",
      '<div class="section"><h2>추출 자료</h2></div><div class="grid">' +
        guides.map(([url, label]) => goBtn(label, url, "book")).join("") +
        "</div>",
    );
  }
  const actions = {
    go,
    open: openItem,
    pick,
    country: (i) => {
      const query = [...new Set(list("B").flatMap((x) => x.origins))].filter(
        (n) => !Object.hasOwn(areas, n),
      )[i];
      qBack["guide/beans"] = { query };
      go("B");
    },
    zone: (v) => {
      zone = v;
      home();
    },
    zoom: (v) => {
      zoom = v === "in" ? (innerWidth < 711 ? 1.09 : 1.21) : 1;
      home();
    },
    close: () => modal.close(),
    search: searchAll,
    theme,
    menu: (_, node) => menu(node),
    tools: (_, node) => menu(node, "tools"),
    logout: () => {
      if (dirty) return leave(() => cupNotes.logout());
      cupNotes.logout();
    },
    preview: previewRole,
    quick: (q) => {
      modal.querySelector("input").value = q;
      findAll(q);
    },
    reset: () => {
      filter = query = "";
      library();
    },
    filter: (i) => {
      filter = filters(mode === "manage" ? area : mode)[i];
      results();
    },
    removeAsk,
    removeNow,
    recover,
    save,
    confirmSave,
    tab: (i) => setTab(Number(i)),
    add: addStep,
    move: (v) => moveStep(...v.split(",").map(Number)),
    reload: () => location.reload(),
  };
  studio.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || saving) return;
    const [cmd, ...args] = el.dataset.act.split(":");
    if (Object.hasOwn(actions, cmd)) actions[cmd](args.join(":"), el);
  });
  studio.addEventListener("input", (e) => {
    const el = e.target,
      v = el.value;
    if (el.dataset.search === "all") findAll(v);
    else if (el.dataset.search === "local") {
      query = v;
      results();
    } else if (el.id.startsWith("f-")) change(el.id.slice(2), v);
    else if (el.dataset.step) {
      const [i, k] = el.dataset.step.split(":");
      setStep(+i, k, v);
    }
  });
  studio.addEventListener("change", (e) => {
    const el = e.target;
    if (el.type === "file") photo(el);
    else if (el.dataset.link) linkChange(el.dataset.link, el.checked);
    else if (el.dataset.select === "compare") comparison();
    else if (el.dataset.select === "guide") matchGear();
  });
  window.addEventListener("hashchange", (e) => {
    if (saving || !cupNotes.canLeave()) {
      history.replaceState(null, "", e.oldURL);
      return;
    }
    route();
  });
  window.addEventListener("beforeunload", (e) => {
    if (dirty || saving) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  window.addEventListener("coffee-route", route);
  window.addEventListener("coffee-login", () => {
    guestPreview = false;
    if (afterLogin) history.replaceState(null, "", "#" + afterLogin);
    load();
  });
  window.addEventListener("coffee-logout", () => {
    if (hasSession) endSession();
  });
  window.addEventListener("coffee-ended", () => {
    if (hasSession) endSession();
  });
  if (sessions)
    sessions.onmessage = (e) => {
      if (e.data === "logout" && hasSession) endSession();
      else if (e.data === "login" && !dirty && !saving && !$("ntOtpForm"))
        load(mode !== "private" || !!$("ntLogin"));
    };
  function refresh() {
    if (
      legacy ||
      saving ||
      dirty ||
      processing ||
      document.hidden ||
      !ready ||
      mode === "edit"
    )
      return;
    const before = version,
      oldAdmin = admin,
      previous = items;
    load(false).then((ok) => {
      if (
        ok &&
        mode !== "private" &&
        !dirty &&
        !saving &&
        !modal.open &&
        mode !== "edit" &&
        mode !== "predict" &&
        (before !== version ||
          oldAdmin !== admin ||
          JSON.stringify(previous) !== JSON.stringify(items))
      ) {
        const pos = scrollY;
        route();
        window.scrollTo(0, pos);
      }
    });
  }
  if (updates) updates.onmessage = refresh;
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) refresh();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener(
    "change",
    syncTheme,
  );
  syncTheme();
  load();
})();
