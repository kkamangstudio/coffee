// Recompute from the brew only. Tasting scores never enter the estimate.
const cupTaste = (() => {
  const axes = [
    ["산미", "산미"],
    ["단맛", "단맛"],
    ["쓴맛", "비터"],
    ["바디", "묵직함"],
    ["여운", "여운"],
  ];
  function bean(name) {
    return cupModel.catalog.find((entry) => entry.name === name) || {};
  }
  function settings(note, recipe) {
    if (note.brew) return note.brew;
    const x = cupRecipe.prepare(note);
    // A revised recipe cannot tell us which beans were used in an old cup.
    const source =
      recipe &&
      note.forecast?.recipeId === recipe.id &&
      note.forecast.revision === recipe.revision &&
      note.bean === recipe.input.name
        ? recipe.input
        : bean(note.bean);
    return {
      ...cupRecipe.beanFacts(source),
      roast: source.roast || "",
      method: x.method || "",
      end: x.end,
      dilution: x.dilution || "",
    };
  }
  function calculate(note, brew) {
    const x = cupRecipe.prepare({ ...note, brew });
    if (note.drink && note.drink !== "핫")
      return { reason: "아이스와 카페오레는 아직 맛을 계산할 수 없어요." };
    if (!x.method)
      return { reason: "추출 조건에서 추출 방식을 선택해 주세요." };
    if (x.method !== "drip")
      return { reason: "침지·혼합 추출은 아직 맛을 계산할 수 없어요." };
    if (!x.dose || !x.water || !x.roast)
      return { reason: "배전도와 원두량, 총 주입량을 입력하면 맛을 계산해요." };
    if (x.cupPours && !x.rows.length)
      return {
        reason:
          "주입 메모만으로는 순서를 알 수 없어요. 단계별 물의 양을 입력해 주세요.",
      };
    if (x.rows.some((r) => !r.grams))
      return { reason: "주입 단계마다 물의 양을 입력해 주세요." };
    if (x.end === "stop" && !x.stop)
      return { reason: "드리퍼를 든 시각을 추출 시간에 입력해 주세요." };
    if (Object.hasOwn(cupModel.paper, note.filter)) x.filter = note.filter;
    // Planned target is not a measurement of this cup.
    delete x.target;
    try {
      const result = cupModel.estimate(x);
      const { cup, scored, warnings, assumed, memo } = result;
      const reason = scored
        ? ""
        : "예상 농도 1.00~1.50%, 수율 16~24% 안에서만 맛 점수를 표시해요.";
      const info = [
        "계산에 반영 · " + result.used.join(", "),
        ...assumed,
        ...warnings.filter((w) => !w.includes("강도") && !w.includes("선택률")),
      ];
      if (!note.drink) info.push("음료를 선택하지 않아 핫으로 계산했어요.");
      if (note.grind && !x.grind)
        info.push("분쇄 설정을 수치로 환산할 수 없어 기록에만 남겼어요.");
      if (memo.length) info.push("기록만 한 값 · " + memo.join(", "));
      if (note.duration && x.end !== "stop")
        info.push("끝까지 받은 잔의 총 추출 시간은 기록에만 남아요.");
      return { cup, reason, info, panel: scored ? cup.panel_0_100 : null };
    } catch (e) {
      return { reason: e.message };
    }
  }

  function render(note, escape, options = {}) {
    const brew = settings(note, options.recipe);
    const { cup, reason, info, panel } = calculate(note, brew);
    const baseline = options.baseline ?? note.forecast?.panel;
    const missing = (text) => '<span class="ctMuted">' + text + "</span>";
    const meter = (n) =>
      '<span class="ctMeter" aria-hidden="true">' +
      [1, 2, 3, 4, 5]
        .map((i) => (i <= n ? "<i></i>" : '<i class="ctOff"></i>'))
        .join("") +
      "</span>";
    const points = (value) =>
      Number.isFinite(value) && value >= 0 && value <= 100
        ? Math.round(value)
        : null;
    const level = (n) => Math.max(1, Math.ceil(n / 20));
    function prediction(n, body) {
      if (n === null) return missing("미산출");
      if (body) return "묵직함 " + n + "점";
      return "<b>" + n + "점</b> " + level(n) + "단계" + meter(level(n));
    }
    const rows = axes.map(([name, key]) => {
      const score = points(panel?.[key]),
        actual = note.scores[name],
        body = name === "바디";
      let comparison = "";
      if (!body && score !== null && actual) {
        const delta = actual - level(score);
        comparison =
          '<small class="cupDifference">' +
          (delta
            ? Math.abs(delta) + "단계 " + (delta > 0 ? "강함" : "약함")
            : "같은 단계") +
          "</small>";
      }
      return `<tr><th scope="row">${name}</th>
        ${baseline ? "<td>" + prediction(points(baseline[key]), body) + "</td>" : ""}
        <td class="ctNow">${prediction(score, body)}</td>
        <td>${actual ? "<b>" + actual + "단계</b>" : missing("미기록")}${comparison}</td></tr>`;
    });
    const details = [
      brew.roast && brew.roast + "배전",
      cupRecipe.methods[brew.method],
      Number(brew.dilution) > 0 && "가수 " + brew.dilution + "g",
      brew.end === "stop" && "중간 종료",
    ]
      .filter(Boolean)
      .join(" · ");
    return `<div class="ctTaste">
      <div class="ctTitle"><strong>예상과 실제</strong><small>${escape(cupModel.version)}</small></div>
      ${details ? "<p>" + escape(details) + "</p>" : ""}
      ${cup ? `<p class="ctStats">예상 농도 <b>${cup.tds_pct.toFixed(2)}%</b> · 추출수율 <b>${cup.ey_pct.toFixed(2)}%</b></p>` : ""}
      ${reason ? '<p class="ctReason">' + escape(reason) + "</p>" : ""}
      ${
        baseline || panel
          ? `<table aria-label="레시피와 실제 추출 조건의 예상 맛, 느낀 강도 비교">
       <thead><tr><th scope="col">항목</th>${baseline ? '<th scope="col">' + (options.current ? "현재 레시피" : "원래 예상") + "</th>" : ""}
       <th class="ctNow" scope="col">재계산</th><th scope="col">느낀 맛</th></tr></thead>
       <tbody>${rows.join("")}</tbody></table>`
          : ""
      }
      ${panel ? "<p>강약은 실제 추출 조건으로 다시 계산한 예상과 비교해요. 묵직함은 바디의 일부라 차이를 표시하지 않아요.</p>" : ""}
      ${
        cup
          ? `<details class="ctInfo"><summary>계산 기준과 반영한 조건</summary>
      <p>뜨거운 종이 드립 기준이에요. 예상 점수를 반올림한 뒤 0~20점은 1단계, 이후 20점마다 한 단계씩 나눠요.</p>
      ${info.map((t) => "<p>" + escape(t) + "</p>").join("")}</details>`
          : ""
      }
    </div>`;
  }
  return { bean, settings, render };
})();
