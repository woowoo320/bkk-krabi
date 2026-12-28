// 여행 데이터 (노션 원본 기준, 2026-12-29 갱신). 내용을 바꾸려면 이 파일만 고치면 돼요.
// 비용(cost)은 2인 합계 원화 추정, 1바트 = 40원, 1달러 = 1,450원.
window.TRIP = {
  start: "2026-12-29",
  end: "2027-01-07",
  target: 3300000,
  cap: 3800000, // 12/21 1인 190만으로 늘림 (기념품·출발 전 구매 포함)
  paid: [
    ["항공 4구간 (취소 손실 186,000원 포함)", 1775663],
    ["숙소 4곳", 701145],
    ["여행자보험 (AXA)", 23510],
    ["1/3 피피 & 4개 섬 선셋 카타마란 (Klook, 1/2 09:00까지 무료 취소)", 153600],
    ["12/30 라자담넌 무에타이 3등석 18:00 (트립닷컴, 환불 불가)", 70554],
    ["1/4 코끼리 목욕 13:00 (Krabi Elephant Shelter, 3,045바트, 환불 불가)", 119200],
    ["eSIM 2명 (태국 Dtac 10일 2개 14,038원 + 중국 1일권 4개 5,040원)", 19078]
  ],
  must: [
    ["식비·카페·물", 450000, "12/23 확정: 로컬 식당 위주 + 특별한 저녁 1~2번. 1/3 피피 투어 점심·저녁 포함"],
    ["태국 내 교통", 130000, "공항 6구간 약 7만 (12/30 새벽만 택시, 1/1 지하철+공항철도, 크라비 공항버스 왕복, 돈므앙 그랩, 1/6 그랩+지하철+공항철도) + 시내 약 4만 + 1/6 짐 보관 약 1.6만"],
    ["인천공항 → 의정부 7200 버스", 27000, "2인, 1/7 귀국 편도만. 12/29 가는 길은 부모님 차"],
    ["마사지 3곳", 96000, "12/31 SAANTI 발 800바트, 1/5 Nature Garden 오일 700바트, 1/6 Supakorn 타이 600바트, 팁 약 300바트. 이미 일정에 있으니 후보에서 또 넣으면 중복이에요"],
    ["기념품·출발 전 준비물", 110000, "선크림·방수팩 등 포함"]
  ],
  // 이미 정한 것 (예약 전이라도 예산에 들어감)
  fixedPlans: [["1/2 라일레이 롱테일 보트 왕복", 16000], ["1/3 마야베이 입장료 (현장 현금 1인 400바트)", 32000],
    ["12/30 왓 사켓 입장료 (200바트)", 8000], ["12/30 카오산 맥주·간식", 24000]],

  // 고르면 끝나는 결정 (하나만 선택)
  decisions: [],

  // 날짜별 확정 일정. s: done(예약 완료) / plan(정함, 미예약) / open(미정)
  days: [
    { id: "d1229", date: "12/29", dow: "화", place: "출국", sleep: "기내", items: [
      ["10:30", "부모님 차로 집 → 인천공항 (12:40까지 도착)", "plan"],
      ["15:40", "인천 → 베이징 다싱(PKX) 16:40 도착, 환승", "done"],
      ["19:55", "MU2071 베이징 다싱 → 방콕 (12/30 00:05 수완나품 도착)", "done"] ] },
    { id: "d1230", date: "12/30", dow: "수", place: "방콕", sleep: "U TOR 야오와랏", items: [
      ["00:05", "MU2071 수완나품(BKK) 도착 → 공항 공식 택시로 U TOR (약 400~575바트)", "done"],
      ["00:30", "태국 eSIM 설치 (서류함 탭에서, 공항 와이파이로. 설치하면 바로 10일이 시작되니 도착 전에는 설치하지 않기)", "plan"],
      ["새벽", "U TOR 체크인 (새벽 도착해도 방 유지 확인됨)", "done"],
      ["09:30", "조식 → 딸랏노이 골목 산책, 홍시앙콩 카페 (10시부터)", "plan"],
      ["11:45", "송왓 로드 점심 (우라이 거위찜, 13시에 점심 마감)과 편집숍", "plan"],
      ["14:40", "그랩으로 왓 사켓 이동 (약 11분)", "plan"],
      ["15:00", "왓 사켓 황금탑 전망 (2인 200바트, 계단 약 300개, 어깨·무릎 가리는 옷)", "plan"],
      ["16:30", "이른 저녁 팁싸마이 팟타이 (걸어서 5분, 줄이 길면 경기장 건너편 까이양)", "plan"],
      ["17:10", "라자담넌까지 걸어서 18분, 17:30 e티켓을 입장권으로 교환", "plan"],
      ["18:00", "라자담넌 무에타이 3등석 (예약 완료)", "done"],
      ["22:20", "카오산 로드·람부뜨리 거리에서 맥주와 야식 (걸어서 26분 또는 그랩)", "plan"],
      ["자정쯤", "그랩으로 숙소 (힘이 남으면 빡크롱 딸랏 꽃시장)", "plan"] ] },
    { id: "d1231", date: "12/31", dow: "목", place: "방콕", sleep: "U TOR 야오와랏", items: [
      ["09:00", "조식", "plan"],
      ["10:30", "마사지 ① SAANTI 발 60분 (2인 800바트, 12/30에 들러 영업 확인)", "plan"],
      ["12:00", "나이몽 호이텃 점심 (목요일은 16시까지)", "plan"],
      ["13:00", "숙소에서 낮잠", "plan"],
      ["14:30", "그랩으로 시암 이동 (약 5km, 100~150바트)", "plan"],
      ["15:00", "시암 쇼핑: 시암 파라곤 유니클로에서 반바지 → 시암 센터·시암 스퀘어 (MBK는 선택)", "plan"],
      ["16:30", "그랩으로 야오와랏 이동 (100~150바트)", "plan"],
      ["17:00", "야오와랏 저녁: 나이엑 롤 누들, 꾸어이짭 우안 (붐비기 전에)", "plan"],
      ["20:30", "강변 자리 잡기: 시프라야 선착장·딸랏노이 강변의 무료 자리 (River City 앞은 유료 좌석 구역이 있어요)", "plan"],
      ["자정", "강변에서 무료 새해 카운트다운 → 걸어서 숙소 (약 18분)", "plan"] ] },
    { id: "d0101", date: "1/1", dow: "금", place: "방콕 → 크라비", sleep: "Frank Ao Nang", items: [
      ["09:30", "조식 → 룸피니 공원 산책 (MRT 실롬)", "plan"],
      ["12:00", "U TOR 체크아웃 (짐 맡기고 점심)", "done"],
      ["14:00", "지하철 + 공항철도로 수완나품 이동", "plan"],
      ["17:50", "FD4400 수완나품 → 크라비 19:15", "done"],
      ["19:45", "공항버스로 Frank 체크인 (버스가 없으면 택시 카운터 700~1,000바트)", "plan"],
      ["21:15", "늦은 저녁 고뎅 국수 (23시까지, 숙소에서 걸어서 13분)", "plan"] ] },
    { id: "d0102", date: "1/2", dow: "토", place: "아오낭", sleep: "Frank Ao Nang", items: [
      ["07:15", "1/3 날씨 확인 (피피 무료 취소는 09:00까지)", "plan"],
      ["07:40", "매표소까지 걸어서 17분 → 08:00 롱테일로 라일레이 (1인 편도 100바트)", "plan"],
      ["08:40", "프라낭 동굴 해변 먼저 (투어 배가 오기 전이라 한산)", "plan"],
      ["10:45", "웨스트 라일레이 수영, 점심, 그늘에서 쉬기 (간조 11:54)", "plan"],
      ["14:00", "전망대 + 프린세스 라군 (물이 다시 차는 시간, 입구는 16:30까지, 운동화)", "plan"],
      ["16:15", "롱테일로 아오낭 복귀, 씻기 (공유 보트는 18시 종료)", "plan"],
      ["17:45", "크라비 타운 주말 야시장 (썽태우, 21시에 출발해 복귀)", "plan"] ] },
    { id: "d0103", date: "1/3", dow: "일", place: "아오낭", sleep: "Frank Ao Nang", items: [
      ["09:00", "Frank 로비 픽업 → 피피 & 4개 섬 선셋 카타마란 (Klook 예약 완료)", "done"],
      ["낮", "마야베이 입장료 1인 400바트 현장 현금", "plan"],
      ["19:00", "아오낭 도착 (드롭)", "done"] ] },
    { id: "d0104", date: "1/4", dow: "월", place: "아오낭", sleep: "Frank Ao Nang", items: [
      ["08:00", "몽키 트레일 → 파이쁠롱 해변 (입구까지 걸어서 26분, 산길 편도 15~20분, 무료, 먹을 것 들고 가지 않기)", "plan"],
      ["11:00", "씻고 이른 점심", "plan"],
      ["13:00", "코끼리 목욕 1.5시간 (Krabi Elephant Shelter, 예약·결제 완료, Frank 픽업 12:30~13:00)", "done"],
      ["17:30", "해변 따라 걸으며 노파랏타라 노을 → 랜드마크 야시장 저녁 (걸어서 약 42분, 올 때는 썽태우)", "plan"] ] },
    { id: "d0105", date: "1/5", dow: "화", place: "크라비 → 돈므앙", sleep: "RESET at DMK", items: [
      ["08:30", "아오낭 해변 산책", "plan"],
      ["10:00", "느긋한 브런치 (해변 쪽 카페)", "plan"],
      ["11:30", "Frank 체크아웃 (12:00까지), 짐 맡기기", "plan"],
      ["12:30", "카페에서 쉬고, 공항에서 먹을 저녁 포장", "plan"],
      ["14:15", "마사지 ② Nature Garden 오일 60분 (2인 700바트, 차로 9분이라 픽업 부탁 또는 그랩)", "plan"],
      ["16:00", "공항버스로 크라비 공항 (최대 90분)", "plan"],
      ["19:25", "SL813 크라비 → 돈므앙 21:00", "done"],
      ["밤", "그랩으로 RESET 체크인. 힘이 남으면 Save One Go 시장 야식 (차로 16분, 24시까지)", "plan"] ] },
    { id: "d0106", date: "1/6", dow: "수", place: "돈므앙 → 샤먼", sleep: "New East Asia (샤먼)", items: [
      ["08:30", "RESET 체크아웃, 짐 들고 그랩으로 MRT 깜팽펫역", "plan"],
      ["09:15", "역에 짐 보관 → 오또꼬 시장 아침", "plan"],
      ["11:00", "짜뚜짝 식물 시장 (수·목만 열림)", "plan"],
      ["13:00", "마사지 ③ Supakorn 타이 60분 (JJ몰 2층, 2인 600바트)", "plan"],
      ["14:15", "JJ몰 기념품 쇼핑", "plan"],
      ["15:15", "MRT + 공항철도로 수완나품 (공항이 바뀌어요)", "plan"],
      ["19:50", "MF870 수완나품 → 샤먼 00:05", "done"] ] },
    { id: "d0107", date: "1/7", dow: "목", place: "샤먼 → 집", sleep: "집", items: [
      ["00:05", "샤먼 도착 → 호텔 무료 픽업 (답장 확인 필요)", "done"],
      ["06:00", "호텔 무료 샌딩 → 가오치 T3", "open"],
      ["08:35", "MF871 샤먼 → 인천 T2 12:20", "done"],
      ["13:30", "7200 공항버스로 집 (16:00쯤 도착)", "open"] ] }
  ],
  slots: ["오전", "낮", "오후", "저녁", "밤"],

  flights: [
    ["12/29", "인천 → 베이징 → 방콕(BKK)", "15:40 → 16:40 / MU2071 19:55 → 00:05+1", "위탁 23kg×2", 653082],
    ["1/1", "방콕(BKK) → 크라비", "FD4400 · 17:50 → 19:15", "15kg / 20kg", 312400],
    ["1/5", "크라비 → 돈므앙(DMK)", "SL813 · 19:25 → 21:00", "20kg", 266781],
    ["1/6~7", "방콕(BKK) → 샤먼 → 인천 T2", "MF870 19:50 → 00:05 / MF871 08:35 → 12:20", "23kg", 543400]
  ],
  hotels: [
    { name: "U TOR 야오와랏", when: "12/29 → 1/1 (3박)", room: "디럭스 욕조, 더블, 조식 포함", cost: 227669,
      info: "36, 38 Rama IV Rd, Talat Noi, Samphanthawong 10100 · 체크인 14:00 / 체크아웃 12:00 · 여권 2개 + 현금 보증금 1,000바트" },
    { name: "Frank Ao Nang", when: "1/1 → 1/5 (4박)", room: "디럭스, 조식 표시 없음", cost: 412056,
      info: "체크인 14:00 / 체크아웃 12:00 · 조식·짐 보관·보증금 문의 필요" },
    { name: "RESET at DMK", when: "1/5 → 1/6 (1박)", room: "조식 없음, 환불 불가", cost: 24158,
      info: "235/145 Soi Saranakhom 3 Seekun, Don Mueang 10210 · 프런트 24시간 · 현금 보증금 300바트 · 공항에서 7.4km" },
    { name: "New East Asia Hotel (샤먼)", when: "1/6 → 1/7 (1박)", room: "트윈, 무료 취소, 24시간 무료 픽업·샌딩", cost: 37262,
      info: "가오치 공항 T3에서 약 2km · Trip.com 결제 완료 · 픽업과 06:00 샌딩 요청 메시지 보냄 (답장 확인 필요) · 1/7은 가오치 T3 사용, 한국인 30일 무비자" }
  ],

  // 공항 이동: 구간마다 하나 고르기
  transfers: [
    { id: "t1", title: "12/30 00:05 수완나품 → U TOR", note: "새벽이라 차량만 가능", opts: [
      ["A", "Klook 사전예약 차량", 31000, "기사 이름표 대기, 심야 추가요금 없음"],
      ["B", "Grab 사전예약", 14000, "350~500바트, 새벽에도 잘 잡히는 편"],
      ["C", "공항 공식 택시 줄", 16000, "400~500바트, 미터 + 할증 50바트 + 고속도로비, 현금"],
      ["D", "U TOR 호텔 픽업", 24000, "약 600바트, 호텔에 직접 요청"] ] },
    { id: "t2", title: "1/1 U TOR → 수완나품 (14:00쯤 출발)", note: "국내선이라 15:00 도착이면 충분", opts: [
      ["A", "Grab/Bolt 당일 호출", 14000, "350~500바트, 40~60분"],
      ["B", "지하철 + 공항철도", 7000, "약 170바트, 짐 들고 2번 환승"],
      ["C", "Klook 사전예약 차량", 31000, "시간 맞춰 호텔 앞 대기"] ] },
    { id: "t3", title: "1/1 19:15 크라비 공항 → Frank", note: "저녁엔 배차가 줄고 Grab이 잘 안 잡힐 수 있어요", opts: [
      ["A", "공항버스", 12000, "1인 150바트, 최대 1시간 30분, 막차 확인"],
      ["B", "합승 밴", 12000, "1인 150~200바트, 사람 찰 때까지 대기"],
      ["C", "사전예약 차량 (Klook/12Go)", 24000, "600~800바트, 약 40분, 가격 고정"],
      ["D", "공항 택시 카운터", 28000, "700~1,000바트, 바로 탑승"],
      ["E", "Grab", 24000, "600~900바트, 안 잡힐 수 있음"] ] },
    { id: "t4", title: "1/5 Frank → 크라비 공항 (16:00)", note: "버스가 최대 90분 걸려서 16시에 출발해요", opts: [
      ["A", "공항버스", 12000, "1인 150바트, 1시간 간격"],
      ["B", "Grab", 20000, "500~800바트, 잘 잡히는 편"],
      ["C", "호텔 택시·사전예약", 24000, "600~800바트, Frank에 요청"] ] },
    { id: "t5", title: "1/5 21:00 돈므앙 → RESET", note: "7.4km, 걸어가기 어려움", opts: [
      ["A", "Grab", 4000, "100~200바트"],
      ["B", "공항 미터택시", 6000, "150~200바트"],
      ["C", "RESET 셔틀", 0, "도착 픽업 여부는 호텔 문의 필요"] ] },
    { id: "t6", title: "1/6 RESET → 시내 → 수완나품", note: "공항이 바뀌어요. 추천은 D. 16:30까지 도착 목표", opts: [
      ["D", "그랩으로 깜팽펫역 + 지하철 + 공항철도", 36000, "약 900바트 (짐 보관 400바트 포함), 낮에 시장·마사지 가능"],
      ["A", "Grab 직행", 16000, "400~700바트, 45~90분, 가장 편함"],
      ["B", "Grab + 공항 간 무료 셔틀", 4000, "셔틀은 돈므앙 1층 6번 게이트, 항공권·여권 필요"],
      ["C", "호텔 셔틀 + 무료 셔틀", 3600, "호텔 셔틀이 12시까지라 오래 대기"] ] }
  ],

  // 후보 목록. area: 방콕 / 크라비 / 돈므앙, cat: 분류, cost: 2인 원화(0=무료/먹는 값만)
  cands: [
    // 방콕 · 음식·시장·골목
    { id: "b-yaowarat", area: "방콕", cat: "음식·시장", name: "야오와랏 길거리 음식", desc: "미쉐린 추천 노점: 꾸어이짭 우안 포차나, 나이엑 롤 누들(매일 7:30~00:30), 게살 볶음밥 푸창픅, 빠텅꼬 사워이(월 휴무)", price: "먹는 값만 (한 그릇 약 2~4천 원)", cost: 0, when: "저녁, 숙소에서 걸어서", url: "https://guide.michelin.com/th/en/article/dining-out/five-incredible-street-food-stalls-in-yaowarat-s-chinatown" },
    { id: "b-talatnoi", area: "방콕", cat: "음식·시장", name: "딸랏노이 골목 산책", desc: "Time Out 2026 '세계에서 가장 멋진 동네' 14위. 낡은 정비소 골목, 벽화, 강변", price: "무료", cost: 0, when: "숙소 바로 옆, 낮" },
    { id: "b-songwat", area: "방콕", cat: "음식·시장", name: "송왓 로드", desc: "오래된 상점가에 카페·편집숍이 섞인 거리", price: "무료", cost: 0, when: "숙소에서 걸어서 약 10분", url: "https://www.timeout.com/bangkok/attractions/your-ultimate-guide-to-song-wat-road" },
    { id: "b-flower", area: "방콕", cat: "음식·시장", name: "빡크롱 딸랏 꽃시장", desc: "방콕 최대 꽃시장, 밤에 더 활기", price: "무료", cost: 0, when: "차로 약 10분 (영업시간 확인)" },
    { id: "b-jodd", area: "방콕", cat: "음식·시장", name: "조드 페어 야시장", desc: "먹거리 중심 대형 야시장 (뼈찜 랭쌥 등)", price: "먹는 값만", cost: 0, when: "매일 17시~, MRT 팔람9역 (약 25분)", url: "https://www.timeout.com/bangkok/things-to-do/jodd-fairs" },
    { id: "b-ortorkor", area: "방콕", cat: "음식·시장", name: "오또꼬 시장", desc: "가장 깨끗한 고급 신선시장. 망고·두리안 시식, 뒤쪽 식당가. 1/6 오전 후보 (짜뚜짝은 수요일 휴장)", price: "먹는 값만", cost: 0, when: "매일 6~18시, MRT 깜팽펫역", url: "https://www.visitthailandtoday.com/markets-shopping/bangkok/or-tor-kor-market" },
    { id: "b-tuktuk", area: "방콕", cat: "음식·시장", name: "차이나타운 툭툭 음식 투어", desc: "가이드와 툭툭으로 야오와랏·꽃시장, 루프톱 웰컴 음료. 코스에 왓아룬 포함", price: "2인 약 25만 원", cost: 250000, when: "저녁 4시간, 24시간 전 무료 취소", url: "https://www.headout.com/food-tours/bangkok-chinatown-evening-food-tour-by-tuk-tuk-e-50437/" },
    // 방콕 · 맛집 (야오와랏·딸랏노이, 숙소에서 걸어서)
    { id: "f-naimong", area: "방콕", cat: "맛집", name: "나이몽 호이텃", q: "Nai Mong Hoi Thod Bangkok", desc: "바삭한 굴 오믈렛(호이텃). 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "야오와랏, 목요일은 10~16시 (12/31 점심)" },
    { id: "f-limlao", area: "방콕", cat: "맛집", name: "림라오응오", q: "Lim Lao Ngow Chinatown Bangkok", desc: "어묵 국수·완탕. 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "야오와랏(쌈펭), 영업시간 확인", url: "https://guide.michelin.com/kr/en/bangkok-region/bangkok/restaurant/lim-lao-ngow-china-town" },
    { id: "f-urai", area: "방콕", cat: "맛집", name: "우라이 거위찜", q: "Urai Braised Goose Song Wat Bangkok", desc: "거위찜·거위 국. 미쉐린 빕구르망. 일찍 다 팔리는 편, 내장은 수·토만", price: "먹는 값만", cost: 0, when: "송왓 로드, 10~13시·16~19시" },
    { id: "f-kolun", area: "방콕", cat: "맛집", name: "꼬룬 하이난 국수", q: "Kolun Hainanese noodle Yaowarat", desc: "돼지고기 조림·바삭 돼지·염소 조림 쌀국수. 미쉐린 추천, 1997년부터. 피크 때 줄", price: "먹는 값만", cost: 0, when: "야오와랏, 영업시간 확인" },
    { id: "f-pornlamai", area: "방콕", cat: "맛집", name: "크루아 펀라마이", q: "Krua Porn Lamai Yaowarat", desc: "불맛 랏나(걸쭉한 소스 볶음면) 노점", price: "먹는 값만", cost: 0, when: "야오와랏, 영업시간 확인", url: "https://www.timeout.com/bangkok/restaurants/krua-phornlamai" },
    { id: "f-pedtun", area: "방콕", cat: "맛집", name: "펫뚠 짜오타 (오리·거위 국수)", q: "Ped Tun Jao Tha Talat Noi", desc: "오리·거위 조림 덮밥·국수. 2027 미쉐린 빕구르망 새로 선정. 숙소 바로 옆 딸랏노이", price: "1그릇 약 150바트", cost: 0, when: "월~토 9:30~21시, 일 ~15:30 (2021 기준)" },
    { id: "f-kwansewki", area: "방콕", cat: "맛집", name: "꽌쓰우끼 딤섬", q: "Kwan Sew Ki Dim Sum Charoen Krung", desc: "딸랏노이 동네 딤섬집, 새우 완탕국. 아침 겸 점심", price: "딤섬 1개 약 50바트", cost: 0, when: "매일 9~16시 (2021 기준)" },
    { id: "f-alieng", area: "방콕", cat: "맛집", name: "카놈찝 아리앙", q: "Khanom Chip A Liang Bangkok", desc: "돼지고기·새우 슈마이 노포", price: "먹는 값만", cost: 0, when: "딸랏노이·송왓, 영업시간 확인" },
    { id: "f-swbeef", area: "방콕", cat: "맛집", name: "송왓 소고기 국수", q: "Song Wat Beef Noodles Bangkok", desc: "오래 끓인 소고기 국수 동네 노포", price: "먹는 값만", cost: 0, when: "송왓 로드, 영업시간 확인" },
    { id: "f-jokprince", area: "방콕", cat: "맛집", name: "쪽 프린스", q: "Jok Prince Charoen Krung Bangkok", desc: "숯불 향 쌀죽(쪽)에 반숙 달걀. 미쉐린 빕구르망. 아침·저녁 후보", price: "먹는 값만", cost: 0, when: "짜런끄룽(방락), 차로 약 10분" },
    { id: "f-potong", area: "방콕", cat: "맛집", name: "포텅 (미쉐린 1스타)", q: "Potong Bangkok", desc: "딸랏노이 옛 약방 건물의 타이-차이니즈 코스. 특별한 저녁 1번 후보, 예약 필수", price: "고가 코스 (2인 30만 원 이상 예상, 예약 시 확인)", cost: 300000, when: "15:30~23시, 수 휴무. 숙소에서 걸어서", url: "https://guide.michelin.com/th/en/bangkok-region/bangkok/restaurant/potong" },
    // 방콕 · 맛집 (구시가·시내)
    { id: "f-jayfai", area: "방콕", cat: "맛집", name: "짜이파이 (Jay Fai)", q: "Raan Jay Fai Bangkok", desc: "미쉐린 1스타 노점. 게살 오믈렛, 드렁큰 누들. 대기가 매우 김", price: "게살 오믈렛 약 1,000바트~ (2인 약 7만 원)", cost: 70000, when: "구시가, 영업일·대기 확인" },
    { id: "f-thipsamai", area: "방콕", cat: "맛집", name: "팁싸마이 팟타이", q: "Thipsamai Pad Thai Bangkok", desc: "달걀로 감싼 팟타이, 오렌지 주스. 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "9~24시, 화 휴무 (12/30 이른 저녁)" },
    { id: "f-maethum", area: "방콕", cat: "맛집", name: "매툼 팟타이 껭", q: "Mae Thum Pad Thai Kheng Bangkok", desc: "여러 스타일 팟타이. 2027 미쉐린 빕구르망 새로 선정", price: "먹는 값만", cost: 0, when: "방콕 시청 근처, 영업시간 확인" },
    { id: "f-saephun", area: "방콕", cat: "맛집", name: "쎄푼", q: "Sae Phun Bangkok", desc: "닭 스튜 + 튀긴 에그누들, 새우 완탕. 1926년부터, 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "구시가, 영업시간 확인" },
    { id: "f-kpanich", area: "방콕", cat: "맛집", name: "K. Panich 망고밥", q: "Kor Panich Mango Sticky Rice Bangkok", desc: "80년 넘은 망고 찹쌀밥집. 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "구시가, 영업시간 확인" },
    { id: "f-jeho", area: "방콕", cat: "맛집", name: "쩨오 쭐라", q: "Jeh O Chula Bangkok", desc: "똠얌 마마 라면, 바삭 삼겹살. 미쉐린 빕구르망. 밤늦게 웨이팅 명소", price: "먹는 값만", cost: 0, when: "반탓텅 로드, 밤 늦게까지" },
    { id: "f-herehai", area: "방콕", cat: "맛집", name: "히어하이", q: "Here Hai Ekkamai Bangkok", desc: "게살 듬뿍 볶음밥. 미쉐린 빕구르망. 노점치고 비싼 편", price: "2인 약 3~4만 원 (확인)", cost: 35000, when: "에까마이, 영업시간 확인" },
    { id: "f-rungrueang", area: "방콕", cat: "맛집", name: "룽르앙 돼지고기 국수", q: "Rung Rueang Pork Noodle Bangkok", desc: "돼지고기·어묵 국수, 맑은 국물/똠얌 선택. 미쉐린 빕구르망", price: "먹는 값만", cost: 0, when: "프롬퐁, 9시~", url: "https://www.timeout.com/bangkok/restaurants/rung-rueang-pork-noodles" },
    { id: "f-somtumder", area: "방콕", cat: "맛집", name: "쏨땀 더", q: "Somtum Der Sala Daeng Bangkok", desc: "이산 음식(쏨땀, 까이양). 미쉐린 빕구르망 경력", price: "2인 약 2~3만 원", cost: 25000, when: "실롬(쌀라댕), 영업시간 확인" },
    // 방콕 · 카페·갤러리
    { id: "b-tncafe", area: "방콕", cat: "카페·갤러리", name: "딸랏노이 카페", desc: "홍시앙콩(강변 창고 카페·갤러리), 쏘행타이 저택, 마더 로스터, 965bkk, 시티즌 티 캔틴", price: "음료 값 (약 1~2만 원)", cost: 15000, when: "걸어서, 대부분 18시 전후 닫음", url: "https://www.cktravels.com/talat-noi-coffee-shops-cafes-guide/" },
    { id: "b-swcafe", area: "방콕", cat: "카페·갤러리", name: "송왓 카페", desc: "송왓 커피 로스터스, 로컬 보이스(땅콩버터 아이스커피), 리스트레토, 테루아", price: "음료 값", cost: 15000, when: "송왓 로드", url: "https://www.cktravels.com/song-wat-cafes-coffee-shops/" },
    { id: "b-rivercity", area: "방콕", cat: "카페·갤러리", name: "River City Bangkok", desc: "강변 쇼핑몰, 갤러리·골동품 가게 모음", price: "무료", cost: 0, when: "걸어서 약 10분" },
    { id: "b-lhong", area: "방콕", cat: "카페·갤러리", name: "롱 1919", desc: "강 건너 옛 중국 무역항 건물, 벽화와 안뜰. 가게가 많이 닫았다는 후기", price: "무료", cost: 0, when: "금~일 22시까지", url: "https://www.visitthailandtoday.com/temples-culture/bangkok/lhong-1919" },
    { id: "b-wh30", area: "방콕", cat: "카페·갤러리", name: "Warehouse 30", desc: "옛 창고를 바꾼 편집숍·카페·전시 공간", price: "무료", cost: 0, when: "차로 약 10분 (영업시간 확인)" },
    { id: "b-moca", area: "방콕", cat: "카페·갤러리", name: "MOCA 현대미술관", desc: "태국 현대미술 대형 미술관. 1/6 오전 후보 (돈므앙에서 차로 약 20분)", price: "2인 약 2.4만 원", cost: 24000, when: "화~일 10~18시", url: "https://www.timeout.com/bangkok/art/moca" },
    // 방콕 · 체험
    { id: "b-muaythai", area: "방콕", cat: "체험", name: "라차담넌 무에타이", desc: "1945년부터 이어진 경기장에서 실제 경기. 12/30·31 17시 입장, 8경기. 표는 공식 사이트에서", price: "2인 약 8~20만 원 (3등석~링사이드)", cost: 80000, when: "저녁 3~4시간", url: "https://rajadamnern.com/tickets" },
    { id: "b-cooking", area: "방콕", cat: "체험", name: "쿠킹 클래스 + 시장 투어", desc: "솜퐁 쿠킹스쿨(실롬). 평점 4.98", price: "2인 약 14만 원", cost: 140000, when: "9시부터 3.5시간, 48시간 전 무료 취소", url: "https://www.cookly.me/do/147-original-thai-cooking-class-market-tour/in/bangkok" },
    { id: "b-bike", area: "방콕", cat: "체험", name: "야간 자전거 투어", desc: "차이나타운·꽃시장을 밤에 자전거로, 배로 톤부리, 길거리 음식. River City 출발", price: "2인 약 13만 원", cost: 132000, when: "18시부터 3시간", url: "https://www.covankessel.com/bangkok/co-by-night-3-hour-bicycle-tour" },
    { id: "b-maeklong", area: "방콕", cat: "체험", name: "매끌롱 기찻길 시장", desc: "기차가 시장 한가운데를 지나가는 곳. 보통 수상시장과 묶은 투어", price: "2인 약 6~8만 원", cost: 60000, when: "7~8시간, 기차 8:30·11:10·14:30", url: "https://thebettervacation.com/bangkok-city/maeklong-railway-market/" },
    { id: "b-skywalk", area: "방콕", cat: "체험", name: "마하나콘 스카이워크", desc: "78층 유리 바닥 전망대, 음료 1잔 포함. 취소 불가", price: "2인 약 8.5만 원", cost: 85000, when: "10~19시, 선셋 추천", url: "https://www.headout.com/mahanakhon-skywalk-observation-deck/mahanakhon-skywalk-indoor-and-outdoor-access-tickets-e-10473/" },
    { id: "b-boat", area: "방콕", cat: "체험", name: "차오프라야 수상버스", desc: "주황 깃발 배로 강을 따라 구경. 관광이자 교통", price: "2인 약 1,500원", cost: 1500, when: "낮, 숙소 근처 선착장" },
    { id: "b-krachao", area: "방콕", cat: "액티비티", name: "방끄라짜오 자전거", desc: "'방콕의 허파' 녹지 섬. 정글 자전거길, 새 관찰탑, 물 위 산책로", price: "2인 약 2~3만 원", cost: 25000, when: "반나절, 아침 일찍", url: "https://www.visitthailandtoday.com/guides/bang-krachao-guide" },
    // 돈므앙
    { id: "n-market", area: "돈므앙", cat: "음식·시장", name: "돈므앙 신시장 (딸랏마이)", desc: "현지 시장, 늦은 저녁까지 길거리 음식", price: "먹는 값만", cost: 0, when: "1/5 밤" },
    { id: "n-songprapa", area: "돈므앙", cat: "음식·시장", name: "쏭쁘라파 로드 식당", q: "Song Prapha Road Don Mueang Bangkok", desc: "공항 옆 태국·이산 음식점들", price: "먹는 값만", cost: 0, when: "1/5 밤" },
    { id: "f-saveonego", area: "돈므앙", cat: "맛집", name: "Save One Go 시장", q: "Save One Go Market Sai Mai", desc: "저녁 대형 시장, 길거리 음식 100곳 넘게. 숙소에서 4.6km, 차로 약 16분", price: "먹는 값만", cost: 0, when: "1/5 밤, 16~24시" },
    { id: "f-ozone", area: "돈므앙", cat: "맛집", name: "Ozone One 야시장", q: "Ozone One Market Don Mueang", desc: "돈므앙 동네 야시장, 노점 100여 곳·라이브 음악. 구글 4.6 (3,372). 숙소에서 3.8km, 차로 약 9분", price: "먹는 값만", cost: 0, when: "매일 17~23시" },
    { id: "f-lairos", area: "돈므앙", cat: "맛집", name: "라이롯", q: "Lai Ros Song Prapha Don Mueang", desc: "쏭쁘라파 로드의 조용한 태국 식당", price: "먹는 값만", cost: 0, when: "1/5 밤, 영업시간 확인" },
    { id: "n-rest", area: "돈므앙", cat: "휴식", name: "숙소에서 쉬기", desc: "1/6 밤 비행 후 샤먼 야간 환승이 있어서 체력 아끼기", price: "무료", cost: 0, when: "1/6 오전" },
    // 크라비 · 섬 투어 (피피 최종 후보는 위 결정 카드)
    { id: "k-sunrise", area: "크라비", cat: "섬 투어", name: "피피 선라이즈", desc: "사람 몰리기 전 마야베이, 4섬도 들름. 평점 4.6 (27)", price: "약 19만 원 + 공원비 800바트", cost: 222000, when: "6:00~15:30", url: "https://www.klook.com/en-AU/activity/125271-krabi-phi-phi-islands-sunrise-tour-4-islands-by-speedboat/" },
    { id: "k-plankton", area: "크라비", cat: "섬 투어", name: "피피 선셋 + 야광 플랑크톤 + 바비큐", desc: "밤바다 플랑크톤 수영, 해변 저녁. 평점 4.5 (112)", price: "약 22만 원 + 공원비 800바트", cost: 252000, when: "약 9시간, 밤까지", url: "https://www.headout.com/phi-phi-islands-tickets/from-krabi-phi-phi-and-4-islands-sunset-with-bioluminescent-plankton-tour-e-36658/" },
    { id: "k-hong", area: "크라비", cat: "섬 투어", name: "홍섬 스피드보트", desc: "절벽 속 석호, 잔잔하고 덜 붐빔", price: "약 12만 원 + 공원비 600바트", cost: 144000, when: "9:00부터 약 6시간", url: "https://aaa.com/tripcanvas/thing-to-do/hong-islands-one-day-tour-by-speed-boat-(from-ao-nang%2C-krabi)-188931P10" },
    { id: "k-4island", area: "크라비", cat: "섬 투어", name: "4섬 롱테일보트", q: "Poda Island Krabi", desc: "가깝고 짧음, 치킨섬 스노클링, 탈레웩 모래길. 평점 4.8 (12)", price: "약 8만 원 + 공원비 400바트", cost: 96000, when: "8:00~14:00", url: "https://www.klook.com/activity/213790-krabi-4-islands-premium-longtail-boat-tour/" },
    { id: "k-private", area: "크라비", cat: "섬 투어", name: "피피 프라이빗 스피드보트", desc: "둘만, 코스·시간 자유", price: "배 1척 약 75만 원", cost: 782000, when: "약 8시간", url: "https://www.aaa.com/tripcanvas/thing-to-do/private-speedboat-tour-to-phi-phi-islands-from-krabi-56400P19" },
    // 크라비 · 체험
    { id: "k-dws", area: "크라비", cat: "체험", name: "딥워터 솔로", desc: "밧줄 없이 바다 위 절벽을 오르다 바다로 점프. 롱테일, 해변 점심, 스노클링. 초보 가능, 수영 필요", price: "2인 약 12만 원", cost: 120000, when: "3~5시간, 물때 따라", url: "https://basecamptonsai.substack.com/p/ready-to-try-deep-water-solo" },
    { id: "k-kayaknight", area: "크라비", cat: "체험", name: "투명 카약 야간 투어", desc: "바닥이 투명한 조명 카약, 물고기와 야광 플랑크톤", price: "2인 약 20만 원", cost: 200000, when: "2시간, 해 질 무렵", url: "https://www.aaa.com/tripcanvas/thing-to-do/2-hour-clear-kayak-illuminated-night-tour-in-krabi-110691P2" },
    { id: "k-bioswim", area: "크라비", cat: "체험", name: "야광 플랑크톤 수영 + 섬 선셋", desc: "오후 섬 투어, 선셋, 해변 바비큐, 밤바다 수영. 수영 필요", price: "2인 약 11만 원", cost: 110000, when: "약 6시간, 오후~밤", url: "https://aaa.com/tripcanvas/thing-to-do/bio-luminescent-swimming-from-krabi-110534P119" },
    { id: "k-dive", area: "크라비", cat: "체험", name: "체험 다이빙", desc: "자격증 없이 강사와 12m까지 2회. 다이빙 후 18~24시간 비행 금지라 1/4 낮까지만", price: "1인 4,000바트 안팎 (업체 확인)", cost: 320000, when: "하루" },
    { id: "k-climb", area: "크라비", cat: "체험", name: "라일레이 암벽등반 초보", desc: "석회암 절벽을 강사와 밧줄 매고. 장비·픽업 포함", price: "2인 약 17만 원", cost: 170000, when: "4시간", url: "https://www.headout.com/climbing/krabi-railay-beach-rock-climbing-e-58264/" },
    { id: "k-kayak", area: "크라비", cat: "체험", name: "아오 탈레인 맹그로브 카약", desc: "석회암 절벽과 맹그로브 숲 사이 카약. 픽업 포함. 식비·기념품을 지키려고 12/23에 일정에서 뺐어요", price: "2인 약 5.8만 원 (와그)", cost: 57722, when: "반나절, 8:30 또는 13:30", url: "https://www.waug.com/ko/activities/135777" },
    { id: "k-emerald", area: "크라비", cat: "체험", name: "에메랄드 풀·온천 정글 투어", desc: "숲속 천연 수영장과 온천 폭포, 현지 점심", price: "약 10만 원 + 공원비 1,200바트", cost: 148000, when: "9:30부터 5~6시간", url: "https://www.aaa.com/tripcanvas/thing-to-do/half-day-jungle-tour-to-emerald-pool-and-krabi-hot-spring-110534P87" },
    { id: "k-viewpoint", area: "크라비", cat: "체험", name: "라일레이 전망대·라군 하이킹", desc: "왕복 1km, 처음 90m는 밧줄 잡고 거의 수직. 운동화 필수, 라군은 밀물 때만 수영", price: "무료", cost: 0, when: "1/2 라일레이 가는 날, 1~2시간", url: "https://www.weseektravel.com/east-railay-viewpoint-princess-lagoon/" },
    { id: "k-phranang", area: "크라비", cat: "체험", name: "프라낭 동굴 해변", desc: "오전 일찍 가면 투어 배가 오기 전이라 한산", price: "무료", cost: 0, when: "1/2 오전" },
    // 크라비 · 다른 코끼리
    { id: "k-roaming", area: "크라비", cat: "코끼리", name: "Krabi Roaming", desc: "중간형: 쟁반에 먹이 올려 주고 관찰, 접촉 없음. 평점 4.9 (186). 이 예약처는 취소 불가", price: "2시간 4,400바트 / 반나절 5,800바트", cost: 176000, when: "9:00 또는 14:00, 픽업 포함", url: "https://www.pelago.com/en/activity/phcjfmqoq-half-day-elephant-observation-with-meal-by-krabi-roaming-elephant-sanctuary-thailand-krabi" },
    { id: "k-carehouse", area: "크라비", cat: "코끼리", name: "Krabi Elephant Care House", desc: "체험형: 간식 만들기, 먹이, 진흙, 개울 목욕. Klook 동물복지 심사 통과", price: "2인 약 13만 원", cost: 130000, when: "약 4시간, 픽업 포함", url: "https://www.trvlogue.com/en/krabi-elephant-care-house-review" },
    // 크라비 · 음식·휴식
    { id: "k-cooking", area: "크라비", cat: "음식·시장", name: "쿠킹 클래스 + 시장 투어", desc: "시장에서 재료 사고 태국 요리, 픽업 포함", price: "2인 약 13만 원", cost: 130000, when: "9시부터 5시간, 48시간 전 무료 취소", url: "https://cookly.me/do/450-full-day-thai-cooking-class-ao-nang-market-tour/in/krabi" },
    { id: "k-townmarket", area: "크라비", cat: "음식·시장", name: "크라비 타운 주말 야시장", desc: "길거리 음식, 공연, 기념품. 썽태우로 약 30분", price: "먹는 값만", cost: 0, when: "주말 저녁 (1/2 토, 1/3 일)" },
    { id: "k-aonangmarket", area: "크라비", cat: "음식·시장", name: "아오낭 해변 야시장", desc: "숙소 근처 먹거리 노점", price: "먹는 값만", cost: 0, when: "매일 저녁" },
    // 크라비 · 맛집
    { id: "k-godeng", area: "크라비", cat: "맛집", name: "고뎅 국수", q: "Go Deng Thai Noodles Ao Nang Krabi", desc: "아오낭 현지 국수집. 대표는 소고기 조림 국수+완자, 닭다리 국수·보트누들도 칭찬. 구글 4.6 (501)", price: "저렴한 편 (현장 확인)", cost: 0, when: "매일 15~23시, 아오낭" },
    { id: "k-manana", area: "크라비", cat: "맛집", name: "Mañana 멕시칸", q: "Mañana Mexican Food Aonang 1", desc: "아오낭 멕시칸. 새우 타코, 비리아 타코(콘소메), 치미창가, 나초, 패션후르츠 모히토. 구글 4.7 (2,420). 영상에서 '강추 따봉 200개'", price: "멕시칸치고 조금 비싸다는 후기", cost: 0, when: "매일 10~24시, 아오낭" },
    { id: "f-kodam", area: "크라비", cat: "맛집", name: "꼬담 키친", q: "Kodam Kitchen Branch 1 Aonang", desc: "아오낭 태국 음식 1위급. 마싸만 커리, 해산물 짠론, 팟씨유. 구글 4.7 (10,430)", price: "저렴한 편", cost: 0, when: "매일 11~22:30, 아오낭" },
    { id: "f-tonmayom", area: "크라비", cat: "맛집", name: "똔마염", q: "Ton Ma Yom Thai Food Ao Nang", desc: "골목 안 가정식. 게 옐로커리, 그린커리, 쏨땀. 양 많음. 18:30쯤 붐빔", price: "요리 대부분 150바트 이하", cost: 0, when: "월요일(1/4) 휴무, 아오낭" },
    { id: "f-kruathara", area: "크라비", cat: "맛집", name: "크루아 타라", q: "Krua Thara Ao Nang", desc: "노파랏타라 선착장 해산물집. 농어 라임찜, 마늘 새우, 게 커리. 무게로 계산, 19시 지나면 꽉 참", price: "2인 약 3~5만 원", cost: 40000, when: "저녁, 썽태우로 잠깐" },
    { id: "f-laelay", area: "크라비", cat: "맛집", name: "래레 그릴", q: "Lae Lay Grill Ao Nang", desc: "언덕 위 선셋 해산물(랍스터·해산물 플래터). 아래에서 무료 셔틀. 테라스는 18시 전 예약", price: "2인 약 5~10만 원", cost: 70000, when: "매일 11~22시, 선셋 시간 추천" },
    { id: "f-boatnoodle", area: "크라비", cat: "맛집", name: "보트누들 아오낭", q: "Boat Noodle Ao Nang & Thai food", desc: "저렴한 보트누들과 태국 음식. 구글 4.5 (1,286)", price: "먹는 값만", cost: 0, when: "아오낭, 영업시간 확인" },
    { id: "f-redchilli", area: "크라비", cat: "맛집", name: "레드 칠리 아오낭", q: "Red Chilli Ao Nang", desc: "가족 운영 작은 식당, 태국·해산물, 디저트 칭찬. 구글 4.8 (1,649)", price: "저렴한 편", cost: 0, when: "아오낭, 영업시간 확인" },
    { id: "f-halal", area: "크라비", cat: "맛집", name: "아오낭 할랄 야시장", q: "Ao Nang Mosque night market", desc: "아오낭 모스크 옆 노점. 해산물 구이, 사테, 소고기 국, 로띠", price: "1인 약 40~150바트", cost: 0, when: "저녁" },
    { id: "f-lastfisher", area: "크라비", cat: "맛집", name: "더 라스트 피셔맨 바", q: "The Last Fisherman Bar Ao Nang", desc: "아오낭 해변 남쪽 끝 바비큐, 밤엔 불쇼·라이브", price: "2인 약 2~4만 원", cost: 30000, when: "매일 저녁" },
    { id: "f-mangrove", area: "크라비", cat: "맛집", name: "맹그로브 레스토랑 (라일레이)", q: "Mangrove restaurant Railay", desc: "라일레이의 편한 태국·해산물 식당. 구글 4.2. 1/2 라일레이 점심 후보", price: "저렴한 편", cost: 0, when: "1/2 낮" },
    { id: "f-gecko", area: "크라비", cat: "맛집", name: "게코 카반", q: "Gecko Cabane Restaurant Krabi", desc: "크라비 타운(빡남) 프랑스-태국 부부 식당, 커리·스테이크. 구글 4.7 (1,066). 타운 야시장과 묶기", price: "적당한 편", cost: 0, when: "11~14시, 17~23시, 크라비 타운" },
    { id: "f-nongjoke", area: "크라비", cat: "맛집", name: "농쪽", q: "Nong Joke Krabi", desc: "크라비 타운 남부 태국 음식(삼겹살, 생선튀김). 구글 4.5 (1,651)", price: "먹는 값만", cost: 0, when: "크라비 타운, 영업시간 확인" },
    { id: "k-noppharat", area: "크라비", cat: "휴식", name: "노파랏타라 해변 선셋", desc: "아오낭 옆 한적한 해변, 썰물 땐 모래톱 산책", price: "무료", cost: 0, when: "18:20쯤 해 짐" },
    { id: "k-cafe", area: "크라비", cat: "휴식", name: "아오낭 카페", desc: "바다 보이는 카페나 정글 카페", price: "음료 값", cost: 15000, when: "1/5 오전, 비 오는 날" },
    // 마사지 · 방콕
    { id: "m-lek", area: "방콕", cat: "마사지", name: "Lek Massage 야오와랏점", desc: "저가 체인, 메뉴 다양. 타이·발 60분 990바트, 오일 60분 1,890바트", price: "2인 약 4만 원~", cost: 40000, when: "워크인 / Gowabi", url: "https://www.gowabi.com/en/provider/lek-massage-bangkok-chinatown-mrt-wat-mangkon" },
    { id: "m-saanti", area: "방콕", cat: "마사지", name: "SAANTI Thai Massage", desc: "평점 5.0 (946), 깔끔·친절·가성비. 발 60분 800바트, 타이 1,100바트, 아로마 2,200바트", price: "2인 약 3.2만 원~", cost: 32000, when: "송왓 로드 981, 워크인", url: "https://www.myfunnow.com/en/branches/3385371655345" },
    { id: "m-blessed", area: "방콕", cat: "마사지", name: "Blessed Hands", desc: "차이나타운 평 1위급 5.0 (1,546), 샤워실. 타이 60분 1,300바트, 아로마 2,380바트", price: "2인 약 5.2만 원~", cost: 52000, when: "11~22시, Gowabi·Klook", url: "https://www.gowabi.com/en/provider/blessed-hands-thai-massage-chinatown-yaowarat" },
    { id: "m-chen", area: "방콕", cat: "마사지", name: "Chen Empire", desc: "숨은 로컬숍 4.9 (343), 골목 안 입구 찾기 어려움", price: "현장 확인", cost: 40000, when: "워크인", url: "https://www.myguidebangkok.com/wellness/massage/yaowarat" },
    { id: "m-center", area: "방콕", cat: "마사지", name: "Center Point 차이나타운점", desc: "2시간 이상 길게 받기 좋음. 4.8 (678)", price: "2인 약 6만 원~ (2시간)", cost: 60000, when: "Klook, WhatsApp", url: "https://www.klook.com/activity/74074-center-point-massage-spa-chinatown" },
    { id: "m-letsrelax", area: "방콕", cat: "마사지", name: "Let's Relax I'm Chinatown", desc: "대형 스파 체인, 일정한 품질 4.6 (530). 발 60분 1,520바트, 타이 120분 2,280바트", price: "2인 약 6.1만 원~", cost: 61000, when: "10~22시, MRT 왓망콘", url: "https://gowabi.com/ja/provider/let-s-relax-chinatown" },
    { id: "m-burasari", area: "방콕", cat: "마사지", name: "Spa Burasari (상하이 맨션)", desc: "부티크 호텔 스파, 족욕·싱잉볼·차 포함. 5.0 (1,789). 방콕 스파급 후보", price: "2인 약 11만 원~", cost: 113000, when: "11~21시, 24시간 전 환불", url: "https://www.pelago.com/en/activity/pjdir-spa-burasari-shanghai-mansion-bangkok/" },
    // 마사지 · 아오낭
    { id: "m-nature", area: "크라비", cat: "마사지", name: "Nature Garden Massage", desc: "숲속 대나무 방갈로, 가장 쌈 4.9 (512). 월요일(1/4) 휴무", price: "2인 약 2.4만 원~", cost: 24000, when: "10~20시, WhatsApp +66 80 818 7899", url: "https://naturegardenkrabi.com/" },
    { id: "m-sankara", area: "크라비", cat: "마사지", name: "SANKARA", desc: "늦게까지, 앱 예약 편함 4.6 (4,111). 코코넛 오일 60분 1,198바트", price: "2인 약 3.2만 원~", cost: 32000, when: "10~23시, Fresha 앱", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-corner", area: "크라비", cat: "마사지", name: "Massage Corner", desc: "리뷰 많고 가격 착함 4.8 (5,613). 미리 연락 시 무료 셔틀", price: "2인 약 3.2만 원~", cost: 32000, when: "10~23시", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-royalpalm", area: "크라비", cat: "마사지", name: "Royal Palm Spa", desc: "아오낭 1위급 4.9 (9,532), 딥티슈 칭찬. 허브볼 90분, 헤드스파도 있음. 미리 예약 추천", price: "2인 약 4만 원~", cost: 40000, when: "10~23시, WhatsApp +66 86 444 6992", url: "https://www.royalpalmspakrabi.com/" },
    { id: "m-radarom", area: "크라비", cat: "마사지", name: "Radarom Spa", desc: "Royal Palm과 비슷한 급 4.9 (5,308), 세심하다는 평", price: "2인 약 4만 원~", cost: 40000, when: "10~23시", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-boossa", area: "크라비", cat: "마사지", name: "Boossabakorn Spa", desc: "헤드스파 전문 \"Sleep Salon\" 4.9 (1,075)", price: "가격 문의", cost: 60000, when: "10~22시, 전화 +66 88 790 7178", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-shellsea", area: "크라비", cat: "마사지", name: "The ShellSea Otium Spa", desc: "바다 앞 리조트 스파 4.6, 차로 약 15분", price: "2인 약 14.4만 원~", cost: 144000, when: "호텔 문의", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-devarana", area: "크라비", cat: "마사지", name: "Devarana (두짓타니)", desc: "정통 호텔 스파, 특별한 하루용. 차로 20~30분", price: "2인 약 20.8만 원", cost: 208000, when: "10~20시", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    { id: "m-rayavadee", area: "크라비", cat: "마사지", name: "Rayavadee Spa", desc: "라일레이 최고급 리조트, 외부 손님 가능 여부 문의. 참고용", price: "2인 약 30만 원 이상", cost: 303000, when: "1/2 라일레이 날 연결 가능", url: "https://www.visitthailandtoday.com/top-lists/best-spas-and-wellness-krabi" },
    // 마사지 · 돈므앙
    { id: "m-minigold", area: "돈므앙", cat: "마사지", name: "Mini Gold Massage", desc: "동네 로컬숍 4.9. 타이 60분 520바트, 120분 1,040바트", price: "2인 약 2.1만 원~", cost: 21000, when: "11~20시, 1/6 오전", url: "https://www.gowabi.com/ko/provider/mini-gold-massage" },
    { id: "m-supakorn", area: "방콕", cat: "마사지", name: "Supakorn 타이 마사지 (짜뚜짝)", q: "Supakorn and Body Thai Massage Chatuchak", desc: "평점 4.8, 깜팽펫역 근처. 1/6 일정에 이미 넣었어요", price: "2인 약 2.4만 원 (평일 타이 60분)", cost: 24000, when: "10~19시", url: "https://gowabi.com/ja/provider/supakorn-and-body-thai-massage-chatuchak-branch?page=5" },
    { id: "m-bkkair", area: "돈므앙", cat: "마사지", name: "수완나품 공항 Sensib Massage", desc: "출국 심사 후 4층, 샤먼 야간 환승 전 몸 풀기. 시내보다 비쌈", price: "현장 확인", cost: 60000, when: "24시간, 1/6 비행 전", url: "https://www.getbangkokmassage.com/blog/massage-suvarnabhumi-airport" }
  ],

  todos: [
    ["now", "t-esim-cn", "중국 eSIM 폰에 설치 (1인 2개: 12/29 베이징용, 1/6 샤먼용)"],
    ["now", "t-exchange", "환전 (바트 현금)"],
    ["now", "t-smartpass", "인천공항 스마트패스 등록 (두 사람 각자)"],
    ["now", "t-tdac-hyunwoo", "현우: TDAC(태국 입국신고) 제출 완료", true],
    ["now", "t-tdac-haein-done", "해인: TDAC(태국 입국신고) 제출 완료", true],
    ["now", "t-esim-buy", "eSIM 구매 완료 (태국 10일 2개, 중국 1일권 4개)", true],
    ["before", "t-saanti", "12/30에 SAANTI에 들러 12/31 10:30 영업 확인하고 예약 (쉬면 Let's Relax나 Blessed Hands)"],
    ["before", "t-nature", "1/5 14:15 Nature Garden 마사지 예약 (WhatsApp, 픽업·샤워 문의)"],
    ["before", "t-kbvbus", "1/1 저녁 공항버스 유무와 1/5 16:00 버스 타는 곳을 Frank에 문의"],
    ["before", "t-frank", "Frank에 조식·침대·짐 보관·보증금 문의"],
    ["before", "t-reset", "RESET에 늦은 체크인 알리고 셔틀 요금 확인"],
    ["before", "t-xmn", "샤먼 호텔 픽업·06:00 샌딩 답장 확인"],
    ["before", "t-refund", "중간 취소한 항공권 2건 환불 확인"],
    ["before", "t-utor", "U TOR 최종 영수증 금액 확인"],
    ["before", "t-bus", "1/7 귀국 공항버스 7200 정류장·시간 확인"],
    ["before", "t-terminal", "12/29 출발 터미널(T1/T2) 전자항공권에서 확인"],
    ["pack", "p-passport", "여권 2개 · 전자항공권 · 보험증권"],
    ["pack", "p-cash", "현금 바트 (보증금 1,300 + 피피 공원비 800 + 여유분)"],
    ["pack", "p-shoes", "운동화 (라일레이 전망대)"],
    ["pack", "p-temple", "12/30 왓 사켓용 얇은 긴바지와 어깨 가릴 옷"],
    ["pack", "p-tag", "방콕에서 짐 태그가 ICN인지 확인"]
  ],
  tips: [
    "12/30은 새벽 1~2시에 잠들어서 9시 반에 숙소 근처부터 천천히 시작해요.",
    "12/31 자정 전후에는 택시가 잘 안 잡혀서 걸어서 다녀오고, 지하철 연장과 도로 통제 공지는 12/30쯤 확인하기.",
    "12/31·1/1은 태국 공휴일이라 작은 가게·카페는 쉬거나 일찍 닫을 수 있어요.",
    "무에타이는 12/30(수)로 정했어요. 경기 전에 간단히 먹고, 22시쯤 끝나면 카오산 로드에 가요.",
    "피피 투어는 1/2 09:00(현지)까지 무료 취소라, 날씨가 나쁘면 그 전에 정하기.",
    "다이빙 후 18~24시간은 비행 금지. 1/5 19:25 비행이라 다이빙은 1/4 낮까지만.",
    "1월 초는 그믐 무렵이라 야광 플랑크톤이 잘 보이는 편이에요.",
    "국립공원비와 로컬 마사지숍은 현금만 받는 곳이 많아요.",
    "인기 스파는 둘이 같은 시간에 받으려면 하루 전쯤 예약하기."
  ]
};
