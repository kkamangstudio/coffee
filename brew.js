(() => {
  const page = document.querySelector('[data-page="brew"]');
  const form = page.querySelector("form");
  const result = page.querySelector("[data-brew-result]");
  const status = result.querySelector("[role='status']");
  const details = result.querySelector("[data-brew-details]");
  const choices = {
    bean: {
      light: "약배전 원두 · 기본 레시피",
      cafeKaldi: "칼디스 카페 칼디 블렌드",
      other: "그 밖의 원두",
    },
    grinder: {
      encore: "바라짜 Encore",
      encoreEsp: "바라짜 Encore ESP",
      c40: "코만단테 C40 · 기본 축",
      other: "그 밖의 그라인더",
    },
    dripper: {
      v60_01: "하리오 V60 01",
      v60_02: "하리오 V60 02",
      kalita102: "칼리타 102-D",
      wave155: "칼리타 웨이브 155",
      wave185: "칼리타 웨이브 185",
    },
    technique: {
      pulse: "뜸들이기 + 나눠 붓기",
      continuous: "뜸들이기 + 한 번에 이어 붓기",
      center: "센터푸어 · 가운데에 붓기",
    },
  };
  const compatibleFilters = {
    v60_01: { v60Paper01: "하리오 V60 01 종이필터" },
    v60_02: { v60Paper02: "하리오 V60 02 종이필터" },
    kalita102: { kalitaPaper102: "칼리타 102 종이필터" },
    wave155: { wavePaper155: "칼리타 웨이브 155 종이필터" },
    wave185: { wavePaper185: "칼리타 웨이브 185 종이필터" },
  };

  // Public recipes match all four brewing inputs. Grinder settings match a model within that recipe.
  const recipes = [
    {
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
  ];

  function addOptions(select, options) {
    for (const [value, label] of Object.entries(options)) {
      select.add(new Option(label, value));
    }
  }

  for (const [name, options] of Object.entries(choices)) {
    addOptions(form.elements[name], options);
  }

  function updateFilters() {
    const options = compatibleFilters[form.elements.dripper.value];
    const select = form.elements.filter;
    select.replaceChildren(new Option("필터 선택", ""));
    if (options) addOptions(select, options);
    select.disabled = !options;
    page.querySelector("#brew-filter-help").textContent = options
      ? "고른 드리퍼에 맞는 필터만 표시돼요."
      : "드리퍼를 고르면 맞는 필터가 표시돼요.";
  }

  function renderPours(recipe) {
    let total = 0;
    const rows = recipe.pours.map(({ when, title, grams, instruction }) => {
      total += grams;
      const row = page.querySelector("#brew-pour-row").content.cloneNode(true);
      row.querySelector("[data-pour-when]").textContent = when;
      row.querySelector("[data-pour-title]").textContent = title;
      row.querySelector("[data-pour-grams]").textContent =
        "이번 +" + grams + "g · 저울 " + total + "g";
      row.querySelector("p").textContent = instruction;
      return row;
    });
    result.querySelector("[data-brew-pours]").replaceChildren(...rows);
  }

  function showRecipe() {
    const selected = Object.fromEntries(new FormData(form));
    const recipe = recipes.find((entry) =>
      ["bean", "dripper", "filter", "technique"].every(
        (key) => entry[key] === selected[key],
      ),
    );
    details.hidden = !recipe;
    if (!recipe) {
      status.textContent =
        "이 조합으로 공개된 레시피가 아직 없어요. 아래 조합을 골라 보거나 선택을 바꿔 주세요.";
      return;
    }

    // Verified records contain the full brew for the same grinder and the same four inputs.
    const verified = recipe.verifiedBrews?.[selected.grinder];
    const brew = verified ?? recipe;
    const setting = verified
      ? verified.setting
      : recipe.settings[selected.grinder];
    status.textContent = verified
      ? "실제 추출에서 확인한 값 · " + verified.date
      : "첫 추출용 시작값";
    result.querySelector("[data-brew-confirmation]").textContent = verified
      ? verified.note
      : "이 조합의 까망커피 실제 추출 확인값은 아직 없어요.";
    result.querySelector("[data-brew-grind]").textContent =
      setting || brew.grind;
    result.querySelector("[data-brew-grind-note]").textContent = setting
      ? choices.grinder[selected.grinder]
      : "이 모델의 눈금 자료 없음";
    result.querySelector("[data-brew-temp]").textContent = brew.temperature;
    result.querySelector("[data-brew-doses]").textContent =
      brew.coffeeGrams + "g / " + brew.waterGrams + "g";
    result.querySelector("[data-brew-prep]").textContent =
      "필터를 헹군 물을 비우고 가루 " +
      brew.coffeeGrams +
      "g을 담아 평평하게 정리해요. 저울을 0g으로 맞추고 타이머를 준비해요.";
    renderPours(brew);
    result.querySelector("[data-brew-finish]").textContent = brew.finish;
    result.querySelector("[data-brew-basis]").textContent = brew.basis;
    result.querySelector("[data-brew-sources]").replaceChildren(
      ...brew.sources.map(([title, url]) => {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = url;
        link.textContent = title;
        item.append(link);
        return item;
      }),
    );
  }

  form.addEventListener("change", (event) => {
    if (event.target === form.elements.dripper) updateFilters();
    details.hidden = true;
    status.textContent = "조합을 고르고 ‘내 조합 레시피 보기’를 눌러 주세요.";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showRecipe();
    result.querySelector("h2").focus();
  });
  page.querySelectorAll("[data-brew-example]").forEach((button, index) => {
    const { bean, dripper, filter, technique, exampleGrinder } = recipes[index];
    button.addEventListener("click", () => {
      form.elements.bean.value = bean;
      form.elements.grinder.value = exampleGrinder;
      form.elements.dripper.value = dripper;
      updateFilters();
      form.elements.filter.value = filter;
      form.elements.technique.value = technique;
      form.requestSubmit();
    });
  });
  updateFilters();
})();
