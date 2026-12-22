// Country anchors and outlines use the same projected coordinates as world.svg.
// Label positions are fractions of the viewport, separate from the country anchors.
function initOriginMap(root, profiles) {
  const zones = [
    { name: "세계", box: [0, 0, 1000, 430] },
    { name: "남아메리카", box: [132, 181, 382, 250] },
    { name: "북아메리카", box: [80, 12, 420, 254] },
    { name: "아프리카", box: [354, 121, 395, 247] },
  ];
  const locations = [
    {
      code: "COL",
      name: "콜롬비아",
      zone: 1,
      anchor: [306.9, 237.6],
      outline: "290.5 211.2 34 48.8",
      world: [0.183, 0.66],
      small: [0.18, 0.66],
      zoom: [0.23, 0.18],
    },
    {
      code: "BRA",
      name: "브라질",
      zone: 1,
      anchor: [369.5, 280.9],
      outline: "303.9 231.3 105.5 111.3",
      world: [0.463, 0.815],
      small: [0.5, 0.835],
      zoom: [0.72, 0.61],
    },
    {
      code: "CRI",
      name: "코스타리카",
      zone: 2,
      anchor: [278.5, 218.8],
      outline: "272.6 214.6 10.9 10.4",
      world: [0.184, 0.36],
      small: [0.19, 0.24],
      zoom: [0.74, 0.71],
      area: "중앙아메리카",
    },
    {
      code: "ETH",
      name: "에티오피아",
      zone: 3,
      anchor: [603.1, 224.5],
      outline: "585.9 204.1 41.1 34.3",
      world: [0.736, 0.53],
      small: [0.813, 0.49],
      zoom: [0.79, 0.43],
    },
  ];
  const products = [...profiles.values()];
  const countries = locations
    .map((place) => ({
      ...place,
      beans: products.filter((item) => item.origins[place.name]),
    }))
    .filter((place) => place.beans.length);
  const find = (selector) => root.querySelector(selector);
  const tabs = find(".zones");
  const panel = find("#atlas-results");
  const viewport = find(".viewport");
  const map = find(".planet");
  let zone = 0,
    country = null,
    region = "",
    bean = null;
  const focusZone = () => country?.zone ?? zone;
  const visible = (place) => !focusZone() || place.zone === focusZone();
  const source = (place) => "./assets/world.svg#land-" + place.code;
  tabs.innerHTML = zones
    .map(({ name }, index) => `<button data-zone="${index}">${name}</button>`)
    .join("");
  find(".land").insertAdjacentHTML(
    "beforeend",
    locations
      .map(
        (place) =>
          `<use class="origin" data-country="${place.code}" href="${source(place)}"></use>`,
      )
      .join(""),
  );
  find("#pins").innerHTML = countries
    .map(
      ({ code, name, beans }) =>
        `<button class="pin" data-country="${code}" aria-label="${name} 원두 ${beans.length}종">${name} <b>${beans.length}</b></button>`,
    )
    .join("");

  function positionMarkers() {
    const w = viewport.clientWidth,
      h = viewport.clientHeight;
    if (!w || !h) return;
    const focus = focusZone();
    const [x, y, width, height] = zones[focus].box;
    const scale = Math.min(w / width, h / height);
    const lines = [];
    map.setAttribute("viewBox", zones[focus].box.join(" "));
    for (const place of countries) {
      const selector = `[data-country="${place.code}"]`;
      const land = map.querySelector(selector);
      const pin = find(".pin" + selector);
      const active = place === country;
      const show = visible(place);
      land.classList.toggle("current", active);
      land.classList.toggle("in", show);
      pin.hidden = !show;
      if (!show) continue;
      pin.setAttribute("aria-pressed", active);
      const [u, v] = focus ? place.zoom : w < 520 ? place.small : place.world;
      pin.style.left = u * 100 + "%";
      pin.style.top = v * 100 + "%";
      const cx = w / 2 + (place.anchor[0] - x - width / 2) * scale;
      const cy = h / 2 + (place.anchor[1] - y - height / 2) * scale;
      lines.push(`<path stroke="var(--ink)" stroke-width="1.2" fill="none" d="M${cx} ${cy}L${u * w} ${v * h}"/>
        <circle cx="${cx}" cy="${cy}" r="${w < 520 ? 4 : 6}" fill="var(--${active ? "selected" : "green"})" stroke="var(--card)" stroke-width="2"/>`);
    }
    find(".guides").innerHTML = lines.join("");
  }

  const title = (name, count = "") =>
    `<header><h2 tabindex="-1">${name}</h2><span>${count}</span></header>`;
  const back = (label) => `<button class="back" data-back>← ${label}</button>`;
  const catalog =
    '<a class="all" href="#guide/beans">원두 도감 전체 보기 <span>→</span></a>';
  function countryList() {
    const shown = countries.filter(visible);
    const total = new Set(shown.flatMap((place) => place.beans)).size;
    const buttons = shown.map(
      (place) => `<button class="country" data-country="${place.code}">
      <svg viewBox="${place.outline}" aria-hidden="true"><use href="${source(place)}"></use></svg>
      <span><strong>${place.name}</strong><small>${zones[place.zone].name}${place.area ? " · " + place.area : ""}</small></span>
      <b>${place.beans.length}종</b><i aria-hidden="true">›</i></button>`,
    );
    return (
      title(
        zone ? zones[zone].name : "나라별 원두",
        `${shown.length}개국 · ${total}종`,
      ) +
      '<p class="hintLine">블렌드는 각 생산국에서 찾을 수 있어요.</p>' +
      '<div class="countryList">' +
      buttons.join("") +
      "</div>" +
      catalog
    );
  }

  const origin = (item) => item.origins[country.name];
  function productList() {
    const regions = [
      ...new Set(
        country.beans.map((item) => origin(item).region).filter(Boolean),
      ),
    ];
    const shown = country.beans.filter(
      (item) => !region || origin(item).region === region,
    );
    const filters = regions.length
      ? `<div class="region" role="group" aria-label="지역 선택">${[
          "",
          ...regions,
        ]
          .map(
            (name) =>
              `<button aria-pressed="${name === region}" data-region="${name}">${name || "지역 전체"}</button>`,
          )
          .join("")}</div>`
      : '<p class="hintLine">봉투에서 확인한 산지 정보만 표시합니다.</p>';
    const buttons = shown.map((item) => {
      const { region, detail } = origin(item);
      const info = region || detail || country.name;
      return `<button class="product" data-bean="${item.id}">
        <img src="./assets/beans/${item.id}.webp" alt="">
        <span><strong>${item.title}</strong><small>${info}${Object.keys(item.origins).length > 1 ? " · 블렌드" : ""}</small></span><i aria-hidden="true">›</i></button>`;
    });
    return (
      back(zone ? zones[zone].name : "전체 생산국") +
      title(country.name, shown.length + "종") +
      filters +
      buttons.join("") +
      catalog
    );
  }

  function productInfo() {
    const { region: district, detail, label } = origin(bean);
    const facts = [
      ["산지", [country.name, district].filter(Boolean).join(" › ")],
    ];
    if (detail) facts.push([label || "세부 표기", detail]);
    facts.push(
      ["로스터", bean.roaster],
      ["향미", bean.notes.slice(0, 3).join(" · ")],
    );
    const others = countries.filter(
      (p) => p !== country && bean.origins[p.name],
    );
    if (others.length)
      facts.push([
        "다른 산지",
        others
          .map(
            (place) =>
              `<button data-origin="${place.code}">${place.name} ↗</button>`,
          )
          .join(""),
      ]);
    return (
      back([country.name, region].filter(Boolean).join(" · ")) +
      title(bean.title) +
      `<img class="bigpic" src="./assets/beans/${bean.id}.webp" alt="">
       <dl>${facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl>
       <a class="cta" href="#bean/${bean.id}">원두 정보와 공식 구매처 보기 →</a>`
    );
  }
  function render() {
    tabs
      .querySelectorAll("button")
      .forEach((tab, i) => tab.setAttribute("aria-pressed", i === focusZone()));
    const body = bean ? productInfo() : country ? productList() : countryList();
    panel.innerHTML =
      body +
      (country ? '<button class="upMap" data-map>지도 보기 ↑</button>' : "");
    positionMarkers();
  }
  function showZone(index) {
    zone = index;
    country = bean = null;
    region = "";
    render();
  }
  function focusMap() {
    find(".sea").scrollIntoView({ block: "start" });
    tabs.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  }
  root.addEventListener("click", (event) => {
    const trigger = event.target.closest("button, use.origin.in");
    if (!trigger || trigger.closest("form")) return;
    const data = trigger.dataset;
    if ("map" in data) return focusMap();
    if ("zone" in data) return showZone(Number(data.zone));
    if (data.country || data.origin) {
      country = countries.find(
        (place) => place.code === (data.country || data.origin),
      );
      if (data.origin) zone = 0;
      else bean = null;
      region = "";
    } else if ("region" in data) {
      region = data.region;
      render();
      panel
        .querySelector('[aria-pressed="true"]')
        .focus({ preventScroll: true });
      return;
    } else if (data.bean) {
      bean = profiles.get(data.bean);
    } else if ("back" in data) {
      if (bean) bean = null;
      else {
        country = null;
        region = "";
      }
    } else return;
    render();
    const stacked = window.matchMedia("(max-width:905px)").matches;
    if (stacked && !country) return focusMap();
    panel.querySelector("h2").focus({ preventScroll: true });
    const top = panel.getBoundingClientRect().top;
    if (stacked && (top > innerHeight * 0.62 || top < 0))
      panel.scrollIntoView({ block: "start" });
  });
  document
    .querySelectorAll('a[href="#home"]')
    .forEach((link) => link.addEventListener("click", () => showZone(0)));
  new ResizeObserver(positionMarkers).observe(viewport);
  render();
}
