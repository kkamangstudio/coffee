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
    const known = Number.isSafeInteger(total) && total <= limit;
    const host = input.parentElement;
    host.classList.add("brewTime");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "brewClockField";
    button.setAttribute("aria-haspopup", "dialog");
    button.innerHTML =
      '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="8.3"/><path d="M10 5v5l3 2"/></svg><span></span>';
    const legacy = document.createElement("small");
    if (raw && !known) legacy.textContent = "기존 기록 · " + raw;
    host.replaceChildren(input, button, legacy);
    let current = known ? total : null;
    function show() {
      const text = current === null ? "–:––" : format(current);
      button.lastChild.textContent = text;
      button.setAttribute(
        "aria-label",
        title + " " + (current === null ? "미입력" : text),
      );
    }
    button.onclick = () =>
      openClock(title, current, (next) => {
        if (!button.isConnected) return;
        current = next;
        legacy.textContent = "";
        show();
        const text = next === null ? "" : format(next);
        if (input.value === text) return;
        input.value = text;
        input.dispatchEvent(new Event("input", { bubbles: true }));
      });
    show();
  }

  const pad = (n) => String(n).padStart(2, "0");
  const format = (n) => Math.floor(n / 60) + ":" + pad(n % 60);
  const xy = (n, r) => [
    Math.sin((n * Math.PI) / 30) * r,
    -Math.cos((n * Math.PI) / 30) * r,
  ];
  const limit = 86400;

  function openClock(title, initial, commit) {
    // The embedded calculator is as tall as its contents. Center the dialog
    // in the visible studio window, including when the page is scrolled.
    const doc =
      window.frameElement?.id === "calculator" ? parent.document : document;
    const modal = doc.createElement("dialog");
    modal.className = "brewClock";
    modal.setAttribute("aria-labelledby", "bc-heading");
    modal.innerHTML = `<div class="bcTitle"><h2 id="bc-heading"></h2><button type="button" id="bc-close" aria-label="닫기">×</button></div>
<div class="digital"><button type="button" id="bc-mins" aria-label="분 선택"></button><strong>:</strong><button type="button" id="bc-secs" aria-label="초 선택"></button></div>
<div id="bc-face" tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="59">
<svg viewBox="-150 -150 300 300" aria-hidden="true">
<g id="bc-marks"></g><circle r="62" fill="none" stroke="var(--line)" stroke-width="1"/>
<path id="bc-hand" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
<circle r="7" fill="var(--accent)"/><circle r="2" fill="var(--card)"/>
<circle id="bc-tip" r="20" fill="var(--accent)"/>
<g id="bc-numbers"></g>
</svg>
</div>
<div id="bc-typed" hidden><input inputmode="numeric" aria-label="분 직접 입력" maxlength="4">분<input inputmode="numeric" aria-label="초 직접 입력" maxlength="2">초</div>
<div id="bc-alert" role="alert"></div>
<div class="adjust"><button type="button" id="bc-minus"></button><button type="button" id="bc-type">숫자 입력</button><button type="button" id="bc-plus"></button></div>
<div class="bcActions"><button type="button" id="bc-clear">비우기</button><button type="button" id="bc-cancel">취소</button><button type="button" id="bc-apply">적용</button></div>
`;
    const $ = (selector) => modal.querySelector(selector);
    const all = (selector) => [...modal.querySelectorAll(selector)];
    const face = $("#bc-face"),
      typed = $("#bc-typed"),
      [mm, ss] = all("#bc-typed input");
    let value = initial ?? 0,
      unit = "초",
      pointer;
    $("#bc-heading").textContent = title;
    doc.body.append(modal);
    const dismiss = () => {
      modal.close();
      modal.remove();
    };
    window.addEventListener("pagehide", dismiss, { once: true });
    doc.defaultView.addEventListener("hashchange", dismiss, { once: true });
    modal.onclose = () => {
      window.removeEventListener("pagehide", dismiss);
      doc.defaultView.removeEventListener("hashchange", dismiss);
      modal.remove();
    };
    const marks = [],
      labels = [];
    for (let i = 0; i < 60; i++) {
      const [x, y] = xy(i, i % 5 ? 138 : 132),
        [x1, y1] = xy(i, 143);
      marks.push(
        `<line x1="${x}" y1="${y}" x2="${x1}" y2="${y1}" stroke-width="${i % 5 ? 1.2 : 2.2}" opacity="${i % 5 ? 0.45 : 0.9}"/>`,
      );
      if (i % 5 === 0) {
        const [a, b] = xy(i, 108);
        labels.push(`<text x="${a}" y="${b + 6}"></text>`);
      }
    }
    $("#bc-marks").innerHTML = marks.join("");
    $("#bc-numbers").innerHTML = labels.join("");
    function draw(sync = true) {
      const m = Math.floor(value / 60),
        s = value % 60,
        minute = unit === "분",
        n = minute ? (m % 12) * 5 : s;
      const base = Math.floor(m / 12) * 12;
      face.setAttribute("aria-valuemax", minute ? limit / 60 : 59);
      $("#bc-mins").innerHTML = pad(m) + "<span>분</span>";
      $("#bc-secs").innerHTML = pad(s) + "<span>초</span>";
      $("#bc-mins").setAttribute("aria-pressed", unit === "분");
      $("#bc-secs").setAttribute("aria-pressed", unit === "초");
      $("#bc-minus").textContent = "− 1" + unit;
      $("#bc-plus").textContent = "+ 1" + unit;
      face.setAttribute("aria-label", title + " " + unit);
      face.setAttribute("aria-valuenow", minute ? m : n);
      face.setAttribute("aria-valuetext", m + "분 " + s + "초");
      const [x, y] = xy(n, n % 5 ? 141 : 108);
      $("#bc-hand").setAttribute("d", "M0 0L" + x + " " + y);
      $("#bc-tip").setAttribute("cx", x);
      $("#bc-tip").setAttribute("cy", y);
      all("#bc-numbers text").forEach((t, i) => {
        t.textContent = minute
          ? base + i <= limit / 60
            ? base + i
            : ""
          : pad(i * 5);
        t.setAttribute("fill", i * 5 === n ? "var(--on)" : "var(--ink)");
      });
      $("#bc-tip").setAttribute("r", n % 5 ? 6 : 20);
      if (sync) {
        mm.value = m;
        ss.value = pad(s);
        $("#bc-alert").textContent = "";
      }
    }
    function mode(clock) {
      face.hidden = !clock;
      typed.hidden = clock;
      $("#bc-type").textContent = clock ? "숫자 입력" : "시계 보기";
      draw();
      if (!clock) {
        const field = unit === "초" ? ss : mm;
        field.focus();
        field.select();
      }
    }
    function choose(u) {
      if ($("#bc-alert").textContent) return;
      unit = u;
      mode(true);
    }
    $("#bc-mins").onclick = () => choose("분");
    $("#bc-secs").onclick = () => choose("초");
    function step(d) {
      if ($("#bc-alert").textContent) return;
      value = Math.max(
        0,
        Math.min(limit, value + d * (unit === "분" ? 60 : 1)),
      );
      draw();
    }
    $("#bc-minus").onclick = () => step(-1);
    $("#bc-plus").onclick = () => step(1);
    function point(e, drag) {
      const r = face.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2;
      const rad = (Math.hypot(x, y) * 300) / r.width;
      if (rad < 28) return;
      // The numbered ring snaps to five seconds. The outer ticks and dragging select individual seconds.
      const tick = ((Math.atan2(x, -y) * 30) / Math.PI + 60) % 60;
      const n =
        (!drag && rad < 130 ? Math.round(tick / 5) * 5 : Math.round(tick)) % 60;
      if (unit === "분") {
        const m =
          Math.floor(value / (12 * 60)) * 12 + (Math.round(tick / 5) % 12);
        if (m > limit / 60) return;
        value = Math.min(limit, m * 60 + (value % 60));
      } else value = Math.min(limit, value - (value % 60) + n);
      draw();
    }
    face.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      face.setPointerCapture(e.pointerId);
      pointer = [e.clientX, e.clientY];
      point(e, false);
    };
    face.onpointermove = (e) => {
      if (
        pointer &&
        face.hasPointerCapture(e.pointerId) &&
        Math.hypot(e.clientX - pointer[0], e.clientY - pointer[1]) > 4
      )
        point(e, true);
    };
    face.onpointerup = face.onpointercancel = () => (pointer = null);
    face.onkeydown = (e) => {
      const d = {
        ArrowUp: 1,
        ArrowRight: 1,
        ArrowLeft: -1,
        ArrowDown: -1,
        PageUp: 5,
        PageDown: -5,
      }[e.key];
      if (d) {
        e.preventDefault();
        step(d);
      }
    };
    $("#bc-type").onclick = () => {
      if (!$("#bc-alert").textContent) mode(face.hidden);
    };
    typed.oninput = (e) => {
      e.target.value = e.target.value.replace(/\D/g, "");
      if (!mm.value && !ss.value) {
        $("#bc-alert").textContent = "시간을 지우려면 비우기를 눌러 주세요.";
        return;
      }
      const v = Number(mm.value) * 60 + Number(ss.value);
      if (+ss.value > 59 || v > limit) {
        $("#bc-alert").textContent =
          "초는 0~59, 전체 시간은 1,440분까지 입력해 주세요.";
        return;
      }
      $("#bc-alert").textContent = "";
      value = v;
      draw(false);
    };

    function save(next) {
      dismiss();
      commit(next);
    }
    $("#bc-apply").onclick = () => {
      if (!$("#bc-alert").textContent) save(value);
    };
    $("#bc-clear").onclick = () => save(null);
    $("#bc-close").onclick = $("#bc-cancel").onclick = dismiss;
    modal.onkeydown = (e) => {
      if (
        e.key === "Enter" &&
        (e.target === face || typed.contains(e.target))
      ) {
        e.preventDefault();
        $("#bc-apply").click();
      }
    };
    draw();
    modal.showModal();
    $("#bc-secs").focus({ preventScroll: true });
  }
  return { time };
})();
