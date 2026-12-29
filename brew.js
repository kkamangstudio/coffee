const brewPage = (() => {
  const page = document.querySelector('[data-page="brew"]');
  const form = page.querySelector("form");
  const result = page.querySelector("[data-brew-result]");
  const back = page.querySelector("[data-brew-back]");
  const heading = page.querySelector("h1");
  const equipment = page.querySelector("[data-brew-equipment]");
  const resultHeading = result.querySelector("h2");
  const examples = result.querySelector("[data-brew-examples]");
  const status = result.querySelector("[role='status']");
  const details = result.querySelector("[data-brew-details]");
  const assistDetails = result.querySelector("[data-brew-assist]");
  const choices = {
    bean: {
      light: "약배전 원두",
      mediumDark: "중·강배전 원두",
      cafeKaldi: "칼디스 카페 칼디 블렌드",
      pinaColada: "커넥츠커피 콜롬비아 피나 콜라다",
      yirgacheffeG2: "에센티아팩토리 에티오피아 예가체프 G2",
      brazilDecaf: "에센티아팩토리 디카페인 브라질",
      colombiaDecaf: "에센티아팩토리 디카페인 콜롬비아",
      winterBreath: "오픈커피로스터스 겨울숨",
      other: "그 밖의 원두",
    },
    grinder: {
      encore: "바라짜 Encore",
      encoreEsp: "바라짜 Encore ESP",
      c40: "코만단테 C40 · 기본 축",
      ek43s: "말코닉 EK43S",
      hg10a: "와블리스 HG10a",
      other: "그 밖의 그라인더",
    },
    dripper: {
      v60_01: "하리오 V60 01",
      v60_02: "하리오 V60 02",
      kalita102: "칼리타 102-D",
      wave155: "칼리타 웨이브 155",
      wave185: "칼리타 웨이브 185",
      dv02: "빈플러스 DV02 트라이탄 12각",
    },
    technique: {
      pulse: "뜸들이기 + 나눠 붓기",
      continuous: "뜸들이기 + 한 번에 이어 붓기",
      center: "센터푸어 · 가운데에 붓기",
      doha139: "도하커피 정드립 1·3·9",
      doha155: "도하커피 정드립 1·5·5",
    },
  };
  const compatibleFilters = {
    v60_01: { v60Paper01: "하리오 V60 01 종이필터" },
    v60_02: { v60Paper02: "하리오 V60 02 종이필터" },
    kalita102: { kalitaPaper102: "칼리타 102 종이필터" },
    wave155: { wavePaper155: "칼리타 웨이브 155 종이필터" },
    wave185: { wavePaper185: "칼리타 웨이브 185 종이필터" },
    dv02: { wavePaper185: "웨이브 185 종이필터" },
  };

  const compatibleAssists = {
    v60_01: "vertical",
    v60_02: "vertical",
    wave155: "wave",
    wave185: "wave",
    dv02: "wave",
  };
  const assists = {
    vertical: { name: "빈플러스 V(D)형 · 하리오용", pourTime: "약 1분 10초" },
    wave: { name: "빈플러스 W형 · 웨이브용", pourTime: "약 1분 50초" },
  };

  const hg10aGrindSource = [
    "와블리스 · HG10a 핸드드립 분쇄 기준",
    "https://ecimg.cafe24img.com/pg174b97980334049/rlatjfk2/web/upload/NNEditor/20260619/32b29c9c334c56652a0afede0feb73fb.jpg",
  ];
  const dv02Source = [
    "빈플러스 · 트라이탄 웨이브 185 규격",
    "https://www.beanplus.kr/goods/goods_view.php?goodsNo=1000003983",
  ];
  const hg10aSetting = "영점에서 굵게 72클릭";
  const waveAssistStart = {
    grinder: "hg10a",
    exampleGrinder: "hg10a",
    dripper: "dv02",
    filter: "wavePaper185",
    assist: "wave",
    coffeeGrams: 20,
    setting: hg10aSetting,
  };
  const brazilDecaf = {
    bean: "brazilDecaf",
    beanNote:
      "브라질산 · EA(에틸아세테이트) 디카페인 · 풀시티 중배전. 판매처는 땅콩, 마카다미아, 다크초콜릿 향미를 소개해요.",
    beanSource: [
      "에센티아팩토리 · 디카페인 브라질 원두 정보",
      "https://essentiafactory.com/product/%EB%94%94%EC%B9%B4%ED%8E%98%EC%9D%B8-%EB%B8%8C%EB%9D%BC%EC%A7%88-%EC%9B%90%EB%91%90-%EC%BB%A4%ED%94%BC/73/",
    ],
  };
  const illustrations = {
    "dv02-bloom": "웨이브 필터 안에서 고르게 젖고 기포가 올라온 커피 가루",
    "dv02-first-pour": "가는 물줄기가 종이 벽 안쪽의 커피 가루에 닿는 모습",
    "dv02-second-pour": "서버에 커피가 모이는 동안 드리퍼에 다음 물을 붓는 모습",
    "dv02-pina-colada-center-pour":
      "가는 물줄기가 빈플러스 DV02의 원두층 한가운데에 닿는 모습",
    "dv02-finish-pour":
      "가루 표면이 드러나고 드리퍼 아래로 커피가 한 방울씩 떨어지는 모습",
    "dv02-dilute": "드리퍼를 옆에 내려놓고 서버에 담긴 커피에 뜨거운 물을 더하는 모습",
    "doha-v60-dry": "눈금 서버 위에 투명 V60을 올리고 마른 필터에 원두를 담은 모습",
    "doha-v60-wet": "종이 벽을 피해 원두층 바깥쪽을 적시는 가는 물줄기",
    "doha-v60-center": "투명 V60 원두층의 가운데에 가까이 붓는 물줄기",
    "doha-v60-dilute": "드리퍼를 치우고 서버에 담긴 원액에 물을 더하는 모습",
  };
  const essentiaDrip = {
    grinder: "hg10a",
    dripper: "dv02",
    filter: "wavePaper185",
    technique: "pulse",
    exampleGrinder: "hg10a",
    coffeeGrams: 20,
    waterGrams: 190,
    settings: { hg10a: hg10aSetting },
    pours: [
      {
        when: "0:00",
        title: "뜸들이기",
        grams: 40,
        illustration: "dv02-bloom",
        instruction:
          "타이머를 시작하고 마른 가루가 남지 않게 고루 적셔요. 30초까지 기다려요.",
      },
      {
        when: "0:30",
        title: "첫 번째 붓기",
        grams: 60,
        illustration: "dv02-first-pour",
        instruction:
          "가운데에서 바깥으로 원을 넓혔다가 다시 가운데로 돌아와요. 물줄기는 가루 위에 두세요.",
      },
      {
        when: "물이 거의 빠지면",
        title: "두 번째 붓기",
        grams: 50,
        illustration: "dv02-second-pour",
        instruction: "가루 표면이 보이기 시작하면 같은 방식으로 부어요.",
      },
      {
        when: "물이 거의 빠지면",
        title: "마지막 붓기",
        grams: 40,
        illustration: "dv02-second-pour",
        instruction:
          "물높이가 다시 가루 표면 가까이 내려오면 마지막 물을 부어요.",
      },
    ],
    finish:
      "물이 거의 빠지면 드리퍼를 들어 올려요. 전자책의 기본 기준은 뜸부터 약 1분 50초 이내에 원액 약 100mL를 받는 거예요.",
    finishIllustration: "dv02-finish-pour",
    dilution:
      "서버에 받은 원액에 뜨거운 물 100mL를 먼저 더하고 맛을 봐요. 진하면 조금씩 더해 농도를 맞춰요.",
    dilutionIllustration: "dv02-dilute",
  };

  const dohaMethods = [
    {
      technique: "doha139",
      id: "doha-139",
      title: "도하커피 1·3·9 · 중·강배전",
      bean: "mediumDark",
      temperature: "92°C",
      bloomSeconds: 30,
      extractRatio: 3,
      hotRatio: 9,
      iceMinRatio: 1.5,
      finalPour: "2:40~2:50 무렵",
      cardTime: 2663,
    },
    {
      technique: "doha155",
      id: "doha-155",
      title: "도하커피 1·5·5 · 약배전",
      bean: "light",
      temperature: "94~96°C",
      bloomSeconds: 50,
      extractRatio: 5,
      hotRatio: 5,
      iceMinRatio: 1,
      finalPour: "2:50 무렵",
      cardTime: 2675,
    },
  ];
  const dohaCombinations = [
    { suffix: "v60", dripper: "v60_01", filter: "v60Paper01", coffeeGrams: 15 },
    { suffix: "dv02", dripper: "dv02", filter: "wavePaper185", coffeeGrams: 30 },
  ];

  function dohaRecipe(method, { suffix, dripper, filter, coffeeGrams }) {
    const withV60 = dripper === "v60_01";
    const lightRoast = method.bean === "light";
    const extractMl = coffeeGrams * method.extractRatio;
    const centerIllustration = withV60 ? "doha-v60-center" : undefined;
    const settings = { hg10a: "영점에서 굵게 60클릭" };
    if (withV60) {
      settings.c40 = "기본 축 19~20클릭";
      settings.ek43s = "11~12";
    }

    return {
      id: method.id + "-" + suffix,
      title: method.title + (withV60 ? "" : " · DV02 응용"),
      bean: method.bean,
      dripper,
      filter,
      technique: method.technique,
      grinder: withV60 ? undefined : "hg10a",
      exampleGrinder: "hg10a",
      coffeeGrams,
      extractMl,
      temperature: method.temperature,
      grind: "950±100 μm",
      referenceGrinders: withV60 ? ["c40", "ek43s"] : undefined,
      settings,
      prep:
        `눈금이 있는 서버 위에 드리퍼를 올려요. 마른 필터에 원두 ${coffeeGrams}g을 담아 평평하게 펴고 저울을 0g에 맞춰요. 뜸을 들인 뒤에는 서버에 모이는 양을 보고 진행해요. 본 추출의 회차별 주입량과 총 주입량은 정해져 있지 않아요.`,
      prepIllustration: withV60 ? "doha-v60-dry" : undefined,
      pours: [
        {
          when: "타이머 시작 전",
          title: "뜸물이 다 들어간 뒤 타이머 켜기",
          grams: coffeeGrams,
          instruction:
            (lightRoast
              ? "가는 물줄기로 바깥쪽 가루까지 적셔요. 필터 벽에 직접 붓는 동작은 피해요."
              : "가는 물줄기로 가루를 천천히 적셔요.") +
            ` 준비한 뜸물을 다 부으면 타이머를 켜고 ${method.bloomSeconds}초 기다려요.`,
          illustration: withV60 && lightRoast ? "doha-v60-wet" : centerIllustration,
        },
        {
          when: "0:" + method.bloomSeconds,
          title: "가운데에 조금씩 붓기",
          quantity: "서버 · 1:30 전후 첫 방울 참고",
          instruction:
            "포트 주둥이를 원두 가까이 낮추고 가운데에 조금씩 부어요. 원액이 떨어지기 시작하면 물줄기를 서서히 늘려요. 신선한 원두는 첫 방울이 늦어질 수 있어요.",
          illustration: centerIllustration,
        },
        {
          when: "1:30 무렵부터",
          title: "가운데로 붓는 양 늘리기",
          quantity: lightRoast
            ? "서버 · 추출액이 조금씩 늘어나는지 확인"
            : `서버 · 2:30 무렵 약 ${coffeeGrams * 2}mL 참고`,
          instruction:
            "원두층이 크게 무너지지 않게 가운데 위주로 조금씩 더 부어요. 서버 눈금을 살피다가 마지막 붓기로 넘어가요.",
          illustration: centerIllustration,
        },
        {
          when: method.finalPour,
          title: "마지막 중앙 붓기",
          quantity: `서버 · 원액 ${extractMl}mL 목표`,
          instruction:
            "가운데 가까이에서 물줄기를 조금 굵게 해 수위를 올려요. 서버 눈금으로 원액량을 확인해요.",
          illustration: centerIllustration,
        },
      ],
      finish: `서버 눈금이 ${extractMl}mL에 닿으면 드리퍼를 바로 들어내요.`,
      dilution:
        `핫은 따뜻한 물 ${coffeeGrams * method.hotRatio}g을 원액에 더해요. 아이스는 물 ${coffeeGrams * method.iceMinRatio}~${coffeeGrams * 2}g을 섞은 뒤 얼음을 채운 잔에 따라요.`,
      dilutionIllustration: "doha-v60-dilute",
      basis:
        withV60
          ? "영상 카드의 15g 예시를 1인용 V60과 전용 필터에 적용했어요."
          : "영상 카드의 30g 환산과 칼리타 웨이브 적용에 관한 제작자 답글을 바탕으로 DV02와 웨이브 185에 적용한 시험 조합이에요. HG10a 60클릭은 와블리스 분쇄 그래프를 참고한 첫 잔 시작값이에요.",
      sources: [
        ["양지원 브루잉 다이어리 · 도하커피 레시피 카드", "https://www.youtube.com/watch?v=OuyH0SSzqsg&t=" + method.cardTime + "s"],
        ["양지원 · 입도 안내 댓글", "https://www.youtube.com/watch?v=OuyH0SSzqsg&lc=UgxuSTwqbN-9AYvdcC54AaABAg"],
        ...(withV60 ? [] : [
          ["양지원 · 웨이브 적용 답글", "https://www.youtube.com/watch?v=OuyH0SSzqsg&lc=UgwkAsYy3JJKvybUpuF4AaABAg"],
          dv02Source,
          hg10aGrindSource,
        ]),
      ],
    };
  }

  // A grinder restriction applies when the starting values were prepared for that model.
  const recipes = [
    {
      id: "light-v60",
      bean: "light",
      dripper: "v60_02",
      filter: "v60Paper02",
      technique: "pulse",
      exampleGrinder: "encore",
      coffeeGrams: 20,
      waterGrams: 320,
      temperature: "98°C",
      grind: "중간~중간보다 조금 굵게",
      settings: { encore: "다이얼 23", encoreEsp: "다이얼 25" },
      pours: [
        {
          when: "0:00",
          title: "뜸들이기",
          grams: 40,
          instruction:
            "타이머를 시작하고 가루 전체에 물을 부어요. 살짝 흔들거나 저어 마른 가루를 적신 뒤 30초까지 기다려요.",
        },
        {
          when: "0:30",
          title: "첫 번째 붓기",
          grams: 100,
          instruction:
            "가운데에서 바깥으로 원을 그리며 천천히 부어요. 종이 벽을 피해 가루 위에 붓고, 붓기를 마치면 약 10초 기다려요.",
        },
        {
          when: "약 10초 뒤",
          title: "두 번째 붓기",
          grams: 100,
          instruction:
            "같은 방식으로 원을 그려 붓고, 마치면 다시 약 10초 기다려요.",
        },
        {
          when: "약 10초 뒤",
          title: "마지막 붓기",
          grams: 80,
          instruction: "같은 방식으로 저울이 320g에 다다를 때까지 부어요.",
        },
      ],
      finish:
        "물이 다 빠지면 드리퍼를 들어 올려요. 바라짜는 3분 이내를 목표로 안내해요.",
      basis:
        "바라짜는 약배전 쪽의 원두로 V60 시작값을 제시해요. 원문에서 V60의 크기는 특정하지 않아, 이 화면에서는 20g을 담을 수 있는 V60 02와 전용 종이필터를 적용했어요. 약 100g씩 붓는 원문의 지시를 저울에서 따라가기 쉽게 100g·100g·80g으로 정리했어요.",
      sources: [
        [
          "바라짜 · V60 추출법과 모델별 시작 눈금",
          "https://www.baratza.com/en-us/blog/brew-guides/hario-v60-brew-guide",
        ],
        [
          "하리오 · V60 02 제품 규격",
          "https://globalhario.com/products/hario-v60-coffee-dripper-ceramic",
        ],
        [
          "하리오 · V60 크기별 필터",
          "https://www.hario-usa.com/collections/filters",
        ],
      ],
    },
    {
      id: "cafe-kaldi",
      bean: "cafeKaldi",
      dripper: "wave185",
      filter: "wavePaper185",
      technique: "continuous",
      exampleGrinder: "encore",
      coffeeGrams: 20,
      waterGrams: 320,
      temperature: "약 91~96°C",
      grind: "중간 굵기",
      settings: {},
      pours: [
        {
          when: "0:00",
          title: "뜸들이기",
          grams: 50,
          instruction:
            "타이머를 시작하고 가루 전체가 젖도록 고루 부어요. 30~45초까지 기다려요.",
        },
        {
          when: "0:30~0:45",
          title: "한 번에 이어 붓기",
          grams: 270,
          instruction:
            "작은 원을 그리며 천천히 이어 부어요. 저울이 320g을 가리키면 멈춰요.",
        },
      ],
      finish:
        "물이 다 빠지면 드리퍼를 들어 올려요. 칼디스의 단계별 안내는 약 2분 30초~3분을 기준으로 해요.",
      basis:
        "칼디스는 웨이브 185 가이드에서 카페 칼디 블렌드를 추천해요. 온도는 단계별 지침의 195~205°F를 섭씨로 반올림했어요. 뜸 물 40~60mL는 저울에서 따라 하기 쉽게 약 50g을 시작값으로 골랐어요.",
      sources: [
        [
          "칼디스 커피 · 웨이브 185 추출법과 추천 원두",
          "https://kaldiscoffee.com/blogs/recipes/kalita-wave-185-pour-over-how-to-beginner",
        ],
        [
          "칼리타 · 웨이브 185 드리퍼와 필터",
          "https://www.kalita.co.jp/products/waveseries/",
        ],
      ],
    },
    {
      id: "pina-colada",
      profile: "#bean/pina-colada",
      bean: "pinaColada",
      grinder: "hg10a",
      dripper: "dv02",
      filter: "wavePaper185",
      technique: "pulse",
      exampleGrinder: "hg10a",
      coffeeGrams: 15,
      waterGrams: 240,
      temperature: "92°C",
      settings: { hg10a: hg10aSetting },
      pours: [
        {
          when: "0:00",
          title: "뜸들이기",
          grams: 45,
          illustration: "dv02-bloom",
          instruction:
            "첫 물이 가루에 닿을 때 타이머를 시작해요. 가루 전체를 적시고 35초까지 기다려요.",
        },
        {
          when: "0:35",
          title: "첫 번째 붓기",
          grams: 95,
          illustration: "dv02-first-pour",
          instruction:
            "가운데에서 가는 물줄기로 작은 원을 그려요. 물이 종이 벽에 직접 닿지 않게 가루 위에 부어요.",
        },
        {
          when: "가루 표면이 보이면",
          title: "마지막 붓기",
          grams: 100,
          illustration: "dv02-pina-colada-center-pour",
          instruction:
            "앞서 부은 물이 내려가 가루 표면이 보이기 시작하면, 가는 물줄기를 원두층 가운데에 두고 저울이 240g을 가리킬 때까지 부어요.",
        },
      ],
      finish:
        "가루 위의 물이 사라지고 아래로 뜸하게 한 방울씩 떨어지면 드리퍼를 들어 올려요. 뜸 시작부터 2분 20초~3분을 첫 비교 기준으로 삼아요.",
      finishIllustration: "dv02-finish-pour",
      basis:
        "92°C와 240g 분할 주입은 이 조합에서 비교할 까망커피의 첫 잔 설정이에요. 분쇄는 와블리스의 일반 핸드드립 시작값인 영점에서 굵게 72클릭(한 바퀴 반)을 적용했어요.",
      sources: [
        [
          "커넥츠커피 · 콜롬비아 피나 콜라다 원두 정보",
          "https://www.connectscoffee.com/30/?idx=479",
        ],
        [
          "양지원 · 마지막 주입에서 센터푸어를 쓰는 방법",
          "https://www.youtube.com/watch?v=5Vkuin6M7gk&t=1018s",
        ],
        hg10aGrindSource,
        dv02Source,
      ],
    },
    {
      ...essentiaDrip,
      id: "yirgacheffe-g2",
      profile: "#bean/yirgacheffe-g2",
      bean: "yirgacheffeG2",
      temperature: "90°C",
      basis:
        "에센티아팩토리의 핸드드립 전자책 10~11쪽, 15~19쪽을 참고했어요. 시티 배전 권장 범위 89~92°C에서 90°C를 골랐고, 뜸 30초와 HG10a 영점에서 굵게 72클릭(한 바퀴 반)을 이 조합의 첫 잔 설정으로 잡았어요.",
      sources: [
        [
          "에센티아팩토리 · 예가체프 G2 원두 및 전자책 안내",
          "https://essentiafactory.com/product/%EC%97%90%ED%8B%B0%EC%98%A4%ED%94%BC%EC%95%84-%EC%98%88%EA%B0%80%EC%B2%B4%ED%94%84-g2-%EC%9B%90%EB%91%90-%EC%BB%A4%ED%94%BC/39/",
        ],
        hg10aGrindSource,
        dv02Source,
      ],
    },
    {
      ...essentiaDrip,
      ...brazilDecaf,
      id: "brazil-decaf",
      profile: "#bean/brazil-decaf",
      temperature: "87°C",
      basis:
        "에센티아팩토리의 핸드드립 전자책 8~11쪽과 15~19쪽에 나온 공통 드립법을 이 원두에 적용했어요. 풀시티 권장 범위 85~88°C에서 87°C를 골랐어요. 전자책은 드립용 분쇄 사진을 제시해요. 뜸 30초와 HG10a 영점에서 굵게 72클릭(한 바퀴 반)은 이 조합의 첫 잔 설정이에요.",
      sources: [
        brazilDecaf.beanSource,
        [
          "에센티아팩토리 · 핸드드립 전자책 신청 안내",
          "https://essentiafactory.com/article/%EC%9D%B4%EB%B2%A4%ED%8A%B8-%ED%98%9C%ED%83%9D/1/18163/",
        ],
        hg10aGrindSource,
        dv02Source,
      ],
    },
    {
      ...waveAssistStart,
      ...brazilDecaf,
      id: "brazil-decaf-wave-assist",
      title: "에센티아팩토리 디카페인 브라질 · W형 어시스트",
      profile: "#bean/brazil-decaf",
    },
    {
      ...essentiaDrip,
      id: "colombia-decaf",
      profile: "#bean/colombia-decaf",
      bean: "colombiaDecaf",
      temperature: "87°C",
      basis:
        "에센티아팩토리 핸드드립 전자책 8~11쪽, 15~19쪽의 공통 드립법을 적용했어요. 풀시티 권장 범위 85~88°C에서 87°C를 골랐어요. 원본 분쇄 기준은 드립용 분쇄 사진이에요. 뜸 30초와 HG10a 영점에서 굵게 72클릭(한 바퀴 반)은 이 장비 조합에서 시험할 시작값이에요.",
      sources: [
        [
          "에센티아팩토리 · 디카페인 콜롬비아 배전과 향미",
          "https://essentiafactory.com/web/upload/NNEditor/20260311/671687fdec0c6d6f7b4b9f57c83daa39.jpg",
        ],
        [
          "에센티아팩토리 · 핸드드립 전자책 신청 안내",
          "https://essentiafactory.com/article/%EC%9D%B4%EB%B2%A4%ED%8A%B8-%ED%98%9C%ED%83%9D/1/18163/",
        ],
        hg10aGrindSource,
        dv02Source,
      ],
    },
    {
      ...waveAssistStart,
      id: "winter-breath-wave-assist",
      title: "오픈커피로스터스 겨울숨 · W형 어시스트",
      bean: "winterBreath",
      profile: "#bean/winter-breath",
      beanNote: "겨울숨 첫 잔을 비교하기 위한 시작값이에요. 제조사는 평소 핸드드립보다 조금 곱게 갈도록 안내해요. 이 조합은 HG10a의 일반 핸드드립 시작점인 72클릭(한 바퀴 반)으로 시험해요.",
      beanSource: hg10aGrindSource,
      finish: "어시스트와 드리퍼를 함께 들어내고 서버를 가볍게 돌려 섞어요. 한 김 식혀 맛보고, 진하면 컵에 뜨거운 물을 10g씩 더해 보세요.",
    },
    ...dohaMethods.flatMap((method) =>
      dohaCombinations.map((combination) => dohaRecipe(method, combination)),
    ),
  ];

  function addOptions(select, options) {
    for (const [value, label] of Object.entries(options)) {
      select.add(new Option(label, value));
    }
  }

  for (const [name, options] of Object.entries(choices)) {
    addOptions(form.elements[name], options);
  }

  function updateEquipment() {
    const dripper = form.elements.dripper.value;
    const options = compatibleFilters[dripper];
    const select = form.elements.filter;
    select.replaceChildren(new Option("필터 선택", ""));
    if (options) addOptions(select, options);
    select.disabled = !options;
    page.querySelector("#brew-filter-help").textContent = options
      ? "고른 드리퍼에 맞는 필터만 표시돼요."
      : "드리퍼를 고르면 맞는 필터가 표시돼요.";

    const assist = compatibleAssists[dripper];
    const assistSelect = form.elements.assist;
    assistSelect.replaceChildren(new Option("사용 안 함", ""));
    if (assist) assistSelect.add(new Option(assists[assist].name, assist));
    assistSelect.disabled = !assist;
    page.querySelector("[data-assist-help]").textContent = assist
      ? "직접 부을 때는 ‘사용 안 함’을 고르세요."
      : dripper
        ? "이 드리퍼에 공개된 호환 어시스트 정보가 없어요."
        : "드리퍼를 고르면 맞는 어시스트가 표시돼요.";
  }

  function updateTechnique() {
    const usingAssist = Boolean(form.elements.assist.value);
    const technique = form.elements.technique;
    technique.disabled = usingAssist;
    technique.parentElement.hidden = usingAssist;
    form.querySelector("[data-assist-technique]").hidden = !usingAssist;
    const submit = form.querySelector("button[type='submit']");
    submit.formNoValidate = usingAssist;
    submit.textContent = usingAssist
      ? "어시스트 추출 순서 보기"
      : "내 조합 레시피 보기";
    return usingAssist;
  }

  function renderIllustration(container, illustration) {
    container.querySelector(":scope > img")?.remove();
    container.classList.toggle("brew-with-illustration", Boolean(illustration));
    if (!illustration) return;

    const image = document.createElement("img");
    image.src = "./assets/" + illustration + ".webp";
    image.alt = illustrations[illustration];
    image.width = 508;
    image.height = 508;
    image.loading = "lazy";
    container.prepend(image);
  }

  function renderPours(recipe) {
    let total = 0;
    const rows = recipe.pours.map(
      ({ when, title, grams, quantity, instruction, illustration }) => {
        if (grams !== undefined) total += grams;
        const row = page
          .querySelector("#brew-pour-row")
          .content.cloneNode(true);
        row.querySelector("[data-pour-when]").textContent = when;
        row.querySelector("[data-pour-title]").textContent = title;
        row.querySelector("[data-pour-grams]").textContent =
          quantity ?? ("이번 +" + grams + "g · 저울 " + total + "g");
        row.querySelector("p").textContent = instruction;
        renderIllustration(row.firstElementChild, illustration);
        return row;
      },
    );
    result.querySelector("[data-brew-pours]").replaceChildren(...rows);
  }

  function showRecipe() {
    const selected = Object.fromEntries(new FormData(form));
    const recipe = recipes.find(
      (entry) =>
        (!entry.grinder || entry.grinder === selected.grinder) &&
        ["bean", "dripper", "filter"].every(
          (key) => entry[key] === selected[key],
        ) &&
        (selected.assist
          ? entry.assist === selected.assist
          : !entry.assist && entry.technique === selected.technique),
    );
    renderRecipe(recipe, selected.assist, selected.grinder);
  }

  function renderRecipe(recipe, assistType, grinder, verified) {
    const assist = verified ? undefined : assists[assistType];
    assistDetails.hidden = !assist;
    if (assist) {
      details.hidden = true;
      status.textContent = recipe
        ? "첫 추출용 시작값"
        : "빈플러스 설명서 · 1인분 기본 추출법";
      const assistHeading = assistDetails.querySelector("h3");
      assistHeading.hidden = form.hidden;
      assistHeading.textContent = recipe
        ? choices.bean[recipe.bean]
        : assist.name;
      assistDetails.querySelector("[data-assist-combination]").hidden = !recipe;
      assistDetails.querySelector("[data-assist-default]").hidden = Boolean(recipe);
      assistDetails.querySelector("[data-assist-dose]").textContent =
        (recipe?.coffeeGrams ?? 20) + "g";
      assistDetails.querySelector("[data-assist-prep-grind]").textContent = recipe
        ? choices.grinder[recipe.grinder] + "를 " + recipe.setting + "에 맞춰 간 원두를"
        : "평소 핸드드립보다 조금 곱게 간 원두를";
      assistDetails.querySelector("[data-assist-finish]").textContent =
        recipe?.finish ?? "드리퍼를 들어내고 맛을 봐요. 진하게 느껴지면 받은 커피에 물을 조금씩 더해요.";
      if (recipe) {
        assistDetails.querySelector("[data-assist-profile]").href = recipe.profile;
        assistDetails.querySelector("[data-assist-bean-note]").textContent =
          recipe.beanNote;
        assistDetails.querySelector("[data-assist-grind]").textContent =
          choices.grinder[recipe.grinder] + " · " + recipe.setting;
        const beanSource = assistDetails.querySelector("[data-assist-bean-source]");
        [beanSource.textContent, beanSource.href] = recipe.beanSource;
      }
      assistDetails.querySelector("[data-assist-pour-time]").textContent =
        assist.pourTime;
      return;
    }
    details.hidden = !recipe;
    if (!recipe) {
      status.textContent =
        "이 조합으로 공개된 레시피가 아직 없어요. 아래 조합을 골라 보거나 선택을 바꿔 주세요.";
      return;
    }

    const brew = verified ?? recipe;
    const setting = verified?.setting ?? recipe.settings?.[grinder];
    const referenceSettings = (recipe.referenceGrinders ?? Object.keys(recipe.settings ?? {}))
      .map((model) => choices.grinder[model] + " " + recipe.settings[model])
      .join(" · ");
    status.textContent = verified
      ? "실제 추출에서 확인한 값 · " + verified.date
      : recipe.grinder || !form.hidden ? "첫 추출용 시작값" : "레시피 기준";
    result.querySelector("[data-brew-confirmation]").textContent = [
      recipe.beanNote,
      verified?.note,
    ]
      .filter(Boolean)
      .join(" ");
    const profile = recipe.profile;
    const profileLink = details.querySelector("[data-brew-bean-profile]");
    profileLink.hidden = !profile;
    if (profile) profileLink.href = profile;
    else profileLink.removeAttribute("href");
    result.querySelector("[data-brew-grind]").textContent =
      setting && recipe.referenceGrinders?.includes(grinder)
        ? setting + " · " + brew.grind
        : setting || brew.grind;
    result.querySelector("[data-brew-grind-note]").textContent = setting
      ? choices.grinder[grinder]
      : grinder ? "이 모델의 눈금 자료 없음" : referenceSettings;
    result.querySelector("[data-brew-temp]").textContent = brew.temperature;
    result.querySelector("[data-brew-dose-label]").textContent = brew.extractMl
      ? "원두 / 서버 목표 원액"
      : "원두 / 주입할 물";
    result.querySelector("[data-brew-doses]").textContent = brew.extractMl
      ? `${brew.coffeeGrams}g / ${brew.extractMl}mL`
      : `${brew.coffeeGrams}g / ${brew.waterGrams}g`;
    const prep = result.querySelector("[data-brew-prep]");
    prep.querySelector("p").textContent =
      brew.prep ??
      `필터를 헹군 물을 비우고 가루 ${brew.coffeeGrams}g을 담아 평평하게 정리해요. 저울을 0g으로 맞추고 타이머를 준비해요.`;
    renderIllustration(prep, brew.prepIllustration);
    renderPours(brew);
    const finish = result.querySelector("[data-brew-finish]");
    finish.querySelector("p").textContent = brew.finish;
    renderIllustration(finish, brew.finishIllustration);
    const dilution = result.querySelector("[data-brew-dilution]");
    dilution.hidden = !brew.dilution;
    dilution.querySelector("p").textContent = brew.dilution ?? "";
    renderIllustration(
      dilution.querySelector(".brew-after-step"),
      brew.dilutionIllustration,
    );
    const dohaConversion = !verified && grinder === "hg10a" && recipe.referenceGrinders;
    result.querySelector("[data-brew-basis]").textContent = dohaConversion
      ? brew.basis + " HG10a 60클릭은 와블리스 분쇄 그래프를 참고한 첫 잔 시작값이에요."
      : brew.basis;
    const sources = dohaConversion ? [...brew.sources, hg10aGrindSource] : brew.sources;
    result.querySelector("[data-brew-sources]").replaceChildren(
      ...sources.map(([title, url]) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = url;
        link.textContent = title;
        item.append(link);
        return item;
      }),
    );
  }

  function selectRecipe({ bean, dripper, filter, technique, assist, exampleGrinder }, grinder = exampleGrinder) {
    form.elements.bean.value = bean;
    form.elements.grinder.value = grinder;
    form.elements.dripper.value = dripper;
    updateEquipment();
    form.elements.assist.value = assist ?? "";
    updateTechnique();
    form.elements.filter.value = filter;
    form.elements.technique.value = technique ?? "";
    form.requestSubmit();
  }

  function showToolPrompt() {
    details.hidden = true;
    assistDetails.hidden = true;
    status.textContent = "조합을 고르고 ‘내 조합 레시피 보기’를 눌러 주세요.";
  }

  function setMode(reader, backRoute, backLabel) {
    form.hidden = reader;
    examples.hidden = reader;
    equipment.hidden = true;
    page.querySelector(".brew-layout").classList.toggle("brew-reader", reader);
    back.href = "#" + backRoute;
    back.textContent = "← " + backLabel;
    resultHeading.textContent = reader ? "추출 순서" : "내 조합 레시피";
    if (reader) page.dataset.category = backRoute;
    else delete page.dataset.category;
  }

  form.addEventListener("change", (event) => {
    if (event.target === form.elements.dripper) updateEquipment();
    if (updateTechnique()) {
      showRecipe();
      return;
    }
    showToolPrompt();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showRecipe();
    resultHeading.focus();
  });
  page.querySelectorAll("[data-brew-example]").forEach((button, index) => {
    button.addEventListener("click", () => {
      selectRecipe(recipes[index]);
    });
  });
  updateEquipment();

  return {
    // Read-only calculator input for the published guide. Its last two pour
    // starts depend on drawdown, so there are no fixed times for them.
    comparisonGuide() {
      const r = recipes.find((item) => item.id === "brazil-decaf");
      if (!r || r.grinder !== "hg10a" || r.dripper !== "dv02" ||
          r.filter !== "wavePaper185") return null;
      return {
        id: r.id,
        name: "디카페인 브라질",
        cues: r.pours.map((p) => p.when),
        rawGrams: 100, // Guide calls for about 100 mL of concentrate.
        input: {
          dose: String(r.coffeeGrams), water: String(r.waterGrams),
          temp: String(parseFloat(r.temperature)), dilution: "100",
          method: "drip", dripper: "DV02", filter: "wave",
          grinder: "HG10a", grind: "click", grindValue: r.settings.hg10a.match(/(\d+)클릭/)?.[1],
          mode: "steps", end: "stop", stop: "1:50",
          rows: r.pours.map(({ when, grams }) => ({
            start: /^\d+:\d\d$/.test(when) ? when : "", duration: "", grams: String(grams),
          })),
        },
      };
    },
    searchEntries: recipes.map(({ id, title, bean, beanNote, profile, dripper, filter, grinder, technique, assist }) => {
      const equipment = [choices.dripper[dripper], choices.grinder[grinder],
        assists[assist]?.name ?? choices.technique[technique]].filter(Boolean).join(" · ");
      return {
        href: "#brew?recipe=" + id,
        title: title ?? choices.bean[bean],
        equipment,
        related: [
          profile,
          dripper === "dv02" && "#equipment/dv02",
          filter === "wavePaper185" && "#equipment/wave-185-filter",
          grinder === "hg10a" && "#equipment/hg10a",
          assist === "wave" && "#equipment/assist",
        ].filter(Boolean),
        adapted: Boolean(grinder),
        summary: [grinder ? "첫 추출용 시작값" : "핸드드립 레시피", equipment, beanNote].filter(Boolean).join(" · "),
      };
    }),
    publishedBrews: recipes.flatMap((recipe) =>
      Object.entries(recipe.verifiedBrews ?? {}).map(([grinder, record]) => ({
        href: "#brew?" + new URLSearchParams({ recipe: recipe.id, grinder }),
        title: (recipe.title ?? choices.bean[recipe.bean]) + " · 컵노트",
        summary: [record.date, choices.dripper[recipe.dripper], choices.grinder[grinder], record.note].join(" · "),
      })),
    ),
    openRecipe(id, grinder) {
      const recipe = recipes.find((entry) => entry.id === id);
      const records = recipe?.verifiedBrews;
      const verified = records && Object.hasOwn(records, grinder) ? records[grinder] : undefined;
      setMode(true, verified ? "my-recipes" : "recipes", verified ? "컵노트" : "레시피");
      if (!recipe) {
        heading.textContent = "레시피를 찾을 수 없어요";
        details.hidden = true;
        assistDetails.hidden = true;
        result.hidden = true;
        return;
      }
      heading.textContent = recipe.title ?? choices.bean[recipe.bean];
      equipment.textContent = [
        choices.dripper[recipe.dripper],
        compatibleFilters[recipe.dripper][recipe.filter],
        assists[recipe.assist]?.name ?? choices.technique[recipe.technique],
      ].join(" · ");
      equipment.hidden = false;
      result.hidden = false;
      renderRecipe(recipe, recipe.assist, verified ? grinder : recipe.grinder, verified);
    },
    openTool() {
      setMode(false, "know", "추출 가이드");
      heading.textContent = "내 장비로 조합하기";
      result.hidden = false;
      form.reset();
      updateEquipment();
      updateTechnique();
      showToolPrompt();
    },
  };
})();
