const site = document.getElementById("coffee-brew-guide");
const home = document.getElementById("landing");
const pages = Array.from(site.querySelectorAll("[data-page]"));
const referencePages = pages.filter((page) =>
  page.matches('article, [data-page="know"], [data-page="tea"]'),
);
const searchForm = site.querySelector('form[role="search"]');
const searchField = searchForm.elements.q;
const normalize = (text) =>
  text.normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g, "");

function catalogTile(href, title, summary) {
  const link = document.createElement("a");
  link.className = "tile";
  link.href = href;
  const label = document.createElement("b");
  label.textContent = title;
  const description = document.createElement("small");
  description.textContent = summary;
  link.append(label, description);
  return link;
}

// Keep published Doha V60 links working without indexing the same recipes twice.
const recipeAliases = new Map([
  ["#brew?recipe=doha-139-v60", "recipe/doha-139"],
  ["#brew?recipe=doha-155-v60", "recipe/doha-155"],
]);
const brewSearchEntries = brewPage.searchEntries.filter(({ href }) => !recipeAliases.has(href));

function guideEntries() {
  const pages = referencePages.map((page) => ({
    href: "#" + page.dataset.page,
    title: page.querySelector("h1")?.textContent || "추출 가이드",
    summary: page.querySelector("p")?.textContent || "",
    keywords: page.textContent
  }));
  const basics = [...beanLibrary.searchEntries, ...equipmentLibrary.searchEntries]
    .filter(x => /^#(guide\/beans\/basics|equipment\/(basics|match))/.test(x.href));
  return [...pages, ...basics, ...brewSearchEntries,
    {href:"#predict",title:"레시피 예상 맛",summary:"예상 농도와 추출수율 계산"},
    {href:"#recipes/compare",title:"레시피 비교",summary:"두 레시피의 추출 순서 비교"}];
}

function renderSearch(query, entries) {
  const results = site.querySelector("[data-hits]");
  results.replaceChildren();
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  const matches = [];
  const exactTitle = normalize(query);
  for (const { href, title, summary, keywords = "" } of [...entries, ...guideEntries()]) {
    const text = normalize([title, summary, keywords].join(" "));
    if (words.length && words.every((word) => text.includes(word))) {
      matches.push({ href, title, summary, rank: normalize(title) === exactTitle ? 1 : 2 });
    }
  }
  matches.sort((a, b) => a.rank - b.rank);
  for (const { href, title, summary } of matches) {
    results.append(catalogTile(href, title, summary));
  }
  const count = matches.length;
  site.querySelector("[data-count]").textContent = !words.length
    ? "검색어를 입력하세요."
    : count
      ? "‘" + query + "’ 검색 결과 " + count + "건"
      : "‘" + query + "’에 맞는 자료가 없어요. 다른 용어로 검색해 보세요.";
}

function renderReference(moveFocus = false, entries = []) {
  const [route, params] = location.hash.slice(1).replace(/^reference\//,"").split("?");
  const beansOpen = beanLibrary.open(route, moveFocus);
  const equipmentOpen = equipmentLibrary.open(route, moveFocus);
  const recipesOpen = recipeLibrary.open(recipeAliases.get(location.hash) || route, moveFocus);
  const journalOpen = journal.open(route, moveFocus);
  const libraryOpen = beansOpen || equipmentOpen || recipesOpen || journalOpen;
  if (libraryOpen && !journalOpen) {
    journal.attach(route);
    cupNotes.attach(route);
  }
  const current = pages.find((page) => page.dataset.page === route) || home;
  home.hidden = libraryOpen || current !== home;
  site.hidden = libraryOpen || current === home;
  if (libraryOpen) return;
  if (current === home) homePage.show();
  const query = new URLSearchParams(params);
  for (const page of pages) page.hidden = page !== current;
  if (current.dataset.page === "search") {
    searchField.value = query.get("q") || "";
    renderSearch(searchField.value, entries);
  }
  if (current.dataset.page === "brew") {
    if (query.has("recipe")) brewPage.openRecipe(query.get("recipe"), query.get("grinder"));
    else brewPage.openTool();
  }
  for (const link of site.querySelectorAll("nav a, .brand")) {
    if (link.hash === "#" + current.dataset.page)
      link.setAttribute("aria-current", "page");
    else if (current.dataset.category && link.hash === "#" + current.dataset.category)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  const heading = current.querySelector("h1");
  document.title =
    current === home
      ? "까망커피 · 핸드드립 가이드"
      : heading.textContent + " · 까망커피";
  if (moveFocus) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function submitSearch(event) {
  event.preventDefault();
  const target =
    "#search?" + new URLSearchParams({ q: event.currentTarget.elements.q.value.trim() });
  if (location.hash === target) renderPage(true);
  else location.hash = target;
}
searchForm.addEventListener("submit", submitSearch);
home.querySelector('form[role="search"]').addEventListener("submit", submitSearch);
beanLibrary.globalSearch.addEventListener("submit", submitSearch);
equipmentLibrary.globalSearch.addEventListener("submit", submitSearch);
recipeLibrary.globalSearch.addEventListener("submit", submitSearch);
journal.globalSearch.addEventListener("submit", submitSearch);

function renderPage() {
  window.dispatchEvent(new Event("coffee-route"));
}
