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
    if (find(".panorama").firstElementChild) return;
    const { panorama, icons } = drawHome();
    find(".panorama").innerHTML = panorama;
    shortcuts(icons);
    recommendations();
  }
  return { show };
})();

function drawHome() {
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
  const sun =
    o(326, 108, 60, 60, "var(--sun)") +
    o(326, 108, 69, 69, "none", "#ffe9b474", 1.5);
  const cloud = (x, y, s) =>
    g(
      `translate(${x} ${y}) scale(${s})`,
      p(
        "M0 4q10-10 28-7q7-19 32-11q20-32 51-4q6 8 6 10q17-4 21 5q18-1 23 7Z",
        "var(--cloud)",
      ) + l("M27 13h72m11 0h16", "var(--cloud)", 3),
    );
  const cottage = (x, y, s) =>
    g(
      `translate(${x} ${y}) scale(${s})`,
      p("M0 0h78v32H0Z", "#d0aa73") +
        p("M2 0l18-19 18 19v32H2Z", "#ffe0a0") +
        p("M-4 2l23-25h45L85 2H36L19-15L3 2Z", "#95472a") +
        p("M13 13h10v19H13ZM45 9h10v12H45ZM62 9h9v12H62Z", "#4c4533") +
        o(19, 3, 3, 3, "#7c502b") +
        l("M52-18v-14", "#914127", 6),
    );
  const trees = (x, y, w, n, z) =>
    many(n, (i) => {
      let a = 7 + Math.abs(Math.cos(i * 13.2)) * 12;
      return g(
        `translate(${x + (i * w) / n} ${y + 7 * Math.cos(i * 0.23)}) scale(${z})`,
        p(
          `M0 15Q-12 9 0 ${-a * 2}Q12 10 0 15`,
          i % 2 ? "var(--tree)" : "var(--forest)",
        ),
      );
    });
  const bg = `<defs>
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset=".57" stop-color="var(--haze)"/></linearGradient>
<linearGradient id="wood" x2="0" y2="1"><stop stop-color="var(--wood1)"/><stop offset="1" stop-color="var(--wood2)"/></linearGradient>
<filter id="paperGrain"><feTurbulence type="fractalNoise" baseFrequency=".73" numOctaves="3" stitchTiles="stitch"/></filter>
</defs>
<path fill="url(#sky)" d="M-320 0H1300V390H-320Z"/>
<g class="stars">${many(44, (i) => o((i * 187.35) % 923, (i * i * 53.5) % 162, i % 3 ? 1 : 2, 1.5, "#ffe7bd"))}</g>
${sun}${cloud(135, 83, 0.75)}${cloud(367, 68, 0.86)}${cloud(568, 126, 0.9)}${cloud(636, 58, 1.3)}
${many(3, (i) => l(`M${216 + 24 * i} ${56 - 12 * (i % 2) + 4 * i}q6-1 10 6q3-7 11-8`, "var(--bird)", 1.8))}
<path fill="var(--rock)" d="M-300 132Q-25 21 216 137T557 120T776 130Q980 50 1300 108V312H-300Z"/>
<path fill="var(--hill)" d="M-300 177Q84 187 194 134Q256 114 334 170Q424 223 557 153Q621 119 760 165T1300 105V318H-300Z"/>
<path fill="var(--far)" d="M-300 220Q-15 113 180 176Q285 218 462 160Q563 113 656 180Q810 110 1300 153V320H-300Z"/>
${trees(90, 189, 168, 23, 0.69)}${trees(232, 210, 213, 30, 0.56)}${trees(626, 188, 300, 48, 0.8)}
${cottage(205, 174, 0.7)}${cottage(258, 189, 0.43)}${cottage(668, 167, 0.62)}
<path fill="var(--grass)" d="M-320 194Q98 148 320 217Q503 267 655 190Q763 146 1300 194V320H-320Z"/>
${many(19, (i) => l(`M${70 + 12 * i} ${179 + Math.pow(i, 1.6) / 2.35}Q${20 + i * 14} 208 ${-110 + i * 18} 276`, "var(--straw)", 2.4))}
<path fill="var(--forest)" d="M-320 242Q164 271 345 213T613 211Q750 242 900 171T1300 220V310H-320Z"/>
${trees(88, 260, 330, 40, 1.18)}${trees(538, 238, 310, 38, 1.32)}
<path fill="var(--tree)" d="M-320 267Q324 219 569 261T1300 192V303H-320Z"/>
<path fill="url(#wood)" d="M-320 277H1300V390H-320Z"/>
${many(90, (i) => l(`M${((i * 149) % 1100) - 82} ${280 + ((i * 17.3) % 110)}h${11 + (i % 7) * 15}`, i % 2 ? "#fff1c02b" : "#69371d26", 1.3))}
${l("M-320 284H1300M-320 321H1300M-320 368H1300", "#57341e55", 1.3)}
`;
  const bag =
    p("M0 0H111L130 143L122 155H-12L-17 146Z", "#d59456", k, 2.1) +
    p("M6 14H102L114 143L-8 144Z", "#f2ca8b") +
    p("M110 8L126 144L114 151L103 20Z", "#a0633b") +
    l("M4 6H108M5 10H108M-9 146H115", "#ac6b3c", 2) +
    p("M15 39H92L96 121H10Z", "#275144", k, 1.4) +
    o(53, 71, 21, 21, "#ffdb9e") +
    p("M31 77l15-20 10 14 7-9 13 19-23 8Z", "#bb5932") +
    l("M31 99H75M42 106H64", "#ffde9b", 2) +
    l("M0 30L7 20M100 28L88 19M116 132L101 122M-6 133L0 126", "#b9834c", 1.5);
  const cup =
    o(5, 4, 92, 15, "#39231955") +
    p("M-86-12Q-60 14 58 5Q83 2 89-11Z", "#bc8252", k, 2) +
    o(0, -12, 87, 12, "#fbe9be", k, 2) +
    o(0, -13, 65, 7, "#d5ad7b") +
    l("M43-65C96-86 88-31 47-34", k, 16) +
    l("M43-65C96-86 88-31 47-34", "#fce3bb", 11) +
    p("M-60-74Q-54-9-13-12H15Q54-10 60-74Z", "#fff1ce", k, 2.7) +
    p("M-58-68Q-52-12-11-14Q-36-32-37-68Z", "#dfb787") +
    l("M-57-58Q-1-45 57-58", "#ae5935", 3) +
    o(0, -74, 60, 13, "#fff5d9", k, 2.4) +
    o(0, -72, 51, 9, "#874621") +
    o(0, -70, 47, 7, "#512614") +
    l("M-30-71Q-8-77 13-74", "#d88941", 2) +
    many(3, (i) =>
      l(
        `M${-18 + 19 * i} -101c19-25 -18-26 0-${41 + 12 * (i % 2)}`,
        "#fff7dcce",
        3,
      ),
    );
  const carafe =
    l("M60-106C158-127 101-52 80-39", k, 19) +
    l("M62-106C156-127 101-52 80-39", "#b4d5c5", 13) +
    l("M72-110Q123-121 106-79", ivory, 3) +
    p(
      "M-83-124H64V-91L95-25Q100 0 73 1Q0 8-73 1Q-102 0-94-26L-64-91V-111Z",
      "#d1e4d3ed",
      k,
      2.6,
    ) +
    p(
      "M-70-63L-88-24Q-93-6-70-5Q4 3 69-6Q90-9 87-25L70-63Z",
      "#64311b",
      "#462016",
      1.8,
    ) +
    o(0, -63, 70, 9, "#aa5622", k, 1.7) +
    o(2, -62, 60, 6, "#793719") +
    l("M-56-90L-79-26Q-81-17-72-16", "#fffbd9", 6) +
    l("M55-89L79-29", "#f9d69c99", 4) +
    many(5, (i) => l(`M32 ${-87 + 14 * i}h${i % 2 ? 12 : 20}`, ivory, 1.9)) +
    o(0, -79, 3, 6, "#9e4e22");
  const cone =
    g(
      "translate(-117 -277) scale(.78)",
      device("neo")
        .replaceAll("#cd7633", "#1a6459")
        .replaceAll("#f6b961", "#89bb9f")
        .replaceAll("#7d3923", "#123e36"),
    ) +
    o(0, -239, 61, 9, "#734122", k, 1.5) +
    o(0, -239, 50, 6, "#45241a") +
    l("M-24-240Q-6-244 6-241", "#d8925c", 2) +
    many(3, (i) =>
      l(
        `M${-23 + 24 * i} -264c18-15-20-20 0-${36 + 12 * (i % 2)}`,
        "#fff8dbdc",
        3,
      ),
    );
  const serving = g(
    "translate(493 333)",
    o(9, 1, 140, 16, "#3d200f55") + carafe + cone,
  );
  const room =
    o(325, 318, 91, 14, "#41241055") +
    g("translate(277 165) rotate(-3)", bag) +
    serving +
    g("translate(678 352) scale(.92)", cup) +
    [
      [265, 342, 32],
      [304, 356, -29],
      [334, 340, -10],
      [383, 359, 8],
      [545, 367, -28],
      [576, 354, 57],
      [755, 330, 23],
      [767, 355, -18],
      [240, 359, -44],
    ]
      .map(([x, y, r]) => bean(x, y, r, 0.81))
      .join("") +
    g("translate(880 352) scale(-1.12 1.12) rotate(-2)", branch()) +
    g("translate(951 229) scale(-1.07 1.07) rotate(17)", branch()) +
    g("translate(987 370) scale(-1.16 1.16) rotate(-2)", branch());
  const panorama = `<svg viewBox="0 0 1300 390" fill="none" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${bg}<g class="objects">${room}</g><path d="M-300 0H1300V390H-300Z" fill="#aaa" opacity=".115" filter="url(#paperGrain)"/></svg>`;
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
  const icons = [
    g("translate(63 191) rotate(6) scale(.89)", branch()) +
      bean(166, 181, -15, 2.2) +
      bean(221, 192, 33, 2.25) +
      bean(207, 144, 40, 1.7),
    device("dv02"),
    g("translate(16 8) rotate(-7 130 110)", book),
  ];
  return { panorama, icons };
}
