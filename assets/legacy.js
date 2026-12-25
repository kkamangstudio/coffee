// Existing records belong to the GitHub Pages origin.
if (location.origin === "https://kkamangstudio.github.io" &&
    new URLSearchParams(location.search).get("legacy") !== "1") {
  try {
    const saved = localStorage.getItem("kkamang.coffee.cup-notes.v1");
    if (!saved || saved === "[]")
      location.replace("https://coffee.kkamangstudio.workers.dev/" + location.search + location.hash);
  } catch {
    // Leave the original page usable if browser storage is blocked.
  }
}
