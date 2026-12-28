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
    clock: "M9 2h6m-3 0v3m6 2 2-2M12 9v5l3 1M3 14a9 9 0 1 0 18 0 9 9 0 1 0-18 0",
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
    filter = "",
    query = "",
    country = "에티오피아",
    zone = "전체",
    zoom = 1,
    timer,
    qBack = {},
    viewBefore = "";
  const studio = $("studio"),
    legacy = location.origin === "https://kkamangstudio.github.io";
  const original = new Map(),
    pics = { logo: "./assets/kkamang-coffee.webp" };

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
    steps: x.forecast ? x.flow.map(([time, action, water, total], i) => ({
      time, action, title: i ? i + "차 주입" : "뜸 들이기",
      water: water + x.flowUnit, total: total + x.flowUnit,
    })) : [],
    origins: [],
    links: x.links.map((a) => {
      const id = a.url.split("/")[1];
      return reverseGear.get(id) || id;
    }),
  }));
  let ready = false,
    requestId = 0,
    hasSession = false,
    guestPreview = false;
  const sessions =
    typeof BroadcastChannel === "function"
      ? new BroadcastChannel("coffee-session")
      : null;

  function normalizeItem(x) {
    const a = x.origins || [];
    return {
      ...x,
      origins: a,
      country: a.length > 1 ? "블렌드" : a[0] || "",
      group: x.roaster || x.brand || x.author || "",
      steps: x.steps || [],
      tags: x.tags || "",
      photo: x.image ? "/api/catalog/image/" + x.id : "",
    };
  }
  async function fetchCatalog() {
    const res = await fetch(
      "/api/catalog" + (guestPreview ? "?public=1" : ""),
      {
        signal: AbortSignal.timeout(25000),
        cache: "no-store",
        redirect: "error",
        credentials: "same-origin",
      },
    );
    if (!res.ok) throw Object.assign(Error("catalog"), { status: res.status });
    return res.json();
  }
  async function load(redraw = true) {
    const n = ++requestId;
    try {
      const data = legacy ? { items: [] } : await fetchCatalog();
      if (n !== requestId) return;

      if (data.admin !== true && !guestPreview && admin) {
        endSession();
        return;
      }
      admin = !guestPreview && data.admin === true;
      hasSession = admin || guestPreview;

      const all = data.items.map(normalizeItem);
      items = [...all.filter((x) => !x.deleted), ...logs];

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
    brews.clear();
    cupNotes.fromTimer(null);
    admin = hasSession = guestPreview = false;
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
    if (mode === "private") history.replaceState(null, "", "#my-recipes");
    load();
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
      );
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
  const brews = personalBrew({
    app, esc, ic, btn, goBtn, lead, endSession, go, dialog, toast,
    admin: () => admin && !guestPreview,
    refresh: () => mode === "R" ? results() : detail(by(part)),
  });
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
          : ["follow","timer","compare","predict"].includes(mode)
            ? "R"
            : mode === "item"
              ? by(part)?.k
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
            ? goBtn("내 컵노트", "my-recipes/notes", "book", "hover") +
              goBtn("나만의 레시피", "predict", "chart", "hover") +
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

    if (!brews.canLeave() || !cupNotes.canLeave()) return;
    if (mode === "private") history.replaceState(null, "", "#my-recipes");
    brews.clear();
    guestPreview = !guestPreview;
    if (guestPreview) {
      admin = false;

      app.replaceChildren();
    }
    load();
  }
  function go(v) {
    if (v.startsWith("item/")) {
      const x = by(v.slice(5));
      if (x) v = href(x);
    } else if (v.startsWith("follow/"))
      v = v
        .replace("follow/", "recipe/")
        .replace(/^recipe\/([^/]+)/, "recipe/$1/steps");
    else v = Object.hasOwn(pathsByMode, v) ? pathsByMode[v] : v;
    if (location.hash === "#" + v) { if(!brews.running()) route(); }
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
    brews.clear();
    $("toast").hidden = true;
    modal.close();
    modal.replaceChildren();
    $("overlay").hidden = true;
    $("menu").replaceChildren();
    const v = location.hash.slice(1) || "home",
      path = v.split("?")[0];
    viewBefore = v;

    const found = items.find((x) => href(x) === path);
    let dest = Object.keys(pathsByMode).find(
      (k) => pathsByMode[k] === path && k !== "note",
    );
    if (path === "my-recipes/notes" || path.startsWith("my-recipes/notes/"))
      dest = "private";
    else if (/^recipes\/timer\/[a-f0-9-]{36}$/.test(path))
      dest = admin ? "timer/" + path.split("/")[2] : "R";
    else if (found) dest = "item/" + found.id;
    else if (/^recipe\/[^/]+\/steps/.test(path))
      dest = "follow/" + path.split("/")[1] + "/" + (path.split("/")[3] || "0");
    else if (path === "home") dest = path;
    else if (/^(manage|edit|trash)(\/|$)/.test(path)) {
      // Old bookmarks open the corresponding read-only library.
      const key = path.split("/")[1];
      location.replace("#" + (kinds.includes(key) ? pathsByMode[key] : "home"));
      return;
    }
    const alias = recipeAliases.get(location.hash);
    if (alias) {
      go(alias);
      return;
    }
    if (!dest) dest = "reference";
    [mode, part, section] = dest.split("/");

    filter = qBack[v]?.filter || "";
    query = qBack[v]?.query || "";
    if (mode !== "private") hideOld();
    app.replaceChildren();
    document.title =
      (names[mode] ||
        {
          item: by(part)?.title,
          guide: "추출 가이드",
          predict: "레시피 예상 맛",
          compare: "레시피 비교",

          timer: "추출 타이머",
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
    } else if (mode === "timer") {
      brews.load(() => brews.showTimer(part));
      brews.showTimer(part);
    } else if (mode === "item") {
      detail(by(part));
      if (admin && by(part).k === "B") brews.load(() => detail(by(part)));
    }
    else if (mode === "home") home();
    else if (kinds.includes(mode) || mode === "J") {
      if (mode === "R" && admin) brews.load(results);
      library();
    }
    else if (mode === "predict") predictor();
    else tools();
    header();
    window.scrollTo(0, qBack[v]?.scroll || 0);
  }
  function predictor() {
    const params = new URLSearchParams(location.hash.split("?")[1]);
    const recipeId = params.get("recipe");
    const cup = logs.find(x => x.forecast && x.id === params.get("cup"));
    const openRecipe = admin && /^[a-f0-9-]{36}$/.test(recipeId || "");
    app.innerHTML =
      '<iframe title="레시피 예상 맛" id="calculator" src="./predict/?inside=1' +
      (guestPreview ? "&amp;public=1" : "") +
      (openRecipe ? "#" + recipeId : "") +
      '"></iframe>';
    const frame = $("calculator");
    frame.onload = () => {
      if (!frame.isConnected) return;
      const doc = frame.contentDocument;
      if (cup && !openRecipe) {
        frame.contentWindow.restore({
          ...cup.forecast, name: cup.title, mode: "steps",
          rows: cup.flow.map(([start, , grams]) => ({
            start, grams: String(grams), duration: "",
          })),
        });
        frame.contentWindow.notice(cup.forecastNote);
      }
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
    return items.filter(visible).map((x) => ({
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
    return k === "B"
      ? ["전체", "싱글 오리진", "블렌드", "디카페인"]
      : k === "G"
        ? ["전체", ...new Set(list(k).map((x) => x.type))]
        : k === "R"
          ? ["전체", ...(admin ? ["나만의 레시피"] : []), "유튜브", "핫", "아이스", "단맛", "산미 · 향", "기본 · 범용"]
          : ["전체", "겨울숨", "예가체프", "디카페인"];
  }
  function library() {
    const k = mode,
      j = k === "J";
    app.innerHTML =
      lead(
        names[k] + (j ? "" : " 도감"),
        en[k],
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
            : k === "R" && admin ? goBtn("나만의 레시피 만들기", "predict", "plus", "btn strong") : "") +
          "</div>",
      ) +
      '<div class="between filters"><div id="filters" class="links"></div>' +
      findBox(names[k] + " 검색") +
      '</div><div id="results"></div>';
    results();
  }
  function results() {
    const k = mode,
      f = filter || "전체";
    $("filters").innerHTML = filters(k)
      .map((x, i) =>
        btn(esc(x), "filter:" + i, "", "pill " + (f === x ? "chosen" : "")),
      )
      .join("");
    const mine = k === "R" ? brews.filtered(f,query) : [];
    const rows = items.filter(
      (x) =>
        x.k === k &&
        visible(x) &&
        matches(x, query) &&
        (f === "전체" ||
          (k === "B"
            ? f === "싱글 오리진"
              ? x.origins.length === 1
              : f === "블렌드"
                ? x.origins.length > 1
                : matches(x, f)
            : k === "G"
              ? x.type === f
              : k === "R"
                ? f === "유튜브" ? x.src?.includes("youtu") : x.mode.includes(f) || x.taste === f
                : matches(x, f))),
    );
    $("results").innerHTML =
      '<div class="between" style="margin:19px 0 13px"><small>' +
      (rows.length + mine.length) +
      "개" +
      "</small>" +
      (k === "R"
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
      (k === "R" && admin ? brews.catalog(mine,f === "나만의 레시피") : "") +
      (!rows.length
        ? mine.length || (admin && f === "나만의 레시피") ? "" : empty(
            "조건에 맞는 글이 없어요.",
            btn("검색과 필터 초기화", "reset", "reset"),
          )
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
  function detail(x) {
    if (!visible(x)) {
      app.innerHTML = empty("볼 수 없는 글입니다.", goBtn("홈으로", "home"));
      return;
    }
    const k = x.k,
      j = k === "J",
      r = k === "R",
      b = k === "B",
      pairs = related(x);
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
          (r || j ? "추출 순서" : "사용법") +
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
      extras(x) +
      (r && steps.length
        ? goBtn("한 단계씩 따라 내리기", "follow/" + x.id, "cup", "btn strong")
        : "") +
      (r ? goBtn("레시피 비교","recipes/compare?recipe="+x.id,"grid") : "") +
      (b && admin ? brews.bean(x) : "") +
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
              .map((y) => row(y))
              .join("") +
            "</div>",
        )
        .join("") +
      "</aside></div>";

    app.innerHTML =
      (j
        ? '<div class="crumb">' +
          goBtn("컵노트 목록", "J", "back", "txt") +
          "</div>"
        : crumb(k, x.title)) +
      '<div class="between" style="margin-bottom:20px">' +
      goBtn("목록으로", k, "back", "txt") +
      "</div>" +
      html;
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
      app.innerHTML = lead("레시피 비교","Compare recipes",goBtn("레시피 목록","R","back")) +
        '<section id="pbCompare" class="panel stack"><p role="status">레시피를 불러오는 중…</p></section>';
      const selected = new URLSearchParams(location.hash.split("?")[1]).get("recipe");
      brews.load(() => brews.comparison(list("R"),selected));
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
    if (x.k === "J" && x.forecast)
      s += goBtn("이 레시피로 예상 맛 계산하기", "predict?cup=" + x.id, "chart");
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
    logout: () => { if(brews.canLeave()) cupNotes.logout(); },
    pbRename: brews.rename,
    pbRetry: route,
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
      filter = filters(mode)[i];
      results();
    },

    reload: () => location.reload(),
  };
  studio.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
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
    }
  });
  studio.addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.select === "guide") matchGear();
  });
  window.addEventListener("hashchange", (e) => {
    if (!brews.canLeave() || !cupNotes.canLeave()) {
      history.replaceState(null, "", e.oldURL);
      return;
    }
    route();
  });

  window.addEventListener("coffee-route", route);
  window.addEventListener("coffee-login", () => {
    guestPreview = false;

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
      else if (e.data === "login" && !$("ntOtpForm") && !brews.running())
        load(mode !== "private" || !!$("ntLogin"));
    };
  function refresh() {
    if (legacy || document.hidden || !ready) return;
    const oldAdmin = admin,
      previous = items;
    load(false).then((ok) => {
      if (
        ok &&
        mode !== "private" &&
        !modal.open &&
        mode !== "predict" && !brews.running() &&
        (oldAdmin !== admin ||
          JSON.stringify(previous) !== JSON.stringify(items))
      ) {
        const pos = scrollY;
        route();
        window.scrollTo(0, pos);
      }
    });
  }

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
