const recipeLibrary = (() => {
  const root = document.getElementById("recipe-library");
  const main = root.querySelector("main");
  const header = document.querySelector("#bean-library header").cloneNode(true);
  header.querySelector("nav [aria-current]").removeAttribute("aria-current");
  header
    .querySelector('nav [href="#recipes"]')
    .setAttribute("aria-current", "location");
  root.prepend(header);
  const globalSearch = header.querySelector("form");
  const $ = (id) => main.querySelector("#recipe-" + id);

  // YouTube demonstrations. The scale reading excludes ice and dilution water.
  const recipes = [
    {
      id: "an-hot",
      pairing: {
        tone: "base",
        heading: "처음 만난 원두의 기준을 잡을 때",
        note: "안스타는 처음 쓰는 원두에 이 비율로 시작합니다. 225g을 유지하면서 산미와 향은 첫 번째 본 주입에, 단맛과 부드러움은 두 번째 본 주입에 물을 더 배분해 비교합니다.",
        time: 635,
        source: "영상 설명",
        beans: ["yirgacheffe-g2", "colombia-decaf"],
        gear: "cone",
        adjust: ["bright", "sweet"],
      },
      name: "V60 기본 핫",
      author: "안스타",
      kind: "V60",
      mode: ["핫"],
      grams: "15g",
      temp: "90°C",
      amount: "225g",
      end: "2:10~3:00",
      desc: "처음 만난 원두에 쓰는 기준입니다. 뜸을 들인 뒤 30초마다 60g씩 세 번 붓습니다.",
      tool: "플라스틱 V60 02 · 원뿔 필터 02",
      grind: "홀츠클로츠 31클릭",
      microns: "850~900",
      prep: "필터를 헹구고 서버를 비웁니다. 간 원두를 평평하게 펴고 저울을 0g에 맞추세요.",
      steps: [
        {
          time: "0:00",
          title: "전체를 적시고 30초 뜸들이기",
          water: "45g",
          total: "45g",
          action: "원두층 전체에 고르게 물을 부으세요. 30초 기다리세요.",
        },
        {
          time: "0:30",
          title: "첫 번째 붓기",
          water: "60g",
          total: "105g",
          action:
            "가루에 고르게 부으세요. 저울을 다시 0으로 맞출 필요 없이 누적 눈금으로 확인하세요.",
        },
        {
          time: "1:00",
          title: "두 번째 붓기",
          water: "60g",
          total: "165g",
          action: "같은 방식으로 물을 더 부으세요.",
        },
        {
          time: "1:30",
          title: "마지막 붓기",
          water: "60g",
          total: "225g",
          action: "누적 225g에 닿으면 주전자를 내려놓으세요.",
        },
      ],
      finish: "물이 다 빠지면 드리퍼를 들어내고 서버를 가볍게 돌려 섞으세요.",
      v: "qHVE7y26jQU",
      t: 425,
      color: 0,
      label: "V60",
      note: "뜸은 원두 무게의 3배, 전체 물은 15배입니다. 저울은 처음에만 0g으로 맞춥니다.",
      channel: "안스타",
    },
    {
      id: "switch-kasuya",
      pairing: {
        tone: "temp",
        heading: "온도를 바꿔 마지막 물만 우릴 때",
        note: "앞의 200g과 마지막 100g의 온도가 다릅니다. 식으면서 향이 어떻게 달라지는지 살펴볼 원두를 골랐습니다.",
        time: 342,
        source: "추출 방식",
        beans: ["pina-colada", "yirgacheffe-g2"],
        gear: "switch",
      },
      name: "두 온도 스위치",
      author: "카스야 테츠",
      kind: "스위치",
      mode: ["핫"],
      grams: "20g",
      temp: "90 → 70~80°C",
      amount: "300g",
      end: "약 3:30",
      desc: "앞의 200g은 90°C로 붓고, 마지막 100g은 물 온도를 낮춰 밸브를 닫고 우립니다.",
      tool: "유리 하리오 스위치 · 상단 크기에 맞는 V60 필터",
      grind: "코만단테 28클릭 · EK43S 15.5",
      microns: "1,150±100",
      prep: "필터를 뜨거운 물로 헹구며 예열하고, 밸브를 열어 헹군 물을 빼세요. 서버를 비우고 원두를 평평하게 담아 저울을 0g에 맞춥니다.",
      steps: [
        {
          time: "0:00",
          title: "닫기 · 뜸들이기",
          water: "40g",
          total: "40g",
          action: "밸브를 닫고 90°C 물로 뜸을 들입니다. 40초 기다리세요.",
        },
        {
          time: "0:40",
          title: "열기 · 원을 그리며 붓기",
          water: "80g",
          total: "120g",
          action: "밸브를 열고 원을 그리며 90°C 물을 붓습니다.",
        },
        {
          time: "1:30",
          title: "열림 유지 · 한 번 더 붓기",
          water: "80g",
          total: "200g",
          action: "밸브를 연 채 90°C 물을 한 번 더 붓습니다.",
        },
        {
          time: "2:10",
          title: "닫기 · 낮은 온도로 우리기",
          water: "100g",
          total: "300g",
          action: "밸브를 닫고 70~80°C 물을 부어 우립니다.",
        },
        {
          time: "2:45",
          title: "열기 · 물 빼기",
          water: "—",
          total: "300g",
          action: "밸브를 열어 마지막 물을 내리세요.",
        },
      ],
      finish: "약 3분 30초에 배수가 끝나면 드리퍼를 들어내세요.",
      v: "6XpKAdM12HM",
      t: 342,
      color: 1,
      label: "Switch",
      note: "90°C와 70~80°C 물을 미리 준비하세요. 포트가 하나라면 누적 200g에서 남은 물을 식혀 온도를 확인합니다.",
      channel: "양지원의 커피 브루잉 다이어리",
    },
    {
      id: "jung-484",
      pairing: {
        tone: "strong",
        heading: "원액을 내리고 물을 더할 때",
        note: "96°C 물로 내린 뒤 원액에 80°C 물을 더합니다. 가수 전후에 고소한 향과 단맛의 농도를 비교해 보세요.",
        time: 200,
        source: "가수 방법",
        beans: ["brazil-decaf", "colombia-decaf"],
        gear: "basic",
      },
      name: "484 핸드드립",
      author: "정인성",
      kind: "기타",
      mode: ["핫"],
      grams: "15g",
      temp: "96°C",
      amount: "160g",
      end: "2:40",
      desc: "40g, 80g, 40g 순서로 붓습니다. 2분 40초에 추출을 끊고 원액에 따로 물을 더합니다.",
      tool: "드리퍼 · 맞는 종이필터 (모델 미확인)",
      grind: "코만단테 C40 28~33클릭",
      microns: "850~1,000",
      prep: "원두를 평평하게 담고 저울을 0g으로 맞춥니다. 추출용 물과 가수용 물을 따로 준비하세요.",
      steps: [
        {
          time: "0:00",
          title: "뜸들이기",
          water: "40g",
          total: "40g",
          action:
            "첫 물과 함께 타이머를 켜세요. 고르게 적시고 필요하면 드리퍼를 가볍게 돌립니다.",
        },
        {
          time: "1:00",
          title: "중앙에서 바깥으로",
          water: "80g",
          total: "120g",
          action: "원을 넓혀 가며 붓고 2분까지 기다리세요.",
        },
        {
          time: "2:00",
          title: "마지막 물 붓기",
          water: "40g",
          total: "160g",
          action: "저울이 160g에 닿으면 붓기를 멈춥니다.",
        },
        {
          time: "2:40",
          title: "추출 끊기",
          water: "—",
          total: "160g",
          action: "아직 물이 떨어져도 드리퍼를 들어내세요.",
        },
      ],
      finish:
        "원액을 담은 서버나 컵을 저울에 올리고 0g으로 맞춘 뒤 80°C 물 100g을 직접 더하세요.",
      v: "ReT3lw0p4dU",
      t: 208,
      color: 4,
      label: "4·8·4",
      note: "15g 버전입니다. 추출수 160g과 가수 100g을 합친 260g은 사용한 물의 양입니다.",
      channel: "그냥커피좋아해요 · 정인성 레시피 시연",
    },
    {
      id: "park-ice",
      pairing: {
        tone: "ice",
        heading: "서버에서 바로 식힐 때",
        note: "서버에 얼음을 넣고 추출합니다. 차갑게 마실 때도 구별하기 쉬운 과일 향이나 홍차 여운을 기준으로 골랐습니다.",
        time: 508,
        source: "아이스 시연",
        beans: ["pina-colada", "yirgacheffe-g2"],
        gear: "cone",
      },
      name: "V60 센터푸어 아이스",
      author: "박상호",
      kind: "V60",
      mode: ["아이스"],
      grams: "19g",
      temp: "97°C",
      amount: "160g",
      end: "약 1:50",
      desc: "서버에 얼음을 먼저 담아 커피를 바로 식힙니다. 누적 60g부터 가운데로만 붓습니다.",
      tool: "세라믹 V60 · 원뿔 필터 · 스푼",
      grind: "같은 원두의 핫보다 곱게 · 린웨버 4스텝 차이",
      prep: "드리퍼를 데우고 필터를 헹군 뒤 서버를 비우세요. 서버에 얼음 약 100g을 넣고 드리퍼와 원두를 올린 뒤 저울을 0g으로 맞춥니다.",
      steps: [
        {
          time: "0:00",
          title: "30초 뜸들이기",
          water: "19g",
          total: "19g",
          action:
            "타이머를 시작하며 물을 부으세요. 드리퍼를 가볍게 돌려 흔들어 커피를 고루 적시세요.",
        },
        {
          time: "0:30",
          title: "전체에 붓기",
          water: "41g",
          total: "60g",
          action: "물을 원두층 전체에 부어 수위를 올리세요.",
        },
        {
          time: "60g부터",
          title: "가운데로 붓기",
          water: "100g",
          total: "160g",
          action:
            "가운데에 계속 부으면서 드리퍼 안 물높이가 거의 일정하도록 물줄기를 조절하세요.",
        },
        {
          time: "약 1:50",
          title: "추출 끝내기",
          water: "—",
          total: "160g",
          action: "가볍게 한 번 저은 뒤 1분 50초 무렵 드리퍼를 들어내세요.",
        },
      ],
      finish: "서버의 얼음이 다 녹도록 저은 다음 새 얼음을 채운 잔에 따르세요.",
      v: "H4zbk86lyFg",
      t: 587,
      color: 3,
      label: "Iced",
      note: "서버의 얼음 약 100g은 저울 누적량에서 제외합니다.",
      channel: "센터커피 · 박상호",
    },
    {
      id: "doha-139",
      pairing: {
        tone: "strong",
        heading: "중·강배전으로 진하게 내릴 때",
        note: "영상의 중·강배전 조건에 맞춰 중배전 두 종을 골랐습니다. 고소한 쪽과 캐러멜 향 중에서 선택해 보세요.",
        time: 2184,
        source: "배전 기준",
        beans: ["brazil-decaf", "colombia-decaf"],
        gear: "small",
      },
      name: "전통 드립 1·3·9",
      author: "도하커피",
      kind: "V60",
      mode: ["핫", "아이스"],
      grams: "15g",
      temp: "92°C",
      amount: "원액 45mL",
      end: "원액 45mL",
      desc: "중·강배전 원두로 진한 원액을 받습니다. 저울보다 서버 눈금을 보며 물줄기를 늘립니다.",
      tool: "소형 V60 · 원뿔 필터 · 눈금 서버",
      grind: "코만단테 19~20클릭 · EK43S 11~12",
      microns: "950±100",
      grindComment: "UgxuSTwqbN-9AYvdcC54AaABAg",
      prep: "마른 필터를 끼우고 원두를 평평하게 담으세요. 눈금 서버 위에 올리고 저울을 0g으로 맞춥니다.",
      steps: [
        {
          time: "시작 전",
          title: "뜸물 붓고 타이머 켜기",
          water: "15g",
          total: "15g",
          action:
            "가는 물줄기로 원두를 적시고 뜸 물을 다 부은 직후 타이머를 누르세요. 기다리는 동안 물을 더 붓지 마세요. 30초 기다리세요.",
        },
        {
          time: "0:30",
          title: "가운데로 가늘게",
          water: "—",
          total: "—",
          action:
            "포트를 낮춰 물이 고이지 않게 붓습니다. 1:30 무렵 첫 방울 또는 원액 약 15mL를 참고하세요.",
        },
        {
          time: "약 1:30",
          title: "물줄기 늘리기",
          water: "—",
          total: "—",
          action: "2:30 무렵 서버 원액 약 30mL를 참고하세요.",
        },
        {
          time: "2:40~2:50",
          title: "중앙 붓기로 마무리",
          water: "—",
          total: "—",
          action:
            "조금 빠르게 붓다가 서버에 45mL가 모이면 드리퍼를 들어내세요.",
        },
      ],
      finish:
        "핫은 따뜻한 물 135g을 더합니다. 아이스는 물 약 23~30g을 더한 뒤 얼음 잔에 옮기세요.",
      v: "OuyH0SSzqsg",
      t: 2663,
      color: 2,
      label: "1·3·9",
      note: "뜸물을 다 부은 뒤 타이머를 시작합니다. 본 추출의 주입량은 정해져 있지 않습니다.",
      channel: "양지원 · 도하커피",
    },
    {
      id: "yang-wave",
      pairing: {
        tone: "strong",
        heading: "원액 한 가지로 여러 음료를 만들 때",
        note: "중약배전에는 영상에서 92~96°C를 제시합니다. 아주 밝고 밀도가 높은 원두는 향미가 덜 드러날 수 있다고 설명합니다.",
        time: 187,
        source: "배전 기준",
        beans: ["pina-colada"],
        gear: "wave",
      },
      name: "칼리타 웨이브 정드립",
      author: "양지원",
      kind: "웨이브",
      mode: ["핫", "아이스", "카페오레"],
      grams: "20g",
      temp: "배전별",
      amount: "100~130g",
      end: "2:30~3:30",
      desc: "중앙에서 시작해 작은 원을 넓혀 갑니다. 한 가지 원액으로 핫, 아이스, 카페오레를 만들 수 있습니다.",
      tool: "칼리타 웨이브 · 전용 주름 필터 · 눈금 서버",
      grind: "코만단테 중약 26~27, 중강 27~29, 강 28~30클릭",
      microns: "1,100~1,300",
      prep: "마른 필터에 굵게 간 원두를 담고 저울을 0g으로 맞추세요.",
      steps: [
        {
          time: "첫 물",
          title: "중앙 위주로 적시기",
          water: "약 30g",
          total: "약 30g",
          action:
            "필터 벽을 피해 가늘게 붓습니다. 약 10초에 30g을 참고하세요. 고인 물이 조금 빠지면 다음 단계로 넘어갑니다.",
        },
        {
          time: "물이 빠지면",
          title: "작은 원 넓히기",
          water: "—",
          total: "100~130g",
          action:
            "물이 조금 빠지면 중앙부터 원을 넓혀 가세요. 물이 빠르게 차오를 때 멈춥니다.",
        },
        {
          time: "2:30~3:30",
          title: "원액 확인하기",
          water: "—",
          total: "100~130g",
          action:
            "서버에 원액 70~90mL를 받고 드리퍼를 들어냅니다. 한 잔에 원액 65~80g을 덜어 쓰세요.",
        },
      ],
      finish:
        "핫은 물 60~80g 또는 부드럽게 100~120g, 카페오레는 우유 150~180g을 더합니다. 아이스는 얼음 잔에 붓고 진하면 물 20~40g을 더하세요.",
      v: "OVvwGEXvOuY",
      t: 187,
      color: 5,
      label: "Wave",
      note: "1인분 기준입니다. 중약배전 92~96°C, 중강배전 88~92°C, 강배전 84~88°C로 준비하세요.",
      channel: "양지원",
    },
    {
      id: "an-ice",
      pairing: {
        tone: "ice",
        heading: "얼음 잔에 옮겨 차갑게 마실 때",
        note: "빈 서버에 진하게 내린 뒤 얼음 잔으로 옮기는 방식입니다. 과일 향과 캐러멜 향 중에서 골라 보세요.",
        time: 841,
        source: "아이스 시연",
        beans: ["pina-colada", "colombia-decaf"],
        gear: "cone",
      },
      name: "V60 기본 아이스",
      author: "안스타",
      kind: "V60",
      mode: ["아이스"],
      grams: "17g",
      temp: "90°C",
      amount: "약 170g",
      end: "배수 직후",
      desc: "빈 서버에 진하게 내리고 얼음 잔에 옮깁니다. 뜸을 40초 들인 뒤 45g씩 세 번 붓습니다.",
      tool: "플라스틱 V60 02 · 원뿔 필터 02",
      grind: "아이스 시연 눈금 미확인",
      prep: "필터를 헹구고 서버를 비웁니다. 간 원두를 평평하게 펴고 저울을 0g에 맞추세요. 서버에는 얼음을 넣지 않습니다.",
      steps: [
        {
          time: "0:00",
          title: "뜸들이기",
          water: "34g",
          total: "34g",
          action: "가는 물줄기로 원두를 고르게 적시세요.",
        },
        {
          time: "0:40",
          title: "첫 번째 물 붓기",
          water: "45g",
          total: "79g",
          action: "가는 물줄기로 천천히 부으세요.",
        },
        {
          time: "1:10",
          title: "두 번째 물 붓기",
          water: "45g",
          total: "124g",
          action: "같은 속도로 물을 더 부으세요.",
        },
        {
          time: "1:40",
          title: "마지막 물 붓기",
          water: "45g",
          total: "169g",
          action: "마지막 물까지 가늘고 천천히 부으세요.",
        },
      ],
      finish:
        "물이 거의 다 빠지면 드리퍼를 들고 서버를 가볍게 돌려 섞은 뒤 얼음 잔에 따르세요.",
      v: "qHVE7y26jQU",
      t: 841,
      color: 3,
      label: "Iced",
      note: "영상의 반올림 안내대로 34g에 45g씩 세 번을 더하면 169g입니다. 원두의 10배인 170g에 맞추려면 마지막만 46g을 붓습니다.",
      channel: "안스타",
    },
    {
      id: "kasuya-46",
      compareWith: "kasuya-46-ice",
      pairing: {
        tone: "sweet",
        adjust: ["bright"],
        heading: "산미가 강한 원두에서 단맛을 살리려면",
        note: "카스야는 약배전 케냐에 첫 물을 50g만 붓고 두 번째에 70g을 부었습니다. 앞의 두 번으로 맛의 균형을, 뒤의 주입 횟수로 농도를 조절합니다.",
        time: 256,
        source: "케냐 원두 시연",
        beans: ["yirgacheffe-g2", "colombia-decaf"],
        gear: "v60",
      },
      name: "4:6 메소드 핫",
      author: "카스야 테츠",
      aliases: "46 타츠야 테츠야 Tetsu Kasuya 코만단테 C40 28~32클릭 33클릭 그냥커피좋아해요",
      kind: "V60",
      mode: ["핫"],
      grams: "20g",
      temp: "93°C",
      amount: "300g",
      end: "약 3:30",
      desc: "약배전 케냐를 1:15로 내립니다. 앞 120g은 단맛을 살리도록 50g과 70g으로, 뒤 180g은 진하게 60g씩 세 번 붓습니다.",
      tool: "하리오 V60 · 드리퍼 크기에 맞는 원뿔 종이필터",
      grind: "굵게 · 앞서 부은 물이 약 45초에 걸쳐 거의 빠지는 굵기",
      grindNote: "직접 시연의 클릭 수와 입도(μm)는 미확인입니다. 물이 계속 늦게 빠지면 다음 잔은 조금 더 굵게 가세요.",
      prep: "종이필터의 접합부를 접고 드리퍼에 큰 틈이 없도록 끼우세요. 뜨거운 물로 헹군 뒤 서버를 비웁니다. 굵게 간 원두 20g을 평평하게 담고 저울을 0g에 맞추세요.",
      note: "시계보다 물 빠짐을 먼저 보세요. 마지막 물은 2:45 전후에 붓습니다. 4차 화면의 대기 표시는 3:00까지지만, 여기서는 카스야의 설명과 5차 화면을 따릅니다.",
      steps: [
        {
          time: "0:00",
          title: "첫 물로 고르게 적시기",
          water: "50g",
          total: "50g",
          action: "첫 물과 함께 타이머를 켜세요. 마른 가루가 남지 않도록 고르게 적시고 물이 거의 빠질 때까지 기다립니다.",
        },
        {
          time: "0:45",
          title: "앞 40% 채우기",
          water: "70g",
          total: "120g",
          action: "저울을 다시 0으로 맞추지 마세요. 첫 물이 조금 더 들어갔다면 이번 물을 줄여 누적 120g에 맞춥니다.",
        },
        {
          time: "1:30",
          title: "후반부 첫 물 붓기",
          water: "60g",
          total: "180g",
          action: "원두층 위의 물이 거의 빠지면 저울이 180g을 가리킬 때까지 부으세요.",
        },
        {
          time: "2:15",
          title: "후반부 두 번째 물 붓기",
          water: "60g",
          total: "240g",
          action: "앞서 부은 물이 거의 빠지면 240g까지 붓고 물 빠짐을 살피세요.",
        },
        {
          time: "2:45 전후",
          title: "마지막 60g 붓기",
          water: "60g",
          total: "300g",
          action: "물이 고여 있으면 조금 더 기다리세요. 거의 빠지면 300g까지 붓고 주전자를 내려놓습니다.",
        },
      ],
      finish: "마지막 물이 빠지면 드리퍼를 걷고 타이머를 멈추세요. 목표는 약 3분 30초입니다. 실제로 걸린 시간을 기록하세요.",
      v: "ewqza63GXh0",
      t: 247,
      color: 4,
      label: "4:6",
      channel: "안스타 · 카스야 테츠 핫 시연",
      sources: [
        { v: "ewqza63GXh0", t: 76, channel: "맛과 농도 조절" },
        { v: "ewqza63GXh0", t: 387, channel: "마지막 주입" },
        { v: "TsA6nurUDCw", t: 74, channel: "그냥커피좋아해요 · 재현 설정" },
      ],
    },
    {
      id: "kasuya-46-ice",
      compareWith: "kasuya-46",
      pairing: {
        tone: "sweet",
        heading: "얼음 위에 바로 내려 단맛을 살리는 아이스",
        note: "첫 물 25g과 두 번째 물 35g으로 핫의 단맛 중심 배분을 유지합니다. 물이 적어 가루가 마른 채 남기 쉬우니 두 번째 물을 부은 뒤 드리퍼를 가볍게 흔드세요.",
        time: 610,
        source: "드리퍼 흔들기",
        beans: ["yirgacheffe-g2", "colombia-decaf"],
        gear: "v60",
      },
      name: "4:6 메소드 아이스",
      author: "카스야 테츠",
      aliases: "46 타츠야 테츠야 Tetsu Kasuya",
      kind: "V60",
      mode: ["아이스"],
      grams: "20g",
      temp: "미확인",
      amount: "150g",
      end: "약 3:30",
      desc: "원두는 핫과 같은 20g을 쓰고, 다섯 번에 붓는 물은 각각 절반으로 줄입니다. 저울의 150g은 얼음을 제외한 뜨거운 물의 양입니다.",
      tool: "하리오 V60 · 크기에 맞는 원뿔 종이필터 · 얼음을 담을 서버",
      grind: "핫 4:6보다 곱게",
      grindNote: "아이스 시연의 클릭 수와 입도(μm)는 확인되지 않았습니다.",
      prep: "필터를 뜨거운 물로 헹구고 헹굼물을 버리세요. 서버에 얼음을 먼저 담고, 핫보다 곱게 간 원두 20g을 담은 드리퍼를 올린 뒤 저울을 0g에 맞춥니다.",
      note: "영상에서 얼음 무게와 아이스용 물 온도는 확인되지 않았습니다. 마지막 30g은 자막에 ‘4차’로 나오지만 2:15에 이어 붓는 다섯 번째 물입니다.",
      steps: [
        {
          time: "0:00",
          title: "가는 물줄기로 적시기",
          water: "25g",
          total: "25g",
          action: "첫 물과 함께 타이머를 켜고 가는 물줄기로 가루 전체를 고르게 적시세요.",
        },
        {
          time: "0:45",
          title: "앞 40% 채우고 가볍게 흔들기",
          water: "35g",
          total: "60g",
          action: "저울이 60g을 가리킬 때까지 붓고, 가루가 골고루 젖도록 드리퍼를 가볍게 흔드세요.",
        },
        {
          time: "1:30",
          title: "후반부 첫 물 붓기",
          water: "30g",
          total: "90g",
          action: "원두층에 고인 물이 거의 빠지면 저울이 90g을 가리킬 때까지 부으세요.",
        },
        {
          time: "2:15",
          title: "후반부 두 번째 물 붓기",
          water: "30g",
          total: "120g",
          action: "앞서 부은 물이 거의 빠지면 120g까지 붓고 물 빠짐을 살피세요.",
        },
        {
          time: "2:45 전후",
          title: "마지막 30g 붓기",
          water: "30g",
          total: "150g",
          action: "고인 물이 거의 빠지면 저울이 150g을 가리킬 때까지 붓고 배수가 끝나기를 기다리세요.",
        },
      ],
      finish: "물이 다 빠지면 드리퍼를 걷으세요. 목표는 약 3분 30초입니다. 서버를 가볍게 돌려 커피와 얼음을 섞은 뒤 잔에 따릅니다.",
      v: "ewqza63GXh0",
      t: 548,
      color: 3,
      label: "4:6",
      channel: "안스타 · 카스야 테츠 아이스 시연",
      sources: [
        { v: "ewqza63GXh0", t: 563, channel: "아이스 분쇄" },
        { v: "ewqza63GXh0", t: 658, channel: "마지막 주입" },
      ],
    },
    {
      id: "park-hot",
      pairing: {
        tone: "light",
        heading: "약배전 원두로 수위를 유지하며 내릴 때",
        note: "기본 시연은 약배전 16g에 95°C입니다. 도감에서 같은 배전으로 표시된 원두를 골랐습니다.",
        time: 195,
        source: "배전 기준",
        beans: ["yirgacheffe-g2"],
        gear: "cone",
      },
      name: "V60 센터푸어 핫",
      author: "박상호",
      kind: "V60",
      mode: ["핫"],
      grams: "16g",
      temp: "95°C",
      amount: "250g",
      end: "2:20~2:30",
      desc: "약배전 기준으로 처음에는 전체를 적십니다. 누적 120g부터 가운데로 부어 물높이를 유지합니다.",
      tool: "세라믹 V60 · 원뿔 필터 · 스푼",
      grind: "평소 V60보다 조금 굵게 · 린웨버 800rpm",
      prep: "세라믹 드리퍼를 충분히 예열하세요. 필터를 헹구고 서버를 비웁니다. 간 원두를 평평하게 펴고 저울을 0g에 맞추세요.",
      steps: [
        {
          time: "0:00",
          title: "30초 뜸들이기",
          water: "32g",
          total: "32g",
          action:
            "첫 물을 부으며 타이머를 시작하세요. 드리퍼를 가볍게 한 번 돌려 흔들어 마른 가루를 고루 적시세요.",
        },
        {
          time: "0:30",
          title: "물높이 만들기",
          water: "88g",
          total: "120g",
          action: "원두층 전체에 물이 닿도록 조금 빠르게 부으세요.",
        },
        {
          time: "120g부터",
          title: "가운데로 붓기",
          water: "130g",
          total: "250g",
          action:
            "드리퍼 가운데에 계속 붓고 물높이를 보세요. 물이 차오르면 물줄기를 줄이고, 수위가 빠르게 낮아지면 늘리세요. 1:40 무렵 250g에 맞추세요.",
        },
        {
          time: "붓기 직후",
          title: "살짝 젓기",
          water: "—",
          total: "250g",
          action: "스푼으로 드리퍼 안을 가볍게 젓고 물이 빠지기를 기다리세요.",
        },
      ],
      finish: "2:20~2:30을 목표로 물이 빠지면 드리퍼를 들고 잔에 따르세요.",
      v: "H4zbk86lyFg",
      t: 195,
      color: 6,
      label: "Center",
      note: "강배전은 더 굵게 갈고 91~92°C로 조절합니다. 뜸 32g 뒤 118g을 더해 누적 150g에서 중앙으로 옮기고 마지막 100g을 붓습니다.",
      channel: "센터커피 · 박상호",
    },
    {
      id: "doha-155",
      pairing: {
        tone: "strong",
        heading: "약배전으로 원액을 받을 때",
        note: "약배전용 레시피입니다. 75mL를 받은 뒤 물을 더하면서 홍차 같은 여운을 살펴보세요.",
        time: 2398,
        source: "배전 기준",
        beans: ["yirgacheffe-g2"],
        gear: "small",
      },
      name: "전통 드립 1·5·5",
      author: "도하커피",
      kind: "V60",
      mode: ["핫", "아이스"],
      grams: "15g",
      temp: "94~96°C",
      amount: "원액 75mL",
      end: "원액 75mL",
      desc: "약배전 원두에 50초간 뜸을 들입니다. 핫은 원액 75mL에 물 75g을 더합니다.",
      tool: "소형 V60 · 원뿔 필터 · 눈금 서버",
      grind: "코만단테 19~20클릭 · EK43S 11~12",
      microns: "950±100",
      grindComment: "UgxuSTwqbN-9AYvdcC54AaABAg",
      prep: "마른 필터를 끼우고 원두를 평평하게 담으세요. 눈금 서버 위에 올리고 저울을 0g으로 맞춥니다.",
      steps: [
        {
          time: "시작 전",
          title: "뜸물 붓고 타이머 켜기",
          water: "15g",
          total: "15g",
          action:
            "가는 물줄기로 바깥쪽 원두까지 고르게 적시세요. 종이 벽을 직접 타고 흐르지 않게 붓고, 뜸 물을 다 부은 직후 타이머를 누르세요. 50초 기다리세요.",
        },
        {
          time: "0:50",
          title: "가운데에 가늘게",
          water: "—",
          total: "—",
          action:
            "포트를 낮추고 조금씩 붓습니다. 1:30 전후 첫 방울을 참고하세요.",
        },
        {
          time: "첫 방울 후",
          title: "물줄기 늘리기",
          water: "—",
          total: "—",
          action: "원두층이 무너지지 않도록 조금씩 늘리세요.",
        },
        {
          time: "약 2:50",
          title: "마지막 중앙 붓기",
          water: "—",
          total: "—",
          action:
            "가운데에 물을 더 붓고 원액 75mL가 모이면 바로 드리퍼를 들어냅니다.",
        },
      ],
      finish:
        "핫은 따뜻한 물 75g을 더합니다. 아이스는 물 15~30g을 더한 뒤 얼음 잔에 옮기세요.",
      v: "OuyH0SSzqsg",
      t: 2675,
      color: 0,
      label: "1·5·5",
      note: "뜸물을 다 부은 뒤 타이머를 시작합니다. 본 추출의 주입량은 정해져 있지 않습니다.",
      channel: "양지원 · 도하커피",
    },
    {
      id: "doha-333",
      pairing: {
        tone: "strong",
        heading: "중강배전으로 묵직한 원액을 받을 때",
        note: "중강배전 20g에 맞춘 방식입니다. 봉투에 중강배전 또는 미디엄 다크로 적힌 원두를 찾으세요.",
        time: 121,
        source: "배전 기준",
        beans: [],
        gear: "wave",
      },
      name: "웨이브 3·3·3",
      author: "도하커피",
      kind: "웨이브",
      mode: ["핫"],
      grams: "20g",
      temp: "90~92°C",
      amount: "원액 약 60mL",
      end: "3:00",
      desc: "중강배전 원두로 뜸 30초, 원두량의 3배만큼 원액 받기, 총 3분을 기억하세요.",
      tool: "칼리타 웨이브 1~2인용 · 전용 필터 · 눈금 서버 · 작은 스푼",
      microns: "800~900",
      prep: "원두를 평평하게 펴고 작은 스푼으로 가운데를 살짝 누릅니다. 잔을 미리 데우고 저울을 0g으로 맞추세요.",
      steps: [
        {
          time: "0:00",
          title: "30초 뜸들이기",
          water: "30~40g",
          total: "30~40g",
          action:
            "타이머와 함께 시작합니다. 서버에 물이 바로 떨어지지 않도록 가늘게 고루 적시세요.",
        },
        {
          time: "0:30",
          title: "중앙에 천천히 붓기",
          water: "—",
          total: "—",
          action: "서버에 한 방울씩 떨어질 정도로 포트를 낮춰 가늘게 부으세요.",
        },
        {
          time: "2:30",
          title: "원액 확인하기",
          water: "—",
          total: "—",
          action:
            "원액이 부족하면 물줄기를 조금 굵게 합니다. 서버에 약 60mL를 목표로 3분에 드리퍼를 들어냅니다.",
        },
      ],
      finish:
        "원액에 따뜻한 물 180mL를 더해 약 240mL로 맞추고 예열한 잔에 따릅니다.",
      v: "OGWQnzUHDuI",
      t: 38,
      color: 1,
      label: "3·3·3",
      note: "뜸 30~40g은 제작자 답글 기준입니다. 총 주입량은 확인되지 않아 시간과 서버 눈금을 함께 봅니다.",
      channel: "도하커피",
    },
    {
      id: "chemex",
      pairing: {
        tone: "specific",
        heading: "아부 게이샤의 향을 비교할 때",
        note: "시연에 쓴 아부 게이샤를 기준으로 합니다. 첫 분쇄 뒤 체로 거르는 과정이 포함됩니다.",
        time: 634,
        source: "시연 원두",
        beans: [],
        gear: "chemex",
      },
      name: "케멕스 아부 게이샤",
      author: "김승백",
      kind: "케멕스",
      mode: ["핫"],
      grams: "20g",
      temp: "미확인",
      amount: "270g",
      end: "2:45",
      desc: "두 번 분쇄한 아부 게이샤를 사용합니다. 첫 원형 주입 뒤 2초간 흔들고 이후에는 가운데로 붓습니다.",
      tool: "유리 손잡이 케멕스 · 접지 필터 · 1,100μm 체",
      grind:
        "코만단테 약 100클릭으로 파쇄 후 레드클릭스 19클릭 또는 일반 축 9~10클릭",
      grindNote: "최종 입도 미확인 · 1,100 μm는 첫 파쇄에 쓴 체의 규격입니다.",
      prep: "굵게 깬 뒤 체프와 체를 통과한 작은 입자를 덜어냅니다. 큰 조각을 다시 갈아 20g을 준비하세요. 필터를 헹구고 서버를 비웁니다. 간 원두를 평평하게 펴고 저울을 0g에 맞추세요.",
      steps: [
        {
          time: "0:00",
          title: "40초 뜸들이기",
          water: "40g",
          total: "40g",
          action:
            "첫 물을 부으며 타이머를 시작하세요. 원두층을 고르게 적시고 기다리세요.",
        },
        {
          time: "0:40",
          title: "원을 그리며 붓고 2초 흔들기",
          water: "80g",
          total: "120g",
          action:
            "원두층 위에 원을 그리며 붓고, 120g에 닿으면 물줄기를 멈추세요. 케멕스를 잡고 가볍게 2초간 돌려 섞으세요.",
        },
        {
          time: "1:20",
          title: "가운데로 두 번째 물 붓기",
          water: "80g",
          total: "200g",
          action: "1:20에 물줄기를 원두층 가운데에 두고 부으세요.",
        },
        {
          time: "2:00",
          title: "가운데로 마지막 물 붓기",
          water: "70g",
          total: "270g",
          action: "2:00에 다시 원두층 가운데로 부으세요.",
        },
      ],
      finish: "2:45에 필터를 들어내고 커피를 잔에 따르세요.",
      v: "XmhoYq2Pd_g",
      t: 752,
      color: 7,
      label: "Chemex",
      note: "물 온도와 필터 품번은 확인되지 않았습니다.",
      channel: "남자커피 · 김승백",
    },
    {
      id: "jung-462",
      pairing: {
        tone: "strong",
        heading: "원액을 받아 농도를 직접 맞출 때",
        note: "원액 약 70~80g에 물을 따로 섞습니다. 같은 원액을 진하게 또는 부드럽게 마시며 단맛의 인상을 비교해 보세요.",
        time: 635,
        source: "가수 방법",
        beans: ["colombia-decaf", "brazil-decaf", "christmas-gift"],
        gear: "steady",
      },
      name: "462 슈가드립",
      author: "정인성",
      kind: "기타",
      mode: ["핫", "아이스"],
      grams: "20g",
      temp: "96°C",
      amount: "120g",
      end: "약 3:30",
      desc: "뜸을 1분 30초 들인 뒤 60g과 20g을 더 붓습니다. 원액 약 70~80g에 물을 더해 농도를 맞춥니다.",
      tool: "스테드패스트 드리퍼 · 맞는 필터",
      microns: "약 1,100",
      prep: "필터를 헹구고 서버를 비웁니다. 간 원두를 평평하게 펴고 저울을 0g에 맞추세요.",
      steps: [
        {
          time: "0:00",
          title: "90초 뜸들이기",
          water: "40g",
          total: "40g",
          action: "첫 물이 닿을 때 타이머를 시작하고 고루 적시세요.",
        },
        {
          time: "1:30",
          title: "중앙에서 작은 나선으로",
          water: "60g",
          total: "100g",
          action:
            "가운데에 가늘게 붓다가 물이 차오르면 작은 나선을 그리며 누적 100g에 맞춥니다.",
        },
        {
          time: "2:30",
          title: "마지막 붓기",
          water: "20g",
          total: "120g",
          action:
            "저울이 120g이 되면 멈추세요. 물이 거의 빠지면 드리퍼를 들어내고 원액만 잽니다.",
        },
      ],
      finish:
        "핫은 뜨거운 물 220~230g을 더해 약 300g으로 맞춥니다. 아이스는 찬물 150g을 섞고 얼음 잔에 따르세요.",
      v: "0RZOb9nS3jc",
      t: 299,
      color: 6,
      label: "4·6·2",
      note: "영상에서 진하게 마실 때 제안한 가수량은 핫 180~200g, 아이스 120~130g입니다.",
      channel: "정인성",
    },
    {
      id: "switch-emi",
      pairing: {
        tone: "bright",
        heading: "향과 산미를 또렷하게 느끼고 싶을 때",
        note: "영상에서는 두 번째 물을 중앙에 부었을 때 향과 산미가 또렷했습니다. 단맛과 바디를 더하고 싶다면 영상 카드의 제안대로 원을 그리며 부어 보세요.",
        time: 179,
        source: "영상 시음",
        beans: ["yirgacheffe-g2", "pina-colada"],
        gear: "switch",
        adjust: ["sweet"],
      },
      name: "두 번 붓는 스위치",
      author: "에미 후카호리",
      kind: "스위치",
      mode: ["핫"],
      grams: "14g",
      temp: "93°C",
      amount: "200g",
      end: "2:10~2:20",
      desc: "처음 30초는 밸브를 닫아 적시고, 밸브를 연 뒤 중앙에 한 번 더 붓습니다.",
      tool: "유리 하리오 스위치 · 상단 크기에 맞는 V60 필터",
      grind: "코만단테 25클릭 · EK43S 14.5",
      microns: "1,100±100",
      prep: "필터를 뜨거운 물로 헹구며 예열하고, 밸브를 열어 헹군 물을 빼세요. 서버를 비우고 원두를 평평하게 담아 저울을 0g에 맞춥니다.",
      steps: [
        {
          time: "0:00",
          title: "닫기 · 원을 그리며 적시기",
          water: "50g",
          total: "50g",
          action:
            "밸브를 닫고 중앙 가까이에서 원을 그려 원두를 빠르게 적십니다. 30초 기다리세요.",
        },
        {
          time: "0:30",
          title: "열기 · 가운데로 붓기",
          water: "150g",
          total: "200g",
          action: "밸브를 열고 1:10까지 가운데로 계속 부으세요.",
        },
      ],
      finish: "배수가 끝나면 밸브를 닫아 마지막 방울을 끊습니다.",
      v: "6XpKAdM12HM",
      t: 179,
      color: 0,
      label: "Switch",
      note: "기본 시연의 두 번째 주입은 가운데에 붓습니다. 영상 카드에는 원을 그리며 붓는 선택지도 있습니다.",
      channel: "양지원의 커피 브루잉 다이어리",
    },
    {
      id: "switch-nelson",
      pairing: {
        tone: "sweet",
        heading: "두 잔 분량에서 단맛을 느끼고 싶을 때",
        note: "영상 시음에서 단맛이 두드러졌습니다. 캐러멜이나 흑설탕을 떠올리는 단맛이 표기된 두 원두를 골랐습니다.",
        time: 246,
        source: "영상 시음",
        beans: ["colombia-decaf", "yirgacheffe-g2"],
        gear: "switch",
      },
      name: "두 잔 스위치",
      author: "넬슨 푸",
      kind: "스위치",
      mode: ["핫"],
      grams: "25g",
      temp: "90°C",
      amount: "400g",
      end: "약 4:20",
      desc: "처음 두 번은 밸브를 닫아 우립니다. 마지막에는 밸브를 열어 둔 채 중앙에서 시작합니다.",
      tool: "유리 하리오 스위치 · 상단 크기에 맞는 V60 필터",
      grind: "코만단테 29클릭 · EK43S 15.5",
      microns: "1,150±100",
      prep: "필터를 뜨거운 물로 헹구며 예열하고, 밸브를 열어 헹군 물을 빼세요. 서버를 비우고 원두를 평평하게 담아 저울을 0g에 맞춥니다.",
      steps: [
        {
          time: "0:00",
          title: "닫기 · 첫 침지",
          water: "200g",
          total: "200g",
          action: "밸브를 닫습니다. 바깥에서 안쪽으로 원을 그리며 부으세요.",
        },
        {
          time: "1:00",
          title: "열기 · 첫 물 내리기",
          water: "—",
          total: "200g",
          action: "밸브를 열어 첫 물을 내립니다.",
        },
        {
          time: "1:30",
          title: "닫기 · 두 번째 침지",
          water: "100g",
          total: "300g",
          action: "다시 닫고 바깥에서 안쪽으로 원을 그리며 붓습니다.",
        },
        {
          time: "2:00",
          title: "열기 · 두 번째 물 내리기",
          water: "—",
          total: "300g",
          action: "밸브를 열어 두 번째 물을 내립니다.",
        },
        {
          time: "2:30",
          title: "열림 유지 · 중앙에서 붓기",
          water: "100g",
          total: "400g",
          action: "밸브를 열어 둔 채 중앙에서부터 마지막 물을 부으세요.",
        },
      ],
      finish: "약 4:20에 물이 다 빠지면 밸브를 닫습니다.",
      v: "6XpKAdM12HM",
      t: 246,
      color: 4,
      label: "Switch",
      note: "두 잔 분량입니다. 영상의 정정 자막과 요약 카드에 맞춰 2:00에 열고 2:30에 마지막 물을 붓습니다.",
      channel: "양지원의 커피 브루잉 다이어리",
    },
    {
      id: "switch-sherry",
      pairing: {
        tone: "immersion",
        heading: "마지막 물만 잠시 가둬 우릴 때",
        note: "앞의 두 번은 흘려보내고 마지막 90g만 우립니다. 향과 질감이 다른 두 원두를 같은 순서로 비교해 보세요.",
        time: 460,
        source: "추출 방식",
        beans: ["pina-colada", "brazil-decaf"],
        gear: "switch",
      },
      name: "마지막에 우리기",
      author: "셰리 쉬",
      kind: "스위치",
      mode: ["핫"],
      grams: "16g",
      temp: "90°C",
      amount: "240g",
      end: "1:45~2:00",
      desc: "앞의 두 번은 물이 흐르도록 두고 마지막 90g만 밸브를 닫아 우립니다.",
      tool: "유리 하리오 스위치 · 상단 크기에 맞는 V60 필터",
      grind: "코만단테 27클릭 · 1Zpresso K-Ultra 7 · EK43S 15",
      microns: "1,100±100",
      prep: "필터를 뜨거운 물로 헹구며 예열하고, 밸브를 열어 헹군 물을 빼세요. 서버를 비우고 원두를 평평하게 담아 저울을 0g에 맞춥니다.",
      steps: [
        {
          time: "0:00",
          title: "열기 · 원을 그리며 적시기",
          water: "50g",
          total: "50g",
          action: "밸브를 열고 원을 그리며 원두를 고르게 적십니다.",
        },
        {
          time: "0:30",
          title: "열림 유지 · 원을 그리며 붓기",
          water: "100g",
          total: "150g",
          action: "밸브를 연 채 다시 원을 그리며 붓습니다.",
        },
        {
          time: "1:00",
          title: "닫기 · 중앙에 붓기",
          water: "90g",
          total: "240g",
          action: "밸브를 닫고 중앙에 물을 부어 우립니다.",
        },
        {
          time: "1:30",
          title: "열기 · 물 빼기",
          water: "—",
          total: "240g",
          action: "밸브를 열어 마지막 물을 내립니다.",
        },
      ],
      finish:
        "물이 빠지면 드리퍼를 들어냅니다. 영상 카드의 종료 기준은 1:45~2:00입니다.",
      v: "6XpKAdM12HM",
      t: 460,
      color: 5,
      label: "Switch",
      note: "시연에서는 약 2:10에 마무리됐습니다.",
      channel: "양지원의 커피 브루잉 다이어리",
    },
    {
      id: "switch-kim",
      pairing: {
        tone: "ice",
        heading: "원두의 배전에 맞춰 아이스로 내릴 때",
        note: "약배전은 20g, 중배전은 19g입니다. 배전에 따라 온도와 붓는 위치가 달라집니다. 아래 원두의 배전을 먼저 확인하세요.",
        time: 698,
        source: "배전 기준",
        beans: ["yirgacheffe-g2", "colombia-decaf"],
        gear: "switch",
      },
      name: "스위치 아이스",
      author: "김승백",
      kind: "스위치",
      mode: ["아이스"],
      grams: "20g / 19g",
      temp: "배전별",
      amount: "200g",
      end: "2:15~2:20",
      desc: "양지원이 김승백의 아이스 레시피를 스위치에 맞췄습니다. 배전에 따라 주입 위치를 바꿉니다.",
      tool: "유리 하리오 스위치 · 상단 크기에 맞는 V60 필터",
      grind: "코만단테 20클릭 · EK43S 11.5",
      microns: "950±100",
      prep: "필터를 뜨거운 물로 헹구며 예열하고, 밸브를 열어 헹군 물을 빼세요. 서버를 비우고 원두를 평평하게 담아 저울을 0g에 맞춥니다.",
      steps: [
        {
          time: "시작 전",
          title: "닫기 · 40g 뒤 타이머 시작",
          water: "40g",
          total: "40g",
          action:
            "밸브를 닫고 물을 빠르게 부어 고르게 적십니다. 40g을 다 부은 뒤 타이머를 켜세요.",
        },
        {
          time: "0:40",
          title: "열기 · 원을 그리며 붓기",
          water: "80g",
          total: "120g",
          action:
            "밸브를 열고 원을 그리며 붓습니다. 약배전은 드리퍼를 가볍게 두 번 돌려 섞고, 중배전은 그대로 둡니다.",
        },
        {
          time: "1:20",
          title: "열림 유지 · 마지막 물",
          water: "80g",
          total: "200g",
          action:
            "밸브를 열어 둡니다. 약배전은 가운데에, 중배전은 원을 그리며 부으세요.",
        },
      ],
      finish: "배수가 끝나면 서버의 커피를 얼음 잔에 부으세요.",
      v: "6XpKAdM12HM",
      t: 698,
      color: 3,
      label: "Iced",
      note: "약배전은 20g에 94~96°C, 중배전은 19g에 88~90°C입니다. 뜸물 40g을 다 부은 뒤 타이머를 켜세요.",
      channel: "양지원의 커피 브루잉 다이어리",
    },
    {
      id: "yang-4774",
      pairing: {
        tone: "contrast",
        heading: "붓는 위치에 따른 차이를 비교할 때",
        note: "페루 워시드 게이샤 비교에서 원을 그린 잔의 단맛과 바디가 더 두드러졌습니다. 도감에서는 약배전과 워시드 조건이 겹치는 원두를 골랐습니다.",
        time: 882,
        source: "비교 시음",
        beans: ["yirgacheffe-g2"],
        gear: "neo",
      },
      name: "4·7·7·4 비교 시연",
      author: "양지원",
      kind: "오리가미·네오",
      mode: ["핫"],
      grams: "15g",
      temp: "미확인",
      amount: "220g",
      end: "시연 2:40",
      desc: "약배전 워시드 원두로 붓는 위치에 따른 차이를 살펴본 영상입니다. 원을 그리다가 중앙으로 옮기는 방식을 보여줍니다.",
      tool: "오리가미 또는 하리오 네오 · 맞는 필터",
      grind: "분쇄 눈금 미확인",
      prep: "약배전 워시드 원두 15g을 준비하세요. 물은 40초 간격으로 총 네 번 붓습니다.",
      steps: [
        {
          time: "0:00",
          title: "뜸들이기",
          water: "40g",
          total: "40g",
          action: "원을 그려 적신 뒤 40초까지 기다리세요.",
        },
        {
          time: "0:40",
          title: "원 그리며 붓기",
          water: "70g",
          total: "110g",
          action: "넓게 적시며 누적 110g까지 붓습니다.",
        },
        {
          time: "1:20",
          title: "중앙에 붓기",
          water: "70g",
          total: "180g",
          action: "가운데로 부드럽게 붓습니다.",
        },
        {
          time: "2:00",
          title: "중앙에 한 번 더",
          water: "40g",
          total: "220g",
          action: "중앙에 가늘게 부어 누적 220g에서 멈춥니다.",
        },
      ],
      finish: "페루 게이샤 비교 시연에서는 2:40에 추출을 끊었습니다.",
      v: "5Vkuin6M7gk",
      t: 1278,
      color: 2,
      label: "4·7·7·4",
      note: "붓는 위치는 진행자가 제안한 절충 방식입니다. 영상에서 수온과 필터 품번은 확인되지 않았습니다.",
      channel: "양지원",
    },
  ];

  // Use the same drawing primitives and brewers as the equipment library.
  const {
    many,
    path,
    stroke,
    oval,
    grp,
    espresso,
    cream,
    palettes,
    device,
    filterDrawing,
  } = equipmentLibrary.art;
  function ill(b) {
    const [sky, sun, hill, far, near, dark, light] = palettes[b.color];
    const shift = b.color % 2 === 0 ? 0 : 30;
    return `<div class="art"><svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" class="scene" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
<path fill="${sky}" d="M0 0h600v300H0Z"/>${oval(148 + shift, 113, 41, 46, sun)}
${many(4, (i) => grp("translate(" + (244 + i * 88) + " " + (30 + 22 * (i % 3)) + ")", path("M-20 0H54Q43 -8 38 -6Q28 -17 18 -7Q6 -13 0 -4Z", "#fff5deaa")))}
<path fill="${hill}" d="M0 135Q89 86 141 133T277 140T418 130T600 114V260H0Z"/>
<path fill="${far}" d="M0 113Q100 147 172 164T325 159Q429 180 600 128V275H0Z"/>
${many(13, (i) => grp("translate(" + (410 + i * 15) + " " + (197 - i * 3) + ")", path("M0 10Q-16 -11 0 -" + (17 + ((i * 7) % 28)) + "Q14 -6 0 10", near)))}
<path fill="${near}" d="M0 157Q69 127 179 188T442 199Q515 162 600 163V300H0Z"/>
${many(9, (i) => stroke("M" + (422 + i * 29) + " 244Q438 189 600 " + (167 + i * 7), light, 1.8))}
<path fill="${light}" d="M0 222H600V300H0Z"/>
<path fill="${dark}" opacity=".12" d="M0 242H600V300H0Z"/>
${many(14, (i) => stroke("M" + (i % 2 ? 490 + ((i * 11) % 73) : 20 + ((i * 19) % 77)) + " " + (232 + ((i * 17) % 64)) + "h" + (22 + i * 3), near + "55", 1.6))}
${coffee(b)}
${many(3, (i) => grp("translate(" + (432 + i * 24) + " " + (244 + (i % 2) * 18) + ") rotate(" + (i * 44 - 30) + ")", oval(0, 0, 10, 7, "#673b27", espresso, 1.5) + stroke("M-9 0Q-4 -4 0 0T10 0", "#d5a56c", 1.3)))}
<text x="28" y="53" fill="${dark}" font-size="${40}"  font-weight="bold" font-style="italic" font-family="Georgia,serif">${b.label}</text>
</svg></div>`;
  }
  function coffee(b) {
    const ice = b.mode[0] === "아이스",
      sw = b.kind === "스위치",
      wave = b.kind === "웨이브",
      chem = b.kind === "케멕스",
      k = "#34241d";
    const glass = "#e3f6e9ca";
    const server =
      stroke("M338 170Q407 158 378 202L354 220", k, 12) +
      stroke("M338 170Q407 158 378 202L354 220", "#c8dfd6", 6) +
      path(
        "M199 155H342V180L364 231Q370 253 347 255Q271 264 196 255Q171 253 179 230L201 179V166L187 153Z",
        glass,
        k,
        3,
      ) +
      path(
        "M198 204H345L360 235Q365 249 342 250Q264 257 197 250Q178 248 184 232Z",
        "#63301b",
      ) +
      oval(271, 204, 74, 7, "#a25527", k, 1.8) +
      stroke("M214 180L192 235Q190 242 198 243", "#fff8d9", 5) +
      many(5, (i) =>
        stroke(
          "M311 " + (179 + 12 * i) + "h" + (i % 2 ? 13 : 22),
          "#ffeed7",
          2.7,
        ),
      ) +
      oval(270, 190, 3, 5, "#804527");
    const head = sw ? "switch" : wave ? "wave" : "neo";
    let top = grp("translate(177 31) scale(.62)", device(head));
    if (wave)
      top =
        grp(
          "translate(170 33) scale(.68 .62)",
          device("kalita")
            .replaceAll("#974627", "#82999b")
            .replaceAll("#c77044", "#dfebdf")
            .replaceAll("#6c2e21", "#46686f"),
        ) + grp("translate(195 29) scale(.5 .32)", filterDrawing("wave"));
    if (b.kind === "기타")
      top =
        oval(270, 151, 68, 9, k) +
        path(
          "M198 61L231 149Q270 157 309 149L342 61Z",
          b.id === "jung-484" ? "#32655d" : "#647779",
          k,
          2.5,
        ) +
        path("M207 67L237 146H250L225 71Z", "#f1ecc872") +
        oval(270, 61, 72, 14, "#f7ebc9", k, 2.5) +
        oval(270, 62, 65, 10, "#bb773a") +
        stroke(
          "M211 90Q270 106 330 90M218 110Q270 123 323 110",
          "#ede2b8",
          2.6,
        );
    if (chem)
      top =
        path("M188 60L237 155H306L352 60Z", glass, k, 3) +
        path("M195 55L242 149H302L346 55L317 22H235Z", cream, k, 2) +
        oval(270, 56, 75, 11, "#a15a32", k, 2) +
        path("M222 135H319L337 178H204Z", "#b9733e", k, 3) +
        stroke("M218 152H325M217 158H325", k, 4);
    if (b.kind === "V60" && b.color === 0)
      top = top
        .replaceAll("#cd7633", "#286b61")
        .replaceAll("#f6b961", "#9cc7b6")
        .replaceAll("#7d3923", "#17413d");
    const mug = ice
      ? path("M53 161H137L128 255Q98 265 61 255Z", "#cce5df", k, 3) +
        path("M58 178H132L125 251Q92 258 64 251Z", "#703319") +
        many(4, (i) =>
          grp(
            "translate(" +
              (61 + 30 * (i % 2)) +
              " " +
              (154 + 28 * (i >> 1)) +
              ") rotate(" +
              (i % 2 ? 13 : -12) +
              " 15 15)",
            '<rect x="1" y="2" width="32" height="30" rx="6" fill="#d4ede6cf" stroke="#fff5db" stroke-width="2"/>',
          ),
        ) +
        stroke("M65 172L70 237", "#fffce6", 4)
      : stroke("M116 215Q164 205 137 238L119 243", k, 14) +
        stroke("M116 215Q164 205 137 238L119 243", cream, 9) +
        path("M37 206Q38 265 84 262Q126 262 130 206Z", cream, k, 3) +
        oval(83, 206, 46, 10, "#faf1d7", k, 2.6) +
        oval(83, 208, 39, 6, "#713820", k, 2) +
        stroke("M49 218Q54 244 75 249", "#d8ac7d", 5) +
        many(2, (i) =>
          stroke("M" + (73 + i * 18) + " 189q10 -9 1 -18t2 -18", "#fff2d6", 3),
        );
    return (
      oval(276, 254, 119, 15, k + "55") +
      oval(92, 258, 70, 10, k + "55") +
      server +
      top +
      oval(270, 64, 39, 6, "#55321d") +
      oval(270, 64, 20, 3, "#b76b39") +
      mug +
      stroke("M272 34Q271 44 271 63", "#40767a", 6) +
      stroke("M272 34Q271 44 271 63", "#f5fbdf", 3) +
      grp(
        "translate(251 -6) rotate(-23 20 44) scale(.92)",
        device("pot", false),
      )
    );
  }

  const icons = {
    grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
    list: '<path d="M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12"/>',
    find: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  };
  const icon = (k) =>
    '<svg viewBox="0 0 24 24" class="icon" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">' +
    icons[k] +
    "</svg>";
  icons.compare = '<path d="M3 4h7v16H3zM14 4h7v16h-7z"/>';
  icons.predict = '<path d="M4 4v16h16M8 15v-4m5 4V6m5 9V9"/>';
  const prediction = {
    href: "./predict/",
    title: "레시피 예상 맛",
    summary: "원두량과 물의 양을 입력하고 농도, 추출수율과 맛의 변화를 비교하세요.",
    keywords: "맛 예측 계산기 시뮬레이션 TDS EY 추출 비율 가수 희석 산미 단맛 비터 떫은맛 묵직함 여운",
  };
  icons.cup =
    '<path d="M3 7h14v5a7 7 0 0 1-14 0ZM17 8h2a3 3 0 1 1 0 6h-2M2 21h17M7 2v2M12 2v2"/>';
  const mast = (tab) =>
    '<div class="row mast"><div><span class="kicker">RECIPE LIBRARY</span><h1>레시피 도감</h1></div><div class="switch">' +
    [
      ["recipes", "cup", "레시피 찾기"],
      ["recipes/compare", "compare", "레시피 비교"],
    ]
      .map(
        ([h, i, l]) =>
          '<a href="#' +
          h +
          '" ' +
          (h === tab ? 'class="on" aria-current="page"' : "") +
          ">" +
          icon(i) +
          l +
          "</a>",
      )
      .join("") +
    '<a href="' + prediction.href + '">' + icon("predict") + prediction.title + "</a>" +
    "</div></div>";
  const norm = (x) =>
    x
      .toLowerCase()
      .normalize("NFKC")
      .replace(/[ ·°]/g, "")
      .replaceAll("핫", "hot")
      .replaceAll("아이스", "iced")
      .replaceAll("switch", "스위치")
      .replaceAll("웨이브", "wave");
  const profiles = {
    base: ["기본 · 범용", "base"],
    bright: ["산미 · 향", "bright"],
    sweet: ["단맛", "sweet"],
    strong: ["진한 원액", "strong"],
    light: ["약배전", "base"],
    temp: ["온도 조절", "base"],
    ice: ["아이스", "bright"],
    immersion: ["부분 침지", "base"],
    specific: ["원두 지정", "base"],
    contrast: ["향미 비교", "sweet"],
  };

  const accessories = {
    switch: [
      [
        "equipment/hario-switch",
        "하리오 스위치",
        "밸브 사용법과 필터 크기",
        "switch",
      ],
    ],
    small: [
      [
        "equipment/v60-neo-01",
        "소형 V60 예시 · 네오 01",
        "도감의 01 규격 예시예요. 영상의 세부 모델은 미확인입니다.",
        "neo",
      ],
    ],
    neo: [
      [
        "equipment/v60-neo-01",
        "하리오 네오 01",
        "네오 계열의 01 규격 예시입니다.",
        "neo",
      ],
    ],
    wave: [
      [
        "guide/filter",
        "웨이브 필터 크기",
        "드리퍼 표기와 155·185 규격 대조하기",
        "wave",
      ],
    ],
    v60: [
      ["equipment/v60-neo-01", "V60 예시 · 네오 01", "01 종이필터와 맞는 도감 속 예시입니다. 영상의 세부 모델은 미확인입니다.", "neo"],
      ["guide/filter", "V60 필터 규격", "드리퍼와 종이필터 크기 맞추기", "cone"],
    ],
    cone: [
      [
        "guide/filter",
        "V60 필터 규격",
        "사용하는 드리퍼의 01·02 표기 확인하기",
        "cone",
      ],
    ],
    steady: [
      [
        "equipment/kalita-102",
        "대안 · 칼리타 102 계열",
        "영상에서 제안한 칼리타 계열의 한 예입니다.",
        "kalita",
      ],
    ],
    chemex: [
      [
        "guide/grinder",
        "분쇄도 가이드",
        "그라인더의 영점과 눈금 읽는 법",
        "mill",
      ],
    ],
    basic: [
      [
        "guide/dripper",
        "드리퍼 선택 가이드",
        "모양에 따른 물 빠짐 차이 확인하기",
        "cone",
      ],
    ],
  };
  const flavors = {
    "christmas-gift": "시나몬 · 코코넛 · 땅콩카라멜",
    "yirgacheffe-g2": "부드러운 산미 · 흑설탕 · 홍차",
    "colombia-decaf": "캐러멜 단맛 · 코코넛",
    "brazil-decaf": "땅콩 · 마카다미아 · 다크초콜릿",
    "pina-colada": "열대과일 향 · 허브 · 크리미한 질감",
  };
  const profile = (r) => profiles[r.pairing.tone];
  const badge = (r) =>
    '<span class="badge ' + profile(r)[1] + '">' + profile(r)[0] + "</span>";
  const browse = (path, content, cls = "") =>
    '<a class="' +
    cls +
    '" href="#' +
    path +
    '">' +
    content +
    '<span aria-hidden="true">→</span></a>';
  const fitSource = (r) => {
    const { time: t, source: e } = r.pairing;
    return (
      '<a class="watch" href="https://www.youtube.com/watch?v=' +
      r.v +
      "&amp;t=" +
      t +
      's" target="_blank" rel="noopener">' +
      e +
      " " +
      Math.floor(t / 60) +
      ":" +
      String(t % 60).padStart(2, "0") +
      " ↗</a>"
    );
  };
  const useGear = (r) => [
    ...accessories[r.pairing.gear],
    [
      "equipment/nostro",
      "드립포트 예시 · 노스트로",
      "온도와 물줄기 조절법",
      "pot",
    ],
  ];
  function equipLinks(r) {
    return (
      '<div class="equipRefs">' +
      useGear(r)
        .map(([url, name, desc, id]) =>
          browse(
            url,
            '<svg aria-hidden="true" viewBox="0 0 300 230" stroke-linejoin="round" stroke-linecap="round">' +
              (id === "cone" ? filterDrawing(id) : device(id)) +
              "</svg><div><b>" +
              name +
              "</b><small>" +
              desc +
              "</small></div>",
            "ref",
          ),
        )
        .join("") +
      "</div>"
    );
  }
  function picks(r) {
    const { heading, note: why, beans } = r.pairing;
    const none =
      r.id === "chemex"
        ? "도감에 아부 게이샤가 아직 없습니다."
        : "도감에 배전이 확인된 중강배전 원두가 아직 없습니다.";
    const suggestions = beans
      .map((slug) => {
        const { title: name, roast } = beanLibrary.profiles.get(slug);
        const flavor = flavors[slug];
        return browse(
          "bean/" + slug,
          '<img alt="" src="./assets/beans/' +
            slug +
            '.webp"><div><b>' +
            name +
            "</b><small>" +
            roast +
            " · " +
            flavor +
            "</small></div>",
          "ref beanLink",
        );
      })
      .join("");
    return (
      '<section class="panel suggestion">' +
      title("BEAN PAIRING", "어울리는 원두") +
      '<div class="reason"><div class="row">' +
      badge(r) +
      fitSource(r) +
      "</div><h3>" +
      heading +
      "</h3><p>" +
      why +
      "</p></div>" +
      (beans.length
        ? suggestions +
          '<small class="basis">원두 도감의 배전과 향미를 기준으로 제안한 조합입니다. 실제 추출 결과는 원두와 장비에 따라 달라집니다.</small>'
        : '<div class="missing"><p>' +
          none +
          "</p>" +
          browse("guide/beans", "원두 도감 보기", "moreBeans") +
          "</div>") +
      "</section>"
    );
  }
  function searchPairing(r) {
    const { heading, beans, adjust = [] } = r.pairing;
    return [
      profile(r)[0],
      heading,
      ...adjust.map((k) => profiles[k][0]),
      ...beans.map((id) => {
        const { title, roast } = beanLibrary.profiles.get(id);
        return [title, roast, flavors[id]].join(" ");
      }),
    ].join(" ");
  }
  const tasteMatch = (r) =>
    st.taste === "all" ||
    r.pairing.tone === st.taste ||
    r.pairing.adjust?.includes(st.taste);
  function tasteLabel(r) {
    if (!r.pairing.adjust?.includes(st.taste)) return badge(r);
    return (
      '<span class="badge ' +
      st.taste +
      '">' +
      (st.taste === "bright" ? "산미" : "단맛") +
      " 조절</span>"
    );
  }
  const pickTopics = ["all", "base", "bright", "sweet", "strong"];
  const pickTitle = {
    all: "전체",
    base: "기본 · 범용",
    bright: "산미 · 향",
    sweet: "단맛",
    strong: "진한 원액",
  };
  const topicNote = {
    all: "",
    base: "처음 쓰는 원두로 기준을 잡기 좋은 레시피입니다.",
    bright:
      "영상 시음에서 향과 산미가 돋보였거나, 산미를 살리는 조절법이 소개된 레시피입니다.",
    sweet:
      "단맛을 겨냥한 방식과 영상에서 단맛을 더하는 조절법을 소개한 레시피입니다.",
    strong: "원액을 따로 받은 뒤 물이나 우유를 더해 농도를 조절합니다.",
  };
  function pickBar() {
    return (
      '<div class="tastebar" aria-label="원하는 맛과 추출 목적" role="group">' +
      pickTopics
        .map(
          (k) =>
            '<button data-taste="' +
            k +
            '" aria-pressed="' +
            (st.taste === k) +
            '">' +
            pickTitle[k] +
            "</button>",
        )
        .join("") +
      '</div><p id="recipe-tasteHint" aria-live="polite"></p>'
    );
  }

  // 입도는 해당 시연이나 제작자 댓글에서만 가져온다. 클릭당 고정 환산값은 없다.
  function grindInfo(r) {
    if (r.grindNote) return r.grind + '<small class="particle">' + r.grindNote + "</small>";
    if (!r.microns) return r.grind;
    const source = r.grindComment
      ? `<a href="https://www.youtube.com/watch?v=${r.v}&amp;lc=${r.grindComment}" target="_blank" rel="noopener">제작자 댓글 ↗</a>`
      : "영상 참고 입도";
    return `${r.grind || ""}<span class="particle"><strong>${r.microns}&nbsp;μm</strong> <small>${source}</small></span>`;
  }
  const searchable = (r) =>
    [
      r.name,
      r.author,
      r.channel,
      r.aliases,
      r.kind,
      r.mode.join(" "),
      r.grams,
      r.tool,
      r.grind,
      r.microns
        ? "입도 마이크로미터 " + r.microns + "μm " +
          r.microns.split("±")[0].replaceAll(",", "").replaceAll("~", "μm ") + "μm"
        : "",
      r.desc,
      r.temp,
      r.amount,
      searchPairing(r),
    ].join(" ");
  const get = (id) => recipes.find((r) => r.id === id);
  const opt = (v, t) => '<option value="' + v + '">' + t + "</option>";
  const field = (id, title, values) =>
    '<select id="recipe-' +
    id +
    '" aria-label="' +
    title +
    '">' +
    opt("", title) +
    values.map((x) => opt(x, x)).join("") +
    "</select>";
  const title = (en, ko) =>
    '<div class="sectiontop"><div><span class="kicker">' +
    en +
    "</span><h2>" +
    ko +
    "</h2></div></div>";
  const st = {
    taste: "all",
    q: "",
    mode: "",
    kind: "",
    order: "",
    view: "grid",
    limit: 6,
    y: 0,
    a: "an-hot",
    b: "park-hot",
  };
  const detailURL = (r) => "#recipe/" + r.id;
  const totalName = (r) =>
    r.amount.startsWith("원액") ? "서버 원액" : "총 주입";
  const totalVal = (r) => r.amount.replace("원액 ", "");
  const info = (r) => r.author + " · " + r.mode.join(" / ");
  const gearNotes = {
    "#equipment/nostro": "물 온도와 물줄기를 조절하는 드립포트의 예로 노스트로를 소개한 레시피입니다. 영상 속 제품은 다를 수 있습니다.",
    "#equipment/v60-neo-01": "V60과 네오 계열에 맞는 레시피입니다. 영상 속 모델과 크기는 다를 수 있습니다.",
    "#equipment/kalita-102": "영상에서 대안으로 소개한 칼리타 계열의 예로 102를 연결했습니다.",
    "#equipment/hario-switch": "스위치의 밸브를 여닫는 시점과 물 온도를 비교해 보세요.",
  };
  function related(href) {
    const bean = href.startsWith("#bean/") && href.slice("#bean/".length);
    const matches = recipes.filter((r) =>
      bean
        ? r.pairing.beans.includes(bean)
        : useGear(r).some(([path]) => "#" + path === href),
    );
    const guides = !matches.length;
    const entries = guides
      ? brewPage.searchEntries.filter((entry) => entry.related.includes(href))
      : matches;
    if (!entries.length) return "";

    const heading = guides
      ? title("BREW GUIDES", "관련 추출 가이드")
      : title("RELATED RECIPES", "어울리는 레시피");
    const note = guides
      ? (bean ? "이 원두" : "이 장비") + "를 사용하는 조합입니다. 유튜브 레시피와 별도로 정리한 가이드입니다."
      : bean
        ? "원두의 배전과 향미를 기준으로 골랐습니다."
        : gearNotes[href];
    const links = (items) => '<div class="recipe-grid">' + items.map((r) => {
      const url = guides ? r.href : detailURL(r);
      const meta = guides ? r.equipment : info(r);
      return `<a href="${url}" class="recipe-link">
        ${guides ? "" : ill(r)}
        <span><small>${meta}</small><b>${guides ? r.title : r.name}</b>
        ${guides ? "" : `<span>${r.pairing.heading}</span>`}</span>
        <span aria-hidden="true">→</span></a>`;
    }).join("") + "</div>";
    const more = entries.length - 2;
    return `<section class="sheet recipe-links">${heading}
      ${note ? `<p class="small">${note}</p>` : ""}
      ${links(entries.slice(0, 2))}
      ${more > 0 ? `<details><summary>${guides ? "추출 가이드" : "레시피"} <span class="show-more">${more}개 더 보기</span><span class="show-less">접기</span></summary>${links(entries.slice(2))}</details>` : ""}
    </section>`;
  }
  const stats = (r, large = false) =>
    '<div class="numbers">' +
    [
      ["원두", r.grams],
      ["물 온도", r.temp],
      [totalName(r), totalVal(r)],
      ...(large
        ? [[r.end.startsWith("원액") ? "종료 기준" : "추출 종료", r.end]]
        : []),
    ]
      .map(([k, v]) => "<div><small>" + k + "</small><b>" + v + "</b></div>")
      .join("") +
    "</div>";
  function card(r) {
    return (
      '<a class="tile" href="' +
      detailURL(r) +
      '">' +
      ill(r) +
      '<div class="copy"><div class="roaster">' +
      info(r) +
      tasteLabel(r) +
      '</div><div class="row"><h2>' +
      r.name +
      '</h2><span class="arrow">→</span></div><p>' +
      r.desc +
      "</p>" +
      stats(r) +
      "</div></a>"
    );
  }
  function listing() {
    main.innerHTML =
      mast("recipes") +
      '<div class="tools"><label class="field">' +
      icon("find") +
      '<input id="recipe-q" type="search" placeholder="레시피, 원두, 장비, 바리스타 검색" aria-label="레시피 검색"></label>' +
      field("kind", "드리퍼 전체", [
        "V60",
        "스위치",
        "웨이브",
        "케멕스",
        "오리가미·네오",
        "기타",
      ]) +
      field("mode", "음료 전체", ["핫", "아이스", "카페오레"]) +
      "</div>" +
      pickBar() +
      '<div class="bar row"><div><span id="recipe-total" aria-live="polite"></span><button id="recipe-reset">초기화</button></div><div class="pair">' +
      field("order", "기본순", ["이름순", "원두 적은 순", "원두 많은 순"]) +
      '<button id="recipe-grid" aria-label="카드 보기">' +
      icon("grid") +
      '</button><button id="recipe-list" aria-label="목록 보기">' +
      icon("list") +
      '</button></div></div><div id="recipe-results"></div><div id="recipe-more"></div>';
    function reset() {
      Object.assign(st, {
        taste: "all",
        q: "",
        mode: "",
        kind: "",
        order: "",
        limit: 6,
        y: 0,
      });
      listing();
      $("q").focus();
    }
    const tasteButtons = main.querySelectorAll("[data-taste]");
    for (const btn of tasteButtons)
      btn.onclick = () => {
        st.taste = btn.dataset.taste;
        st.limit = 6;
        st.y = 0;
        results();
      };
    function results() {
      for (const btn of tasteButtons)
        btn.setAttribute("aria-pressed", st.taste === btn.dataset.taste);
      $("tasteHint").textContent = topicNote[st.taste];
      const terms = st.q.trim().split(/\s+/).map(norm);
      const out = recipes.filter(
        (r) =>
          tasteMatch(r) &&
          (!st.kind || r.kind === st.kind) &&
          (!st.mode || r.mode.includes(st.mode)) &&
          terms.every((t) => norm(searchable(r)).includes(t)),
      );
      // Put the demonstrated profile before recipes requiring an adjustment.
      if (!st.order && st.taste !== "all")
        out.sort(
          (a, b) =>
            Number(b.pairing.tone === st.taste) -
            Number(a.pairing.tone === st.taste),
        );
      if (st.order)
        out.sort((x, y) =>
          st.order === "이름순"
            ? x.name.localeCompare(y.name, "ko")
            : (parseInt(x.grams) - parseInt(y.grams)) *
              (st.order === "원두 적은 순" ? 1 : -1),
        );
      $("total").innerHTML = "레시피 <b>" + out.length + "</b>개";
      $("reset").hidden = !(
        st.taste !== "all" ||
        st.mode ||
        st.q ||
        st.kind ||
        st.order
      );
      for (const k of ["grid", "list"])
        $(k).setAttribute("aria-pressed", k === st.view);
      $("results").className = out.length ? st.view : "";
      $("results").innerHTML =
        out.slice(0, st.limit).map(card).join("") ||
        '<div class="empty"><h2>조건에 맞는 레시피가 없어요</h2><p>검색어를 줄이거나 드리퍼와 음료 조건을 바꿔 보세요.</p><button class="action" id="recipe-clear">전체 레시피 보기</button></div>';
      if ($("clear")) $("clear").onclick = reset;
      $("more").innerHTML =
        out.length > st.limit
          ? '<button class="chip" id="recipe-load">레시피 더 보기　' +
            st.limit +
            " / " +
            out.length +
            "　↓</button>"
          : "";
      if ($("load"))
        $("load").onclick = () => {
          const prev = st.limit;
          st.limit += 6;
          results();
          $("results").children[prev].focus({ preventScroll: true });
        };
    }
    for (const k of ["q", "mode", "kind", "order"]) {
      $(k).value = st[k];
      $(k).oninput = () => {
        st[k] = $(k).value;
        st.limit = 6;
        st.y = 0;
        results();
      };
    }
    for (const k of ["grid", "list"])
      $(k).onclick = () => {
        st.view = k;
        results();
      };
    $("reset").onclick = reset;
    results();
  }
  const link = (r) =>
    '<a class="source" href="https://www.youtube.com/watch?v=' +
    r.v +
    "&amp;t=" +
    r.t +
    's" target="_blank" rel="noopener"><span>▶</span> ' +
    r.channel +
    " · " +
    Math.floor(r.t / 60) +
    ":" +
    String(r.t % 60).padStart(2, "0") +
    " ↗</a>";
  const tools = (r) =>
    r.kind === "케멕스"
      ? "포트 · 저울 · 타이머 · 그라인더"
      : "포트 · 저울 · 타이머 · 그라인더" +
        (r.tool.includes("서버") ? "" : " · 서버") +
        (r.mode.includes("아이스") ? " · 아이스용 얼음" : "") +
        (r.mode.includes("카페오레") ? " · 카페오레용 우유" : "");
  function equipment(r) {
    return (
      '<section class="panel gear">' +
      title("EQUIPMENT", "필요한 장비") +
      [
        ["드리퍼와 필터", r.tool],
        ["분쇄 기준", grindInfo(r)],
        ["준비물", tools(r)],
      ]
        .map(
          ([k, v]) =>
            '<div class="equip"><b>' + k + "</b><p>" + v + "</p></div>",
        )
        .join("") +
      equipLinks(r) +
      "</section>"
    );
  }
  const ending = (r) => ({
    title: "잔에 완성하기",
    time: "마무리",
    action: r.finish,
  });
  function line(x, i) {
    return (
      '<div class="phase"><div class="clock"><span>' +
      String(i + 1).padStart(2, "0") +
      "</span>" +
      x.time +
      '</div><div class="how"><h3>' +
      x.title +
      "</h3><p>" +
      x.action +
      "</p></div>" +
      (x.water
        ? '<div class="dose"><div><small>이번 주입</small><b>' +
          x.water +
          "</b></div><div><small>저울 누적</small><b>" +
          x.total +
          "</b></div></div>"
        : "") +
      "</div>"
    );
  }
  const prep = (r) => ({
    title: "추출 준비",
    time: "준비",
    action:
      (r.microns || r.grindNote ? grindInfo(r) : "") +
      r.prep + (r.note ? " " + r.note : ""),
  });
  function fourSixGuide() {
    return `<div class="four-six">
      <h3>맛과 농도를 따로 조절하는 법</h3>
      <p>물 300g 중 앞 120g으로 맛을, 뒤 180g으로 농도를 바꿉니다. 비교할 때는 한쪽만 바꿔 보세요.</p>
      <div class="splits">
        <div><strong>앞 40% · 두 번에 120g</strong>
          <dl><div><dt>단맛</dt><dd>50g + 70g</dd></div>
          <div><dt>균형</dt><dd>60g + 60g</dd></div>
          <div><dt>산미</dt><dd>70g + 50g</dd></div></dl>
        </div>
        <div><strong>뒤 60% · 총 180g</strong>
          <dl><div><dt>가볍게</dt><dd>180g × 1회</dd></div>
          <div><dt>중간</dt><dd>90g × 2회</dd></div>
          <div><dt>진하게</dt><dd>60g × 3회</dd></div></dl>
        </div>
      </div>
      <p>180g을 한 번에 부으려면 드리퍼에 여유가 있는지 확인하세요. 원두를 15g으로 줄이면 물은 225g으로 맞추고 앞 90g과 뒤 135g으로 나눕니다.</p>
      <details><summary>다른 시연의 코만단테 설정과 시간</summary>
        <p>‘그냥커피좋아해요’의 <a href="https://www.youtube.com/watch?v=TsA6nurUDCw&amp;t=74s" target="_blank" rel="noopener">재현 영상 ↗</a>은 코만단테 C40 28~32클릭을 안내하고 실제로는 33클릭을 사용했습니다. 입도(μm)는 미확인입니다. 물 온도는 약배전 93°C, 중배전 88°C, 강배전 83°C입니다.</p>
        <p>이 재현 영상의 45초 간격을 따르면 마지막 물은 3:00입니다. 아래 추출 순서는 안스타 영상에서 카스야가 직접 시연한 2:45 전후를 따릅니다.</p>
      </details>
    </div>`;
  }
  function article(r) {
    main.innerHTML =
      '<div class="row route"><a class="back" href="#recipes">← 레시피 목록</a><a href="#recipes/compare/' +
      r.id +
      '">' +
      (r.compareWith ? "핫과 아이스 비교" : "다른 레시피와 비교") +
      ' →</a></div><article><div class="hero">' +
      ill(r) +
      '<div><div class="tagline"><span class="roaster">' +
      info(r) +
      "</span>" +
      badge(r) +
      "</div><h1>" +
      r.name +
      "</h1><p>" +
      r.desc +
      "</p>" +
      stats(r, true) +
      '</div></div><div class="setup">' +
      equipment(r) +
      picks(r) +
      '</div><section class="panel prep">' +
      title("BEFORE BREWING", "시작하기 전에") +
      "<p>" +
      r.prep +
      "</p>" +
      (r.note ? '<p class="notice">' + r.note + "</p>" : "") +
      (r.id === "kasuya-46" ? fourSixGuide() : "") +
      '</section><section class="panel guide"><div class="row cap">' +
      title("BREWING STEPS", "추출 순서") +
      '<a class="action" href="' +
      detailURL(r) +
      '/steps">한 단계씩 보기 →</a></div><p class="explain">' +
      (r.amount.startsWith("원액")
        ? "— 표시는 투입량이 정해지지 않은 구간입니다. 서버에 모인 원액을 확인하세요."
        : "저울 누적은 뜸부터 드리퍼에 부은 물의 합입니다. 얼음과 나중에 더하는 물은 제외합니다.") +
      "</p>" +
      [...r.steps, ending(r)].map(line).join("") +
      '</section><div class="credit"><b>유튜브 출처</b>' +
      [r, ...(r.sources || [])].map(link).join("") +
      "</div></article>";
  }
  function follow(r) {
    let n = 0;
    const steps = [prep(r), ...r.steps, ending(r)];
    function redraw() {
      const x = steps[n];
      main.innerHTML =
        '<div class="reader" aria-live="polite"><a class="back" href="' +
        detailURL(r) +
        '">← 전체 순서 보기</a><span class="kicker">' +
        info(r) +
        "</span><h1>" +
        r.name +
        "</h1>" +
        stats(r) +
        '<section class="panel"><div class="row"><b>현재 단계 ' +
        (n + 1) +
        " / " +
        steps.length +
        "</b><span>" +
        x.time +
        '</span></div><div class="progress" aria-hidden="true">' +
        steps
          .map((_, i) => '<i class="' + (i <= n ? "past" : "") + '"></i>')
          .join("") +
        "</div>" +
        line(x, n) +
        '<div class="move"><button id="recipe-prev" class="chip" ' +
        (n ? "" : "disabled") +
        '>← 이전</button><button id="recipe-next" class="action">' +
        (n === steps.length - 1
          ? "전체 순서로 돌아가기"
          : "다음 · " + steps[n + 1].time + " →") +
        "</button></div></section></div>";
      $("prev").onclick = () => {
        if (n > 0) {
          n--;
          redraw();
          $("prev").disabled ? $("next").focus() : $("prev").focus();
        }
      };
      $("next").onclick = () => {
        if (n === steps.length - 1) location.hash = detailURL(r);
        else {
          n++;
          redraw();
          $("next").focus();
        }
      };
    }
    redraw();
  }
  const optionLabel = (r) => r.author + " · " + r.name;
  function compare(preset) {
    const selected = get(preset);
    if (selected) {
      st.a = preset;
      if (selected.compareWith) st.b = selected.compareWith;
      if (st.a === st.b) st.b = recipes.find((r) => r.id !== st.a).id;
    }
    main.innerHTML = mast("recipes/compare") + '<div id="recipe-vs"></div>';
    function refresh() {
      const a = get(st.a),
        b = get(st.b);
      const duo = [a, b];
      const rows = [
        ["맛과 용도", (r) => badge(r) + "<br>" + r.pairing.heading],
        [
          "어울리는 원두",
          (r) =>
            r.pairing.beans
              .map((id) =>
                browse("bean/" + id, beanLibrary.profiles.get(id).title),
              )
              .join("") ||
            (r.id === "chemex" ? "아부 게이샤 · 미등록" : "중강배전 · 미등록"),
        ],
        ["특징", (r) => r.desc],
        ["원두", (r) => r.grams],
        ["물 온도", (r) => r.temp],
        ["주입 또는 원액", (r) => totalName(r) + " " + totalVal(r)],
        [
          "드리퍼와 필터",
          (r) => {
            const [href, label] = accessories[r.pairing.gear][0];
            return r.tool + browse(href, label);
          },
        ],
        ["분쇄 기준", grindInfo],
        [
          "붓는 순서",
          (r) =>
            r.id === "yang-wave"
              ? "약 30g → 누적 100~130g"
              : r.amount.startsWith("원액")
                ? "뜸 " + r.steps[0].water + " → 중앙에 붓기 → " + r.amount
                : r.steps
                    .filter((s) => s.water !== "—")
                    .map((s) => s.water)
                    .join(" → "),
        ],
        ["추출 종료", (r) => r.end],
        ["마무리", (r) => r.finish],
      ];
      $("vs").innerHTML =
        '<div class="vsTop">' +
        duo
          .map(
            (r, i) =>
              '<div><select id="recipe-' +
              (i ? "b" : "a") +
              '" aria-label="' +
              (i ? "오른쪽" : "왼쪽") +
              ' 레시피">' +
              recipes
                .filter((v) => v !== duo[1 - i])
                .map((v) => opt(v.id, optionLabel(v)))
                .join("") +
              '</select><a class="view" href="' +
              detailURL(r) +
              '">' +
              ill(r) +
              "<small>" +
              info(r) +
              "</small><b>" +
              r.name +
              " →</b></a></div>",
          )
          .join("") +
        '</div><div class="panel matrix">' +
        rows
          .map(
            ([lbl, fn]) =>
              "<div><b>" +
              lbl +
              "</b><p>" +
              fn(a) +
              "</p><p>" +
              fn(b) +
              "</p></div>",
          )
          .join("") +
        "</div>";
      for (const k of ["a", "b"]) {
        $(k).value = st[k];
        $(k).onchange = () => {
          st[k] = $(k).value;
          if (location.hash.startsWith("#recipes/compare/"))
            history.replaceState(null, "", "#recipes/compare");
          refresh();
          $(k).focus({ preventScroll: true });
        };
      }
    }
    refresh();
  }
  main.addEventListener("click", (e) => {
    if (e.target.closest(".tile")) st.y = window.scrollY;
  });

  const searchEntries = recipes.map((r) => ({
    href: detailURL(r),
    title: optionLabel(r),
    summary: r.desc,
    keywords: [
      "레시피",
      searchable(r),
      norm(r.name),
      r.note,
      r.steps.map((s) => s.title).join(" "),
    ].join(" "),
  }));
  searchEntries.push(
    prediction,
    {
      href: "#recipes",
      title: "레시피 도감",
      summary:
        "바리스타, 드리퍼, 음료별로 레시피를 찾고 추출 순서를 확인하세요.",
    },
    {
      href: "#recipes/compare",
      title: "레시피 비교",
      summary: "두 레시피의 장비와 분쇄 기준, 붓는 순서를 비교하세요.",
    },
  );
  function open(route, moveFocus) {
    const [section, id, part] = route.split("/");
    const listingPage = route === "recipes";
    const comparing = section === "recipes" && id === "compare";
    const recipe = section === "recipe" ? get(id) : undefined;
    root.hidden = !(listingPage || comparing || recipe);
    if (root.hidden) return false;
    if (comparing) compare(part);
    else if (recipe && part === "steps") follow(recipe);
    else if (recipe) article(recipe);
    else listing();
    const heading = main.querySelector("h1");
    document.title =
      (comparing
        ? "레시피 비교"
        : recipe
          ? optionLabel(recipe)
          : "레시피 도감") + " · 까망커피";
    if (moveFocus) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      window.scrollTo(0, listingPage ? st.y : 0);
    }
    return true;
  }
  function preview(id, bean) {
    const recipe = get(id);
    if (!recipe?.pairing.beans.includes(bean)) return;
    const [path] = accessories[recipe.pairing.gear][0];
    const gear = equipmentLibrary.preview(path);
    if (!gear) return;
    return {
      href: detailURL(recipe),
      title: recipe.name,
      image: ill(recipe),
      byline: info(recipe),
      gear: { ...gear, href: "#" + path },
    };
  }
  return {
    open,
    related,
    preview,
    searchEntries,
    globalSearch,
    count: recipes.length, originals:recipes, profiles, ill,
  };
})();
