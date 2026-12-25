const beanLibrary = (() => {
  const root = document.getElementById("bean-library");
  const main = root.querySelector("main");
  const header = root.querySelector("header .wrap");
  const nav = document.querySelector("#coffee-brew-guide nav").cloneNode(true);
  nav
    .querySelector('[href="#guide/beans"]')
    .setAttribute("aria-current", "location");
  header.append(nav);
  const globalSearch = document
    .querySelector('#coffee-brew-guide form[role="search"]')
    .cloneNode(true);
  globalSearch.elements.q.placeholder = "전체 자료 검색";
  globalSearch.setAttribute("aria-label", "전체 자료");
  header.append(globalSearch);
  const link = (url, text) =>
    '<a target="_blank" rel="noopener" href="' + url + '">' + text + " ↗</a>";

  const icon = (n) =>
    '<svg class="icon" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true">' +
    {
      find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
      grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
      list: '<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
      book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>',
      bean: '<ellipse cx="12" cy="12" rx="7" ry="10" transform="rotate(38 12 12)"/><path d="M18 4C9 7 16 16 6 20"/>',
    }[n] +
    "</svg>";

  const roasts = ["라이트", "미디엄 라이트", "미디엄", "미디엄 다크", "다크"],
    kor = ["약배전", "중약배전", "중배전", "중강배전", "강배전"],
    tones = ["#c5823e", "#9b5528", "#773916", "#532a1c", "#301b17"];
  // Only these entries are published. Scores use the seller’s six boxes for acidity, nuttiness and body.
  const openCoffee = {
    country: "블렌드",
    roaster: "오픈커피로스터스",
    shops: [
      ["오픈커피로스터스 공식 스마트스토어", "https://naver.me/Fy2IhHiT"],
    ],
    sources: [
      ["로스터 공식 채널", "https://linktr.ee/opencoffee_roasters"],
    ],
  };
  const beans = [
    {
      id: "yirgacheffe-g2",
      origin: { region: "예가체프", detail: "워시드 · G2" },
      country: "에티오피아",
      en: "Ethiopia",
      roaster: "에센티아팩토리",
      title: "예가체프 G2",
      level: 0,
      scores: [4, 4, 3],
      notes: ["군고구마", "흑설탕", "캐슈넛", "홍차"],
      weight: "200g",
      intro:
        "에티오피아 예가체프에서 생산한 워시드 커피입니다. 에센티아팩토리는 군고구마와 흑설탕을 떠올리는 단맛, 캐슈넛의 고소함과 홍차처럼 길게 남는 여운을 특징으로 꼽습니다.",
      extra:
        "산미를 부드럽다고 표현합니다. ‘부드럽다’는 산미의 성격을, 4칸은 판매사가 느낀 강도를 나타냅니다.",
      facts: [
        ["공식 상품명", "에티오피아 예가체프 G2 원두 커피"],
        ["산지", "에티오피아 예가체프"],
        ["품종·생두 등급", "품종 미확인 · G2"],
        ["가공법", "워시드"],
        ["배전", "시티 · 약배전"],
        [
          "판매처 향미",
          "군고구마와 흑설탕의 단맛, 캐슈넛, 부드러운 산미와 홍차 같은 여운",
        ],
      ],
      shops: [
        [
          "에센티아팩토리 공식몰",
          "https://essentiafactory.com/product/%EC%97%90%ED%8B%B0%EC%98%A4%ED%94%BC%EC%95%84-%EC%98%88%EA%B0%80%EC%B2%B4%ED%94%84-g2-%EC%9B%90%EB%91%90-%EC%BB%A4%ED%94%BC/39/",
        ],
      ],
      sources: [
        [
          "에센티아팩토리 · 가공, 배전, 향미 표기",
          "https://essentiafactory.com/web/upload/NNEditor/20260303/b6a63a27c709bd27fad7b75e2647c983.jpg",
        ],
      ],
      color: "#183f35",
      grind: "essentia",
    },
    {
      id: "brazil-decaf",
      origin: { label: "공정", detail: "EA 디카페인" },
      country: "브라질",
      en: "Brazil",
      roaster: "에센티아팩토리",
      title: "디카페인 브라질",
      decaf: true,
      level: 2,
      scores: [2, 5, 3],
      notes: ["땅콩", "마카다미아", "다크초콜릿"],
      weight: "200g",
      intro:
        "브라질 원두에 EA 공정을 적용해 카페인을 줄인 커피입니다. 에센티아팩토리는 땅콩과 마카다미아의 고소함에 다크초콜릿 같은 쌉쌀함과 단맛이 이어진다고 소개합니다.",
      extra:
        "고소함에 가장 높은 강도를 표시했습니다. 견과류를 떠올리는 향미를 찾을 때 참고할 수 있습니다.",
      facts: [
        ["공식 상품명", "디카페인 브라질 원두 커피"],
        ["산지", "브라질 100%"],
        ["품종·생두 가공법", "미확인"],
        ["디카페인 공정", "EA(에틸아세테이트)"],
        ["배전", "풀시티 · 중배전"],
        ["판매처 향미", "땅콩, 마카다미아, 다크초콜릿"],
      ],
      shops: [
        [
          "에센티아팩토리 공식몰",
          "https://essentiafactory.com/product/%EB%94%94%EC%B9%B4%ED%8E%98%EC%9D%B8-%EB%B8%8C%EB%9D%BC%EC%A7%88-%EC%9B%90%EB%91%90-%EC%BB%A4%ED%94%BC/73/",
        ],
      ],
      sources: [
        [
          "에센티아팩토리 · 산지, 공정, 배전, 향미 표기",
          "https://essentiafactory.com/web/upload/NNEditor/20260525/74fb3c5742e84173fbe750644e008e2d.jpg",
        ],
      ],
      color: "#43282a",
      grind: "essentia",
    },
    {
      id: "pina-colada",
      origin: {
        region: "리사랄다",
        label: "지역·로트",
        detail: "산타 로사 델 카발 · 로꼬 시리즈 #015",
      },
      country: "콜롬비아",
      en: "Colombia",
      roaster: "커넥츠커피",
      title: "피나 콜라다",
      level: 1,
      notes: ["코코넛", "바나나", "허브", "피나 콜라다", "체다치즈"],
      weight: "200g",
      intro:
        "콜롬비아 리사랄다의 카투라 품종으로 만든 로꼬 시리즈 015입니다. 커넥츠커피는 피나 콜라다와 체다치즈, 열대과일과 허브를 닮은 향미에 크리미한 질감이 어우러진다고 설명합니다.",
      extra:
        "‘크리미하다’는 입안에서 느껴지는 부드러운 질감에 관한 표현입니다. 바디감의 무게나 단맛의 강도는 별도로 표기되지 않았습니다.",
      facts: [
        ["공식 상품명", "콜롬비아 로꼬 시리즈 피나 콜라다"],
        [
          "산지·로트",
          "콜롬비아 리사랄다주 산타 로사 델 카발 · 로꼬 시리즈 #015",
        ],
        ["품종", "카투라"],
        ["가공법", "카보닉 마세레이션과 락토바실러스 발효 후 워시드"],
        ["배전", "중약배전 (Medium Light)"],
        [
          "판매처 향미",
          "피나 콜라다, 체다치즈, 코코넛, 바나나, 허브와 크리미한 질감",
        ],
      ],
      shops: [
        [
          "커넥츠커피 공식몰",
          "https://www.connectscoffee.com/30/?idx=479",
        ],
        [
          "커넥츠커피 공식 네이버스토어",
          "https://mkt.shopping.naver.com/link/68354ee4814c2c37cf00b593",
        ],
      ],
      sources: [
        ["아마티보 · 로꼬 시리즈 로트 #015", "https://amativo.com/loco11-15/"],
      ],
      color: "#123639",
      grind: "connects",
      availability: "2026년 12월 16일 기준 공식몰 품절",
    },
    {
      id: "colombia-decaf",
      origin: { label: "공정", detail: "슈가케인 디카페인" },
      country: "콜롬비아",
      en: "Colombia",
      roaster: "에센티아팩토리",
      title: "디카페인 콜롬비아",
      decaf: true,
      level: 2,
      scores: [2, 3, 4],
      notes: ["캐러멜", "코코넛"],
      weight: "200g",
      intro:
        "사탕수수 발효에서 얻은 에틸아세테이트로 카페인을 줄인 콜롬비아 커피입니다. 에센티아팩토리는 캐러멜을 떠올리는 단맛과 은은하게 퍼지는 코코넛 향을 소개합니다.",
      extra:
        "산미는 같은 로스터의 디카페인 브라질과 같은 두 칸이고 바디감은 한 칸 더 높습니다.",
      facts: [
        ["공식 상품명", "디카페인 콜롬비아 원두 커피"],
        ["산지", "콜롬비아 100% · 세부 산지 미확인"],
        ["품종·생두 가공법", "미확인"],
        ["디카페인 공정", "슈가케인 · 사탕수수 발효로 얻은 에틸아세테이트(EA)"],
        ["배전", "풀시티 · 중배전"],
        ["판매처 향미", "캐러멜 같은 단맛, 은은한 코코넛의 고소함"],
      ],
      shops: [
        [
          "에센티아팩토리 공식몰",
          "https://essentiafactory.com/product/%EB%94%94%EC%B9%B4%ED%8E%98%EC%9D%B8-%EC%BD%9C%EB%A1%AC%EB%B9%84%EC%95%84-%EC%9B%90%EB%91%90-%EC%BB%A4%ED%94%BC/72/",
        ],
      ],
      sources: [
        [
          "에센티아팩토리 · 산지, 배전, 향미 표기",
          "https://essentiafactory.com/web/upload/NNEditor/20260311/671687fdec0c6d6f7b4b9f57c83daa39.jpg",
        ],
        [
          "에센티아팩토리 · 슈가케인 디카페인 공정 설명",
          "https://essentiafactory.com/web/upload/NNEditor/20260311/03f17596ead062200055ab6854445b31.jpg",
        ],
      ],
      color: "#322c42",
      grind: "essentia",
    },
    {
      ...openCoffee,
      id: "winter-breath",
      origins: {
        콜롬비아: { detail: "엘 베르헬 카투라" },
        에티오피아: { region: "예가체프", detail: "아바야" },
      },
      en: "Winter Blend",
      title: "겨울숨",
      level: 2,
      notes: ["레드체리", "딸기", "사탕", "바닐라", "초콜릿", "카카오"],
      weight: "100g",
      intro:
        "콜롬비아 엘 베르헬 카투라와 에티오피아 예가체프 아바야를 섞은 겨울 블렌드입니다. 로스터는 체리와 사탕을 떠올리는 부드러운 단맛을 강조합니다.",
      extra:
        "로스터는 레드체리와 딸기, 사탕과 바닐라, 초콜릿과 카카오를 꼽습니다. 과일의 달콤함과 초콜릿의 달콤함이 어떻게 다른지 비교해 보세요.",
      facts: [
        ["봉투 표기", "겨울숨 (Winter Season Blend)"],
        ["콜롬비아", "엘 베르헬 카투라"],
        ["에티오피아", "예가체프 아바야"],
        ["배합 비율", "로스터 카드에 표기되지 않았습니다."],
        ["배전", "미디엄 · 중배전"],
        ["추천 추출", "필터"],
        ["포장 중량", "100g 봉투 기준"],
      ],
      labelSource: "겨울숨 100g 봉투와 로스터의 겨울숨 안내 카드",
      color: "#1f394d",
    },
    {
      ...openCoffee,
      id: "christmas-gift",
      origins: {
        브라질: { detail: "MGX Florestal Topazio · 30%" },
        코스타리카: { detail: "Don Mayo El Milagro · 30%" },
        콜롬비아: { detail: "Finca Anaya Tabi · 40%" },
      },
      en: "Christmas",
      title: "선물 크리스마스 블렌드",
      level: 2,
      notes: ["시나몬", "코코넛", "초콜릿", "땅콩카라멜", "건포도", "감귤"],
      weight: "100g",
      intro:
        "시나몬과 코코넛 향을 앞세운 크리스마스 블렌드입니다. 콜롬비아 워시드 40%에 브라질 펄프드 내추럴과 코스타리카 무산소 허니를 30%씩 섞었습니다.",
      extra:
        "시나몬과 코코넛 외에도 초콜릿, 땅콩카라멜, 건포도, 감귤을 꼽습니다. 건포도처럼 진한 단맛과 감귤처럼 산뜻한 향을 나눠 찾아보세요.",
      facts: [
        ["카드 표기", "선물 (Christmas Blend)"],
        ["브라질 30%", "MGX Florestal Topazio · 펄프드 내추럴"],
        ["코스타리카 30%", "Don Mayo El Milagro · 무산소 허니"],
        ["콜롬비아 40%", "Finca Anaya Tabi · 워시드"],
        ["배전", "미디엄 · 중배전"],
        ["추천 추출", "필터"],
        ["포장 중량", "100g"],
      ],
      labelSource: "선물 100g 봉투와 로스터의 Christmas Blend 배합 카드",
      color: "#72251e",
    },
  ];
  function scene(b) {
    return (
      '<div class="art"><img alt="" loading="lazy" class="scene" width="1280" height="600" src="./assets/beans/' +
      b.id +
      '.webp"><span class="place" lang="en" style="color:' +
      b.color +
      '">' +
      b.en +
      "</span></div>"
    );
  }
  function bean(n) {
    const c = tones[n];
    return `<svg viewBox="0 0 80 80" aria-hidden="true"><g transform="rotate(27 40 40)"><ellipse cx="42" cy="43" rx="25" ry="33" fill="#382012" opacity=".13"/><path d="M38 6C3 8 4 76 40 73C75 71 75 3 38 6" fill="${c}"/><path d="M38 7C23 23 52 42 36 73Q64 73 66 39Q65 4 38 7" fill="#210e06" opacity=".2"/><path d="M40 6Q30 14 39 34T37 73Q51 65 44 41T40 6" fill="#2b1309"/><path d="M40 7C26 23 55 47 37 72" stroke="#f3c986" stroke-width="2" fill="none"/><path d="M20 42Q15 21 32 13Q24 24 20 42M50 17Q65 30 58 43Q58 26 50 17" fill="#fff6d8" opacity=".38"/><path d="M23 50l3 5m5 -28 1 4m20 16 2 6m-5 5 -2 6m7 -30 2 5" stroke="#fff3c1" opacity=".35" stroke-linecap="round" stroke-width="2"/></g></svg>`;
  }
  function roast(n, scale = false) {
    return (
      '<div class="roast">' +
      roasts
        .map(
          (name, j) =>
            `<div class="grade ${n === j ? "current" : ""}" style="--tone:${tones[j]}">${bean(j)}<i></i>${name.replace(" ", "<wbr> ")}${n === j || scale ? "<strong>" + (j * 20 + 1) + "–" + (j + 1) * 20 + "</strong>" : ""}</div>`,
        )
        .join("") +
      "</div>"
    );
  }
  const dotColors = {
    레드체리: "#b32f39",
    딸기: "#e96965",
    사탕: "#edaa42",
    바닐라: "#d8ba81",
    초콜릿: "#77432b",
    카카오: "#593930",
    시나몬: "#b3512d",
    땅콩카라멜: "#bd7224",
    건포도: "#734764",
    감귤: "#ea8b27",
    군고구마: "#d49133",
    흑설탕: "#894b26",
    캐슈넛: "#d7aa59",
    땅콩: "#b37942",
    마카다미아: "#ddbc78",
    다크초콜릿: "#462c22",
    코코넛: "#96a15b",
    바나나: "#f0bd27",
    허브: "#368061",
    캐러멜: "#bc671e",
    홍차: "#bd5224",
    "피나 콜라다": "#e19b41",
    체다치즈: "#d68d2e",
  };
  function tags(b, all = false) {
    return (
      '<div class="tags">' +
      (b.notes.length
        ? b.notes
            .slice(0, all ? 10 : 3)
            .map(
              (v) =>
                '<span class="tag"><i style="--dot:' +
                dotColors[v] +
                '"></i>' +
                v +
                "</span>",
            )
            .join("")
        : "판매처 향미 미확인") +
      "</div>"
    );
  }
  function mini(b) {
    return (
      '<div class="roastmini" aria-label="배전">' +
      tones
        .map(
          (t, n) =>
            n <= b.level ? '<i class="filled" style="--tone:' + t + '"></i>' : "<i></i>",
        )
        .join("") +
      "<span>" +
      (roasts[b.level] || "배전 미확인") +
      "</span></div>"
    );
  }
  const norm = (v) =>
    v
      .normalize("NFKC")
      .toLowerCase()
      .replace(/미듐/g, "미디엄")
      .replace(/\s/g, "");
  function searchable(b) {
    return [
      b.title,
      b.roaster,
      b.country,
      ...Object.keys(b.origins || {}),
      b.en,
      ...b.notes,
      b.intro,
      b.extra,
      ...b.facts.flat(),
      roasts[b.level],
      kor[b.level],
      ...b.shops.map((x) => x[0]),
      b.grind ? "분쇄 가이드 홀빈 핸드드립 더치 모카포트 에스프레소" : "",
      b.grind === "connects" ? "프렌치 프레스" : "",
      b.scores ? "산미 고소함 바디감" : "",
    ].join(" ");
  }
  const store = {
    q: "",
    country: "",
    roast: "",
    decaf: false,
    mode: "grid",
    sort: "index",
    limit: 12,
  };
  function mast(guide) {
    return `<div class="mast row"><div><span class="kicker">BEAN LIBRARY</span><h1>원두 도감</h1></div><div class="switch"><a class="${guide ? "" : "on"}" href="#guide/beans">${icon("bean")}원두 찾기</a><a class="${guide ? "on" : ""}" href="#guide/beans/basics">${icon("book")}원두 상식</a></div></div>`;
  }
  function catalogue() {
    main.innerHTML =
      mast(false) +
      `<div class="tools"><label class="field">${icon("find")}<input id="q" placeholder="이름, 산지, 로스터, 향미로 검색" type="search" aria-label="원두 검색"></label>
<select id="country" aria-label="산지"><option value="">산지 전체</option>${[...new Set(beans.flatMap((b) => [b.country, ...Object.keys(b.origins || {})]))].map((c) => "<option>" + c + "</option>").join("")}</select>
<select id="roast" aria-label="배전"><option value="">배전 전체</option>${roasts.map((r, j) => '<option value="' + j + '">' + r + "</option>").join("")}</select><button class="chip" id="decaf">디카페인</button></div>
<div class="bar row"><div><span id="total" aria-live="polite"></span><button id="reset">초기화</button></div><div class="pair"><select id="sort" aria-label="정렬"><option value="index">기본순</option><option value="name">이름순</option><option value="low">낮은 산미순</option><option value="body">높은 바디순</option></select>
<button id="grid" aria-label="카드 보기">${icon("grid")}</button><button id="list" aria-label="목록 보기">${icon("list")}</button></div></div><div id="results"></div><div id="more"></div>`;
    const $ = (s) => main.querySelector("#" + s);
    const reset = () => {
      Object.assign(store, {
        q: "",
        country: "",
        roast: "",
        decaf: false,
        limit: 12,
      });
      catalogue();
      $("q").focus();
    };
    function show() {
      const found = beans.filter((b) => {
        const words = searchable(b);
        return (
          (store.country === "" || b.country === store.country ||
            b.origins?.[store.country]) &&
          (store.roast === "" || b.level === +store.roast) &&
          (!store.decaf || b.decaf) &&
          store.q
            .trim()
            .split(/\s+/)
            .every((q) => norm(words).includes(norm(q)))
        );
      });
      if (store.sort === "name")
        found.sort((a, b) => a.title.localeCompare(b.title, "ko"));
      if (store.sort === "low")
        found.sort((a, b) => (a.scores?.[0] ?? 9) - (b.scores?.[0] ?? 9));
      if (store.sort === "body")
        found.sort((a, b) => (b.scores?.[2] ?? 0) - (a.scores?.[2] ?? 0));
      $("total").innerHTML = "원두 <b>" + found.length + "</b>종";
      $("reset").hidden = !(
        store.country ||
        store.roast ||
        store.decaf ||
        store.q
      );
      for (const key of ["grid", "list", "decaf"])
        $(key).setAttribute(
          "aria-pressed",
          key === "decaf" ? store.decaf : store.mode === key,
        );
      $("results").className = found.length ? store.mode : "";
      $("results").innerHTML =
        found
          .slice(0, store.limit)
          .map(
            (b) =>
              `<a class="tile" href="#bean/${b.id}">${scene(b)}<div class="copy"><div class="roaster">${b.roaster} · ${b.country}</div><div class="row"><h2>${b.title}</h2><span class="arrow">→</span></div>${tags(b)}<div class="meta row">${mini(b)}<span>${b.weight}</span></div></div></a>`,
          )
          .join("") ||
        '<div class="empty"><h2>조건에 맞는 원두가 없어요</h2><p>검색어를 줄이거나 필터를 해제해 보세요.</p><button class="action" id="clear">전체 원두 보기</button></div>';
      if ($("clear")) $("clear").onclick = reset;
      $("more").innerHTML =
        found.length > store.limit
          ? '<button class="action" style="display:block;margin:24px auto" id="expand">더 보기</button>'
          : "";
      if ($("expand"))
        $("expand").onclick = () => {
          store.limit += 12;
          show();
        };
    }
    for (const k of ["q", "roast", "country", "sort"]) {
      $(k).value = store[k];
      $(k).oninput = (e) => {
        store[k] = e.target.value;
        store.limit = 12;
        show();
      };
    }
    for (const k of ["grid", "list", "decaf"])
      $(k).onclick = () => {
        if (k === "decaf") store.decaf = !store.decaf;
        else store.mode = k;
        show();
      };
    $("reset").onclick = reset;
    show();
    main.insertAdjacentHTML(
      "beforeend",
      '<div class="brew row"><div><h2>원두 봉투 읽는 법</h2><p>산지부터 향미까지, 봉투 한 장에서 네 가지 단서를 찾아보세요.</p></div><a class="action" href="#guide/beans/basics">원두 상식 읽기 →</a></div><p style="margin-top:20px" class="small">산미·바디감 수치가 없는 원두는 해당 정렬에서 마지막에 표시됩니다.</p>',
    );
  }

  function grounds(n) {
    return (
      '<img alt="" loading="lazy" width="360" height="252" src="./assets/beans/grind-' +
      n +
      '.webp">'
    );
  }
  const section = (name, ko, sub = "") =>
    '<div class="sectiontop"><div><span class="kicker">' +
    name +
    "</span><h2>" +
    ko +
    '</h2></div><span class="small">' +
    sub +
    "</span></div>";
  const facts = (rows) =>
    '<dl class="facts">' +
    rows
      .map(([k, v]) => "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>")
      .join("") +
    "</dl>";
  function metrics(b) {
    if (!b.scores)
      return (
        "<p>" +
        b.extra +
        '</p><p class="small" style="margin-top:16px">판매처가 강도를 공개한 항목만 숫자로 표시합니다.</p>'
      );
    return (
      b.scores
        .map((n, j) => {
          const v = Math.round((n / 6) * 100);
          return `<div class="metric"><span>${["산미", "고소함", "바디감"][j]}</span><div class="track" style="--tone:${["var(--acidity)", "var(--nutty)", "var(--body)"][j]};--fill:${v}%"></div><b aria-label="환산 ${v}, 판매처 표기 ${n}칸 (전체 6칸)">${v}<small>${n}/6</small></b></div>`;
        })
        .join("") +
      "<details><summary>100 눈금과 판매처 표기 읽는 법</summary><p>오른쪽 분수는 판매처가 채운 칸 수입니다. 이를 전체 칸 수로 나눈 뒤 100을 곱하고 반올림했습니다. 1–20, 21–40, 41–60, 61–80, 81–100의 다섯 구간으로 읽습니다. 품질 점수와는 별개이며 로스터마다 강도 기준이 다를 수 있습니다.</p><p>" +
      b.extra +
      "</p></details>"
    );
  }
  function grind(b) {
    if (!b.grind) return "";
    const connects = b.grind === "connects",
      labels = [
        "홀빈",
        "프렌치 프레스",
        "핸드드립",
        "더치",
        "모카포트",
        "에스프레소",
      ],
      ids = connects ? [0, 1, 2, 3, 4, 5] : [0, 2, 3, 4, 5];
    return `<section class="sheet">${section("GRIND GUIDE", connects ? "분쇄 가이드" : "주문할 때 고르는 분쇄 옵션", b.roaster + " · " + (connects ? "공통 분쇄 안내" : "공식몰 200g 기준"))}
<p>${connects ? "직접 갈 때는 홀빈을, 갈아서 주문할 때는 사용할 기구에 맞는 옵션을 고릅니다. 커넥츠커피는 중간 분쇄를 800–1,000 μm, 고운 분쇄를 300–500 μm로 안내합니다." : "집에 그라인더가 있으면 홀빈을 고릅니다. 핸드드립용으로 미리 갈아 받으려면 ‘핸드드립 분쇄’를 선택합니다."}</p>
<div class="grinds" style="--count:${ids.length}">${ids.map((n) => '<div class="grind">' + grounds(n) + "<span>" + labels[n] + "</span>" + (connects && [0, 2, 5].includes(n) ? '<div class="small">' + { 0: "분쇄 안 함", 2: "브루잉", 5: "가정용" }[n] + "</div>" : "") + "</div>").join("")}</div>
<div class="row" style="flex-wrap:wrap"><small>입자 차이를 설명하는 개념도입니다. ${connects ? "1,000 μm는 1 mm입니다." : "판매처에서 기구별 입자 크기는 확인되지 않았습니다."}</small>${link(connects ? "https://cdn-optimized.imweb.me/upload/S201903135c88f4c37d5b3/a44121d2606ad.jpeg?w=1920" : b.shops[0][1], "판매처 안내")}</div></section>`;
  }
  function detail(b) {
    const title =
      b.labelSource
        ? "로스터 컵노트"
        : b.grind === "connects"
          ? "향미와 질감"
          : "맛과 바디감";
    const choices = b.shops
      .map(
        ([k, url], j) =>
          '<div class="shop">' +
          link(url, k) +
          "<span>" +
          (j === 0 && !b.labelSource ? b.weight : "스토어 홈 · 상품 재고 미확인") +
          "</span></div>",
      )
      .join("");
    const roastName = b.facts.find((x) => x[0] === "배전")?.[1];
    main.innerHTML = `<a class="back" href="#guide/beans">← 원두 목록</a><article><div class="hero">${scene(b)}<div><span class="roaster">${b.roaster} · ${b.country}</span><h1>${b.title}</h1>${b.notes.length ? tags(b, true) : ""}<p>${b.intro}</p></div></div>
<div class="split"><section class="panel">${section("ROAST LEVEL", "배전도", roastName || "미확인")}${roast(b.level)}
<p class="small">${b.level < 0 ? "배전을 확인할 수 없어 다섯 단계 중 어느 곳에도 표시하지 않았습니다." : "판매처가 표시한 " + kor[b.level] + "에 해당하는 구간입니다. 숫자는 까망커피의 비교용 눈금입니다."} <a href="#guide/beans/basics">배전 읽는 법 →</a></p></section>
<section class="panel">${section("CUP PROFILE", title, b.scores ? "100 눈금 · 판매처 표기" : "")}${metrics(b)}</section></div>
${recipeLibrary.related("#bean/" + b.id)}
<div class="split sheet"><section>${section("ORIGIN & PROCESS", "원두 정보")}${facts(b.facts.filter((x) => !["배전", "판매처 향미", "배전 · 판매처 향미"].includes(x[0])))}</section>
<section>${section("WHERE TO BUY", "구매처")}${choices}${b.availability ? `<small>${b.availability}</small>` : ""}
<details><summary>정보 출처</summary><div class="links">${
      (b.labelSource || "") +
      b.sources
        .concat(b.labelSource ? [] : [b.shops[0]])
        .map(([k, url]) => link(url, k))
        .join("")
    }</div></details></section></div>
${grind(b)}
</article>`;
  }
  function pack() {
    return `<svg viewBox="0 0 350 380" role="img" aria-label="예시 원두 봉투. 에티오피아 예가체프, 워시드, 라이트, 레몬과 재스민"><defs><linearGradient id="paper"><stop stop-color="#ccbda4"/><stop offset=".08" stop-color="#fff9ec"/><stop offset=".8" stop-color="#fffdf3"/><stop offset="1" stop-color="#d6ccb7"/></linearGradient></defs>
<ellipse cx="180" cy="354" rx="142" ry="16" fill="#4e3c20" opacity=".14"/>
<path d="M53 22H298L293 102L314 345Q172 368 36 345L56 105Z" fill="url(#paper)"/>
<path d="M55 35H297M55 40H297M56 60H295M56 64H295M40 337Q178 359 311 337" fill="none" stroke="#cfbfa7" stroke-width="2"/>
<rect x="65" y="84" width="220" height="237" rx="3" fill="#214f40"/>
<path d="M74 93H276V312H74Z" fill="none" stroke="#ebce8a"/>
<g text-anchor="middle" font-family="Georgia,serif" fill="#f3ce8d"><text x="175" y="117" font-size="11" letter-spacing="2">KKAMANG COFFEE</text>
<circle cx="175" cy="145" r="14"/><path d="M100 164L149 136L179 159L214 132L250 164" fill="#78937b"/><path d="M100 164L156 149L179 158L213 144L250 164" fill="#d2b577"/>
<text x="175" y="194" fill="#fffbec" font-size="26" font-weight="bold">Ethiopia</text><text x="175" y="211" font-style="italic" fill="#fffbec" font-size="15">Yirgacheffe</text>
<path d="M92 224H260" stroke="#aa996a"/><text x="175" y="240" font-size="14">Washed</text><text x="175" y="268" font-size="14">Light Roast</text><text x="175" y="296" font-size="15" fill="#fffbec" font-style="italic">Lemon · Jasmine</text></g>
${[194, 235, 263, 291].map((y, j) => '<circle cx="83" cy="' + y + '" r="11" fill="#f8e6b6"/><text font-size="13" font-family="Georgia" fill="#572b1f" text-anchor="middle" x="83" y="' + (y + 4) + '">' + (j + 1) + "</text>").join("")}</svg>`;
  }
  const lessons = [
    [
      "산지",
      "Ethiopia · Yirgacheffe",
      "앞은 나라, 뒤는 그 안의 지역입니다. 싱글 오리진은 한 산지에서 온 커피를 뜻하며, 그 범위는 농장이나 지역 등으로 달라집니다. 블렌드는 여러 원두를 섞은 커피입니다.",
    ],
    [
      "가공법",
      "Washed",
      "워시드는 과육과 점액질을 제거한 뒤 말립니다. 내추럴은 열매째 말리고, 허니는 점액질을 일부 남겨 말립니다. 허니라는 말은 꿀을 넣었다는 뜻이 아닙니다.",
    ],
    [
      "배전",
      "Light Roast",
      "커피를 얼마나 볶았는지 나타냅니다. 라이트는 약배전, 미디엄은 중배전, 다크는 강배전입니다. 로스터마다 기준이 달라 같은 미디엄이라도 향미 표현까지 함께 살펴보세요.",
    ],
    [
      "향미",
      "Lemon · Jasmine",
      "로스터가 맛보고 떠올린 향과 맛입니다. 이 봉투에서는 레몬의 산뜻함과 재스민의 꽃향을 가리킵니다. 실제 첨가 여부는 원재료와 가향 표시에서 확인합니다.",
    ],
  ];
  const topics = [
    {
      id: "grades",
      title: "G2와 AA, 어느 쪽이 더 좋을까요?",
      summary: "커피 종류와 나라별 생두 등급",
      intro: "나라마다 등급 기준이 달라 두 표기만으로는 맛의 우열을 가리기 어렵습니다. 예가체프 G2에서 G2는 에티오피아의 등급이고, 케냐 AA는 주로 알의 크기를 알려 줍니다.",
      rows: [
        ["에티오피아", "<strong>G1 · G2</strong> 생두의 결점 등 외관 평가와 커피를 내려 맛보는 평가를 함께 반영합니다."],
        ["케냐", "<strong>AA · AB</strong> 체로 크기를 나눕니다. 대체로 AA가 AB보다 큽니다."],
        ["콜롬비아", "<strong>Excelso · Supremo</strong> 수출 규격인 엑셀소 안에서 수프리모는 큰 알을 선별한 표기입니다."],
        ["과테말라", "<strong>SHB · HB</strong> 재배 고도를 기준으로 구분하며 SHB가 더 높은 곳에서 자랍니다."],
      ],
      note: "아라비카와 로부스타는 커피나무의 종류입니다. 아라비카에서는 다양한 과일 향과 꽃향을, 로부스타가 섞인 블렌드에서는 묵직함과 쌉쌀함을 살펴보세요. 좋아하는 맛을 고를 때는 등급 옆의 배전과 향미도 함께 읽어 보세요.",
      examples: [["bean/yirgacheffe-g2", "예가체프 G2의 향미 보기"]],
      sources: [
        ["https://www.aboutcoffee.org/beans/varieties/", "미국커피협회 · 커피의 종류"],
        ["https://balzacbrothers.com/pages/coffee-grades", "Balzac Brothers · 나라별 등급"],
      ],
    },
    {
      id: "processing",
      title: "과일 향이 나면 과일을 넣었을까요?",
      summary: "무산소 발효, 코퍼먼트와 가향, 실버스킨",
      intro: "‘복숭아’가 향미 칸에 있다면 복숭아를 떠올리는 맛과 향을 뜻합니다. 실제로 무엇을 넣었는지 궁금하다면 원재료와 가공 설명에서 재료와 넣은 시점을 찾아보세요.",
      rows: [
        ["무산소 발효", "산소가 제한된 환경에서 발효합니다. ‘무산소 허니’처럼 발효 환경과 점액질을 남겨 말리는 방식을 함께 적기도 합니다."],
        ["코퍼먼트", "발효할 때 과일이나 과즙 같은 재료를 커피와 함께 쓰는 경우입니다. 어떤 재료를 썼는지 생산자의 설명을 확인하세요."],
        ["플레이버드", "향을 더한 가향 커피입니다. 볶은 뒤 향을 입히는 방식 등이 있고, 판매처마다 용어의 범위가 다를 수 있습니다."],
        ["써멀 쇼크", "뜨거운 물과 찬물을 차례로 쓰는 등 온도를 급격히 바꾸는 처리입니다. 발효법과 함께 표기할 수 있습니다."],
      ],
      note: "원두 가운데 홈에 밝은 막이 보이나요? 씨앗을 감싸던 얇은 실버스킨이 남은 모습일 수 있습니다. 볶을 때 떨어져 나온 가벼운 조각은 체프라고 부릅니다.",
      examples: [["bean/christmas-gift", "선물 블렌드의 무산소 허니 보기"], ["bean/pina-colada", "피나 콜라다의 가공법과 향미 보기"]],
      sources: [
        ["https://perfectdailygrind.com/2024/10/why-infused-co-fermented-coffees-are-different/", "Perfect Daily Grind · 발효와 가향"],
        ["https://www.roeststaette.com/en/thermal-shock-process/", "Röststätte · 써멀 쇼크"],
        ["https://perfectdailygrind.com/2019/02/what-is-a-coffee-bean-the-anatomy-of-the-coffee-cherry/", "Perfect Daily Grind · 실버스킨과 체프"],
      ],
    },
    {
      id: "decaf",
      title: "디카페인에도 워시드가 적히는 이유는?",
      summary: "EA·슈가케인, 마운틴 워터와 CO₂ 공정",
      intro: "워시드와 디카페인은 서로 다른 단계를 설명합니다. ‘워시드’는 커피 열매에서 과육과 점액질을 제거해 말리는 방식입니다. 이후 생두를 볶기 전에 카페인을 줄이는 공정을 거칩니다.",
      rows: [
        ["EA", "에틸아세테이트로 카페인을 빼냅니다. 슈가케인은 사탕수수에서 얻은 EA를 쓴다는 표시입니다. EA라고만 적혀 있으면 원료까지 알기는 어렵습니다."],
        ["마운틴 워터", "물에 녹아 나온 카페인을 탄소 필터로 걸러내는 방식입니다."],
        ["CO₂", "높은 압력에서 이산화탄소에 카페인을 녹여 생두에서 분리합니다."],
      ],
      note: "디카페인 원두는 가공의 영향으로 같은 배전에서도 겉이 더 짙어 보일 수 있습니다. 추출 온도를 고를 때는 봉투에 적힌 배전을 먼저 확인하세요.",
      examples: [["bean/brazil-decaf", "브라질의 EA 표기 보기"], ["bean/colombia-decaf", "콜롬비아의 슈가케인 표기 보기"]],
      sources: [
        ["https://perfectdailygrind.com/2022/11/how-is-decaf-coffee-made/", "Perfect Daily Grind · 디카페인 공정"],
        ["https://www.swisswater.com/blogs/sw/optimizing-the-roast-of-decaffeinated-coffee", "Swiss Water · 디카페인과 원두 색"],
      ],
    },
    {
      id: "storage",
      title: "언제부터 마시고 어떻게 보관할까요?",
      summary: "디게싱과 원두 보관, 소분 냉동",
      intro: "볶은 원두에서 이산화탄소가 빠져나가는 과정을 디게싱이라고 합니다. 봉투에 권장 음용 시기가 있다면 그때부터 맛보세요. 날짜를 달리해 보면 내 입맛에 맞는 시점을 찾기 쉽습니다.",
      rows: [
        ["날짜별 비교", "예를 들어 로스팅 후 5일째 첫 잔을 내리고 7일, 10일째 같은 양과 분쇄도, 물 온도로 내려 보세요. 향과 단맛, 식은 뒤의 여운을 비교합니다."],
        ["뜸들이기", "첫 물을 부을 때 가스가 빠져나오며 가루가 부풉니다. 배전과 분쇄도에 따라서도 달라지므로 뜸이 작으면 로스팅 날짜와 한 잔의 향도 함께 살펴보세요."],
        ["실온 보관", "햇빛과 열, 습기를 피해 서늘한 실온에 밀폐해 둡니다. 홀빈은 마실 만큼만 꺼내 추출 직전에 갈아 주세요."],
        ["냉동 보관", "한 잔씩 나눠 공기가 들어가지 않게 밀봉하고 날짜를 써서 냉동하세요. 큰 봉투를 매번 열면 남은 원두에 습기가 맺힐 수 있어요."],
      ],
      note: "한 봉투에 100g이 있고 한 번에 20g씩 쓴다면, 이번 주에 마실 두 잔 분량 40g을 남기고 나머지 60g은 20g씩 세 봉으로 나눌 수 있습니다.",
      examples: [["guide/technique", "뜸들이는 순서 보기"], ["my-recipes", "날짜별 컵노트 보기"]],
      sources: [
        ["https://sca.coffee/sca-news/coffee-decoded-9-fresh-coffee", "스페셜티커피협회 · 디게싱과 신선도"],
        ["https://www.aboutcoffee.org/beans/storage-and-shelf-life/", "미국커피협회 · 보관 방법"],
      ],
    },
  ];
  function topicRow({ id, title, summary, intro, rows, note, examples, sources }, i) {
    return `<details data-topic="${id}"><summary><em>0${i + 1}</em><strong>${title}<small>${summary}</small></strong></summary>
<div class="topic-body"><p>${intro}</p>${facts(rows)}<p>${note}</p>
<div class="links">${examples.map(([route, label]) => `<a href="#${route}">${label} →</a>`).join("")}</div>
<div class="links small">참고 자료 ${sources.map(([url, label]) => link(url, label)).join("")}</div></div></details>`;
  }
  function school() {
    return (
      mast(true) +
      `<article><div class="school"><div class="bag">${pack()}<small>표기를 설명하기 위한 예시 봉투</small></div>
<div class="lesson"><span class="kicker">READ THE LABEL</span><h2>원두 봉투 읽는 법</h2>
${lessons.map(([name, en, desc], i) => `<details ${i === 0 ? "open" : ""}><summary><em>0${i + 1}</em>${name}<span>${en}</span></summary><p>${desc}</p></details>`).join("")}</div></div>
${section("TASTING NOTES", "산미와 향미는 어떻게 다를까요?")}
<p>홍차 향이 나는 커피도 산미가 부드러울 수 있습니다. 향미는 마실 때 함께 느끼는 맛과 향을 아우르고, 산미는 그중 신맛의 강도와 성격을 설명합니다.</p>
<div class="guidegrid">${[
        [
          "맛",
          "산미 · 단맛 · 쓴맛",
          "레몬을 베어 물 때의 신맛, 설탕물의 단맛, 카카오의 쌉쌀함처럼 입에서 느끼는 맛을 살핍니다.",
        ],
        [
          "입안의 감촉",
          "바디감 · 질감",
          "물처럼 가벼운지 우유처럼 묵직한지가 바디감입니다. 크림처럼 매끈한지, 혀가 마르는 느낌인지는 질감으로 적습니다.",
        ],
        [
          "향과 여운",
          "향미 노트 · 뒷맛",
          "코코넛, 캐슈넛, 홍차처럼 떠오르는 대상을 말로 적습니다. 삼킨 뒤에도 어떤 느낌이 얼마나 남는지는 여운으로 설명합니다.",
        ],
      ]
        .map(
          ([k, t, p]) =>
            '<div class="panel"><span class="kicker">' +
            k +
            "</span><h3>" +
            t +
            "</h3><p>" +
            p +
            "</p></div>",
        )
        .join("")}</div>
<section class="sheet">${section("ROAST SPECTRUM", "배전도 한눈에 보기", "까망커피의 5구간 표시 예시")}${roast(-1, true)}
<p>왼쪽은 밝게, 오른쪽은 짙게 볶은 원두입니다. 밝은 쪽은 산뜻한 산미가, 짙은 쪽은 볶은 향과 쌉쌀함이 두드러지는 경향이 있습니다.</p>
<details><summary>왜 모든 원두에 숫자가 없나요?</summary><p>다섯 구간에 각각 20개 눈금을 배정한 비교용 표시입니다. 판매처가 ‘미디엄’만 공개하면 41–60 구간에 해당한다는 것까지만 표시합니다. 별도로 측정한 색도 수치는 측정 기준과 함께 원래 값으로 적습니다.</p></details>
<details><summary>원두에 번들거리는 기름도 맛일까요?</summary><p>기름이 표면에 드러난 모습은 오일링이라고 부릅니다. 진하게 볶은 원두에서 흔히 볼 수 있습니다. 사진이나 판매사 설명으로 확인되면 외관에 적고, 커피를 마실 때 입안에 남는 기름진 촉감은 질감에 적습니다.</p></details></section>
<section class="sheet bean-questions">${section("BEAN QUESTIONS", "원두를 고를 때부터 보관할 때까지")}
<div class="panel lesson bean-topics">${topics.map(topicRow).join("")}</div></section>
<section class="sheet">${section("FIND YOUR COFFEE", "좋아하는 맛으로 찾아보기")}
<div class="guidegrid">${[
        [
          "견과류와 초콜릿",
          "땅콩이나 마카다미아, 다크초콜릿을 떠올리는 원두입니다.",
          "brazil-decaf",
        ],
        [
          "달콤한 향과 홍차",
          "흑설탕, 군고구마의 단맛과 홍차의 여운이 함께 적힌 원두입니다.",
          "yirgacheffe-g2",
        ],
        [
          "열대과일과 허브",
          "바나나와 코코넛, 허브처럼 향이 다채로운 원두입니다.",
          "pina-colada",
        ],
      ]
        .map(
          ([t, p, id]) =>
            '<div class="panel"><h3>' +
            t +
            "</h3><p>" +
            p +
            '</p><a href="#bean/' +
            id +
            '">' +
            beans.find((b) => b.id === id).title +
            " 읽기 →</a></div>",
        )
        .join("")}</div></section>
<section class="sheet">${section("REFERENCES", "참고 자료")}<div class="links">${[
        [
          "https://korea.sca.coffee/s/SCA-103_CVA-KrSecured.pdf",
          "SCA 묘사 평가 103-2024, 6–7쪽",
        ],
        [
          "https://worldcoffeeresearch.org/resources/sensory-lexicon",
          "WCR 감각 어휘집",
        ],
        ["https://www.aboutcoffee.org/beans/roasts/", "미국커피협회 배전 안내"],
        [
          "https://troubadourcoffeeroasters.com/blogs/coffee-with-tony/washed-honey-natural-coffee-visual-guide",
          "가공법 비교",
        ],
        [
          "https://musecoffeesolutions.com/products/filter-ethiopia-yirgacheffe-washed-process-light",
          "예가체프 라벨 예시",
        ],
      ]
        .map(([url, t]) => link(url, t))
        .join("")}</div></section></article>`
    );
  }

  const basics = document.createElement("template");
  basics.innerHTML = school();
  const searchEntries = beans.map((b) => ({
    href: "#bean/" + b.id,
    title: b.roaster + " " + (b.labelSource ? b.title : b.facts[0][1]),
    summary: b.intro,
    keywords: searchable(b),
  }));
  searchEntries.push({
    href: "#guide/beans",
    title: "원두 도감",
    summary: "원두를 산지, 배전도, 향미로 검색하고 구매처를 확인하세요.",
  });
  searchEntries.push({
    href: "#guide/beans/basics",
    title: "원두 상식",
    summary: "원두 봉투 읽는 법과 산미, 향미, 바디감, 배전도 안내",
    keywords: Array.from(
      basics.content.querySelectorAll("article > :not(.bean-questions)"),
      (el) => el.textContent,
    ).join(" "),
  });
  for (const { id, title, summary } of topics) {
    searchEntries.push({
      href: "#guide/beans/basics/" + id,
      title,
      summary: "원두 상식 · " + summary,
      keywords: basics.content.querySelector(`[data-topic="${id}"]`).textContent,
    });
  }
  let lastScroll = 0;
  main.addEventListener("click", (event) => {
    if (event.target.closest(".tile")) lastScroll = window.scrollY;
  });
  function open(route, moveFocus) {
    const bean = beans.find((b) => route === "bean/" + b.id);
    const listing = route === "guide/beans";
    const topic = topics.find(({ id }) => route === "guide/beans/basics/" + id);
    const guide = route === "guide/beans/basics" || Boolean(topic);
    root.hidden = !(bean || listing || guide);
    if (root.hidden) {
      lastScroll = 0;
      return false;
    }
    if (bean) detail(bean);
    else if (guide) main.replaceChildren(basics.content.cloneNode(true));
    else catalogue();
    if (topic) {
      const row = main.querySelector(`[data-topic="${topic.id}"]`);
      row.open = true;
      document.title = topic.title + " · 까망커피";
      if (moveFocus) row.querySelector("summary").focus({ preventScroll: true });
      requestAnimationFrame(() => {
        if (row.isConnected) window.scrollTo(0, window.scrollY + row.getBoundingClientRect().top - 18);
      });
      return true;
    }
    const heading = main.querySelector("h1");
    document.title =
      (guide ? "원두 상식" : heading.textContent) + " · 까망커피";
    if (moveFocus) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo(0, listing ? lastScroll : 0);
    }
    return true;
  }
  const profiles = new Map(
    beans.map(({ id, title, level, roaster, notes, country, origin, origins }) => [
      id,
      {
        id, title, roast: kor[level], roaster, notes,
        origins: origins || { [country]: origin || {} },
      },
    ]),
  );
  return { open, searchEntries, globalSearch, profiles, originals: beans };
})();
