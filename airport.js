// 공항 길찾기: 공항마다 층 약도, 실제 사진, 찾아야 할 표지판을 순서대로 보여 줘요.
// 내용을 바꾸려면 STOPS만, 사진은 img/airport/와 PHOTOS만 고치면 돼요. (2026-12-26 조사)
{
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

// 사진: 모두 위키미디어 공용. [설명, 찍은 해, 찍은 사람, 라이선스, 원본 파일 이름, 너비, 높이]
const PHOTOS = {
  "icn-hall": ["3층 출발층. 가운데 노란 H가 카운터 글자예요", "2009", "Pmsyyz", "CC BY-SA 4.0", "Incheon International Airport departures.jpg", 1100, 825],
  "icn-board": ["파란 전광판에서 편명 옆 카운터(Counter) 칸을 보세요", "2024", "Narubaru7", "CC BY 4.0", "인천공항T1 입출국안내판 2024.jpg", 1100, 825],
  "icn-gate": ["H 카운터 바로 옆 4번 출국장. 번호가 크게 보여요", "2024", "Sgroey", "CC BY-SA 4.0", "Incheon airport departure gate access.jpg", 1100, 825],
  "icn-air": ["출국심사를 지나면 나오는 면세 구역. 탑승구 번호가 위에 걸려 있어요", "2023", "AirportTerminalGuy", "CC BY 4.0", "ICN T1 Terminal.jpg", 1100, 825],
  "pkx-sign": ["빨간 비행기 그림이 국제 환승 표시예요. 이 사진은 국내선 쪽이라 위치는 달라요", "2020", "又黑蜗壳", "CC BY-SA 4.0", "北京大兴国际机场指示标志.jpg", 1100, 825],
  "pkx-imm": ["‘中国边检’이라고 쓰인 곳이 출입국심사예요. 사진은 출국 쪽 심사대예요", "2019", "N509FZ", "CC BY-SA 4.0", "China Immigration Inspection counters at ZBAD (20191023141338).jpg", 1100, 733],
  "pkx-sec": ["국제선 보안검색대. 번호가 적힌 자리에서 바구니에 짐을 올려요", "2019", "N509FZ", "CC BY-SA 4.0", "International security check at ZBAD (20190823145001).jpg", 1100, 733],
  "pkx-hall": ["다싱공항 중앙 홀", "2026", "Renek78", "CC0", "Beijing Daxing International Airport in 2026 - 1.jpg", 1100, 619],
  "pkx-gate": ["탑승구 가는 길. 오른쪽 기둥에 E97처럼 번호가 있어요", "2024", "Benlisquare", "CC BY-SA 4.0", "Interior of Beijing Daxing International Airport near gate E97.jpg", 1100, 733],
  "bkk-belt": ["Arrivals 표지와 도착 전광판. 편명 끝 숫자가 짐 벨트 번호예요", "2019", "Exec8", "CC BY-SA 4.0", "Bangkok Suvarnabhumi Airport - Arrivals - Immigration (for Wikimania 2020).jpg", 1100, 619],
  "bkk-taxi": ["2층 도착 홀. 검은 표지판에 Public Taxi 1층, Airport Rail Link B층이라고 나와요", "2019", "Exec8", "CC BY-SA 4.0", "Bangkok Suvarnabhumi Airport - Arrivals Section - where to go to the airport rail link (for Wikimania 2020).jpg", 1100, 619],
  "bkk-up": ["도착 홀 표지판. 노란 줄이 출발(Departures) 4층이에요", "2019", "Exec8", "CC BY-SA 4.0", "Bangkok Suvarnabhumi Airport - Arrivals section (for Wikimania 2020).jpg", 1100, 619],
  "bkk-check": ["4층 체크인 홀. 노란 판의 글자가 열(Row) 번호예요. 사진은 K열", "2019", "Exec8", "CC BY-SA 4.0", "Bangkok Suvarnabhumi Airport - Departures - Check-in area (for Wikimania 2020).jpg", 1100, 619],
  "kbv-new": ["비행기 쪽에서 본 크라비공항 새 터미널", "2024", "Wutkh", "CC0", "Krabi Airport Terminal, 20240813 02.jpg", 1100, 825],
  "dmk-corr": ["국내선 도착 통로. 노란 표지판을 따라가면 돼요", "2017", "MNXANL", "CC BY-SA 4.0", "201701 Arrival Corridor in Domestic Arrival of DMK.jpg", 1100, 731],
  "xmn-in": ["1층 도착 구역의 I♥XIAMEN. 여기가 보이면 1층이에요", "2020", "Senkaku Islands", "CC BY-SA 4.0", "アモイ空港1F到着制限区域内.jpg", 1100, 825],
  "xmn-bag": ["T3 짐 찾는 곳", "2017", "Tyg728", "CC BY-SA 4.0", "Xiamen Gaoqi International Airport Terminal 3 Baggage Claim Hall 20170723.jpg", 1100, 733],
  "xmn-exit": ["도착층 바깥 차 타는 곳. 문 번호(사진은 5번)를 호텔에 알려 주세요", "2017", "Tyg728", "CC BY-SA 4.0", "Xiamen Gaoqi International Airport T3 reach exit 20170723.jpg", 1100, 733],
  "xmn-dep": ["2층 출발 홀. 사진은 B 구역이고, 같은 모양의 글자에서 F를 찾으세요", "2017", "Tyg728", "CC BY-SA 4.0", "Xiamen Gaoqi International Airport T3 Departure hall 20170729.jpg", 1100, 733],
  "xmn-air": ["3층 국제선 탑승 구역. 초록 표지판에 탑승구 번호가 있어요", "2020", "Senkaku Islands", "CC BY-SA 4.0", "国際線3F出発制限区域内にあるバーガーキング.jpg", 1100, 825],
  "icn2-bag": ["제2터미널 짐 찾는 곳. 기둥의 숫자가 벨트 번호예요", "2024", "AirportTerminalGuy", "CC BY 4.0", "ICN T2 arrival.jpg", 1100, 620],
  "icn2-out": ["세관 통로. 초록색 ‘신고없음’ 쪽으로 나가요", "2025", "Choikwangmo25", "CC0", "2025-10-22 06.09.10 Incheon Airport Regional Customs.jpg", 1100, 825]
};

const STOPS = [
  {
    id: "icn-out", end: "2026-12-29T15:40+09:00", chip: "인천 출발", date: "12/29 (화)",
    title: "인천공항 제1터미널에서 출국", flight: "MU2074 · 15:40 → 베이징 다싱 16:40",
    times: [["12:40", "공항 도착"], ["15:00", "탑승구 앞"], ["15:40", "출발"]],
    floors: [["4층", "라운지·휴게 공간", []], ["3층", "체크인, 보안검색, 출국심사, 면세점, 탑승구", [1, 2, 3, 4, 5]], ["지하", "탑승동으로 가는 셔틀트레인 (탑승구가 101번 이상일 때만)", [6]]],
    steps: [
      { t: "제1터미널 3층에서 내리기", d: "차로 가면 출발층(3층) 앞에 바로 내릴 수 있어요. 귀국 때 쓰는 제2터미널과는 다른 건물이에요.", sign: ["제1여객터미널", "출발 Departures"], ph: "icn-hall" },
      { t: "H 카운터 근처에서 중국동방항공 찾기", d: "카운터는 A부터 N까지 한 줄로 늘어서 있고, H는 가운데쯤이에요. 10월 기사에서 동방항공이 H를 썼어요. 당일 배정은 전광판에서 MU2074로 확인하세요.", sign: ["MU2074", "China Eastern", "H"], ph: "icn-board" },
      { t: "짐 부치기, 짐표 확인", d: "짐표가 BKK로 끝나야 방콕까지 바로 가요. 베이징발 방콕행 탑승권도 같이 달라고 하세요. 짐표 영수증은 방콕까지 보관해요.", sign: ["BKK"] },
      { t: "출국장으로 들어가 보안검색", d: "출국장은 1번부터 6번까지 있고 안에서 이어져요. 사진처럼 4번 출국장이 H 카운터 바로 옆이에요. 스마트패스를 등록했다면 전용인 2번(서편)과 5번(동편)도 쓸 수 있어요.", sign: ["출국장 International Departures"], ph: "icn-gate" },
      { t: "출국심사", d: "보안검색 바로 다음이에요. 자동심사대에서 여권을 스캔하고 지문과 얼굴을 확인해요.", sign: ["출국심사 Passport Control"] },
      { t: "탑승구 번호를 보고 이동", d: "1~50번은 제1터미널, 101~132번은 탑승동이에요. 101번 이상이면 셔틀트레인을 타요. 한 번 타면 제1터미널로 돌아올 수 없으니 면세품 인도장 위치를 먼저 확인하세요.", sign: ["탑승구 Gates 101-132", "셔틀트레인"], ph: "icn-air" }
    ],
    traps: ["제2터미널로 가면 안 돼요. 샤먼에서 돌아올 때만 제2터미널이에요.", "탑승구가 100번대면 이동 시간이 더 걸려요. 14:40쯤에는 셔틀트레인을 타세요."],
    src: [["인천공항 취항 항공사", "https://www.airport.kr/ap_ko/881/subview.do"], ["제1터미널 안내", "https://www.airport.kr/ap_ko/6651/subview.do"], ["동방항공 H 카운터 (10/30 기사)", "https://www.fnnews.com/news/202610301509557025"], ["셔틀트레인·탑승구 번호 (12/18)", "https://www.vegannews.co.kr/news/article.html?no=425135"], ["스마트패스 출국장", "https://kplustravel.kr/blog/kr/incheon-airport-smartpass-self-bagdrop-guide/"], ["MU2074 시간표", "https://www.flightconnections.com/flights-from-icn-to-pkx"]]
  },
  {
    id: "pkx", end: "2026-12-29T19:55+08:00", chip: "다싱 환승", date: "12/29 (화)",
    title: "베이징 다싱에서 갈아타기", flight: "16:40 도착 → 방콕행 MU2071 19:55 출발",
    times: [["16:40", "도착"], ["19:10", "탑승구 앞"], ["19:55", "출발"]],
    floors: [["3층", "국제선 출발 구역, 면세점, 탑승구", [4, 5]], ["2층", "국제선 도착 통로와 환승 구역 (출입국·세관·보안검색이 한곳)", [1, 2, 3]], ["1층", "짐 찾는 곳, 입국장. 우리는 내려가지 않아요", []]],
    steps: [
      { t: "내리면 환승 표지만 따라가기", d: "비행기에서 내린 사람 대부분은 입국 쪽으로 가요. 휩쓸리지 말고 '국제 환승' 글자를 찾으세요.", sign: ["国际转机", "转乘国际航班", "International Transfer"], ph: "pkx-sign" },
      { t: "2층 환승 구역에서 여권 확인", d: "여권과 방콕행 탑승권을 보여 줘요. 방콕행 탑승권을 못 받았으면 여기 환승 카운터에서 받아요. 직원이 물으면 “Transfer to Bangkok”이라고 하면 돼요.", sign: ["边防检查 Immigration", "Transfer"], ph: "pkx-imm" },
      { t: "보안검색 한 번 더", d: "보조배터리와 전자기기는 꺼내서 따로 올려요. 용량이 안 보이는 보조배터리와 100ml 넘는 액체는 뺏길 수 있어요.", sign: ["安全检查 Security Check"], ph: "pkx-sec" },
      { t: "3층 국제선 출발 구역으로", d: "면세점과 식당이 있는 층이에요. 전광판에서 MU2071 방콕(曼谷) 편을 찾아 탑승구를 다시 확인하세요. 인천에서 받은 탑승권의 번호와 달라질 수 있어요.", sign: ["国际出发 International Departures", "MU2071", "曼谷 Bangkok"], ph: "pkx-hall" },
      { t: "탑승구에서 대기", d: "공항이 별 모양이라 가운데에서 어느 탑승구든 걸어서 10분 안쪽이에요. 환승 시간이 3시간 15분이라 저녁을 먹어도 돼요.", sign: ["登机口 Gate"], ph: "pkx-gate" }
    ],
    traps: ["짐 찾는 곳(行李提取 Baggage Claim)이나 출구(出口 Exit)가 보이면 잘못 온 거예요. 되돌아가서 환승 표지를 찾으세요.", "짐표가 PKX로 끝날 때만 예외예요. 그때는 입국해서 짐을 찾고 4층에서 다시 부쳐야 해요."],
    src: [["베이징시 환승 안내", "https://www.beijing.gov.cn/ywdt/gqrd/202307/t20230713_3161416.html"], ["환승 구역 위치", "https://www.thepaper.cn/newsDetail_forward_23855780"], ["환승 순서와 거리", "https://www.daxingairporthotel.com/connecting-at-daxing-airport/"], ["층별 안내", "https://www.eastchinatrip.com/ko/beijing-daxing-airport-guide-korea/"]]
  },
  {
    id: "bkk-in", end: "2026-12-30T03:30+07:00", chip: "방콕 도착", date: "12/30 (수) 새벽",
    title: "수완나품 도착, 택시 타기까지", flight: "MU2071 · 00:05 도착",
    times: [["00:05", "도착"], ["01:00~01:45", "입국심사 끝"], ["02:00쯤", "택시 탑승"]],
    floors: [["2층", "입국심사, 짐 찾기, 세관, 도착 홀", [2, 3, 4]], ["1층", "공식 택시 승차장 (4~7번 문 사이)", [5]], ["지하 2층", "위성터미널(SAT-1)에서 오는 무인 열차 (S 탑승구에 내렸을 때만)", [1]]],
    steps: [
      { t: "Immigration 표지 따라 걷기", d: "S로 시작하는 탑승구에 내리면 무인 열차를 3분쯤 타고 본관으로 와요. 그 밖의 탑승구는 걸어서 5~15분이에요.", sign: ["Immigration", "Passport Control", "Baggage Claim"] },
      { t: "입국심사: Foreign Passport 줄", d: "여권과 TDAC QR을 준비하세요. 밤 10시~새벽 1시는 붐비는 시간이라 1시간 넘게 걸릴 수 있어요. 자동심사(eGate)는 태국에 와 본 적이 있는 한국인만, 직원이 안내할 때 쓸 수 있어요.", sign: ["Foreign Passport"] },
      { t: "심사대 바로 뒤에서 짐 찾기", d: "전광판에서 MU2071로 벨트 번호를 확인해요. 안 나오면 나가기 전에 Baggage Services 창구에 짐표를 보여 주세요.", sign: ["Baggage Claim", "Belt"], ph: "bkk-belt" },
      { t: "세관은 초록색 통로로", d: "신고할 게 없으면 그대로 나가요. 나오면 2층 도착 홀이고 유심, 환전, ATM이 있어요.", sign: ["Nothing to Declare"] },
      { t: "1층으로 내려가 공식 택시", d: "4~7번 문 사이의 기계에서 번호표를 뽑고, 표에 적힌 레인으로 가요. 요금은 미터 + 공항 50바트 + 통행료예요. U TOR까지 약 400~575바트, 현금으로 준비하세요.", sign: ["Public Taxi", "Gate 4-7"], ph: "bkk-taxi" }
    ],
    traps: ["도착 홀에서 “택시?” 하고 말을 거는 사람은 공식 택시가 아니에요. 꼭 1층 기계에서 번호표를 뽑으세요.", "공항철도는 자정쯤 끊겨서 이 시간에는 못 타요."],
    src: [["수완나품 도착 순서 (10/5 갱신)", "https://destinationthailand.io/suvarnabhumi-airport-arrival-guide/"], ["층별 안내", "https://www.visitthailandtoday.com/guides/suvarnabhumi-airport"], ["한국인 eGate", "https://airtravelinfo.kr/info_etc/8998744"], ["TDAC 공식", "https://tdac.immigration.go.th/"]]
  },
  {
    id: "bkk-dom", end: "2027-01-01T17:50+07:00", chip: "크라비행", date: "1/1 (금)",
    title: "수완나품에서 크라비로 (국내선)", flight: "FD4400 · 17:50 → 19:15",
    times: [["15:15", "공항 도착"], ["17:00", "탑승구 앞"], ["17:50", "출발"]],
    floors: [["4층", "출발층: 체크인, 국내선 보안검색", [2, 3, 4]], ["지하 1층", "공항철도역", [1]]],
    steps: [
      { t: "공항철도에서 4층으로", d: "역은 지하 1층이에요. 엘리베이터나 에스컬레이터로 4층 Departures까지 올라가요.", sign: ["Departures", "Level 4"], ph: "bkk-up" },
      { t: "에어아시아 카운터에서 짐 부치기", d: "안내 글에는 E열(4~5번 문 근처)로 나와요. 전광판에서 FD4400을 확인하세요. 짐은 한 개 15kg, 한 개 20kg이에요.", sign: ["AirAsia", "Row E"], ph: "bkk-check" },
      { t: "국내선 보안검색", d: "국제선 입구와 달라요. Domestic이라고 적힌 쪽으로 가요. 출국심사는 없어요.", sign: ["Domestic Departures"] },
      { t: "탑승구로", d: "번호는 탑승권과 전광판에서 확인해요.", sign: ["Gate", "Krabi"] }
    ],
    traps: ["International Departures 줄에 서지 마세요. 국내선은 여권을 신분증으로만 써요."],
    src: [["카운터 위치 (10월 글)", "https://au.trip.com/moments/detail/bangkok-191-156082019/"], ["층별 안내", "https://www.visitthailandtoday.com/guides/suvarnabhumi-airport"]]
  },
  {
    id: "kbv-in", end: "2027-01-01T21:00+07:00", chip: "크라비 도착", date: "1/1 (금) 저녁",
    title: "크라비공항 도착, 아오낭 가기", flight: "19:15 도착",
    times: [["19:15", "도착"], ["19:45쯤", "버스나 택시 탑승"]],
    floors: [["도착층", "짐 찾기, 버스·택시 창구, 차 타는 곳", [1, 2, 3]]],
    steps: [
      { t: "짐 찾기", d: "국내선이라 입국심사 없이 바로 짐을 찾고 나가요. 문까지 10~15분이면 돼요.", sign: ["Baggage Claim"], ph: "kbv-new" },
      { t: "도착 홀 창구에서 표 사기", d: "아오낭행 공항버스(합승 밴)는 1인 150바트예요. 20시가 넘으면 차가 드물어서 짐을 찾자마자 창구로 가세요.", sign: ["Ao Nang", "Shuttle Bus"] },
      { t: "버스가 없으면 택시 창구", d: "정해진 요금표가 있고, 돈을 내면 표를 줘요. 아오낭까지 승용차 약 600~1,000바트예요.", sign: ["Taxi"] }
    ],
    traps: ["홀에서 더 비싼 값을 부르는 사람은 창구 직원이 아니에요. 요금표가 붙은 창구에서만 사세요."],
    src: [["크라비공항 도착 안내 (10월 요금)", "https://destinationthailand.io/krabi-airport-arrival-guide/"]]
  },
  {
    id: "kbv-out", end: "2027-01-05T19:25+07:00", chip: "크라비 출발", date: "1/5 (화)",
    title: "크라비에서 돈므앙으로 (국내선)", flight: "SL813 · 19:25 → 21:00",
    times: [["17:30쯤", "공항 도착"], ["18:45", "탑승구 앞"], ["19:25", "출발"]],
    floors: [["3층", "체크인, 보안검색, 탑승구 (국내선 8~14번)", [2, 3]], ["1층", "차에서 내리는 곳", [1]]],
    steps: [
      { t: "제1터미널 입구로 들어가기", d: "터미널 1·2·3이 한 건물로 이어져 있어요. 안내 글에는 출발 승객은 제1터미널 쪽으로 들어가라고 나와요.", sign: ["Departures", "Terminal 1"] },
      { t: "3층에서 타이 라이온에어 체크인", d: "전광판에서 SL813을 확인하고 짐을 부쳐요. 1인 20kg까지예요.", sign: ["Thai Lion Air", "SL813"] },
      { t: "보안검색 뒤 국내선 탑승구", d: "국내선은 8~14번이에요. 1~7번은 국제선이에요.", sign: ["Domestic", "Gate 8-14"] }
    ],
    traps: ["공항이 작년에 넓어져서 예전 블로그 사진과 구조가 달라요. 현장 표지판을 먼저 믿으세요."],
    src: [["크라비공항 안내", "https://destinationthailand.io/krabi-airport-arrival-guide/"], ["탑승구 번호", "https://aifly.one/2026/05/krabi-international-airport-guide/"]]
  },
  {
    id: "dmk-in", end: "2027-01-05T23:00+07:00", chip: "돈므앙 도착", date: "1/5 (화) 밤",
    title: "돈므앙 도착, 숙소 가기", flight: "21:00 도착",
    times: [["21:00", "도착"], ["21:40쯤", "그랩 탑승"]],
    floors: [["2층", "비행기에서 나오는 통로", [1]], ["1층", "짐 찾기, 14번 문 그랩 타는 곳", [2, 3]]],
    steps: [
      { t: "국내선 도착 통로 따라 나오기", d: "제2터미널(국내선)이에요. 입국심사는 없어요.", sign: ["Arrivals", "Baggage Claim"], ph: "dmk-corr" },
      { t: "짐 찾기", d: "전광판에서 SL813 벨트 번호를 확인해요.", sign: ["SL813"] },
      { t: "1층 14번 문에서 그랩", d: "앱의 픽업 장소를 “Terminal 2, Gate 14”로 맞추세요. RESET까지 7.4km예요.", sign: ["Gate 14", "Grab"] }
    ],
    traps: ["다음 날 샤먼행은 여기가 아니라 수완나품(BKK)에서 타요."],
    src: [["돈므앙공항 공식 그랩 안내", "https://donmueang.airportthai.co.th/service/transportation/detail/835"], ["도착 안내", "https://destinationthailand.io/don-mueang-airport-arrival-guide/"]]
  },
  {
    id: "bkk-out", end: "2027-01-06T19:50+07:00", chip: "방콕 출국", date: "1/6 (수)",
    title: "수완나품에서 출국 (국제선)", flight: "MF870 · 19:50 → 샤먼 00:05",
    times: [["16:30", "공항 도착"], ["19:10", "탑승구 앞"], ["19:50", "출발"]],
    floors: [["4층", "체크인, 보안검색, 출국심사", [2, 3, 4]], ["지하 1층", "공항철도역", [1]], ["지하 2층", "SAT-1행 무인 열차 (S 탑승구일 때만, 출국심사 뒤)", [5]]],
    steps: [
      { t: "공항철도에서 4층으로", d: "1/1과 같은 길이에요. 지하 1층에서 4층 Departures까지 올라가요.", sign: ["Departures", "Level 4"] },
      { t: "샤먼항공 카운터에서 체크인", d: "안내 글에는 P열(8~9번 문 근처)로 나와요. 전광판에서 MF870을 확인하세요. 짐이 인천(ICN)까지 바로 가는지, 샤먼에서 찾아야 하는지 꼭 물어보세요.", sign: ["Xiamen Air", "Row P", "MF870"], ph: "bkk-check" },
      { t: "국제선 보안검색", d: "여기는 보안검색이 먼저, 출국심사가 다음이에요.", sign: ["International Departures"] },
      { t: "출국심사", d: "칩이 있는 여권은 자동심사대를 쓸 수 있는 경우가 많아요. 안 되면 직원 심사대로 가세요.", sign: ["Passport Control"] },
      { t: "탑승구로", d: "S로 시작하면 무인 열차를 타고 별도 건물로 가요. 가게가 적으니 저녁은 본관에서 먼저 먹는 게 좋아요.", sign: ["Gates S101-S128", "SAT-1"] }
    ],
    traps: ["돈므앙(DMK)이 아니라 수완나품(BKK)이에요.", "오후 4시 반~7시 반은 출국심사가 붐벼요. 체크인하면 바로 들어가세요."],
    src: [["카운터 위치 (10월 글)", "https://au.trip.com/moments/detail/bangkok-191-156082019/"], ["출국 순서", "https://thailandinsiderguide.com/en/getting-around/transportation/suvarnabhumi-airport-bkk/"]]
  },
  {
    id: "xmn", end: "2027-01-07T08:35+08:00", chip: "샤먼 경유", date: "1/7 (목)",
    title: "샤먼 가오치 T3: 나갔다가 다시 타기", flight: "00:05 도착 → MF871 08:35 → 인천 12:20",
    times: [["00:05", "도착, 입국"], ["06:15", "인천행 체크인 시작"], ["07:50", "체크인 마감"], ["08:35", "출발"]],
    floors: [["3층", "국제선 탑승 구역", [6]], ["2층", "국제선 체크인(F 구역), 세관, 출국심사, 보안검색", [4, 5]], ["1층", "입국심사, 짐 찾기, 도착 홀", [1, 2, 3]]],
    steps: [
      { t: "환승이 아니라 입국 쪽으로", d: "호텔에서 자고 오니까 입국해야 해요. 다싱 때와 반대예요. 24시간 환승 구역으로 가면 밖으로 못 나가요.", sign: ["国际到达 International Arrivals", "入境 Immigration"], ph: "xmn-in" },
      { t: "입국심사와 짐", d: "여권, 중국 입국신고 QR, 호텔 예약, 인천행 항공권을 보여 줘요. 짐표가 ICN이면 짐은 그대로 두고, 아니면 여기서 찾아요.", sign: ["边防检查", "行李提取 Baggage Claim"], ph: "xmn-bag" },
      { t: "도착 홀에서 호텔에 연락", d: "나오면 Trip.com 채팅으로 호텔에 연락해 픽업을 받아요. 몇 번 문에서 만날지 물어보세요. 샤먼항공 환승 창구는 도착 홀 7번 문 맞은편이에요.", sign: ["到达出口 Arrivals Exit"], ph: "xmn-exit" },
      { t: "아침: 2층 국제선 F 구역 체크인", d: "06:00에 호텔에서 출발해요. 체크인은 출발 2시간 20분 전인 06:15에 열고 07:50에 닫아요.", sign: ["国际出发 International Departures", "F", "MF871"], ph: "xmn-dep" },
      { t: "세관 → 출국심사 → 보안검색", d: "인천과 순서가 달라요. 보안검색이 마지막이에요. 보조배터리 용량 표시를 다시 확인하세요.", sign: ["边防检查", "安全检查 Security"] },
      { t: "탑승구로", d: "국제선 탑승 구역은 3층으로 소개돼 있어요. 8시에는 탑승구 앞에 있으세요.", sign: ["登机口 Gate", "首尔 Seoul"], ph: "xmn-air" }
    ],
    traps: ["새로 여는 샹안공항이 아니에요. 1/21 전까지는 가오치공항 T3를 써요. 택시를 타면 “高崎机场 T3”를 보여 주세요.", "중국 입국신고서는 1/4~1/6에 미리 온라인으로 내 두세요."],
    src: [["샤먼항공 체크인 안내", "https://www.xiamenair.com/ko-kr/article-detail?articleLink=%2Fcms-i18n-ow%2Fcms-ko-kr%2Fcontents%2F43889.json"], ["샤먼항공 환승 안내", "https://rescms.xiamenair.cn/brandnew_CN/passenger-service/transfer-xm.html"], ["샹안공항 1/21 개항", "https://news.qq.com/rain/a/20261212A0624V00"], ["중국 입국신고 공식", "https://s.nia.gov.cn/ArrivalCardFillingPhone/"]]
  },
  {
    id: "icn-in", end: "2027-01-08T00:00+09:00", chip: "인천 도착", date: "1/7 (목)",
    title: "인천공항 제2터미널 도착", flight: "MF871 · 12:20 도착",
    times: [["12:20", "도착"], ["13:30쯤", "7200 버스"]],
    floors: [["2층", "입국심사", [1]], ["1층", "짐 찾기, 세관, 도착 홀", [2, 3]], ["지하 1층", "교통센터: 공항버스", [4]]],
    steps: [
      { t: "입국심사", d: "한국 여권 자동심사대로 가요.", sign: ["입국심사", "대한민국 여권"] },
      { t: "짐 찾기", d: "전광판에서 MF871 벨트 번호를 확인해요.", sign: ["수하물 수취"], ph: "icn2-bag" },
      { t: "세관 지나 도착 홀로", d: "신고할 물건이 있을 때만 신고해요. 없으면 그대로 나가요.", sign: ["세관 Customs"], ph: "icn2-out" },
      { t: "지하 1층 43번에서 7200 버스", d: "건물 밖으로 나가지 말고 지하 1층 교통센터로 내려가요. 매표소에서 표를 먼저 확인하세요. 40~60분 간격이에요.", sign: ["교통센터", "버스 43"] }
    ],
    traps: ["출발했던 제1터미널이 아니에요. 마중이나 버스 승차장은 제2터미널 기준으로 보세요."],
    src: [["7200 타는 곳", "https://pleasedontbe.com/7200-airport-bus/"], ["인천공항 취항 항공사", "https://www.airport.kr/ap_ko/881/subview.do"]]
  }
];

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const nextStop = () => (STOPS.find(s => Date.now() < Date.parse(s.end)) || STOPS[STOPS.length - 1]).id;
let current = nextStop();

const signsHtml = signs => `<p class="ap-signs"><span class="ap-look">찾을 표지판</span>${signs.map(s => `<b>${esc(s)}</b>`).join("")}</p>`;

function photoHtml(key) {
  const p = PHOTOS[key];
  if (!p) return "";
  const [caption, year, author, license, file, w, h] = p;
  return `<figure class="ap-photo"><img src="img/airport/${key}.webp" width="${w}" height="${h}" alt="${esc(caption)}" loading="lazy" decoding="async">
    <figcaption>${esc(caption)} <span>${esc(year)}년 촬영 · <a href="${COMMONS}${encodeURIComponent(file)}" target="_blank" rel="noopener">${esc(author)}, ${esc(license)}</a></span></figcaption></figure>`;
}

function floorsHtml(stop) {
  return `<div class="card ap-floors"><h3>층 약도</h3><ol>${stop.floors.map(([floor, what, steps]) => `<li class="${steps.length ? "" : "off"}">
    <b>${esc(floor)}</b><span>${esc(what)}</span><span class="ap-nums">${steps.map(n => `<i>${n}</i>`).join("")}</span></li>`).join("")}</ol>
    <p class="muted">숫자는 아래 순서 번호예요. 실제 크기나 거리와는 달라요.</p></div>`;
}

function stopHtml(stop) {
  return `<div class="ap-head"><p class="ap-date">${esc(stop.date)}</p><h2>${esc(stop.title)}</h2><p class="lead">${esc(stop.flight)}</p>
    <ul class="ap-times">${stop.times.map(([time, what]) => `<li><b>${esc(time)}</b><span>${esc(what)}</span></li>`).join("")}</ul></div>
  <div class="ap-side">${floorsHtml(stop)}
    <div class="ap-trap"><h3>헷갈리기 쉬워요</h3><ul>${stop.traps.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div></div>
  <ol class="ap-steps">${stop.steps.map((s, i) => `<li><span class="ap-n" aria-hidden="true">${i + 1}</span><div class="ap-body"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>${signsHtml(s.sign)}${s.ph ? photoHtml(s.ph) : ""}</div></li>`).join("")}</ol>
  <details class="ap-src"><summary>참고한 자료</summary><ul>${stop.src.map(([name, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join("")}</ul></details>`;
}

function mount(el) {
  el.innerHTML = `<div class="ap">
    <nav class="ap-nav chips scrollx" aria-label="공항 고르기">${STOPS.map(s => `<button class="chip" data-ap="${s.id}"><small>${esc(s.date.split(" ")[0])}</small> ${esc(s.chip)}</button>`).join("")}</nav>
    <div class="ap-stop" id="ap-stop"></div>
    <p class="muted ap-note">12/26에 조사했어요. 카운터와 탑승구는 당일에도 바뀌니 전광판과 직원 안내를 먼저 따르세요. 사진은 찍은 뒤 공항이 바뀌었을 수 있어요.</p></div>`;
  const nav = el.querySelector(".ap-nav"), box = el.querySelector("#ap-stop");
  const show = id => {
    current = id;
    box.innerHTML = stopHtml(STOPS.find(s => s.id === id));
    nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.ap === id));
    const on = nav.querySelector(`[data-ap="${id}"]`);
    nav.scrollTo({ left: on.offsetLeft - nav.offsetLeft - 16 });
  };
  nav.addEventListener("click", e => {
    const b = e.target.closest("[data-ap]");
    if (!b) return;
    show(b.dataset.ap);
    if (nav.getBoundingClientRect().top < 60) el.scrollIntoView();
  });
  show(current);
}

window.TripAirport = { mount };
}
