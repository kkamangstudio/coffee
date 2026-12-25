const equipmentLibrary = (() => {
  const root = document.querySelector("#equipment-library"),
    main = root.querySelector("main");
  const header = document.querySelector("#bean-library header").cloneNode(true);
  header.querySelector("nav [aria-current]").removeAttribute("aria-current");
  header
    .querySelector('nav [href="#equipment"]')
    .setAttribute("aria-current", "location");
  root.prepend(header);
  const globalSearch = header.querySelector("form");

  // Published equipment and references.
  const graph =
    "https://ecimg.cafe24img.com/pg174b97980334049/rlatjfk2/web/upload/NNEditor/";
  const src = {
    neo: [
      "하리오 · V60 네오",
      "https://www.hario-usa.com/products/v60-dripper-neo",
    ],
    cone: [
      "하리오 · V60 01 종이필터",
      "https://www.hario-usa.com/products/paper-filter-for-01-drippers",
    ],
    sw: [
      "하리오 · 스위치 조합 안내",
      "https://www.hario.co.uk/blogs/news/hario-switch-and-match-guide",
    ],
    dv: [
      "빈플러스 · 웨이브 185 드리퍼",
      "https://www.beanplus.kr/goods/goods_view.php?goodsNo=1000003983",
    ],
    wave: [
      "칼리타 · 웨이브 규격",
      "https://www.kalita.or.kr/products/waveseries/",
    ],
    ass: [
      "빈플러스 · 어시스트",
      "https://www.beanplus.kr/goods/goods_view.php?goodsNo=1000003482",
    ],
    ka: ["칼리타 · 102-D", "https://www.kalita.or.kr/products/handdrip/2919"],
    kb: [
      "칼리타 · 102 브라운",
      "https://www.kalita.or.kr/products/handdrip/2941",
    ],
    mill: [
      "와블리스 · HG10a",
      "https://wabliss.co.kr/product/detail.html?cate_no=1&display_group=4&product_no=59",
    ],
    assembly: ["와블리스 · HG10a 조립 순서와 부품 사진", "https://m.blog.naver.com/wabliss/224379567904"],
    mills: ["와블리스 · 그라인더 제품 목록", "https://www.wabliss.co.kr/product/list.html?cate_no=24"],
    burrs: ["Perfect Daily Grind · 분쇄날 구조", "https://perfectdailygrind.com/2020/05/conical-vs-flat-burr-coffee-grinders-difference/"],
    heat: ["Perfect Daily Grind · 드리퍼 재질과 열", "https://perfectdailygrind.com/2020/11/how-does-your-dripper-material-affect-your-pour-over-coffee/"],
    click: [
      "와블리스 · 다이얼 눈금",
      graph + "20260619/d9a8835b9e7e9ae00e3533073a6bf8a4.jpg",
    ],
    zero: [
      "와블리스 · 영점 예시",
      graph + "20260129/37ee18b9914d0fb4491609ce82ee159e.jpg",
    ],
    kettle: [
      "언스페셜티 · 노스트로 제품 설명",
      "https://unspecialty.com/product/%EC%9C%A0%EB%9F%89-%EC%A1%B0%EC%A0%88-%EC%A0%84%EA%B8%B0-%EB%93%9C%EB%A6%BD%ED%8F%AC%ED%8A%B8-12101231-%EB%85%B8%EC%8A%A4%ED%8A%B8%EB%A1%9C-%EB%93%9C%EB%A6%BD%ED%8F%AC%ED%8A%B8/1210/?item_code=P0000BUO000D",
    ],
    trap: [
      "UCC · 사다리꼴 접기",
      "https://www.ucc.co.jp/enjoy/brew/howto-drip_01.html",
    ],
    folding: [
      "하리오 · 필터 접기",
      "https://www.hario.cc/Items/manual_pdf/V60leaflet_IM1401.pdf#page=1",
    ],
    rinse: [
      "리추얼 커피 · 주름 필터 사용법",
      "https://ritualcoffee.com/guides/kalita-wave/",
    ],
  };
  const items = [
    {
      id: "dv02",
      brand: "빈플러스",
      name: "DV02",
      type: "드리퍼",
      en: "Wave",
      color: 0,
      blurb: "12각 몸체와 평평한 바닥",
      key: "호환 필터",
      value: "웨이브 185",
      paper: "wave",
      intro:
        "트라이탄으로 만든 12각 드리퍼입니다. 웨이브 필터의 둥근 밑면을 바닥에 얹으면 주름이 드리퍼 벽을 따라 펼쳐집니다.",
      facts: [
        ["재질", "트라이탄"],
        ["구조", "12각 · 평저형"],
        ["어시스트", "W형"],
      ],
      steps: [
        [
          "한 장만 꺼내기",
          "겹쳐 있는 웨이브 185 필터의 가장자리를 잡고 한 장만 분리합니다.",
        ],
        [
          "바닥부터 놓기",
          "필터를 접지 않고 넣습니다. 둥근 밑면이 수평이고 주름이 한쪽에 뭉치지 않았는지 확인합니다.",
        ],
        [
          "주름을 살려 준비하기",
          "필터를 헹굴 때는 물을 고루 돌려 붓고 서버를 비웁니다. 어시스트를 쓴다면 원두를 담은 뒤 W형을 수평으로 올립니다.",
        ],
      ],
      tip: "같은 웨이브 필터도 155와 185는 크기가 다릅니다. DV02에는 포장에 185라고 적힌 제품을 고르세요.",
      related: ["wave", "assist"],
      refs: ["dv", "wave", "ass", "rinse"],
    },
    {
      id: "neo",
      brand: "하리오",
      name: "V60 네오 01",
      type: "드리퍼",
      en: "Cone",
      color: 1,
      blurb: "아래로 모이는 72개의 나선형 돌기",
      key: "호환 필터",
      value: "V60 01",
      paper: "cone",
      intro:
        "원뿔 안쪽의 가는 돌기 72개가 아래쪽에서 9줄로 모입니다. 이 돌기 사이로 종이와 드리퍼 벽에 틈이 생겨 물이 흐를 길을 만듭니다.",
      facts: [
        ["크기", "01"],
        ["용도", "1~2인용"],
        ["형태", "원뿔형"],
      ],
      steps: [
        ["옆선 접기", "V60 01 필터 옆에 눌러 붙인 선을 따라 한 번 접습니다."],
        [
          "가운데 맞추기",
          "입구를 둥글게 펴고 뾰족한 끝이 드리퍼 중앙 구멍을 향하도록 넣습니다.",
        ],
        [
          "들뜬 곳 확인하기",
          "옆선이 안으로 접혀 필터를 가로막지 않는지 살핍니다. 물로 헹군 경우 서버에 받은 물을 비웁니다.",
        ],
      ],
      tip: "네오 01을 호환되는 스위치 베이스에 장착해도 종이필터는 위쪽 드리퍼에 맞춰 V60 01을 사용합니다.",
      related: ["switch"],
      refs: ["neo", "cone", "folding", "sw"],
    },
    {
      id: "kalita",
      brand: "칼리타",
      name: "102 계열",
      type: "드리퍼",
      en: "Trapezoid",
      color: 2,
      blurb: "좁고 긴 밑면에 나란한 세 구멍",
      key: "호환 필터",
      value: "칼리타 102",
      paper: "trap",
      intro:
        "위가 넓고 아래가 좁은 사다리꼴 드리퍼입니다. 바닥에 물이 빠지는 구멍이 세 개 있습니다. 몸체의 재질이 달라도 102-D와 102 브라운은 같은 필터 규격을 씁니다.",
      facts: [
        ["용도", "2~4인용"],
        ["102-D", "AS 수지"],
        ["102 브라운", "도자기"],
      ],
      steps: [
        [
          "밑선 접기",
          "짧은 밑변이 아래로 오도록 필터를 놓고 밑면의 접합선을 몸 쪽으로 접습니다.",
        ],
        ["옆선은 반대로", "옆면 접합선은 반대 방향으로 접고 양쪽을 벌립니다."],
        [
          "바닥에 맞추기",
          "필터의 짧은 밑변을 드리퍼 바닥의 세 구멍과 나란히 놓습니다. 양쪽 모서리가 들뜨지 않게 펴 주세요.",
        ],
      ],
      tip: "칼리타라는 브랜드가 같아도 웨이브 185는 바닥이 둥근 주름형입니다. 102에는 짧은 밑변이 있는 사다리꼴을 고르세요.",
      related: [],
      refs: ["ka", "kb", "trap", "wave"],
    },
    {
      id: "switch",
      brand: "하리오",
      name: "스위치",
      type: "드리퍼",
      en: "Switch",
      color: 3,
      blurb: "밸브로 침지와 드립을 선택",
      key: "호환 필터",
      value: "장착한 V60 크기별",
      paper: "cone",
      intro:
        "아래쪽 밸브를 닫으면 드리퍼 안에 물이 머물러 원두를 우릴 수 있습니다. 밸브를 열면 커피가 서버로 내려갑니다. 필터 크기는 위에 끼운 드리퍼가 결정합니다.",
      facts: [
        ["방식", "침지 · 드립"],
        ["닫기", "물 머금기"],
        ["열기", "커피 내리기"],
      ],
      steps: [
        [
          "상단 크기 확인하기",
          "장착한 드리퍼의 크기를 보고 같은 번호의 V60 필터를 끼웁니다.",
        ],
        [
          "밸브 위치 정하기",
          "필터를 헹굴 때는 밸브를 열고 헹군 물을 버립니다. 침지하려면 밸브를 닫고, 드립하려면 열린 상태로 둡니다.",
        ],
        [
          "커피 내려받기",
          "침지가 끝나면 밸브를 열어 서버에 커피를 받습니다. 물이 빠진 것을 확인하고 드리퍼를 들어냅니다.",
        ],
      ],
      tip: "스위치 베이스가 같아도 위에 끼우는 드리퍼에 따라 담을 수 있는 물의 양이 달라집니다. 교체 전 하리오의 조합 안내에서 모델과 용량을 확인하세요.",
      related: ["neo"],
      refs: ["sw", "cone", "folding"],
    },
    {
      id: "wave",
      brand: "칼리타",
      name: "웨이브 185",
      type: "종이필터",
      en: "Paper",
      color: 4,
      blurb: "둥근 바닥과 물결 모양의 옆면",
      key: "호환 드리퍼",
      value: "DV02 · 웨이브 185",
      paper: "wave",
      intro:
        "평평한 밑면과 옆면 주름이 미리 잡혀 있는 종이필터입니다. 옆면이 드리퍼에 닿는 면적을 줄이도록 설계되어 있어 주름을 유지한 채 씁니다.",
      facts: [
        ["규격", "Wave 185"],
        ["밑면", "평평한 원형"],
        ["접기", "필요 없음"],
      ],
      steps: [
        [
          "한 장 분리하기",
          "겹쳐 있는 필터 가장자리를 잡고 얇은 종이가 한 장인지 살핍니다.",
        ],
        [
          "주름 유지하기",
          "드리퍼 가운데에 놓고 옆면의 주름을 누르지 않습니다.",
        ],
        [
          "고르게 적시기",
          "헹굴 경우 한쪽 주름에 물을 오래 붓지 말고 종이 전체를 천천히 적십니다. 물이 빠지면 서버를 비웁니다.",
        ],
      ],
      tip: "칼리타 웨이브 185 드리퍼와 빈플러스 DV02에 맞습니다. 모양만 비슷한 다른 평저형 드리퍼는 제조사의 권장 규격을 확인하세요.",
      related: ["dv02"],
      refs: ["wave", "dv", "rinse"],
    },
    {
      id: "assist",
      brand: "빈플러스",
      name: "오토 핸드드립 어시스트",
      type: "어시스트",
      en: "Assist",
      color: 5,
      blurb: "18개 구멍으로 물줄기를 분산",
      key: "드리퍼별 선택",
      value: "V(D)형 · W형",
      intro:
        "드리퍼 위에 얹어 물을 분산하는 보조 도구입니다. 원뿔형 드리퍼용과 웨이브용은 물이 나오는 방식이 다릅니다. 종이필터는 드리퍼 안에 따로 끼웁니다.",
      facts: [
        ["재질", "트라이탄"],
        ["용량", "150mL"],
        ["물구멍", "18개"],
      ],
      steps: [
        [
          "타입 확인하기",
          "하리오용은 바닥에 V TYPE 각인이 있습니다. 웨이브용은 타입 각인이 없습니다.",
        ],
        [
          "수평으로 얹기",
          "드리퍼에 알맞은 종이필터를 끼우고 원두를 담습니다. 그 위에 어시스트를 올려 기울지 않았는지 봅니다.",
        ],
        [
          "물 나누어 붓기",
          "물을 부어 구멍에서 원두층으로 분산되는지 봅니다. 한 번에 용량을 넘기지 않도록 나눠 붓습니다.",
        ],
      ],
      tip: "V(D)형은 안쪽 물구멍이 바깥쪽보다 빠르게, W형은 각 구멍이 같은 속도로 물을 내보내도록 설계됐습니다.",
      related: ["dv02", "neo"],
      refs: ["ass", "dv"],
    },
    {
      id: "mill",
      brand: "와블리스",
      name: "HG10a",
      type: "그라인더",
      en: "Grinder",
      color: 6,
      blurb: "다이얼로 굵기를 조절하는 핸드밀",
      key: "눈금 간격",
      value: "한 바퀴 48클릭",
      intro:
        "손잡이를 돌려 원두를 가는 수동 그라인더입니다. 조절 다이얼이 한 번 걸릴 때가 한 클릭입니다. 숫자가 적힌 한 칸과 한 클릭은 다릅니다.",
      facts: [
        ["종류", "수동식"],
        ["숫자 한 칸", "4클릭"],
        ["한 바퀴", "48클릭"],
      ],
      steps: [
        [
          "기준점 찾기",
          "원두가 없는 상태에서 제조사 안내대로 다이얼을 가볍게 닫아 영점을 찾습니다. 멈춘 뒤에는 더 조이지 않습니다.",
        ],
        [
          "굵기 맞추기",
          "영점에서 굵어지는 방향으로 열며 클릭을 셉니다. 숫자가 한 칸 바뀌면 네 클릭을 이동한 것입니다.",
        ],
        [
          "갈고 기록하기",
          "원두를 넣고 손잡이를 돌립니다. 다음에 같은 설정을 찾을 수 있게 영점부터 센 클릭 수를 적어 둡니다.",
        ],
      ],
      tip: "기기에 따라 영점에 표시되는 숫자가 다를 수 있습니다. 다른 그라인더의 클릭 수를 그대로 옮기지 마세요.",
      related: [],
      refs: ["mill", "click", "zero"],
    },
    {
      id: "pot",
      brand: "노스트로",
      name: "전기 드립포트",
      type: "드립포트",
      en: "Kettle",
      color: 7,
      blurb: "밸브로 물줄기의 굵기를 조절",
      key: "조절 대상",
      value: "온도 · 유량",
      intro:
        "가느다란 주둥이와 유량 조절 밸브가 있는 전기 주전자입니다. 일정한 기울기로 부어도 밸브를 얼마나 여느냐에 따라 나오는 물의 양이 달라집니다.",
      facts: [
        ["종류", "전기식"],
        ["주둥이", "가는 곡선형"],
        ["유량 조절", "밸브 방식"],
      ],
      steps: [
        [
          "물줄기 살피기",
          "처음에는 상온의 물을 빈 서버에 부어 물줄기가 얼마나 굵은지 확인합니다.",
        ],
        [
          "밸브 조절하기",
          "포트를 내려놓고 밸브를 조금씩 조절합니다. 같은 기울기로 다시 부어 변화를 비교합니다.",
        ],
        [
          "사용할 온도 맞추기",
          "원하는 유량을 찾으면 사용할 온도를 설정합니다. 물이 준비되면 주둥이를 드리퍼 가까이 두고 천천히 기울입니다.",
        ],
      ],
      tip: "유량은 일정한 시간 동안 흐르는 물의 양입니다. 저울 위에 빈 서버를 올리고 같은 시간 동안 받은 물의 무게를 비교해 보세요.",
      related: [],
      refs: ["kettle"],
    },
  ];
  const get = (id) => items.find((b) => b.id === id);
  const papers = {
    wave: {
      name: "웨이브 185",
      shape: "주름형",
      label: "Wave 185",
      fit: "빈플러스 DV02 · 칼리타 웨이브 185",
      how: "한 장을 꺼내 접지 않고 평평한 바닥부터 넣습니다. 옆 주름이 고르게 퍼졌는지 봅니다.",
      avoid: "155와 185는 같은 웨이브 모양이지만 크기가 다릅니다.",
      refs: ["dv", "wave", "rinse"],
    },
    cone: {
      name: "V60",
      shape: "원뿔형",
      label: "V60",
      fit: "하리오 V60 네오 01 · 스위치",
      how: "눌러 붙인 옆선을 한 번 접습니다. 입구를 벌려 뾰족한 끝이 드리퍼 가운데 구멍을 향하게 놓습니다.",
      avoid: "같은 V60이라도 필터와 드리퍼의 크기 번호를 맞춰야 합니다.",
      refs: ["cone", "sw", "folding"],
    },
    trap: {
      name: "칼리타 102",
      shape: "사다리꼴",
      label: "Kalita 102",
      fit: "칼리타 102-D · 102 브라운",
      how: "좁은 밑변과 옆선을 서로 반대 방향으로 접습니다. 벌린 뒤 밑변을 드리퍼의 좁고 긴 바닥과 나란히 놓습니다.",
      avoid: "밑면이 둥근 웨이브 필터와 구분하세요.",
      refs: ["ka", "kb", "trap"],
    },
  };

  // Original equipment and paper filter illustrations.
  const many = (n, f) => Array.from({ length: n }, (_, k) => f(k)).join("");
  const path = (d, c, s = "none", w = 1) =>
    '<path d="' +
    d +
    '" fill="' +
    c +
    '" stroke="' +
    s +
    '" stroke-width="' +
    w +
    '"/>';
  const stroke = (d, c, w = 1.8) => path(d, "none", c, w);
  const oval = (x, y, a, b, c, s = "none", w = 1) =>
    '<ellipse cx="' +
    x +
    '" cy="' +
    y +
    '" rx="' +
    a +
    '" ry="' +
    b +
    '" fill="' +
    c +
    '" stroke="' +
    s +
    '" stroke-width="' +
    w +
    '"/>';
  const grp = (t, s) => '<g transform="' + t + '">' + s + "</g>";
  const espresso = "#30271f",
    cream = "#ffefd2",
    ink = "#1d302e",
    edge = "#775437";
  const palettes = [
    [
      "#ced7b9",
      "#dd904a",
      "#96b09a",
      "#668971",
      "#38604c",
      "#254437",
      "#e9bb71",
    ],
    [
      "#f8d7a3",
      "#e38346",
      "#e2ae74",
      "#bd7043",
      "#925035",
      "#5d3529",
      "#f6cca0",
    ],
    [
      "#ecd7b8",
      "#e89a55",
      "#c48766",
      "#a35b44",
      "#6f3734",
      "#53262a",
      "#f3b978",
    ],
    [
      "#caddda",
      "#fff0bd",
      "#96babe",
      "#718fa4",
      "#40566b",
      "#253644",
      "#ecc888",
    ],
    [
      "#f5deac",
      "#ed9459",
      "#d1b379",
      "#8a975f",
      "#49633e",
      "#2c4136",
      "#e7c582",
    ],
    [
      "#d8e3d8",
      "#f4b471",
      "#99b8b1",
      "#528984",
      "#286263",
      "#213d44",
      "#f0c392",
    ],
    [
      "#f1d1b3",
      "#eca75b",
      "#cc9284",
      "#a36158",
      "#633a3c",
      "#382632",
      "#f9ca8a",
    ],
    [
      "#eadaac",
      "#df8848",
      "#cb9d63",
      "#9a7453",
      "#5a5142",
      "#3c3930",
      "#e6af72",
    ],
  ];
  const body = (d, colors) => path(d, colors[0], colors[1] || ink, 2.4);
  function device(id, withBase = true) {
    const disk = (x, y, w, c) =>
      oval(x, y + 6, w, 13, ink) + oval(x, y, w, 14, c, ink, 2);
    const cone = (clear = false) => {
      const c = clear ? "#a2c6cb" : "#cd7633",
        light = clear ? "#d9eeee" : "#f6b961",
        dark = clear ? "#537b8c" : "#7d3923";
      return (
        body("M35 46L119 192Q150 202 181 192L265 46Z", [c, dark]) +
        path("M38 49L121 190L143 194L103 62Z", light) +
        path("M197 64L160 195L180 192L264 47Z", dark) +
        many(33, (i) => {
          let a = (i + 1) / 34,
            x = 36 + a * 228;
          return stroke(
            "M" +
              x +
              " 50 Q" +
              (x * 0.71 + 20) +
              " 119 " +
              (118 + 64 * a) +
              " 191",
            i % 3 ? light : dark,
            i % 3 ? 1.5 : 2.3,
          );
        }) +
        oval(150, 46, 115, 25, light, dark, 2.4) +
        oval(150, 46, 106, 19, c, dark, 1.3) +
        oval(150, 52, 73, 12, dark) +
        many(16, (k) => stroke("M" + (55 + 12 * k) + " 43l8 14", light, 1.2)) +
        stroke("M54 65Q135 91 241 67", cream, 3)
      );
    };
    if (id === "neo")
      return (
        disk(150, 196, 109, "#45423a") +
        oval(150, 192, 59, 10, "#211d1a") +
        cone()
      );
    if (id === "switch")
      return (
        disk(143, 204, 103, "#343835") +
        body("M77 151L65 196Q143 219 221 196L210 151Z", ["#3d4445"]) +
        oval(143, 152, 67, 12, "#151d1f") +
        grp("translate(26 2) scale(.78)", cone(true)) +
        path("M201 166L280 151L287 163L210 188Z", "#d9e2d6", ink, 2) +
        stroke("M221 167L273 158", "#83978a", 3) +
        stroke("M82 162L75 192", "#747a72", 4)
      );
    if (id === "dv02")
      return (
        disk(136, 200, 109, "#205a4e") +
        oval(136, 196, 53, 11, "#0c3d33") +
        stroke("M233 60L273 65L290 96L268 125L236 133L220 156", "#183e3a", 8) +
        stroke("M237 58L273 63L291 95", "#759d8d", 2) +
        body("M17 43L84 181L110 189H163L188 181L255 43Z", ["#166454"]) +
        many(6, (i) =>
          path(
            "M" +
              (17 + i * 39.6) +
              " 45l39.6 0L" +
              (84 + (i + 1) * 17.3) +
              " 182L" +
              (84 + i * 17.3) +
              " 182Z",
            ["#579686", "#2c7e6c", "#1c6256", "#12544a", "#0b3e39", "#082f2d"][
              i
            ],
          ),
        ) +
        path("M68 146Q131 158 202 146L188 181Q136 196 84 181Z", "#0a302c99") +
        oval(136, 43, 119, 19, "#a0c5af", "#183e3a", 2.5) +
        oval(136, 43, 110, 14, "#174c42") +
        path("M68 53L107 30L212 43L187 55Z", "#206456") +
        stroke("M35 57L91 176M70 63L106 133", "#aed9bb", 2) +
        stroke("M18 44Q134 77 254 44", "#dbe9d3", 2.2)
      );
    if (id === "kalita")
      return (
        disk(132, 198, 106, "#884226") +
        stroke("M212 69Q283 53 276 105Q271 147 195 159", "#49231c", 23) +
        stroke("M216 69Q281 54 276 105Q271 147 195 159", "#ae5530", 16) +
        body("M20 44L63 171Q75 190 96 190L176 190Q198 186 202 167L244 44Z", [
          "#974627",
          "#572b1d",
        ]) +
        path("M30 50L68 168Q82 183 100 187L85 58Z", "#c77044") +
        path("M197 64L174 187Q194 186 201 168L243 50Z", "#6c2e21") +
        many(14, (i) =>
          stroke(
            "M" + (33 + i * 15) + " 65L" + (74 + i * 9) + " 169",
            i % 3 === 0 ? "#ec985e" : "#71301f",
            2.6,
          ),
        ) +
        oval(132, 44, 112, 27, "#e6965e", "#542b20", 2.5) +
        oval(132, 44, 104, 20, "#70341f") +
        oval(134, 49, 72, 12, "#47291d") +
        stroke("M22 46Q76 85 238 52M35 75L58 143", "#f9b580", 3.5)
      );
    if (id === "assist")
      return grp(
        "translate(0 7)",
        body(
          "M46 52L30 148L7 160L12 176L80 167L96 189H204L220 167L288 176L292 160L270 148L254 52Z",
          ["#a5cec8", "#28595d"],
        ) +
          path("M49 58L75 63L91 157L42 155Z", "#d2ede1") +
          path("M231 65L249 56L267 148L206 166Z", "#658f94") +
          oval(150, 53, 104, 27, "#eff3db", "#446968", 3) +
          oval(150, 53, 99, 22, "#8cb9bc") +
          oval(150, 61, 79, 12, "#cce3db") +
          stroke(
            "M44 81L37 132L84 145L103 167M255 80L265 135L218 145L197 167",
            "#edf9e9",
            4,
          ) +
          many(4, (i) =>
            stroke(
              "M111 " + (95 + i * 11) + "h" + (i % 2 ? 17 : 29),
              "#507774",
              2,
            ),
          ) +
          oval(150, 174, 72, 20, "#d3e7df", "#467778", 2) +
          many(18, (i) =>
            oval(
              150 + Math.cos((i * Math.PI) / 9) * 61,
              174 + Math.sin((i * Math.PI) / 9) * 13,
              2.8,
              2.3,
              "#426a70",
            ),
          ) +
          many(5, (i) =>
            path(
              "M" +
                (97 + i * 26) +
                " " +
                (194 + (i % 2) * 13) +
                "q-7 14 0 14q7 0 0 -14",
              "#528597",
            ),
          ),
      );
    if (id === "mill")
      return grp(
        "translate(-19 -2)",
        body("M102 57H186V209Q144 232 102 209Z", ["#3b4244"]) +
          path("M110 60H121V213L110 210Z", "#5d6261") +
          path("M164 60H184V211L164 217Z", "#232c31") +
          oval(144, 58, 45, 10, "#252b2a", ink, 3) +
          stroke("M100 143Q144 158 187 143", "#df794e", 2.2) +
          stroke("M103 94Q144 104 185 94", "#191f20", 2) +
          many(15, (i) =>
            stroke(
              "M" +
                (105 + i * 5.5) +
                " " +
                (82 + Math.sin(i * 0.225) * 5) +
                "v" +
                (i % 3 ? 4 : 8),
              cream,
              1,
            ),
          ) +
          oval(144, 52, 46, 9, "#646b6a", espresso, 2) +
          stroke("M144 54V39L245 39L263 27", "#272c2a", 11) +
          stroke("M147 36H244L262 24", "#9ba099", 3) +
          body("M244 30Q234 4 261 7Q285 5 279 30Q272 48 252 40Z", ["#42332a"]) +
          stroke("M248 18Q252 10 265 12", "#976b48", 3),
      );
    if (id === "pot")
      return grp(
        "translate(15 -3) scale(.93 1)",
        (withBase ? disk(153, 207, 108, "#615e55") : "") +
          stroke("M111 174C17 183 74 59 5 47", "#54443b", 16) +
          stroke("M111 174C17 183 74 59 5 47", "#f1e9d6", 12) +
          stroke("M212 68Q278 51 277 103L277 123", "#554434", 23) +
          stroke("M211 68Q277 51 277 103L277 123", "#f1e6cf", 18) +
          stroke("M277 105L277 170", "#98562d", 26) +
          stroke("M271 103L271 163", "#c88448", 4) +
          body(
            "M92 50Q75 103 75 181Q76 203 154 203Q234 201 234 181Q234 109 212 50Z",
            ["#f3eddd", "#665543"],
          ) +
          path(
            "M190 63Q216 117 204 193Q231 192 232 180Q229 93 212 52Z",
            "#c7bda6",
          ) +
          stroke("M97 81Q87 117 90 157", "#fffdf4", 6) +
          oval(152, 51, 61, 13, "#faf7e8", "#635240", 2) +
          oval(152, 46, 55, 10, "#e0d9c7") +
          path("M139 43V23H165V43Q151 49 139 43", "#915030") +
          oval(152, 23, 13, 4, "#c6844a") +
          stroke("M77 175Q151 194 232 175", "#bdb298", 2) +
          oval(78, 167, 9, 9, "#b27641", espresso, 2),
      );
    return grp("translate(-16 -10) scale(1.10)", filterDrawing("wave"));
  }
  function filterDrawing(v) {
    const base = "#fdefcd",
      shade = "#c99a60",
      outer = "#805c37";
    if (v === "wave")
      return (
        body("M22 60L72 178Q144 210 228 178L278 60Z", [base, outer]) +
        many(15, (i) =>
          path(
            "M" +
              (22 + i * 17) +
              " 58l9 16L" +
              (78 + i * 10.4) +
              " " +
              (180 + 10 * Math.sin(i * 0.22)) +
              "l-6 -2Z",
            i % 2 ? "#dab585" : "#ebcd9f",
          ),
        ) +
        oval(150, 58, 128, 30, "#f9e8c3", outer, 2) +
        oval(150, 61, 106, 21, "#d4ad77") +
        oval(150, 65, 82, 15, "#ebd4af") +
        many(30, (i) => {
          const t = i * 0.20944;
          return stroke(
            "M" +
              (150 + Math.cos(t) * 125) +
              " " +
              (58 + Math.sin(t) * 30) +
              "l" +
              -Math.cos(t) * 18 +
              " " +
              -Math.sin(t) * 11,
            shade,
            3,
          );
        }) +
        stroke("M23 60Q150 119 277 60", outer, 2)
      );
    if (v === "cone")
      return (
        body("M35 51L150 206L265 51Z", [base, outer]) +
        path("M150 206L212 72L264 52Z", "#e5c696") +
        oval(150, 50, 115, 25, "#f8e1b7", outer, 2) +
        oval(150, 53, 93, 16, "#d6b27e") +
        stroke("M52 63L147 192", shade, 6) +
        stroke("M53 63L148 192", "#fff8e9", 1)
      );
    return (
      body("M26 56L82 180H218L274 56Z", [base, outer]) +
      oval(150, 56, 124, 28, "#e9cfa5", outer, 2) +
      path("M65 59Q148 34 237 59L198 67H103Z", "#c59c67") +
      stroke("M84 170H215M42 73L88 167", shade, 7) +
      stroke("M84 170H215M42 73L88 167", "#ffefd3", 1.3)
    );
  }
  function ill(b) {
    const [sky, sun, hill, far, near, dark, light] = palettes[b.color];
    const shift = b.color % 2 === 0 ? 0 : 30;
    const leaf = (x, y, angle) =>
      grp(
        "translate(" + x + " " + y + ") rotate(" + angle + ")",
        path("M0 0Q-23 -29 3 -70Q29 -24 0 0", dark) +
          stroke("M0 0Q3 -28 3 -61", light, 1.1) +
          many(5, (i) =>
            stroke("M1 " + (-13 - i * 8) + "l-12 -11m12 11l11 -11", light, 0.8),
          ),
      );
    const plant =
      stroke("M0 318Q27 198 98 141", dark, 5) +
      many(7, (i) => leaf(13 + 11 * i, 269 - i * 19, i % 2 ? -21 : 86)) +
      many(8, (i) =>
        oval(
          35 + i * 6,
          224 - i * 9 + (i % 2) * 12,
          7,
          7,
          i % 2 ? "#bc4028" : "#ee9345",
          dark,
          1.3,
        ),
      );
    return `<div class="art"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" class="scene" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
<path fill="${sky}" d="M0 0h600v300H0Z"/>${oval(474 + shift, 77, 46, 46, sun)}
${many(4, (i) => grp("translate(" + (244 + i * 88) + " " + (30 + 22 * (i % 3)) + ")", path("M-20 0H54Q43 -8 38 -6Q28 -17 18 -7Q6 -13 0 -4Z", "#fff5deaa")))}
<path fill="${hill}" d="M0 135Q89 86 141 133T277 140T418 130T600 114V260H0Z"/>
<path fill="${far}" d="M0 113Q100 147 172 164T325 159Q429 180 600 128V275H0Z"/>
${many(13, (i) => grp("translate(" + (410 + i * 15) + " " + (197 - i * 3) + ")", path("M0 10Q-16 -11 0 -" + (17 + ((i * 7) % 28)) + "Q14 -6 0 10", near)))}
<path fill="${near}" d="M0 157Q69 127 179 188T442 199Q515 162 600 163V300H0Z"/>
${many(9, (i) => stroke("M" + (422 + i * 29) + " 244Q438 189 600 " + (167 + i * 7), light, 1.8))}
${plant}<path fill="${light}" d="M0 222H600V300H0Z"/>
<path fill="${dark}" opacity=".12" d="M0 242H600V300H0Z"/>
${many(14, (i) => stroke("M" + (i % 2 ? 490 + ((i * 11) % 73) : 20 + ((i * 19) % 77)) + " " + (232 + ((i * 17) % 64)) + "h" + (22 + i * 3), near + "55", 1.6))}
${oval(307, 252, b.id === "mill" ? 82 : 149, 14, dark + "4d")}
${grp("translate(145 16) scale(1.06)", device(b.id))}
${many(3, (i) => grp("translate(" + (425 + i * 24) + " " + (244 + (i % 2) * 18) + ") rotate(" + (i * 44 - 30) + ")", oval(0, 0, 10, 7, "#673b27", espresso, 1.5) + stroke("M-9 0Q-4 -4 0 0T10 0", "#d5a56c", 1.3)))}
<text x="28" y="53" fill="${dark}" font-size="${b.id === "kalita" ? 27 : 34}"  font-weight="bold" font-style="italic" font-family="Georgia,serif">${b.en}</text>
</svg></div>`;
  }
  function paperIcon(id) {
    return (
      '<svg viewBox="0 0 300 222" class="papericon" stroke-linejoin="round" aria-hidden="true">' +
      filterDrawing(id) +
      "</svg>"
    );
  }
  function thumb(id) {
    return (
      '<svg viewBox="0 0 300 230" class="thumb" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      device(id) +
      "</svg>"
    );
  }

  // Equipment catalog and detail pages.
  const icons = {
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    list: '<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
    find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
    filter: '<path d="M3 4h18L14 16v3l-4 2v-5Z"/>',
    book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>',
    gear: '<path d="M2 4h17L12 16H9ZM18 6q8 1 0 6l-3 1M4 19h14"/>',
  };
  const icon = (k) =>
    '<svg viewBox="0 0 24 24" class="icon" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">' +
    icons[k] +
    "</svg>";
  const mast = (active) =>
    '<div class="mast row"><div><span class="kicker">EQUIPMENT LIBRARY</span><h1>장비 도감</h1></div><div class="switch">' +
    [
      ["equipment", "gear", "장비 찾기"],
      ["equipment/match", "filter", "필터 짝 맞추기"],
      ["equipment/basics", "book", "장비 상식"],
    ]
      .map(
        ([hash, i, label]) =>
          '<a href="#' +
          hash +
          '" ' +
          (active === hash ? 'class="on" aria-current="page"' : "") +
          ">" +
          icon(i) +
          label +
          "</a>",
      )
      .join("") +
    "</div></div>";
  const heading = (en, ko) =>
    '<div class="sectiontop"><div><span class="kicker">' +
    en +
    "</span><h2>" +
    ko +
    "</h2></div></div>";
  const sources = (keys) =>
    '<div class="links">' +
    keys
      .map(
        (k) =>
          '<a href="' +
          src[k][1] +
          '" target="_blank" rel="noopener">' +
          src[k][0] +
          " ↗</a>",
      )
      .join("") +
    "</div>";
  const patterns = (id, size = "01") =>
    papers[id].name + (id === "cone" ? " " + size : "");
  const routes = {
    dv02: "dv02",
    neo: "v60-neo-01",
    kalita: "kalita-102",
    switch: "hario-switch",
    wave: "wave-185-filter",
    assist: "assist",
    mill: "hg10a",
    pot: "nostro",
  };
  const detailsHref = (id) => "#equipment/" + routes[id];
  const shortcuts = (ids) =>
    '<div class="related">' +
    ids
      .map(
        (id) =>
          '<a href="' +
          detailsHref(id) +
          '">' +
          thumb(id) +
          "<span><small>" +
          get(id).brand +
          "</small><b>" +
          get(id).name +
          '</b></span><span class="arrow">→</span></a>',
      )
      .join("") +
    "</div>";
  const state = {
    q: "",
    kind: "",
    paper: "",
    sort: "default",
    layout: "grid",
    size: "01",
    tool: "dv02",
    direction: "device",
    scroll: 0,
  };
  const $ = (id) => main.querySelector("#gear-" + id);
  const field = (id, heading, choices) =>
    '<select id="gear-' +
    id +
    '" aria-label="' +
    heading +
    '"><option value="">' +
    heading +
    "</option>" +
    choices
      .map(([v, k]) => '<option value="' + v + '">' + k + "</option>")
      .join("") +
    "</select>";
  function card(b) {
    return `<a class="tile" href="${detailsHref(b.id)}">${ill(b)}<div class="copy"><div class="roaster">${b.brand} · ${b.type}</div><div class="row"><h2>${b.name}</h2><span class="arrow">→</span></div><p>${b.blurb}</p><div class="meta row"><span>${b.key}</span><b>${b.value}</b></div></div></a>`;
  }
  const norm = (s) =>
    s
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[\s·()-]/g, "")
      .replaceAll("wave", "웨이브")
      .replaceAll("kalita", "칼리타")
      .replaceAll("hario", "하리오")
      .replaceAll("beanplus", "빈플러스")
      .replaceAll("switch", "스위치")
      .replaceAll("neo", "네오");

  function searchable(b) {
    const f = b.paper ? papers[b.paper] : null;
    return [
      b.brand,
      b.name,
      b.type,
      b.blurb,
      b.value,
      b.intro,
      ...b.facts.flat(),
      f?.shape,
      f?.name,
      b.id === "switch" ? "V60 01 V60 02 V60 03" : "",
      b.id === "assist" ? "V60 웨이브 DV02" : "",
      b.id === "kalita" ? "102-D" : "",
      b.en,
      ...b.steps.flat(),
      b.tip,
    ].join(" ");
  }
  function catalog() {
    main.innerHTML =
      mast("equipment") +
      `<div class="tools"><label class="field">${icon("find")}<input type="search" id="gear-q" aria-label="장비 검색" placeholder="장비 이름, 브랜드, 필터 규격으로 검색"></label>
${field(
  "kind",
  "종류 전체",
  [...new Set(items.map((b) => b.type))].map((t) => [t, t]),
)}
${field("paper", "호환 필터 전체", [
  ["wave", "웨이브 185"],
  ["trap", "칼리타 102"],
  ["01", "V60 01"],
  ["02", "V60 02"],
  ["03", "V60 03"],
])}</div>
<div class="bar row"><div><span aria-live="polite" id="gear-total"></span><button id="gear-reset">초기화</button></div><div class="pair"><select id="gear-sort" aria-label="정렬"><option value="default">기본순</option><option value="brand">브랜드순</option><option value="name">이름순</option></select><button id="gear-grid" aria-label="카드 보기">${icon("grid")}</button><button id="gear-list" aria-label="목록 보기">${icon("list")}</button></div></div>
<div id="gear-results"></div><div class="brew row"><div><h2>이 필터, 내 드리퍼에 맞을까요?</h2><p>가지고 있는 드리퍼나 필터를 선택해 규격과 끼우는 법을 확인하세요.</p></div><a class="action" href="#equipment/match">필터 짝 맞추기 →</a></div>`;
    const reset = () => {
      Object.assign(state, { q: "", kind: "", paper: "", sort: "default" });
      catalog();
      $("q").focus();
    };
    function show() {
      const results = items.filter((b) => {
        const keys = norm(searchable(b));
        const match =
          !state.paper ||
          (b.type === "드리퍼" &&
            (state.paper === b.paper ||
              (b.paper === "cone" &&
                (b.id === "switch"
                  ? ["01", "02", "03"].includes(state.paper)
                  : state.paper === "01"))));
        return (
          match &&
          (!state.kind || state.kind === b.type) &&
          state.q
            .trim()
            .split(/\s+/)
            .every((x) => keys.includes(norm(x)))
        );
      });
      if (state.sort !== "default")
        results.sort((a, b) =>
          a[state.sort].localeCompare(b[state.sort], "ko"),
        );
      $("total").innerHTML = "장비 <b>" + results.length + "</b>종";
      $("reset").hidden = !(
        state.q ||
        state.kind ||
        state.paper ||
        state.sort !== "default"
      );
      for (let k of ["grid", "list"])
        $(k).setAttribute("aria-pressed", state.layout === k);
      $("results").className = results.length ? state.layout : "";
      $("results").innerHTML =
        results.map((b) => card(b)).join("") ||
        '<div class="empty"><h2>조건에 맞는 장비가 없어요</h2><p>모델 번호만 입력하거나 필터 조건을 해제해 보세요.</p><button class="action" id="gear-clear">전체 장비 보기</button></div>';
      if ($("clear")) $("clear").onclick = reset;
    }
    for (let k of ["q", "kind", "paper", "sort"]) {
      $(k).value = state[k];
      $(k).oninput = (e) => {
        state[k] = e.target.value;
        if (k === "kind" && state.kind !== "드리퍼")
          state.paper = $("paper").value = "";
        if (k === "paper" && state.paper) {
          state.kind = $("kind").value = "드리퍼";
          if (["01", "02", "03"].includes(state.paper))
            state.size = state.paper;
        }
        show();
      };
    }
    for (let k of ["grid", "list"])
      $(k).onclick = () => {
        state.layout = k;
        show();
      };
    $("reset").onclick = reset;
    show();
  }
  function picker(byTool = true) {
    return (
      '<div class="sizes" role="group" aria-label="' +
      (byTool ? "장착한 드리퍼의 크기" : "필터 크기") +
      '"><span>' +
      (byTool ? "상단 크기" : "필터 크기") +
      "</span>" +
      ["01", "02", "03"]
        .map(
          (s) =>
            '<button data-size="' +
            s +
            '" aria-pressed="' +
            (state.size === s) +
            '">' +
            s +
            "</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function sizeEvents(render) {
    main.querySelectorAll("[data-size]").forEach(
      (btn) =>
        (btn.onclick = () => {
          state.size = btn.dataset.size;
          render();
          main
            .querySelector('[data-size="' + state.size + '"]')
            .focus({ preventScroll: true });
        }),
    );
  }
  function pairing(b) {
    if (b.id === "wave")
      return (
        heading("COMPATIBILITY", "어디에 끼우나요?") +
        shortcuts(["dv02"]) +
        '<p class="info">칼리타 웨이브 185 드리퍼에도 맞습니다. 웨이브 155는 155용 필터를 사용하세요.</p>'
      );
    if (b.paper) {
      const size = b.id === "switch" ? state.size : "01";
      return (
        heading("PAPER FILTER", "호환되는 종이필터") +
        (b.id === "switch" ? picker() : "") +
        '<div class="paperrow" aria-live="polite">' +
        paperIcon(b.paper) +
        "<div><h3>" +
        patterns(b.paper, size) +
        "</h3><p>" +
        papers[b.paper].shape +
        " · " +
        (b.id === "switch"
          ? size + " 드리퍼 장착 시"
          : b.paper === "wave"
            ? "평평한 밑면"
            : b.paper === "cone"
              ? "뾰족한 끝"
              : "짧은 밑변") +
        '</p></div></div><a class="textlink" href="#equipment/match/' +
        b.id +
        '">다른 필터와 비교하기 →</a>'
      );
    }
    if (b.id === "assist")
      return (
        heading("COMPATIBILITY", "어떤 타입이 맞을까요?") +
        [
          ["V(D)형", "하리오 V60 01·02", "V TYPE 각인"],
          ["W형", "DV02 · 웨이브 155·185", "타입 각인 없음"],
        ]
          .map(
            ([h, t, n]) =>
              '<div class="fact"><b>' +
              h +
              "</b><div>" +
              t +
              "<small>" +
              n +
              "</small></div></div>",
          )
          .join("")
      );
    if (b.id === "mill")
      return (
        heading("DIAL", "눈금 읽는 법") +
        '<div class="dial"><svg viewBox="0 0 130 130" aria-hidden="true"><circle cx="65" cy="65" r="60" fill="var(--ink)"/>' +
        many(
          48,
          (i) =>
            '<path d="M65 9v' +
            (i % 4 ? 6 : 12) +
            '" transform="rotate(' +
            i * 7.5 +
            ' 65 65)" stroke="var(--card)" stroke-width="2"/>',
        ) +
        '<text x="65" y="75" text-anchor="middle" fill="var(--card)" font-size="30" font-weight="bold">48</text></svg><div><h3>한 바퀴는 48클릭</h3><p>숫자 사이를 네 번 나눠 조절할 수 있습니다. 두 칸을 움직이면 8클릭입니다.</p></div></div>'
      );
    return (
      heading("FLOW RATE", "같은 시간에 얼마나 나올까요?") +
      '<div class="flow">' +
      [1.8, 4.5]
        .map(
          (v, i) =>
            '<div><svg viewBox="0 0 150 92" aria-hidden="true"><path d="M23 4Q63 2 72 18" stroke="var(--sub)" stroke-width="9" fill="none"/><path d="M73 20Q77 28 77 78" stroke="#559599" stroke-width="' +
            v +
            '" fill="none"/><path d="M44 44L48 84H104L108 44" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M50 80h52v-' +
            (i ? 25 : 11) +
            'H50Z" fill="#559599"/></svg><b>' +
            (i ? "굵은 물줄기" : "가는 물줄기") +
            "</b></div>",
        )
        .join("") +
      '</div><p class="info">기울기와 시간을 같게 두고 밸브만 바꿔 보세요.</p>'
    );
  }
  function detail(b) {
    main.innerHTML = `<a class="back" href="#equipment">← 장비 목록</a><article>
<div class="hero">${ill(b)}<div><span class="roaster">${b.brand} · ${b.type}</span><h1>${b.name}</h1><p>${b.intro}</p><dl class="stats">${b.facts.map(([k, v]) => "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>").join("")}</dl></div></div>
<div class="split"><section class="panel" id="gear-pairing">${pairing(b)}</section>
<section class="panel">${heading("HOW TO USE", "사용 순서")}<ol class="steps">${b.steps.map(([title, desc], j) => "<li><b>" + title + "</b><p>" + desc + "</p></li>").join("")}</ol></section></div>
<aside><b>기억해 두세요</b><p>${b.tip}</p></aside>
${b.id === "mill" ? '<div class="links"><a href="#equipment/basics/hg10a">분해 후 재조립과 와셔 방향 →</a><a href="#equipment/basics/grinders">그라인더 종류 비교 →</a></div>' : b.paper ? '<div class="links"><a href="#equipment/basics/preheat">드리퍼 예열과 필터 린싱 →</a></div>' : ""}
${recipeLibrary.related(detailsHref(b.id))}
${b.related.length ? '<section class="sheet">' + heading("RELATED EQUIPMENT", "함께 쓰는 장비") + shortcuts(b.related) + "</section>" : ""}
<section class="sheet">${heading("REFERENCES", b.id === "pot" ? "제품 정보 출처" : "공식 제품 정보와 참고 자료")}${sources(b.refs)}</section></article>`;
    const update = () => {
      $("pairing").innerHTML = pairing(b);
      sizeEvents(update);
    };
    sizeEvents(update);
  }
  const drippers = items.filter((b) => b.type === "드리퍼");
  function match(id, preset) {
    if (drippers.some((b) => b.id === id)) {
      state.tool = id;
      state.direction = "device";
    }
    if (id === "paper") {
      state.tool = drippers.some((b) => b.id === preset) ? preset : "dv02";
      state.direction = "paper";
      state.size = "01";
    }
    main.innerHTML =
      mast("equipment/match") +
      `<div class="mode" role="group" aria-label="찾는 방향"><button data-dir="device">드리퍼로 찾기</button><button data-dir="paper">필터로 찾기</button></div><div id="gear-matchbox"></div>`;
    function update() {
      const byTool = state.direction === "device",
        b = get(state.tool),
        paper = b.paper,
        f = papers[paper],
        hasSize = b.id === "switch" || (!byTool && paper === "cone");
      const size = hasSize ? state.size : "01",
        label = patterns(paper, size);
      main.querySelectorAll("[data-dir]").forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.dataset.dir === state.direction);
        btn.onclick = () => {
          if (btn.dataset.dir === "paper" && byTool && b.id === "neo")
            state.size = "01";
          if (
            btn.dataset.dir === "device" &&
            !byTool &&
            b.id === "neo" &&
            state.size !== "01"
          )
            state.tool = "switch";
          state.direction = btn.dataset.dir;
          update();
        };
      });
      const options = byTool
        ? drippers
        : [get("dv02"), get("neo"), get("kalita")];
      const matches = drippers.filter(
        (d) => d.paper === paper && (d.id !== "neo" || size === "01"),
      );
      $("matchbox").innerHTML =
        `<div class="pick" role="group" aria-label="${byTool ? "드리퍼 선택" : "종이필터 선택"}">${options.map((o) => '<button data-pick="' + o.id + '" aria-pressed="' + (byTool ? b.id === o.id : paper === o.paper) + '">' + (byTool ? thumb(o.id) : paperIcon(o.paper)) + "<span><small>" + (byTool ? o.brand : papers[o.paper].shape) + "</small><b>" + (byTool ? o.name : papers[o.paper].name) + "</b></span></button>").join("")}</div>
${hasSize ? picker(byTool) : ""}
<section class="panel pairing" aria-live="polite"><div class="diagram"><div>${byTool ? thumb(b.id) : paperIcon(paper)}<b>${byTool ? b.brand + " " + b.name : label}</b></div><span>→</span><div>${byTool ? paperIcon(paper) : thumb(matches[0].id)}<b>${byTool ? label : matches[0].brand + " " + matches[0].name}</b></div></div>
<div>${heading(byTool ? "MATCHING FILTER" : "MATCHING DRIPPER", byTool ? label + " · " + f.shape : "도감에서 찾은 호환 드리퍼")}
<p>${byTool ? (b.id === "switch" ? size + " 드리퍼를 끼운 경우입니다. " : "") + "포장에서 <b>" + f.label + (paper === "cone" ? " " + size : "") + "</b> 표기를 찾으세요." : paper === "cone" ? "스위치는 " + size + " 사이즈의 상단 드리퍼를 장착했을 때 맞습니다." : f.fit + "에 맞습니다."}</p>
${byTool ? '<p class="info">' + f.how + "</p>" : shortcuts(matches.map((d) => d.id))}
${byTool ? '<a class="textlink" href="' + detailsHref(b.id) + '">장비 사용법 보기 →</a>' : ""}</div></section>
<aside><b>헷갈리기 쉬운 점</b><p>${f.avoid}</p></aside>
<a class="textlink" href="#guide/filter-flow">필터에 따라 물이 빠지는 속도 비교하기 →</a>
${!byTool ? '<section class="sheet">' + heading("FITTING", "필터 끼우는 법") + "<p>" + f.how + "</p></section>" : ""}
${sources(f.refs)}`;
      main.querySelectorAll("[data-pick]").forEach(
        (btn) =>
          (btn.onclick = () => {
            state.tool = btn.dataset.pick;
            update();
            main
              .querySelector('[data-pick="' + state.tool + '"]')
              .focus({ preventScroll: true });
          }),
      );
      sizeEvents(update);
    }
    update();
  }
  const guideTopics = [
    {
      id: "grinders",
      title: "전동 그라인더도 코니컬 버를 쓰나요?",
      summary: "그라인더 종류 · 수동과 전동, 코니컬 버와 플랫 버",
      body: `<p>네. ‘전동’은 모터가 분쇄날을 돌린다는 뜻이고, ‘코니컬’은 분쇄날의 모양을 가리킵니다. 제품 설명에서 두 가지를 따로 읽어 보세요.</p>
<div class="split">
<section class="panel"><span class="kicker">구동 방식</span><h3>무엇으로 돌리나요?</h3>
<p><b>수동</b> · 손잡이를 직접 돌립니다. 핸드밀이라고도 합니다.</p>
<p><b>전동</b> · 모터가 분쇄날을 돌립니다.</p></section>
<section class="panel"><span class="kicker">분쇄날의 형태</span><h3>버는 어떻게 생겼나요?</h3>
<p><b>코니컬 버</b> · 원뿔 모양의 안쪽 날과 이를 감싸는 바깥 날 사이에서 원두를 갑니다.</p>
<p><b>플랫 버</b> · 서로 마주 보는 납작한 고리 모양의 날 두 개 사이에서 원두를 갑니다.</p></section></div>
<dl class="facts"><div><dt>HG10a</dt><dd>수동 · 코니컬 버</dd></div><div><dt>CG018</dt><dd>전동 · 코니컬 버</dd></div><div><dt>SF64s</dt><dd>전동 · 플랫 버</dd></div></dl>
<p>와블리스의 세 모델을 보면 HG10a와 CG018은 돌리는 방식이 다르고, CG018과 SF64s는 분쇄날의 형태가 다릅니다.</p>`,
      links: [["equipment/hg10a", "HG10a 사용법"], ["guide/grinder", "분쇄도 고르기"]],
      refs: ["mills", "burrs", "assembly"],
    },
    {
      id: "hg10a",
      title: "HG10a 와셔는 어느 쪽을 향하나요?",
      summary: "분해 후 재조립 순서와 영점 확인",
      body: `<p>손잡이가 위, 분쇄도 조절 다이얼이 아래로 오게 놓으세요. <strong>두 와셔 모두 튀어나온 면이 바로 옆 베어링을 향합니다.</strong> 위쪽 와셔는 아래로, 아래쪽 와셔는 위로 향합니다.</p>
<div class="split">
<figure class="washer-map"><svg viewBox="0 0 304 282" role="img" aria-label="손잡이에서 아래로 위쪽 와셔, 위쪽 베어링, 본체, 아래쪽 베어링, 아래쪽 와셔 순서. 위아래 와셔의 돌출면은 모두 본체 쪽 베어링을 향합니다.">
<rect x="76" y="14" width="10" height="250" rx="4" fill="var(--line)"/>
<g fill="var(--terr)"><path d="M44 38h74v8H96v6H66v-6H44zM44 244h74v-8H96v-6H66v6H44z"/></g>
<g fill="var(--sub)"><rect x="38" y="72" width="86" height="16" rx="5"/><rect x="38" y="194" width="86" height="16" rx="5"/></g>
<rect x="24" y="104" width="114" height="74" rx="12" fill="var(--card)" stroke="var(--sub)"/>
<g stroke="var(--terr)" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M53 53v12m-5-5 5 5 5-5M53 229v-12m-5 5 5-5 5 5"/></g>
<path d="M129 42h27M129 80h27M129 202h27M129 240h27" stroke="var(--sub)" stroke-dasharray="3 3"/>
<g font-size="15" fill="var(--ink)"><text x="81" y="146" text-anchor="middle" font-weight="bold">본체</text><text x="166" y="85">위쪽 베어링</text><text x="166" y="207">아래쪽 베어링</text>
<g fill="var(--terr)" font-weight="bold"><text x="166" y="47">위쪽 와셔 ↓</text><text x="166" y="245">아래쪽 와셔 ↑</text></g>
<g font-size="13" fill="var(--sub)"><text x="166" y="17">손잡이 쪽</text><text x="166" y="274">스프링·분쇄날 쪽</text></g></g></svg>
<figcaption class="small">와셔의 방향을 보여 주는 개념도입니다.</figcaption></figure>
<ol class="steps">
<li><b>위쪽 와셔와 베어링 끼우기</b><p>중심축에 위쪽 와셔를 먼저 끼우고 위쪽 베어링을 끼웁니다. 돌출면이 베어링에 닿는지 보고 축을 본체에 넣습니다.</p></li>
<li><b>분쇄날까지 순서대로 끼우기</b><p>본체 아래로 나온 축에 아래쪽 베어링 → 아래쪽 와셔 → 스프링 → 원뿔형 분쇄날 순으로 끼웁니다.</p></li>
<li><b>핀 세 곳 확인하기</b><p>보조링에 분쇄도 조절 손잡이를 끼웁니다. 조절 손잡이의 세 곳에 작은 볼 모양 핀이 각각 있는지 확인하세요.</p></li>
<li><b>영점을 찾고 다시 열기</b><p>손잡이 쪽 축을 잡고 다이얼을 가볍게 닫습니다. 멈추면 더 조이지 마세요. 이 영점에서 굵어지는 방향으로 열며 원하는 클릭 수를 셉니다.</p></li></ol></div>
<p>와블리스는 조립 후 다이얼을 약 한 바퀴 반 풀어 보라고 안내합니다. HG10a는 한 바퀴가 48클릭이므로 한 바퀴 반은 72클릭입니다. 원두를 넣기 전에 사용할 레시피에 맞게 조절하세요.</p>`,
      links: [["equipment/hg10a", "HG10a 다이얼과 눈금 보기"], ["guide/grinder", "분쇄도 조절법"]],
      refs: ["assembly", "click", "zero"],
    },
    {
      id: "preheat",
      title: "필터를 헹구면 드리퍼 예열도 될까요?",
      summary: "드리퍼의 재질과 무게, 린싱 전후 비교",
      body: `<p>뜨거운 물로 빈 종이필터를 헹구는 <strong>린싱</strong>은 종이 냄새를 줄이고 드리퍼와 서버를 데우는 데 도움이 됩니다. 예열의 목적은 추출을 시작할 때 차가운 기구에 빼앗기는 열을 줄이는 것입니다.</p>
<div class="split">
<section class="panel"><h3>재질이 같아도 다릅니다</h3><p>같은 재질에 시작 온도가 같다면 무거운 드리퍼를 데우는 데 더 많은 열이 필요합니다. 같은 드리퍼도 처음에 차가울수록 목표 온도까지 데우는 데 필요한 열이 늘어납니다.</p><p>무게가 같아도 재질에 따라 필요한 열량이 달라집니다. 추출 중 열이 빠져나가는 정도는 두께, 단열과 주변 온도에도 영향을 받습니다.</p></section>
<section class="panel"><h3>레시피의 준비 순서를 따라가세요</h3><p><b>헹굴 때</b> · 종이 전체에 가늘게 물을 붓습니다. 웨이브 필터는 한 주름에 물줄기를 오래 대지 마세요. 물이 빠지면 서버를 비우고 원두를 담은 뒤 저울을 0g으로 맞춥니다.</p><p><b>마른 필터를 쓸 때</b> · 레시피가 마른 종이로 시작한다면 린싱을 생략합니다. 따로 예열한다면 기구를 먼저 데우고 물을 비운 뒤 물기를 닦고 필터를 끼웁니다.</p></section></div>
<aside><b>두 잔 비교하기</b><p>원두, 분쇄도, 드리퍼와 필터를 같게 두고 물 온도와 양, 붓는 속도를 맞춥니다. 한 잔만 린싱하면 드리퍼의 시작 온도도 달라질 수 있습니다. 두 잔의 배수 시간과 맛을 비교할 때는 예열 여부까지 기록하세요. 린싱이나 종이 색만으로 배수 속도를 예측하기는 어렵습니다.</p></aside>`,
      links: [["guide/filter", "필터 끼우고 헹구기"], ["recipe/yang-wave", "마른 필터를 쓰는 레시피"], ["guide/filter-flow", "필터별 물 빠짐 비교"]],
      refs: ["heat", "rinse"],
    },
  ];
  const topicRoute = (id) => "equipment/basics/" + id;
  function guideTopic({ id, title, summary, body, links, refs }) {
    return `<details data-topic="${id}"><summary>${title}<small>${summary}</small></summary>
<div class="topic-content">${body}
<div class="links">${links.map(([route, text]) => `<a href="#${route}">${text} →</a>`).join("")}</div>
${sources(refs)}</div></details>`;
  }
  function guide() {
    return (
      mast("equipment/basics") +
      `<article>${heading("PAPER SHAPES", "필터 모양부터 살펴보세요")}<div class="guidegrid">${[
        "neo",
        "kalita",
        "dv02",
      ]
        .map((id) => {
          const k = get(id).paper,
            f = papers[k];
          return (
            '<section class="panel">' +
            paperIcon(k) +
            '<span class="kicker">' +
            patterns(k) +
            "</span><h3>" +
            f.shape +
            "</h3><p>" +
            f.how +
            '</p><a href="#equipment/match/paper/' +
            id +
            '">맞는 장비 보기 →</a></section>'
          );
        })
        .join("")}</div>
<section class="sheet equipment-topics">${heading("EQUIPMENT BASICS", "그라인더와 드리퍼 사용법")}
${guideTopics.map(guideTopic).join("")}</section>
<section class="sheet">${heading("QUICK GUIDE", "처음 쓰기 전에 자주 묻는 질문")}
${[
  [
    "필터를 헹군 물은 어떻게 하나요?",
    "종이를 헹궜다면 서버에 받은 물을 먼저 비웁니다. 드리퍼를 다시 올려 필터가 한쪽으로 접히지 않았는지 확인하세요.",
    "wave",
  ],
  [
    "스위치에서도 V60 필터를 쓰나요?",
    "네. 상단 드리퍼의 크기가 01이면 V60 01, 02이면 V60 02를 씁니다. 베이스 이름만 보고 필터 크기를 정하지 마세요.",
    "switch",
  ],
  [
    "어시스트에도 필터를 끼우나요?",
    "종이필터는 드리퍼에 먼저 끼웁니다. 그 안에 원두를 담고 어시스트는 드리퍼 위에 올립니다.",
    "assist",
  ],
  [
    "그라인더의 한 클릭은 숫자 한 칸인가요?",
    "제품마다 다릅니다. 와블리스 HG10a에서는 숫자 한 칸이 4클릭입니다. 영점부터 세어야 같은 기기에서 굵기를 다시 맞추기 쉽습니다.",
    "mill",
  ],
  [
    "주전자에서 온도와 유량은 어떻게 다른가요?",
    "온도는 물이 얼마나 뜨거운지, 유량은 일정 시간 동안 물이 얼마나 나오는지를 나타냅니다. 유량 조절 밸브가 달린 포트는 밸브를 움직여 물줄기 굵기를 바꿀 수 있습니다.",
    "pot",
  ],
]
  .map(
    ([q, a, id]) =>
      "<details><summary>" +
      q +
      "</summary><p>" +
      a +
      '</p><a class="textlink" href="' +
      detailsHref(id) +
      '">' +
      get(id).name +
      " 사용법 →</a></details>",
  )
  .join("")}</section>
<section class="sheet">${heading("EQUIPMENT GUIDES", "종류별 사용 가이드")}<div class="links">
<a href="#guide/grinder">그라인더</a><a href="#guide/dripper">드리퍼</a><a href="#guide/filter">필터</a><a href="#guide/filter-flow">필터별 물 빠짐 비교</a><a href="#guide/assist">어시스트</a>
</div></section></article>`
    );
  }
  main.addEventListener("click", (e) => {
    if (e.target.closest(".tile")) {
      state.scroll = scrollY;
      if (["01", "02", "03"].includes(state.paper)) state.size = state.paper;
    }
  });

  const basics = document.createElement("template");
  basics.innerHTML = guide();
  const searchEntries = items.map((b) => ({
    href: detailsHref(b.id),
    title: b.brand + " " + b.name + (b.id === "wave" ? " 종이필터" : ""),
    summary: b.intro,
    keywords: searchable(b),
  }));
  searchEntries.push(
    {
      href: "#equipment",
      title: "장비 도감",
      summary: "장비 이름, 브랜드, 필터 규격으로 찾아보세요.",
    },
    {
      href: "#equipment/match",
      title: "필터 짝 맞추기",
      summary: "드리퍼와 호환되는 종이필터를 찾고 끼우는 법을 확인하세요.",
      keywords: Object.values(papers)
        .map((f) => [f.name, f.shape, f.fit].join(" "))
        .join(" "),
    },
    {
      href: "#equipment/basics",
      title: "장비 상식",
      summary: "필터의 모양과 사용법, 장비별 자주 묻는 질문",
      keywords: Array.from(
        basics.content.querySelectorAll("article > :not(.equipment-topics)"),
        (el) => el.textContent,
      ).join(" "),
    },
  );
  for (const { id, title, summary } of guideTopics) {
    searchEntries.push({
      href: "#" + topicRoute(id),
      title,
      summary: "장비 상식 · " + summary,
      keywords: basics.content.querySelector(`[data-topic="${id}"]`).textContent,
    });
  }
  function open(route, moveFocus) {
    const [section, page, id, preset] = route.split("/");
    const b = items.find((o) => route === "equipment/" + routes[o.id]);
    const listing = route === "equipment";
    const topic = guideTopics.find((item) => route === topicRoute(item.id));
    const school = route === "equipment/basics" || Boolean(topic);
    const matching = section === "equipment" && page === "match";
    root.hidden = !(listing || school || matching || b);
    if (root.hidden) {
      state.scroll = 0;
      return false;
    }
    if (b) detail(b);
    else if (school) main.replaceChildren(basics.content.cloneNode(true));
    else if (matching) match(id, preset);
    else catalog();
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
      (b
        ? b.brand + " " + b.name
        : school
          ? "장비 상식"
          : matching
            ? "필터 짝 맞추기"
            : "장비 도감") + " · 까망커피";
    if (moveFocus) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo(0, listing ? state.scroll : 0);
    }
    return true;
  }
  const art = { many, path, stroke, oval, grp, espresso, cream, palettes, device, filterDrawing };
  function preview(path) {
    const item = items.find((b) => detailsHref(b.id) === "#" + path);
    if (!item) return;
    return { title: item.brand + " " + item.name, image: ill(item) };
  }
  return { open, searchEntries, globalSearch, art, preview, count: items.length, originals:items, routes, ill };
})();
