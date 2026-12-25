// The journal and calculator use the same input rules, including rows added later.
const brewInputs = (() => {
  function restrict(event) {
    const input = event.target;
    if (input.type !== "number") return;
    const value =
      event.data ??
      event.clipboardData?.getData("text") ??
      event.dataTransfer?.getData("text");
    if (!value) return;
    const allowed = input.inputMode === "numeric" ? /^\d+$/ : /^\d*\.?\d*$/;
    if (!allowed.test(value)) event.preventDefault();
  }
  for (const name of ["beforeinput", "paste", "drop"])
    document.addEventListener(name, restrict, true);
  document.addEventListener(
    "input",
    ({ target }) => {
      if (
        target.type === "number" &&
        target.value &&
        !(target.inputMode === "numeric" ? /^\d+$/ : /^\d*\.?\d+$/).test(
          target.value,
        )
      )
        target.value = "";
    },
    true,
  );

  // Keep the original string until the user changes a part. Older entries may
  // store seconds, m:ss, or a handwritten description rather than an exact time.
  function time(input, title) {
    const raw = input.value.trim();
    const parts = /^(\d+)\s*(?:분\s*|:)\s*([0-5]?\d)초?$/.exec(raw);
    const total = parts
      ? Number(parts[1]) * 60 + Number(parts[2])
      : /^\d+초?$/.test(raw)
        ? Number(raw.replace("초", ""))
        : /^\d+분$/.test(raw)
          ? Number(raw.slice(0, -1)) * 60
          : NaN;
    const known = Number.isSafeInteger(total) && total <= 86400;
    const host = input.parentElement;
    host.classList.add("brewTime");
    host.setAttribute("role", "group");
    host.setAttribute("aria-label", title);
    function part(unit, selected) {
      const wrap = document.createElement("span");
      const select = document.createElement("select");
      select.setAttribute("aria-label", title + " " + unit);
      select.add(new Option("–" + unit, ""));
      const add = (n) =>
        select.add(
          new Option(
            (unit === "초" ? String(n).padStart(2, "0") : n) + unit,
            String(n),
          ),
        );
      for (let i = 0; i < 60; i++) add(i);
      if (unit === "분") {
        if (known && selected >= 60) add(selected);
        select.add(new Option("60분 이상…", "more"));
      }
      select.value = known ? String(selected) : "";
      wrap.append(select);
      return wrap;
    }
    const mins = part("분", Math.floor(total / 60)),
      secs = part("초", total % 60);
    const m = mins.firstChild,
      s = secs.firstChild;
    const legacy = document.createElement("small");
    if (raw && !known) legacy.textContent = "기존 기록 · " + raw;
    host.replaceChildren(input, mins, secs, legacy);
    let nextMinute = 60;
    const commit = (event) => {
      if (m.value === "more") {
        m.lastElementChild.remove();
        const start = nextMinute;
        if (start === 60 && m.options.length > 61) m.remove(61);
        nextMinute = Math.min(start + 60, 1441);
        for (let i = start; i < nextMinute; i++)
          m.add(new Option(i + "분", String(i)));
        if (nextMinute <= 1440)
          m.add(new Option(nextMinute + "분 이상…", "more"));
        m.value = String(start);
      }
      legacy.textContent = "";
      if (event.target.value === "") {
        m.value = s.value = input.value = "";
      } else {
        if (!m.value) m.value = "0";
        if (!s.value || m.value === "1440") s.value = "0";
        input.value = m.value + ":" + s.value.padStart(2, "0");
      }
    };
    m.oninput = s.oninput = commit;
  }
  return { time };
})();
