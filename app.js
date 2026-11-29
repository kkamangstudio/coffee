const site = document.getElementById("coffee-brew-guide");
const pages = Array.from(site.querySelectorAll("[data-page]"));
const guides = pages.filter((page) => page.dataset.page.startsWith("guide/"));
const searchForm = site.querySelector('form[role="search"]');
const searchField = searchForm.elements.q;
const normalize = (text) =>
  text.normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g, "");

function renderSearch(query) {
  const results = site.querySelector("[data-hits]");
  results.replaceChildren();
  const words = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  for (const guide of guides) {
    const parts = [
      ...guide.querySelectorAll("h1,h2,p,figcaption,caption,tr"),
    ].map((node) => node.textContent);
    const text = normalize(parts.join(" "));
    if (!words.length || !words.every((word) => text.includes(word))) continue;
    const link = document.createElement("a");
    link.className = "tile";
    link.href = "#" + guide.dataset.page;
    const title = document.createElement("b");
    title.textContent = parts[0];
    const summary = document.createElement("small");
    summary.textContent =
      parts
        .slice(1)
        .find((part) => words.some((word) => normalize(part).includes(word))) ||
      parts[1];
    link.append(title, summary);
    results.append(link);
  }
  const count = results.childElementCount;
  site.querySelector("[data-count]").textContent = !words.length
    ? "검색어를 입력하세요."
    : count
      ? "‘" + query + "’ 검색 결과 " + count + "건"
      : "‘" + query + "’에 맞는 자료가 없어요. 다른 용어로 검색해 보세요.";
}

function renderPage(moveFocus = false) {
  const [route, params] = location.hash.slice(1).split("?");
  const current = pages.find((page) => page.dataset.page === route) || pages[0];
  for (const page of pages) page.hidden = page !== current;
  if (current.dataset.page === "search") {
    searchField.value = new URLSearchParams(params).get("q") || "";
    renderSearch(searchField.value);
  }
  for (const link of site.querySelectorAll("nav a, .brand")) {
    if (link.hash === "#" + current.dataset.page)
      link.setAttribute("aria-current", "page");
    else if (current.matches("article") && link.hash === "#know")
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  const heading = current.querySelector("h1");
  document.title =
    current === pages[0]
      ? "까망커피 · 핸드드립 가이드"
      : heading.textContent + " · 까망커피";
  if (moveFocus) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const target =
    "#search?" + new URLSearchParams({ q: searchField.value.trim() });
  if (location.hash === target) renderPage(true);
  else location.hash = target;
});
window.addEventListener("hashchange", () => renderPage(true));
renderPage();
