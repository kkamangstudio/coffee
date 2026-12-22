const homePage = (() => {
  const root = document.getElementById("landing");
  const find = (selector) => root.querySelector(selector);
  const page = document.documentElement;
  const mode = window.matchMedia("(prefers-color-scheme: dark)");
  const themeButton = find("#theme");
  const moon = themeButton.innerHTML;
  const sun =
    '<svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/></svg>';
  function applyTheme(dark) {
    page.style.colorScheme = dark ? "dark" : "light";
    page.classList.toggle("night", dark);
    themeButton.setAttribute("aria-pressed", dark);
    themeButton.innerHTML = dark ? sun : moon;
  }
  applyTheme(mode.matches);
  mode.addEventListener("change", (event) => applyTheme(event.matches));
  themeButton.addEventListener("click", () =>
    applyTheme(!page.classList.contains("night")),
  );
  find("footer a").addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo(0, 0);
    find(".sign").focus();
  });

  const arrow =
    '<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
  function shortcuts(icons) {
    const catalogs = [
      [
        "guide/beans",
        "원두",
        beanLibrary.profiles.size + "종",
        "배전도와 향미로 고르기",
      ],
      [
        "equipment",
        "장비",
        equipmentLibrary.count + "종",
        "사용법과 호환 필터 찾기",
      ],
      [
        "recipes",
        "레시피",
        recipeLibrary.count + "개",
        "준비물부터 추출 순서까지",
      ],
    ];
    find(".portals").innerHTML = catalogs
      .map(
        ([target, name, count, desc], i) => `<a href="#${target}">
      <svg aria-hidden="true" class="piece" viewBox="0 0 300 245" stroke-linejoin="round" stroke-linecap="round">
        <ellipse cx="150" cy="208" rx="108" ry="14" fill="#72472828"/>${icons[i]}
      </svg>
      <div><strong>${name} 도감</strong> <small>${count}</small><span>${desc}</span></div>${arrow}</a>`,
      )
      .join("");
  }

  const choices = [
    {
      label: "산미 · 향",
      color: "#af492a",
      recipe: "switch-emi",
      bean: "yirgacheffe-g2",
      notes: "부드러운 산미 · 홍차",
      tip: "두 번째 물을 중앙에 부어 예가체프의 산미와 향을 살려 보세요.",
    },
    {
      label: "단맛",
      color: "#c68a20",
      recipe: "switch-nelson",
      bean: "colombia-decaf",
      notes: "캐러멜 · 코코넛",
      tip: "캐러멜 향이 나는 원두로 두 잔을 내려 단맛을 느껴 보세요.",
    },
    {
      label: "진한 원액",
      color: "#70402b",
      recipe: "doha-139",
      bean: "brazil-decaf",
      notes: "땅콩 · 다크초콜릿",
      tip: "고소한 브라질 원두로 진한 원액을 내린 뒤 물을 더해 농도를 맞춰 보세요.",
    },
    {
      label: "아이스",
      color: "#397a79",
      recipe: "switch-kim",
      bean: "yirgacheffe-g2",
      notes: "약배전 · 홍차",
      tip: "예가체프는 약배전 순서로 내리고 얼음 위에 부어 시원하게 즐겨 보세요.",
    },
  ];
  const equipmentNotes = {
    "#equipment/v60-neo-01": "소형 V60 규격 예시",
    "#equipment/hario-switch": "밸브로 침지 시간 조절",
  };
  function link(label, item, description) {
    return `<a href="${item.href}"><div class="pic">${item.image}</div>
      <div><small>${label}</small><strong>${item.title}</strong><span>${description}</span></div>${arrow}</a>`;
  }
  function recommendations() {
    const options = [];
    for (const choice of choices) {
      const bean = beanLibrary.profiles.get(choice.bean);
      const recipe = recipeLibrary.preview(choice.recipe, choice.bean);
      if (!bean || !recipe || !equipmentNotes[recipe.gear.href]) continue;
      options.push({
        choice,
        recipe,
        bean: {
          title: bean.title,
          href: "#bean/" + choice.bean,
          image: `<img class="scene" alt="" src="./assets/beans/${choice.bean}.webp">`,
        },
      });
    }
    if (!options.length) {
      find(".pairing").hidden = true;
      return;
    }
    const tastes = find(".tastes");
    tastes.innerHTML = options
      .map(
        ({ choice }) =>
          `<button type="button" style="--dot:${choice.color}" aria-controls="chosen">${choice.label}</button>`,
      )
      .join("");
    const buttons = tastes.querySelectorAll("button");
    function select(index) {
      buttons.forEach((button, i) =>
        button.setAttribute("aria-pressed", i === index),
      );
      const { choice, bean, recipe } = options[index];
      find("#chosen").innerHTML = `<div class="blend">
        ${link("원두", bean, choice.notes)}
        ${link("장비", recipe.gear, equipmentNotes[recipe.gear.href])}
        ${link("레시피", recipe, recipe.byline)}
      </div>
      <div class="hint"><p>${choice.tip}</p><a href="${recipe.href}/steps">한 단계씩 따라 하기 ${arrow}</a></div>`;
    }
    buttons.forEach((button, index) =>
      button.addEventListener("click", () => select(index)),
    );
    select(0);
  }

  function show() {
    if (find(".portals").firstElementChild) return;
    initOriginMap(find(".atlas"), beanLibrary.profiles);
    shortcuts(drawShortcuts());
    recommendations();
  }
  return { show };
})();

function drawShortcuts() {
  const {
    many,
    grp: g,
    path: p,
    stroke: l,
    oval: o,
    device,
  } = equipmentLibrary.art;
  const k = "#422a1d",
    ivory = "#fff1d2";
  const bean = (x, y, rot, z = 1) =>
    g(
      `translate(${x} ${y}) rotate(${rot}) scale(${z})`,
      o(0, 0, 13, 8, "#67351f", k, 1.5) +
        p("M-12 0Q-6-13 10-4Q-2-6-12 0", "#b77141") +
        l("M-12 1C-2-6 1 5 12-1", "#d59a5f", 1.7),
    );
  const leaf = (x, y, r, s, c = "#174a3c") =>
    g(
      `translate(${x} ${y}) rotate(${r}) scale(${s})`,
      p(
        "M0 0C-37-19-15-56 0-85C7-65 26-59 21-37Q20-15 0 0",
        c,
        "#143b31",
        1.3,
      ) +
        p("M0-1Q-10-36 0-82C-10-53-39-27 0-1", "#68a67b66") +
        l("M1 5Q-9-28 0-78", "#d0ba76", 1.6) +
        many(5, (i) =>
          l(
            `M-3 ${-10 - i * 10}q-11-7 -13-16m13 16q15-8 19-20`,
            "#c4c68399",
            0.95,
          ),
        ),
    );
  function branch() {
    return (
      l("M0 30Q103-61 107-184", "#523925", 5) +
      [
        [14, 15, -36, 1.3],
        [25, 0, 85, 1.35],
        [48, -22, -23, 1.2],
        [53, -29, 65, 1.2],
        [87, -64, -45, 1.1],
        [85, -70, 65, 1.25],
        [90, -96, -24, 1],
        [98, -111, 57, 0.99],
        [103, -143, -18, 0.9],
        [102, -148, 35, 0.74],
      ]
        .map(([x, y, r, s], i) =>
          leaf(x, y, r, s, ["#225641", "#2f6551", "#174333", "#478266"][i % 4]),
        )
        .join("") +
      many(14, (i) =>
        g(
          `translate(${31 + 5 * i + (i % 3) * 6} ${-3 - 10 * i + Math.sin(i) * 14}) rotate(${i * 97})`,
          o(0, 0, 9, 11, i % 2 ? "#bd4224" : "#de682f", "#6d2f1d", 1.5) +
            o(-3, -4, 2, 3, "#ffe7ad") +
            l("M-3 6l4 1", "#7f2717", 1.5),
        ),
      )
    );
  }
  const book =
    p(
      "M8 43Q85 22 128 47Q186 25 249 44L264 183Q202 163 130 190Q47 166 0 184Z",
      "#903e27",
      k,
      3,
    ) +
    p(
      "M16 38Q75 16 129 41Q192 16 242 39L255 173Q196 154 130 182Q64 154 8 174Z",
      ivory,
      k,
      3,
    ) +
    l("M129 42L130 176", "#bb945c", 3) +
    many(6, (i) => l(`M155 ${61 + i * 16}q32-12 72-5`, "#c39161", 3)) +
    g("translate(23 45) scale(.32)", device("neo")) +
    l("M38 129q39-5 65 6M37 144q26-5 50 2", "#b47a51", 3) +
    p("M193 31v55l11-12 12 7-3-50Z", "#b7502b", k, 1.5);
  return [
    g("translate(63 191) rotate(6) scale(.89)", branch()) +
      bean(166, 181, -15, 2.2) +
      bean(221, 192, 33, 2.25) +
      bean(207, 144, 40, 1.7),
    device("dv02"),
    g("translate(16 8) rotate(-7 130 110)", book),
  ];
}
