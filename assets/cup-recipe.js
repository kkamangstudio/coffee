// Only extraction fields may cross from a private cup note into a recipe.
// Unknown formats stay readable without turning them into calculation inputs.
const cupRecipe = (() => {
  const methods = {
    drip: "종이 드립",
    immersion: "침지식",
    hybrid: "침지 + 드립",
  };
  const match = (value, choices) =>
    Object.keys(choices).find((key) => choices[key].test((value || "").trim())) || "";
  const clock = (text) => text.replace(/초$/, "");
  const stage = (i) => (i ? i + "차" : "뜸");
  const memoSeparator = "\n주입 메모 · ";
  // Save the same human-readable lines used by the journal and recipe comparison.
  function formatPours(rows, memo = "") {
    const lines = rows.map(({ start, duration, grams }, i) => {
      const time = /^\d+(?:\.\d+)?$/.test(start) ? start + "초" : start;
      const values = [
        time,
        grams && grams.replace(/^\./, "0.") + "g",
        duration && duration.replace(/^\./, "0.") + "초간",
      ].filter(Boolean);
      return stage(i) + " · " + (values.join(" ") || "미기록");
    });
    if (!rows.some((row) => row.start || row.grams || row.duration))
      return memo;
    return lines.join("\n") + (memo ? memoSeparator + memo : "");
  }
  function pourPlan(text, water) {
    const plan = { water };
    readPours(text, plan);
    return plan;
  }
  function readPours(text, input) {
    // Explicitly labelled steps may be incomplete. A missing measurement stays blank.
    if (text?.startsWith("뜸 · ")) {
      const [table, ...memo] = text.split(memoSeparator);
      const lines = table.split("\n");
      const rows = lines.map((line, i) => {
        const prefix = stage(i) + " · ";
        if (!line.startsWith(prefix)) return null;
        const value = line.slice(prefix.length);
        if (value === "미기록") return { start: "", grams: "", duration: "" };
        const m =
          /^(?:(\d+:[0-5]\d|\d+(?:\.\d+)?초) *)?(?:(\d+(?:\.\d+)?)g *)?(?:(\d+(?:\.\d+)?)초간)?$/.exec(
            value,
          );
        if (!value || !m || m.slice(1).some((v) => v && v.length > 50))
          return null;
        return {
          start: clock(m[1] || ""),
          grams: m[2] || "",
          duration: m[3] || "",
        };
      });
      if (rows.length <= 10 && rows.every(Boolean)) {
        input.mode = "steps";
        input.rows = rows;
        if (memo.length) input.cupPours = memo.join(memoSeparator);
        return;
      }
    }
    if (!text) return;
    const brief =
      /^(?:뜸 포함 (\d+)회)?(?: · )?(?:총 휴지시간 (\d+(?:\.\d+)?)초)?$/.exec(
        text,
      );
    if (brief) {
      input.times = brief[1] || "";
      input.pause = brief[2] || "";
      return;
    }
    const lines = text.split(/\s*(?:\n|\/)\s*/);
    const rows = [];
    // Accept per-pour grams, never infer timings or interpret a cumulative scale.
    for (const line of lines) {
      const m =
        /^(?:(?:뜸|\d+차)\s*·\s*)?(?:(\d+:[0-5]\d|\d+(?:\.\d+)?초)\s+)?(\d+(?:\.\d+)?)\s*(g)?(?:\s+(\d+(?:\.\d+)?)초간)?$/i.exec(
          line,
        );
      if (
        !m ||
        !+m[2] ||
        line.length > 49 ||
        rows.length === 10 ||
        (!m[3] && (!input.water || lines.length < 2))
      ) {
        input.cupPours = text;
        return;
      }
      rows.push({
        start: clock(m[1] || ""),
        grams: m[2],
        duration: m[4] || "",
      });
    }
    if (
      input.water &&
      Math.abs(
        rows.reduce((s, r) => s + Number(r.grams), 0) - Number(input.water),
      ) > 0.0001
    ) {
      input.cupPours = text;
      return;
    }
    input.mode = "steps";
    input.rows = rows;
  }

  function readExtra(text, input) {
    const other = [];
    for (const line of text.split("\n")) {
      const formatted = line.startsWith("레시피 조건 · ");
      const parts = formatted
        ? line.slice("레시피 조건 · ".length).split(" · ")
        : [line];
      for (const part of parts) {
        if (!part) continue;
        const method = Object.keys(methods).find((k) => methods[k] === part);
        const water = /^(?:추출 후 )?가수\s*(\d+(?:\.\d+)?)\s*g$/i.exec(part);
        if (method) input.method = method;
        else if (water) input.dilution = water[1];
        else if (
          formatted &&
          /^목표 시간 (?:\d+:[0-5]\d|\d+(?:\.\d+)?초)$/.test(part)
        )
          input.target = clock(part.slice(6));
        else if (
          formatted &&
          /^드리퍼 들기 (?:\d+:[0-5]\d|\d+(?:\.\d+)?초)$/.test(part)
        ) {
          input.end = "stop";
          input.stop = clock(part.slice(7));
        } else if (formatted && part.startsWith("밸브 ") && part.length <= 93)
          input.valve = part.slice(3);
        else other.push(part);
      }
    }
    if (other.length) input.cupExtra = other.join("\n");
  }

  function beanFacts(source) {
    const keys = ["country", "process", "cultivar", "elevation_m",
      "green_density_g_L", "green_moisture_pct", "green_aw", "roast_loss_pct"];
    return Object.fromEntries(keys.filter(k => source?.[k]).map(k => [k, String(source[k])]));
  }

  function prepare(n) {
    const input = {
      name: n.bean,
      dose: n.grams,
      water: n.water,
      temp: n.temperature,
      roastDate: n.roast,
      cupDate: n.date,
      cupDrink: n.drink,
      cupDuration: n.duration,
      mode: "brief",
      end: "full",
      compare: "none",
      rows: [],
      words: [],
      dripper: match(n.dripper, {
        Neo: /^(?:하리오\s*)?(?:V60\s*)?(?:네오|NEO)(?:\s*0[12])?$/i,
        V60: /^(?:하리오\s*)?V60(?:\s*0[123])?$/i,
        Switch: /^(?:하리오\s*)?(?:스위치|switch)(?:\s*0[23])?$/i,
        102: /^(?:칼리타\s*)?102(?:D| 계열)?(?: 브라운)?$/i,
        Wave: /^(?:칼리타\s*)?(?:웨이브|Wave)(?:\s*1[58]5)?$/i,
        F70: /^F70$/i,
      }),
      filter: match(n.filter, {
        cone: /^(?:원뿔형 종이|V60(?:\s*0[123])?(?: 필터)?)$/i,
        trap: /^(?:사다리꼴 종이|칼리타\s*102(?: 필터)?)$/,
        wave: /^(?:웨이브형 종이|(?:칼리타\s*)?웨이브\s*1[58]5(?: 필터)?)$/,
      }),
    };
    if (n.dripper) input.cupDripper = n.dripper;
    if (n.filter) input.cupFilter = n.filter;
    const grind = readGrind(n.grind);
    if (grind.value && grind.unit !== "custom" &&
        (grind.unit !== "dial" || /^EK43$/i.test(n.grinder))) {
      input.grind = grind.unit;
      input.grindValue = grind.value;
      if (grind.unit === "click")
        input.grinder = match(n.grinder, {
          HG10a: /^(?:와블리스\s*)?HG10a$/i,
          C40: /^(?:코만단테\s*)?C40$/i,
          other: /^기타$/,
        });
    } else if (n.grind) input.cupGrind = n.grind;
    if (n.grinder && !input.grinder && input.grind !== "dial")
      input.cupGrinder = n.grinder;
    readPours(n.pours, input);
    readExtra(n.extra || "", input);
    // Explicit measurements take priority over the recipe's imported memo.
    if (n.brew) {
      const { method, roast, end, dilution } = n.brew;
      Object.assign(input, beanFacts(n.brew), { method, roast, end, dilution });
      if (end === "stop") input.stop = n.duration;
      else delete input.stop;
    }
    return input;
  }
  function readGrind(value) {
    const clicks = /^(\d+(?:\.\d+)?)\s*(?:클릭|clicks?)$/i.exec(value);
    const microns = /^(D90\s*)?(\d+(?:\.\d+)?)\s*[μµu]m$/i.exec(value);
    const dial = /^(\d+(?:\.\d+)?)\s*눈금$/.exec(value);
    if (clicks) return { unit: "click", value: clicks[1] };
    if (microns) return { unit: microns[1] ? "d90_um" : "average", value: microns[2] };
    if (dial) return { unit: "dial", value: dial[1] };
    return { unit: value ? "custom" : "click", value };
  }
  return { prepare, beanFacts, methods, readGrind, stage, formatPours, pourPlan };
})();
