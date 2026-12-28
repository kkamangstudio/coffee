const journal = (() => {
  // Published entries, newest first. Keep proposed settings out of the measured fields.
  const entries = [
    {
      id: "hafa-adai-20",
      date: "2026-12-28",
      kind: "추출 기록",
      title: "하파데이 블렌드 20g",
      origin: "괌 아티잔 커피 · Guam Artisan Coffee · Hafa Adai Blend",
      summary: "자몽 같은 산미와 물을 더한 뒤 살짝 느껴진 견과류 향미",
      gear: ["neo", "mill"],
      tag: "네오 01",
      sketch: "neo",
      color: 1,
      memo:
        "원두에서는 달달한 향과 견과류 같은 고소한 향이 났다. 커피를 내려 마셔 보니 자몽 같은 시트러스가 느껴졌다. 코코아와 구운 아몬드는 느끼지 못했다. 같은 잔에 물을 넉넉히 더하니 자몽 같은 산미가 약해지고 견과류 느낌이 살짝 났다. 전체적으로는 플랫하고 밋밋했다. 비터함이 느껴졌고 입안이 건조해졌다.",
      setup:
        "괌 아티잔 커피의 하파데이 드립백에는 코코아·아몬드·감귤류가 적혀 있다. 아래는 함께 받은 홀빈을 하리오 V60 네오 01과 01 종이필터로 내리는 기준 레시피다. 어시스트는 쓰지 않는다.",
      stats: [
        ["원두", "20g"],
        ["HG10a", "72클릭"],
        ["물 온도", "91°C"],
        ["총 주입", "300g"],
        ["목표 시간", "2:50~3:10"],
      ],
      flowUnit: "g",
      flow: [
        ["0:00", "원두 전체를 적시고 시작 후 30초까지 뜸을 들인다.", 40, 40],
        ["0:30", "가운데에서 바깥쪽으로 천천히 원을 그린다.", 90, 130],
        ["1:05", "커피층 전체에 고르게 붓는다. 물이 차오르면 잠시 기다린다.", 90, 220],
        ["1:40", "가운데에 작은 원을 그리며 붓고 물이 빠질 때까지 기다린다.", 80, 300],
      ],
      output: "기준 레시피의 300g은 드리퍼에 부을 물의 양이다. 첫 시음 후 잔에 더한 물은 포함하지 않는다.",
      missing: "실제 종료 시각과 단계별 주입 시간, 추출한 커피의 무게와 가수량은 확인하지 못했다.",
      forecastNote: "배전도는 중배전으로 가정했어요. 목표 시간은 2분 50초~3분 10초의 중간값인 3분으로 잡고, 각 단계에서 물을 붓는 데 걸린 시간은 비워 뒀어요.",
      forecast: {
        dose: "20", water: "300", temp: "91", dilution: "0", target: "3:00",
        dripper: "Neo", filter: "cone", method: "drip", end: "full",
        grind: "click", grinder: "HG10a", grindValue: "72", roast: "중",
      },
      tip:
        "가수 전 레시피 예상 맛 · v7.15 기준으로 약 260g, 농도 1.506%, 추출수율 19.59%로 예상했다. 네오는 V60으로 계산했다. 각 단계에서 붓는 데 걸린 시간을 몰라 주입표에서는 총량과 횟수만 반영했다. 중배전으로 가정하면 평가자가 산미를 고를 예상 비율은 46%, 걸쭉함은 11%다. 농도가 계산 범위 상한인 1.50%를 넘어 맛 강도는 매기지 않았다. 자몽은 실제로 느낀 향미다.",
    },
    {
      id: "pina-switch",
      date: "2026-12-26",
      kind: "추출 기록",
      bean: "pina-colada",
      title: "피나 콜라다",
      origin: "커넥츠커피 · 콜롬비아 로꼬 시리즈 015",
      summary: "스위치로 1분 침지 뜸 · 얼음을 넣어도 남은 체다향",
      gear: ["switch", "mill"],
      tag: "70클릭",
      sketch: "switch",
      color: 0,
      memo:
        "첫 모금엔 산미가 뚜렷했고 체다향이 났다. 혀에 날카롭게 닿는 맛이 있었고 바디감은 살짝 아쉬웠다. 커피가 식으니 산미가 줄고 입안이 조금 말랐다. 작은 얼음 한 덩이를 넣어 아이스로 마시니 산미가 딱 적당했다. 살짝 밋밋하긴 해도 삼킨 뒤까지 체다향이 이어졌다.",
      setup:
        "하리오 V60의 스위치를 닫고 원두를 물에 1분간 담가 뜸을 들였다. 그다음 스위치를 열어 둔 채 물을 네 번에 나눠 부었다.",
      stats: [
        ["원두", "18g"],
        ["HG10a", "70클릭"],
        ["물 온도", "90°C"],
        ["총 주입", "280g"],
        ["추출 종료", "2:40"],
      ],
      flowUnit: "g",
      flow: [
        ["뜸", "스위치를 닫고 물을 부어 1분간 기다렸다.", 60, 60],
        ["1차", "스위치를 열고 물을 부었다.", 60, 120],
        ["2차", "열어 둔 채 같은 양을 더 부었다.", 60, 180],
        ["3차", "같은 양을 한 번 더 부었다.", 60, 240],
        ["4차", "마지막은 40g만 붓고 2분 40초에 추출을 마쳤다.", 40, 280],
      ],
      output: "따뜻할 때와 식은 뒤에 맛본 다음, 남은 커피에 작은 하이볼 얼음 한 덩이를 넣었다.",
      missing: "280g은 드리퍼에 부은 물의 총량이다. 추출한 커피의 양과 얼음 무게는 기록하지 않았다.",
    },
    {
      id: "brazil-pair",
      date: "2026-12-12",
      kind: "드리퍼 비교",
      bean: "brazil-decaf",
      title: "디카페인 브라질",
      origin: "에센티아팩토리",
      summary: "칼리타 102와 네오 01의 산미 차이",
      gear: ["kalita", "neo", "mill"],
      tag: "68클릭",
      sketch: "pair",
      color: 2,
      memo: "하리오 V60 네오 01보다 칼리타 102로 내린 잔에서 산미가 훨씬 더 뚜렷했다.",
      setup:
        "두 드리퍼로 한 잔씩 내렸다. 원두량과 분쇄도, 물을 붓는 순서는 두 잔 모두 같았다.",
      stats: [
        ["원두", "15g"],
        ["HG10a", "68클릭"],
        ["주전자", "97°C"],
        ["총 주입", "160mL"],
        ["추출 종료", "약 2:30"],
      ],
      flow: [
        ["0:00–0:30", "30초 동안 뜸 물을 부었다.", 40, 40],
        ["0:30–0:40", "그대로 뜸을 들였다.", 0, 40],
        ["0:40", "본 추출을 시작했다.", 80, 120],
        ["1:30", "마지막 물을 부었다.", 40, 160],
        ["약 2:30", "추출을 마쳤다.", 0, 160],
      ],
      after: "각 잔의 원액에 80°C 물 100mL를 더했다.",
      missing:
        "97°C는 주전자 표시 온도다. 실제 추출수 온도와 사용한 필터, 물을 더하기 전의 원액량은 확인하지 못했다.",
      similar: "jung-484",
    },
    {
      id: "g2-kalita",
      date: "2026-12-12",
      kind: "추출 기록",
      title: "에티오피아 G2",
      origin: "칼리타 102 · 정인성 484",
      gear: ["kalita", "mill"],
      recipe: "jung-484",
      tag: "70클릭",
      sketch: "kalita",
      color: 1,
      summary: "예상보다 물이 빨리 빠졌다",
      noteLabel: "물 빠짐",
      memo: "칼리타 102로 484 방식을 써 봤다. 예상보다 물이 빨리 빠진 것 같았다.",
      stats: [
        ["드리퍼", "칼리타 102"],
        ["HG10a", "70클릭"],
        ["추출 방식", "484"],
      ],
      missing:
        "원두는 에티오피아 G2로만 기록했다. 정확한 제품명과 물 온도, 주입량, 배수 시간, 원액량과 맛은 남기지 않았다.",
    },
    {
      id: "winter-484",
      date: "2026-12-10",
      kind: "추출 기록",
      bean: "winter-breath",
      title: "겨울숨",
      origin: "오픈커피로스터스",
      summary: "484로 내리니 산미와 향이 좋았다",
      gear: ["mill"],
      recipe: "jung-484",
      tag: "72클릭",
      sketch: "mill",
      color: 3,
      memo: "“산미와 향이 참 좋았어.”",
      setup:
        "정인성의 484 핸드드립 15g 레시피를 참고했다. 약 1,000μm를 기준으로 HG10a를 영점에서 72클릭에 맞췄다.",
      stats: [
        ["그라인더", "HG10a"],
        ["분쇄도", "72클릭"],
        ["추출 방식", "484"],
      ],
      missing:
        "드리퍼와 필터, 어시스트 사용 여부, 실제 물 온도와 추출 시간은 기록하지 않았다.",
    },
    {
      id: "winter-note",
      date: "2026-12-07",
      kind: "시음 메모",
      bean: "winter-breath",
      title: "겨울숨",
      origin: "오픈커피로스터스",
      summary: "향미가 느껴지지 않았다",
      sketch: "cup",
      color: 3,
      gear: [],
      memo: "“향미가 없었어.”",
      missing:
        "12월 7일은 메모를 남긴 날이다. 실제로 내린 날짜와 추출 조건은 기록하지 않았다.",
    },
    {
      id: "yirgacheffe-assist",
      date: "2026-12-06",
      kind: "추출 기록",
      bean: "yirgacheffe-g2",
      title: "예가체프 G2",
      origin: "에센티아팩토리 · 에티오피아",
      summary: "산미는 느껴졌고 바디는 가벼웠다",
      gear: ["dv02", "assist", "mill"],
      tag: "80클릭",
      sketch: "assist",
      color: 0,
      memo: "산미는 느껴졌지만 고소함은 두드러지지 않았다. 연한 건지 깔끔한 건지 애매했고, 묵직한 바디감은 없었다.",
      setup:
        "빈플러스 12각 DV02에 필터를 헹궈 준비하고, 웨이브용 W형 어시스트로 두 번에 나눠 부었다.",
      stats: [
        ["원두", "20g"],
        ["HG10a", "80클릭"],
        ["물 온도", "95°C"],
        ["총 주입", "200mL"],
        ["추출 종료", "2:40"],
      ],
      flow: [
        ["1차", "W형 어시스트에 물을 부었다.", 50, 50],
        ["2차", "어시스트의 물이 다 빠진 뒤 다시 부었다.", 150, 200],
      ],
      output: "서버에 모인 원액은 약 175mL로 추정했다.",
      observation:
        "30초까지는 커피가 떨어지지 않았다. 40초가 지나서야 한 방울씩 떨어졌고, 2분 40초까지 흐름이 끊기지 않았다. 앞서 72클릭으로 내린 잔은 흐름이 중간에 멈췄다가 다시 이어졌다. 그때의 다른 조건은 남아 있지 않다.",
      missing:
        "95°C는 준비한 물의 온도다. 어시스트를 거쳐 원두에 닿을 때 온도는 재지 않았다.",
      plan: "다음에는 HG10a를 80클릭에서 76클릭으로 바꿔 볼 생각이다. 원두 20g, 주전자 95°C, DV02와 W형 어시스트, 주입량 50mL와 150mL는 유지하고 물 빠짐과 바디, 단맛을 비교해 본다.",
    },
  ];
  const tools = {
    switch: ["hario-switch", "하리오 스위치"],
    kalita: ["kalita-102", "칼리타 102"],
    neo: ["v60-neo-01", "하리오 V60 네오 01"],
    mill: ["hg10a", "와블리스 HG10a"],
    dv02: ["dv02", "빈플러스 DV02"],
    assist: ["assist", "W형 어시스트"],
  };

  const href = (entry) => "#my-recipes/" + entry.id;
  const shortDate = (entry) => entry.date.slice(5).replace("-", ".");
  const month = (entry) => {
    const [year, m] = entry.date.split("-");
    return year + "년 " + Number(m) + "월";
  };
  function catalogLinks(e) {
    const links = [];
    if (e.bean)
      links.push({
        url: "#bean/" + e.bean,
        category: "원두",
        name: e.title,
        symbol: "bean",
      });
    for (const k of e.gear) {
      const [slug, name] = tools[k];
      links.push({
        url: "#equipment/" + slug,
        category: "장비",
        name,
        symbol: k,
      });
    }
    if (e.recipe) {
      const recipe = recipeLibrary.searchEntries.find(
        (r) => r.href === "#recipe/" + e.recipe,
      );
      if (recipe)
        links.push({
          url: recipe.href,
          category: "기준 레시피",
          name: recipe.title.replace(" · ", " "),
          symbol: "book",
        });
    }
    return links;
  }
  for (const e of entries) e.links = catalogLinks(e);
  const searchEntries = entries.map((e) => ({
    href: href(e),
    title: shortDate(e) + " · " + e.title + " · " + e.kind,
    summary: e.summary,
    keywords: [
      "컵노트",
      "내가 먹는 레시피",
      "추출 일지",
      e.date.replaceAll("-", "."),
      e.origin,
      e.memo,
      e.setup,
      e.observation,
      e.tag,
      e.links.map((link) => link.name).join(" "),
      e.stats?.flat().join(" "),
      e.after,
      e.output,
    ].join(" "),
  }));
  const {
    many,
    grp: g,
    path: p,
    stroke: l,
    oval: o,
    device,
    palettes,
  } = equipmentLibrary.art;
  const icons = {
    find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    pen: '<path d="M3 21l5-1L21 7a2 2 0 0 0-4-4L4 16zM14 6l4 4M4 16l4 4"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>',
    bean: '<ellipse cx="12" cy="12" rx="7" ry="10" transform="rotate(38 12 12)"/><path d="M18 4C9 7 16 16 6 20"/>',
    water: '<path d="M12 2Q9 8 6 12a7 7 0 1 0 12 0q-3-4-6-10ZM9 15q0 3 3 3"/>',
  };
  const icon = (k) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.75" aria-hidden="true">${icons[k]}</svg>`;
  const mug =
    o(0, 3, 71, 11, "#3c2a2266") +
    l("M37-57Q91-72 65-37L39-24", "#492b20", 15) +
    l("M37-57Q91-72 65-37L39-24", "#ffe8c5", 9) +
    p("M-54-65Q-50 0-15 0H17Q51-4 54-65Z", "#ffefce", "#502a19", 3) +
    o(0, -65, 54, 11, "#f8e8c6", "#5c3323", 2.5) +
    o(0, -63, 46, 8, "#632d16") +
    l("M-48-45Q0-36 49-45", "#a9542f", 4) +
    many(3, (i) => l(`M${i * 18 - 20}-87q12-14 0-26t0-22`, "#fff3d9", 4));
  const illustrations = new Map();
  function view(e) {
    if (illustrations.has(e.id)) return illustrations.get(e.id);
    const [sky, sun, hill, far, near, dark, light] = palettes[e.color];
    const tool = (id, x, s) =>
      g(
        `translate(${x} 213) scale(${s}) translate(-150 -210)`,
        o(150, 208, 140, 16, "#2d1a1966") + device(id),
      );
    const still = {
      neo: tool("neo", 335, 0.86),
      switch: tool("switch", 334, 0.86),
      pair: tool("kalita", 223, 0.71) + tool("neo", 427, 0.76),
      kalita: tool("kalita", 345, 0.87),
      mill: tool("mill", 378, 0.86) + g("translate(216 222) scale(.92)", mug),
      cup: g("translate(320 217) scale(1.28)", mug),
      assist: tool("dv02", 226, 0.69) + tool("assist", 413, 0.68),
    };
    const svg = `<svg class="scene" viewBox="0 0 560 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
 <rect width="560" height="260" fill="${sky}"/>${o(195, 63, 44, 44, sun)}
 ${many(3, (i) => g(`translate(${75 + 145 * i} ${40 + (i % 2) * 21})`, p("M0 0Q8-8 24-5Q42-30 58-9Q79-16 86-4L105 0Z", "#fff2d6ab")))}
 ${p("M0 101Q84 44 182 101T372 90T560 68V211H0Z", hill)}
 ${p("M0 135Q160 78 254 120T435 90L570 111V200H0Z", far)}
 ${p("M0 103Q140 151 224 136Q420 79 560 143V200H0Z", near)}
 ${many(22, (i) => l(`M${320 + 7 * i} 126q${55 - 3 * i} 20 ${220 - 11 * i} 65`, light + "aa", 1.5))}
 ${many(15, (i) => g(`translate(${i * 40} ${178 + 10 * Math.cos(i)})`, p(`M-14 14Q-9 -22 0 -${30 + (i % 4) * 9}Q11 -39 16 15`, dark)))}
 ${p("M0 182H560V260H0Z", light)}${p("M0 182H560V260H0Z", dark + "27")}
 ${many(24, (i) => l(`M${(i * 139) % 537} ${189 + ((i * 7) % 68)}h${15 + (i % 6) * 9}`, dark + "48", 1.6))}
 ${still[e.sketch]}
 ${many(5, (i) => g(`translate(${[147, 172, 307, 452, 477][i]} ${227 + (i % 2) * 11}) rotate(${i % 2 ? 27 : -23})`, o(0, 0, 10, 6, "#69361c", "#4a2519", 1.3) + l("M-9 1Q-4-3 0 0T9-1", "#da9662", 1.4)))}</svg>`;
    illustrations.set(e.id, svg);
    return svg;
  }
  const shortIcon = (k) =>
    `<svg viewBox="0 0 300 230" aria-hidden="true" class="toolpic" stroke-linecap="round" stroke-linejoin="round">${device(k)}</svg>`;

  const root = document.querySelector("#journal"),
    $ = (s) => root.querySelector(s);
  const header = document.querySelector("#bean-library header").cloneNode(true);
  header.querySelector("[aria-current]").removeAttribute("aria-current");
  header
    .querySelector('[href="#my-recipes"]')
    .setAttribute("aria-current", "page");
  root.prepend(header);
  const mobile = matchMedia("(max-width:800px)");
  const log = $("main");
  const label = (e) => `<span class="jt t${e.color}">${e.kind}</span>`;
  log.innerHTML = `<div class="jtitle"><div><span class="kicker">CUP NOTES</span><h1>컵노트</h1></div>
<div class="filters"><label>${icon("find")}<input id="jfind" aria-label="기록 검색" type="search" placeholder="원두, 장비, 레시피, 맛 검색"></label>
<select id="jkind" aria-label="기록 종류"><option value="">기록 전체</option>${[...new Set(entries.map((e) => e.kind))].map((v) => "<option>" + v + "</option>").join("")}</select></div></div>
<div class="ntNew ntRow">
  <span>까망의 컵노트</span>
  <div class="ntRow" id="ntAccount"></div>
</div>
<div class="work"><aside><div class="month"><h2></h2><span id="count" role="status"></span></div><div class="jtrack"></div></aside>
<div class="reader"></div></div>
<div class="nodata" hidden><h2>일치하는 기록이 없어요.</h2><p>다른 원두나 장비 이름으로 찾아보세요.</p><button>검색 조건 지우기</button></div>`;
  const query = $("#jfind"),
    kind = $("#jkind");
  const norm = (s) => s.normalize("NFKC").replace(/[ ·.]/g, "").toLowerCase();
  const searchable = searchEntries.map((item) =>
    norm([item.title, item.summary, item.keywords].join(" ")),
  );
  function results() {
    const words = query.value.trim().split(/\s+/).map(norm);
    return entries.filter(
      (entry, i) =>
        (!kind.value || entry.kind === kind.value) &&
        words.every((word) => searchable[i].includes(word)),
    );
  }
  function pours(e) {
    if (!e.flow) return "";
    const max = e.flow.at(-1)[3];
    const unit = e.flowUnit || "mL";
    return `<section class="pours"><h3>물 붓기 <small>한 잔 기준</small></h3>
 <table><thead><tr><th>${e.after ? "경과 시간" : "순서"}</th><th>동작</th><th>이번 주입</th><th>누적</th></tr></thead><tbody>
 ${e.flow.map(([when, what, amount, total]) => `<tr><th scope="row">${when}</th><td>${what}</td><td>${amount ? amount + unit : "—"}</td><td>${total}${unit}<div class="jbar"><i style="width:${(total / max) * 100}%"></i></div></td></tr>`).join("")}
 </tbody></table>
 <p class="dilute">${icon("water")}<b>${e.after ? "가수" : "원액"}</b><span>${e.after || e.output}</span></p></section>`;
  }
  function links(e) {
    const chips = e.links.map(({ url, category, name, symbol }) => [
      url,
      category === "장비" ? shortIcon(symbol) : icon(symbol),
      category,
      name,
    ]);
    return `<section class="linked"><h3>도감에서 보기</h3><div class="jc">${chips.map(([url, art, kind, name]) => `<a href="${url}">${art}<span><small>${kind}</small><b>${name}</b></span>${icon("arrow")}</a>`).join("")}</div>
 ${e.similar ? `<div class="similar"><b>비슷한 레시피</b><p>40 → 80 → 40으로 붓는 순서는 같았다. 두 번째 물은 이날 40초에, 484 시연에서는 1분에 부었다.</p><a href="#recipe/${e.similar}">정인성 484 핸드드립 보기 →</a></div>` : ""}</section>`;
  }
  function page(e) {
    const historyForBean = e.bean
      ? entries.filter((x) => x.bean === e.bean).reverse()
      : [];
    return `<a class="return" href="#my-recipes">← 기록 목록</a>
 <article class="paper"><div class="jhero"><div class="jland">${view(e)}</div><div class="jinfo">
 <div class="jdate"><time datetime="${e.date}">${e.date.replaceAll("-", ". ")}</time>${label(e)}</div>
 <h2 tabindex="-1">${e.title}</h2><p>${e.origin}</p></div></div>
 <div class="leaf">
 <div class="memo"><h3>${icon("pen")}${e.noteLabel || "시음 메모"}</h3><p>${e.memo}</p></div>
 ${e.stats ? `<section class="record"><h3>${e.forecast ? "기준 레시피" : "내가 내린 조건"}${e.after ? "<small>한 잔 기준</small>" : ""}</h3><dl style="--cols:${e.stats.length}">${e.stats.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>${e.setup ? `<p>${e.setup}</p>` : ""}</section>` : ""}
 ${pours(e)}
 ${e.observation ? `<section><h3>물 빠짐</h3><p>${e.observation}</p></section>` : ""}
 <p class="missing">${e.missing}</p>
 ${e.forecast ? `<section><h3>예상 맛과 시음 비교</h3><p>${e.tip}</p><a href="#predict?cup=${e.id}">이 레시피로 예상 맛 계산하기 →</a></section>` : ""}
 ${e.plan ? `<section class="plan"><h3>다음 잔 계획 <small>아직 시도 전</small></h3><p>${e.plan}</p></section>` : ""}
 ${historyForBean.length > 1 ? `<section class="again"><h3>같은 원두, 다른 날</h3>${historyForBean.map((x) => `<a href="${href(x)}" ${x === e ? 'aria-current="page"' : ""}><b>${shortDate(x)}</b><span>${x.memo}</span>${x === e ? "<small>현재 기록</small>" : icon("arrow")}</a>`).join("")}<p>두 날의 추출 조건이 모두 남아 있지 않아 향미가 달라진 이유는 알 수 없다.</p></section>` : ""}
 ${links(e)}
 </div></article>`;
  }
  const track = $(".jtrack"),
    reader = $(".reader");
  function render(focus = false) {
    const route = location.hash.split("?")[0].replace(/^#reference\//, "#");
    const selected = entries.find((e) => href(e) === route);
    let list = results();
    if (selected && !list.includes(selected)) {
      query.value = "";
      kind.value = "";
      list = entries;
    }
    const current = selected || list[0];
    const open = !!selected && mobile.matches;
    root.classList.toggle("reading", open);
    $(".work").hidden = !list.length;
    $(".nodata").hidden = !!list.length;
    $("#count").textContent = "기록 " + list.length + "건";
    if (list.length) $(".month h2").textContent = month(list[0]);
    let prev = "";
    track.innerHTML = list
      .map((e) => {
        const first = e.date !== prev;
        const newMonth = prev && prev.slice(0, 7) !== e.date.slice(0, 7);
        prev = e.date;
        return `${newMonth ? `<div class="month"><h2>${month(e)}</h2></div>` : ""}<div class="slot ${first ? "first" : ""}"><div class="jday">${first ? e.date.slice(-2) : ""}</div><a class="jitem" href="${href(e)}" ${current === e && !mobile.matches ? 'aria-current="page"' : ""}>
   <div class="jthumb">${view(e)}</div>
   <div><span class="sronly">${month(e)} ${e.date.slice(-2)}일 </span><div class="jmeta">${label(e)}${e.tag ? "<small>HG10a · " + e.tag + "</small>" : ""}</div><strong>${e.title}</strong><span class="tease">${e.summary}</span></div>${icon("arrow")}</a></div>`;
      })
      .join("");
    reader.innerHTML =
      current && (!mobile.matches || selected) ? page(current) : "";
    if (open) reader.querySelector("h2").setAttribute("aria-level", "1");
    document.title =
      (selected ? selected.title + " · " : "") + "컵노트 · 까망커피";
    if (focus) {
      const target = selected ? reader.querySelector("h2") : $("h1");
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      if (mobile.matches || !selected || window.scrollY > 100)
        window.scrollTo(0, 0);
    }
  }
  function filter() {
    if (location.hash !== "#my-recipes")
      history.replaceState(null, "", "#my-recipes");
    render();
  }
  query.addEventListener("input", filter);
  kind.onchange = filter;
  $(".nodata button").onclick = () => {
    query.value = "";
    kind.value = "";
    filter();
    query.focus();
  };
  mobile.onchange = () => {
    if (!root.hidden && !log.hidden) render();
  };
  function open(route, focus) {
    root.hidden = route.split("/")[0] !== "my-recipes";
    log.hidden = cupNotes.open(route, focus);
    if (root.hidden) return false;
    if (!log.hidden) render(focus);
    return true;
  }
  function attach(route) {
    const matched = entries.filter((e) =>
      e.links.some((link) => link.url === "#" + route),
    );
    if (!matched.length) return;
    const article = document.querySelector(
      ":is(#bean-library,#equipment-library,#recipe-library):not([hidden]) main article",
    );
    if (!article || article.querySelector(".logs")) return;
    const section = document.createElement("section");
    section.className = "logs sheet";
    section.innerHTML = `<span class="kicker">CUP NOTES</span><h2>컵노트</h2><div>${matched.map((e) => `<a href="${href(e)}"><small>${shortDate(e)} · ${e.kind}</small><strong>${e.title}</strong><span>${e.summary} →</span></a>`).join("")}</div>`;
    const spot =
      article.querySelector(".credit") ||
      article.querySelector(".recipe-links")?.nextElementSibling;
    if (spot) spot.before(section);
    else article.append(section);
  }
  return {
    searchEntries, entries,
    open,
    attach,
    globalSearch: header.querySelector("form"),
  };
})();
