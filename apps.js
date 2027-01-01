/*
  홈페이지에 보이는 앱 목록입니다.
  새 앱을 올릴 때는 아래 APPS 배열에 { ... } 한 덩어리를 복사해 붙이고 내용만 바꾸면 됩니다.

  cat   : 분류 id (CATEGORIES의 id 중 하나)
  short : 맨 위 아이콘 아래에 붙는 짧은 이름 (5글자 안팎)
  icon  : assets/icons/ 안의 아이콘 파일
  links : 첫 번째가 큰 버튼, 나머지는 보조 버튼
  ext   : 크롬·웨일 확장앱 zip (있으면 '확장앱 받기' 버튼과 extensions.html 목록에 나옴)
*/

window.CATEGORIES = [
  { id: "ip",   name: "특허·IP 실무", note: "특허 업무를 하며 직접 쓰려고 만든 도구와 제도 안내서" },
  { id: "life", name: "생활·여가",   note: "연휴 계획, 기념일, 공연, 산책길과 트레킹 기록, 맛집, 요리 타이머, 읽을거리" },
  { id: "pc",   name: "PC 프로그램", note: "윈도우에 내려받아 쓰는 프로그램. 설치 없이 압축만 풀면 됩니다" }
];

window.APPS = [
  {
    id: "design-class-2026",
    cat: "ip",
    name: "디자인 물품류별 물품목록 2027",
    short: "물품목록",
    desc: "지식재산처 디자인 물품목록 2027판(로카르노 제16판)과 2026판을 버튼 하나로 오가며 류·군·물품명으로 검색하고, 일부심사 대상인지 바로 확인합니다.",
    tags: ["2027·2026판 전환", "검색식 검색", "일부심사 대상 확인"],
    icon: "assets/icons/design-class-2026.png",
    ext: {
      note: "주소창에 dc + 스페이스로 바로 검색하고, 글자를 드래그해 오른쪽 클릭으로도 찾습니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/design-class-2026/extension/dist/design-class-2026-chrome.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/design-class-2026/extension/dist/design-class-2026-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/design-class-2026/" }]
  },
  {
    id: "priority-review-guide",
    cat: "ip",
    name: "우선심사 신청 길라잡이",
    short: "우선심사",
    desc: "지식재산처 「우선심사 신청 길라잡이」(2026. 11. 1. 기준)의 절차, 요건, 증빙서류, FAQ를 휴대폰에서 찾아봅니다.",
    tags: ["신청 절차", "증빙서류", "FAQ"],
    icon: "assets/icons/priority-review-guide.png",
    ext: {
      note: "웹사이트를 브라우저 옆에 띄우는 방식이라 인터넷 연결이 필요합니다. 크롬은 오른쪽 사이드 패널로 열립니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/priority-review-guide/downloads/priority-review-guide-chrome-extension.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/priority-review-guide/downloads/priority-review-guide-whale-extension.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/priority-review-guide/" }]
  },
  {
    id: "patent-trademark-design",
    cat: "ip",
    name: "지식재산 심사 특례제도 안내",
    short: "심사특례",
    desc: "특허·상표·디자인의 우선심사, 일괄심사, 비밀디자인, 일부심사등록, 신속심사를 권리별로 나누어 한 화면에서 비교합니다.",
    tags: ["7개 제도 비교", "권리별 제도 지도"],
    icon: "assets/icons/patent-trademark-design.png",
    ext: {
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/patent-trademark-design/extension/dist/patent-trademark-design-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/patent-trademark-design/" }]
  },
  {
    id: "Patent-Application-Strategies-for-CEOs-and-Researchers",
    cat: "ip",
    name: "CEO·연구자를 위한 특허출원 전략",
    short: "출원전략",
    desc: "지식재산처 발간 가이드의 13개 이슈를 검색하고 즐겨찾기합니다. 청구범위 작성부터 해외 특허 확보까지 다룹니다.",
    tags: ["13개 이슈", "검색", "QR 공유"],
    icon: "assets/icons/Patent-Application-Strategies-for-CEOs-and-Researchers.png",
    ext: {
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/Patent-Application-Strategies-for-CEOs-and-Researchers/extension/dist/patent-application-strategies-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/Patent-Application-Strategies-for-CEOs-and-Researchers/" }]
  },
  {
    id: "PDF-Dual-Viewer",
    cat: "ip",
    name: "PDF 듀얼뷰어",
    short: "PDF뷰어",
    desc: "본원과 인용발명 여러 건을 나란히 띄워 놓고 하이라이트, 청구항 비교, 대비표 작성까지 하는 특허 실무용 PDF 뷰어입니다.",
    tags: ["최대 10개 창", "대비표 엑셀 저장", "스캔 PDF OCR"],
    icon: "assets/icons/PDF-Dual-Viewer.png",
    links: [
      { label: "웹에서 열기", url: "https://todayplus.github.io/PDF-Dual-Viewer/" },
      { label: "윈도우용 내려받기", url: "https://github.com/todayplus/PDF-Dual-Viewer/releases/latest" },
      { label: "영상 보기", url: "https://youtube.com/shorts/V_T-WWQ315o" }
    ]
  },
  {
    id: "idea-note",
    cat: "ip",
    name: "아이디어노트",
    short: "아이디어",
    desc: "떠오른 특허·앱·사업 아이디어를 구글 드라이브에 저장하고 점수로 우선순위를 나눕니다. KIPRIS 바로 검색, 아이디어 설명서 내보내기, 연결 지도도 됩니다.",
    tags: ["우선순위 2×2", "KIPRIS 바로가기", "구글 드라이브 저장"],
    icon: "assets/icons/idea-note.png",
    ext: {
      note: "주소창 옆 아이콘이나 Alt+Shift+M으로 빠른 메모를 열고, 글·링크·페이지를 오른쪽 클릭으로 저장합니다. 재검토 날짜가 되면 하루 한 번 알려 줍니다. 크롬용은 오른쪽 사이드 패널에도 띄울 수 있습니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/idea-note/extension/dist/idea-note-chrome.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/idea-note/extension/dist/idea-note-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/idea-note/" }]
  },
  {
    id: "webslide",
    cat: "ip",
    name: "웹슬라이드",
    short: "슬라이드",
    desc: "파워포인트처럼 슬라이드를 만들고 발표합니다. 발표자 보기(노트·다음 슬라이드·타이머)와 펜·레이저로 미팅을 진행하고, PDF·A4 유인물로 내보냅니다. HTML 발표자료는 끌어다 놓으면 애니메이션까지 원본 그대로 열립니다.",
    tags: ["발표자 보기", "HTML 발표자료 열기", "PDF·유인물 내보내기", "윈도우 앱·자동 업데이트"],
    icon: "assets/icons/webslide.png",
    ext: {
      note: "아이콘을 누르면 웹슬라이드를 새 탭으로 엽니다. 확장앱과 웹앱은 저장 공간이 따로라, 자료를 옮길 때는 파일(.json)로 저장해 엽니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/webslide/extension/dist/webslide-chrome.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/webslide/extension/dist/webslide-whale.zip" }
      ]
    },
    links: [
      { label: "열기", url: "https://todayplus.github.io/webslide/" },
      { label: "윈도우용 내려받기", url: "https://github.com/todayplus/webslide/releases/latest" }
    ]
  },
  {
    id: "OfficeLite",
    cat: "ip",
    name: "오피스 라이트",
    short: "오피스",
    desc: "워드(.docx)·엑셀(.xlsx)·파워포인트(.pptx) 파일을 열고 고치고 저장하는 가벼운 사무용 앱입니다. 업무 서식, 문서 비교(변경 추적 저장), 엑셀 함수·차트, 슬라이드 쇼, PDF 저장까지 됩니다.",
    tags: ["워드·엑셀·PPT 편집", "문서 비교", "업무 서식 11종", "탭을 새 창으로 꺼내기"],
    icon: "assets/icons/OfficeLite.png",
    links: [
      { label: "웹에서 열기", url: "https://todayplus.github.io/OfficeLite/" },
      { label: "윈도우용 내려받기", url: "https://github.com/todayplus/OfficeLite/releases/latest" }
    ]
  },
  {
    id: "json-editor",
    cat: "ip",
    name: "JSON 편집기",
    short: "JSON",
    desc: "JSON 파일을 트리·표·텍스트로 열어 고칩니다. 깨진 파일 자동 복구, 두 파일 비교, 규칙에 어긋난 칸 찾기, 여러 파일 합치기와 일괄 변환이 되고, 100MB가 넘는 파일도 열어 봅니다.",
    tags: ["표로 고치기·검색식", "자동 복구", "비교·합치기", "엑셀 CSV 변환", "공개 전 개인정보 점검"],
    icon: "assets/icons/json-editor.png",
    ext: {
      note: "JSON 주소를 보다가 아이콘을 누르면 편집기로 열립니다. 글자를 선택하거나 링크를 오른쪽 클릭해서도 엽니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/json-editor/extension/dist/json-editor-chrome.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/json-editor/extension/dist/json-editor-whale.zip" }
      ]
    },
    links: [
      { label: "열기", url: "https://todayplus.github.io/json-editor/" },
      { label: "PC용 파일 받기", url: "https://todayplus.github.io/json-editor/download/json-editor-pc.zip" }
    ]
  },
  {
    id: "golden-holidays",
    cat: "life",
    name: "황금연휴 달력 2027–2036",
    short: "황금연휴",
    desc: "앞으로 10년의 공휴일과, 연차 하루이틀로 만들 수 있는 긴 연휴를 찾아 줍니다. 내 연차를 어디에 쓰면 좋을지도 계산합니다.",
    tags: ["10년 공휴일", "연차 분배 계산"],
    icon: "assets/icons/golden-holidays.png",
    ext: {
      note: "크롬용은 오른쪽 사이드 패널에도 띄울 수 있습니다.",
      files: [
        { label: "크롬용", url: "https://todayplus.github.io/golden-holidays/extension/dist/golden-holidays-chrome.zip" },
        { label: "웨일용", url: "https://todayplus.github.io/golden-holidays/extension/dist/golden-holidays-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/golden-holidays/" }]
  },
  {
    id: "d-day-app",
    cat: "life",
    name: "디데이 달력",
    short: "디데이",
    desc: "남은 날, 지난 날, 기념일을 세고 공유 카드로 만들어 보낼 수 있습니다.",
    tags: ["기념일", "공유 카드"],
    icon: "assets/icons/d-day-app.png",
    ext: {
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/d-day-app/extension/dist/d-day-app-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/d-day-app/" }]
  },
  {
    id: "concert-calendar",
    cat: "life",
    name: "지역별 콘서트 캘린더",
    short: "콘서트",
    desc: "공연예술통합전산망(KOPIS) 데이터로 지역·장르별 콘서트를 공연일 기준 달력으로 봅니다.",
    tags: ["KOPIS 공공데이터", "월간·주간 보기", "관심 공연"],
    icon: "assets/icons/concert-calendar.png",
    ext: {
      note: "인터넷에 연결되어 있으면 최신 공연 데이터를 받아 옵니다.",
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/concert-calendar/extension/dist/concert-calendar-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/concert-calendar/" }]
  },
  {
    id: "forest-trails-50",
    cat: "life",
    name: "명품숲길 50선",
    short: "숲길 50",
    desc: "산림청이 고른 명품숲길 50곳을 지역·난이도·길이로 찾고, 걸은 길은 완주 기록으로 남깁니다.",
    tags: ["지역·난이도 검색", "완주 기록", "트레킹 기록기 연동"],
    icon: "assets/icons/forest-trails-50.png",
    ext: {
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/forest-trails-50/extension/dist/forest-trails-50-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/forest-trails-50/" }]
  },
  {
    id: "trek-recorder",
    cat: "life",
    name: "트레킹 기록기",
    short: "트레킹",
    desc: "걷는 동안 GPS 경로와 사진·메모를 남기고, 끝나면 사진이 들어간 블로그 글을 만들어 줍니다. 코스 이탈·일몰 알림과 국가지점번호 긴급 위치도 알려 줍니다.",
    tags: ["GPS 경로 기록", "블로그 글 자동 작성", "코스·일몰 알림"],
    icon: "assets/icons/trek-recorder.png",
    links: [{ label: "열기", url: "https://todayplus.github.io/trek-recorder/" }]
  },
  {
    id: "lifemaster-map",
    cat: "life",
    name: "생활의 달인 맛집 지도",
    short: "달인맛집",
    desc: "SBS 생활의 달인 2025~2026년 방송에 나온 식당·빵집 345곳을 지도에서 찾고, 빵의 전쟁 대결과 회차별 가게를 모아 봅니다. 가본 곳·별점·메모를 남길 수 있습니다.",
    tags: ["지도·내 주변", "빵의 전쟁", "회차별 보기", "방문 기록"],
    icon: "assets/icons/lifemaster-map.png",
    ext: {
      note: "아이콘을 누르면 맛집 지도를 새 탭으로 엽니다.",
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/lifemaster-map/extension/dist/lifemaster-map-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/lifemaster-map/" }]
  },
  {
    id: "bogle-timer",
    cat: "life",
    name: "보글타이머",
    short: "요리타이머",
    desc: "계란·라면·고구마·감자·옥수수를 고르면 익힘 정도에 맞는 시간을 맞춰 주고, 삶는 방법과 라면 레시피를 함께 보여 줍니다. 여러 음식을 같은 시각에 끝내는 동시 완성, 내 레시피 저장, 음성 명령도 됩니다.",
    tags: ["익힘별 요리 타이머", "라면 물 양·레시피", "동시 완성", "음성 명령", "인터벌·스톱워치"],
    icon: "assets/icons/bogle-timer.png",
    links: [
      { label: "열기", url: "https://todayplus.github.io/bogle-timer/" },
      { label: "안드로이드 앱 받기", url: "https://github.com/todayplus/bogle-timer/releases/download/android/bogle-timer.apk" }
    ]
  },
  {
    id: "gracian300",
    cat: "life",
    name: "그라시안의 잠언 300",
    short: "잠언 300",
    desc: "발타사르 그라시안의 『신탁과 처세술』(1647)에 실린 잠언 300개를 해설과 오늘의 예시로 읽습니다.",
    tags: ["잠언 300개", "해설과 예시"],
    icon: "assets/icons/gracian300.png",
    ext: {
      files: [
        { label: "크롬·웨일 공용", url: "https://todayplus.github.io/gracian300/extension/dist/gracian300-chrome-whale.zip" }
      ]
    },
    links: [{ label: "열기", url: "https://todayplus.github.io/gracian300/" }]
  },
  {
    id: "DeskFolder",
    cat: "pc",
    name: "바탕화면 폴더",
    short: "바탕폴더",
    desc: "바탕화면의 바로가기 아이콘을 갤럭시 폴더처럼 묶어 둡니다. 폴더 안 아이콘을 더블클릭해 실행하고, 폴더 크기를 늘리거나 줄이며, 작은 폴더 아이콘으로 접어 둘 수 있습니다. 윈도우 10·11용.",
    tags: ["끌어다 넣기·더블클릭 실행", "갤럭시식 접기·펼치기", "자주 쓰는 순 정렬", "백업·다른 PC로 옮기기"],
    icon: "assets/icons/DeskFolder.png",
    links: [
      { label: "윈도우용 내려받기", url: "https://github.com/todayplus/DeskFolder/releases/latest/download/DeskFolder.zip" },
      { label: "영상 보기", url: "https://youtube.com/shorts/e7SYT1z9nAg" },
      { label: "자세히 보기", url: "https://github.com/todayplus/DeskFolder" }
    ]
  },
  {
    id: "QuadPane",
    cat: "pc",
    name: "4분할 탐색기",
    short: "탐색기",
    desc: "파일 탐색기 창을 최대 4개로 나누고, 창마다 탭으로 여러 폴더를 엽니다. 탭마다 오른쪽에 미리보기 창이 붙어 한글·워드·PDF·파워포인트·메일(eml)을 열지 않고 확인합니다. 윈도우 10·11용.",
    tags: ["4분할 창·창마다 탭", "한글·PPT·메일 미리보기", "메일 PDF·첨부 저장", "폴더 비교·이름 일괄 바꾸기", "자동 업데이트"],
    icon: "assets/icons/QuadPane.png",
    links: [
      { label: "설치판 내려받기", url: "https://github.com/todayplus/QuadPane/releases/latest/download/QuadPane_Setup.exe" },
      { label: "압축판 내려받기", url: "https://github.com/todayplus/QuadPane/releases/latest/download/QuadPane.zip" },
      { label: "자세히 보기", url: "https://github.com/todayplus/QuadPane" }
    ]
  }
];
