export type CaseSection = {
  title: string;
  paragraphs: string[];
};

export type CaseScreen = {
  src: string;
  width: number;
  height: number;
  alt: string;
  mine: boolean;
  title: string;
  owner: string;
  tech: string;
  behavior: string;
};

export type CaseBeat = {
  label: string;
  title: string;
  body: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  index: string;
  slug: string;
  name: string;
  href: string;
  period: string;
  team: string;
  role: string;
  summary: string;
  tags: string[];
  github: string;
  links: ProjectLink[];
  serviceNote: string;
  sections: CaseSection[];
  screens: CaseScreen[];
  beats: CaseBeat[];
};

export const profile = {
  name: "최민영",
  email: "minyoung030106@gmail.com",
  github: "https://github.com/alstjdalsdud12",
  githubLogin: "alstjdalsdud12",
  department: "컴퓨터소프트웨어과",
  studentId: "2022136019",
  graduation: "2027.02 졸업 예정",
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "gmg",
    name: "가면가",
    href: "/projects/gmg",
    period: "2026.09 – 2026.11",
    team: "캡스톤디자인 · 3인 팀 노플랜",
    role: "화면, 즐겨찾기·일정 API",
    summary:
      "지도에서 고른 국내 지역 주변 관광지로 여행 일정을 만드는 서비스입니다.",
    tags: ["React", "Vite", "Spring Boot", "MySQL"],
    github: "https://github.com/minsung6167/gmg",
    links: [],
    serviceNote: "백엔드와 프론트를 로컬에서 함께 실행합니다. 공개 주소는 없습니다.",
    sections: [
      {
        title: "개요",
        paragraphs: [
          "가면가(gmg)는 국내 지역을 고르고, 주변 관광지와 여행 일정을 한 흐름으로 보여주는 캡스톤 서비스입니다. 팀은 최민영, 최민성, 원재민입니다.",
          "사용자는 인원, 날짜, 동행, 테마, 자차 여부를 넣고 지역을 고릅니다. 고른 장소는 즐겨찾기에 남기고, 일자별 일정으로 이어집니다.",
        ],
      },
      {
        title: "문제",
        paragraphs: [
          "여행지, 이동시간, 일정표를 따로 찾으면 순서가 쉽게 어긋납니다. 가면가는 지역 선택 다음에 관광지와 일정이 나오게 합니다.",
        ],
      },
      {
        title: "맡은 일",
        paragraphs: [
          "저장소의 본인 커밋 기준으로 로그인·회원가입·첫 화면, 결과 화면, 하단 내비게이션, 계획 전 화면, 계획 목록을 만들었습니다.",
          "서버에서는 즐겨찾기 저장 API와 계획 저장 API를 나누고, 결과 화면의 관광지·즐겨찾기 연동과 AI 일정 화면 연결을 진행했습니다. 일정 테이블, 클러스터링, 이동시간 서비스 작업도 같은 흐름의 커밋에 있습니다.",
        ],
      },
      {
        title: "화면 흐름",
        paragraphs: [
          "시작 화면에서 로그인하거나 비로그인으로 들어갑니다. 필터와 지도에서 지역을 고르면 결과 화면에 관광지가 나오고, 즐겨찾기 뒤에는 계획 작성과 일자별 일정으로 이동합니다.",
        ],
      },
      {
        title: "서버와 데이터",
        paragraphs: [
          "React 화면이 Spring Boot API를 호출합니다. MySQL에는 사용자, 관광지, 평점, 즐겨찾기, 일정과 일정 항목이 있습니다.",
          "관광 정보는 한국관광공사 TourAPI, 지도와 이동시간은 카카오 API, 일정 문장은 Gemini가 만듭니다. 팀 README의 1차 원칙은 방문 순서를 모델이 바꾸지 않는 것입니다. 이동시간은 자차와 대중교통 API로 계산합니다.",
        ],
      },
      {
        title: "기술 선택",
        paragraphs: [
          "Gemini는 이미 정해진 장소의 시간대와 설명 문장만 만듭니다. 식당 이름 같은 실존 고유명사는 만들지 않습니다. 순서를 모델에 맡기지 않은 이유는 틀린 동선을 막기 위해서입니다.",
        ],
      },
      {
        title: "검증",
        paragraphs: [
          "공개 배포는 없습니다. 백엔드는 8080, 프론트는 Vite 개발 서버로 같이 띄웁니다. 저장소의 자동 테스트는 애플리케이션 기동 테스트 파일까지 확인했습니다. 응답 시간 측정값은 없습니다.",
        ],
      },
      {
        title: "결과",
        paragraphs: [
          "지역 선택, 관광지, 즐겨찾기, 일정 화면이 한 저장소에서 이어집니다.",
          "1차 버전은 비밀번호를 암호화하지 않고 세션에 사용자 번호를 저장합니다. README에 발표 때 말할 한계로 적혀 있습니다.",
        ],
      },
    ],
    screens: [
      {
        src: "/projects/gmg/gmg1.png",
        width: 537,
        height: 866,
        alt: "가면가 여행 조건 입력 화면",
        mine: true,
        title: "여행 조건",
        owner: "최민영. StartPage와 로그인·회원가입 화면 커밋입니다.",
        tech: "React와 react-router입니다. 세션 확인은 api/Login의 fetchMe, 로그아웃은 logout입니다. 조건 칸은 홈 화면과 같은 FilterBar를 씁니다.",
        behavior: "화면에 들어오면 fetchMe로 세션을 확인합니다. 로그인이 아니면 안내 카드와 로그인 버튼을 보여주고, 로그인이면 이름과 로그아웃을 보여 준 뒤 fetchMyPlans로 최근 계획 카드를 채웁니다. 날짜, 인원, 동행, 테마, 자차는 filters state에만 담기고, 랜덤 여행지 뽑기를 누르면 그 객체를 location.state로 /home에 넘깁니다. 인증은 팀 README의 1차 방식대로 HttpSession의 user_no이고, 비밀번호는 암호화하지 않습니다.",
      },
      {
        src: "/projects/gmg/gmg2.png",
        width: 535,
        height: 871,
        alt: "가면가 지도에서 지역을 고르는 화면",
        mine: false,
        title: "지도에서 지역 선택",
        owner: "HomePage.jsx 커밋 작성자는 minsung6167입니다. 최민영의 첫 화면이 필터를 이 페이지로 넘기고, 지역을 확정할 때 호출하는 계획 저장 API는 최민영의 PlanService입니다.",
        tech: "카카오맵 JavaScript SDK로 지도를 그리고, 관광지는 백엔드 /api/tour-spots를 통해 한국관광공사 TourAPI를 받습니다. 지역 후보는 프론트의 cityList입니다.",
        behavior: "지도는 대한민국 중심 좌표로 한 번만 만듭니다. 랜덤 돌리기는 테마가 있으면 그 테마가 있는 도시만, 없으면 전체 도시에서 하나를 고릅니다. 이전 마커를 지운 뒤 지도를 그 도시로 옮기고, TourAPI 결과 앞 3곳에 깃발 마커를 찍습니다. 마커를 누르면 사진, 이름, 주소 정보창이 열립니다. 가는 날과 오는 날이 없으면 저장하지 않습니다. 이 지역으로 계획짜기는 POST /api/plans로 지역과 필터를 저장하고, 받은 계획 번호로 결과 화면에 이동합니다.",
      },
      {
        src: "/projects/gmg/gmg3.png",
        width: 537,
        height: 867,
        alt: "가면가 관광지 탐색 화면",
        mine: true,
        title: "관광지 결과",
        owner: "최민영. ResultPage와 TourAPI 관광지 연결, 즐겨찾기 서버 연동 커밋입니다.",
        tech: "React입니다. 계획은 GET /api/plans/:id, 관광지는 계획에 저장된 법정동 코드로 TourAPI를 다시 조회합니다. 즐겨찾기는 세션 쿠키를 포함한 GET, POST, DELETE /api/plans/:id/favorites입니다.",
        behavior: "주소의 planId로 계획을 불러 대표 사진, 지역 이름, 필터 요약을 그립니다. 계획을 못 읽으면 로그인 상태를 확인하라는 문구를 보여 줍니다. 관광지 목록은 contentid, 이름, 사진, 좌표로 바꾸고, 이 화면의 평점 값은 null이라 평점 없음으로 표시됩니다. 별을 누르면 이미 담긴 장소는 지우고, 아니면 placeId와 이름, 사진, 좌표를 서버에 추가합니다. FavoriteController는 세션의 user_no가 없거나 내 계획이 아니면 401 또는 404를 돌려줍니다.",
      },
      {
        src: "/projects/gmg/gmg4.png",
        width: 537,
        height: 867,
        alt: "가면가 즐겨찾기 화면",
        mine: true,
        title: "즐겨찾기",
        owner: "최민영. PlanBefore 화면과 FavoriteService 분리 커밋입니다.",
        tech: "React에서 즐겨찾기 목록을 읽고, AI 일정은 POST /api/plans/:id/ai-plan으로 요청합니다. 서버의 FavoriteService는 같은 계획과 같은 placeId가 있으면 새로 저장하지 않습니다.",
        behavior: "계획과 즐겨찾기를 planId로 각각 불러 사진과 이름을 목록으로 보여 줍니다. 목록이 비어 있으면 홈 탭에서 별을 누르라는 안내를 두고 AI 계획 짜기 버튼을 막습니다. 버튼을 누르면 요청이 끝나는 동안 일정 만드는 중으로 바꾸고, 성공하면 일정 화면으로 이동합니다. 일정 생성 자체는 다음 화면의 PlanService.makeAiPlan이 담당합니다.",
      },
      {
        src: "/projects/gmg/gmg5.png",
        width: 535,
        height: 867,
        alt: "가면가 AI 여행 일정 화면",
        mine: true,
        title: "AI 일정",
        owner: "최민영. 일정 화면 연동, 체류 시간 재계산, 일차 맞바꾸기 커밋입니다. 클러스터링과 이동시간 호출도 이 PlanService 안에 있습니다.",
        tech: "Spring Boot의 PlanService가 ClusteringService, GeminiService, KakaoRouteService를 순서대로 부릅니다. Gemini는 gemini-3.5-flash에 JSON으로 답하게 하고, 이동 시간은 카카오 도보, 대중교통, 자차 API입니다. 화면의 지도는 카카오맵 SDK로 일정 좌표를 다시 그립니다.",
        behavior: "여행 일수만큼 즐겨찾기를 나눠, 경도 순으로 잡은 중심과 거리로 최대 20번 다시 배정합니다. 한 날짜 묶음이 너무 커지지 않게 상한을 둡니다. Gemini 프롬프트는 묶음을 쪼개거나 섞지 말고, 식당 이름 없이 점심, 저녁, 자유시간만 넣으라고 되어 있습니다. 서버는 그 답의 장소 사이에 카카오 이동 분 표를 넣고 10:00부터 체류와 이동을 더해 시작 시각을 계산합니다. 자정을 넘기면 경고 문구를 붙입니다. 화면에서 체류 분이나 하루 시작 시각을 바꾸면 AI를 다시 부르지 않고 그 날의 시각만 다시 더합니다. 일차 화살표는 두 날짜의 dayNumber를 서로 바꿉니다.",
      },
    ],
    beats: [
      {
        label: "01 흐름",
        title: "필터는 화면 사이가 아니라 서버에 남습니다",
        body: "첫 화면의 조건은 지도 화면으로 넘어갈 때만 state로 전달됩니다. 지역을 확정하면 POST /api/plans가 MySQL에 계획을 저장하고, 이후 결과와 즐겨찾기, 일정은 그 계획 번호로 조회합니다.",
      },
      {
        label: "02 일정",
        title: "모델은 문장과 슬롯만 고릅니다",
        body: "장소 묶음은 좌표 클러스터링이 만들고, 이동 분은 카카오 길찾기 응답입니다. Gemini는 받은 장소를 하루로 배치하고 이유 문구를 씁니다. 체류 시간을 나중에 고쳐도 이동 분은 그대로 두고 시각만 다시 계산합니다.",
      },
      {
        label: "03 권한",
        title: "세션의 사용자 번호로 내 계획만 엽니다",
        body: "즐겨찾기와 계획 API는 세션에 user_no가 있는지 먼저 보고, FavoriteService와 PlanService가 그 번호의 계획인지 확인합니다. 아니면 401 또는 404입니다.",
      },
      {
        label: "04 한계",
        title: "1차 버전은 비밀번호를 암호화하지 않습니다",
        body: "팀 README에 발표 때 말할 한계로 적혀 있습니다. 인증은 HttpSession에 사용자 번호를 넣는 방식이고, 공개 배포 주소는 없습니다.",
      },
    ],
  },
  {
    index: "02",
    slug: "gyeot",
    name: "곁",
    href: "/projects/gyeot",
    period: "2026.07 – 2026.08",
    team: "팀 프로젝트 · 프론트엔드 F1",
    role: "응급실 지도(F1), 사진 업로드 연동",
    summary:
      "회원가입 없이 응급조치 안내와 119, 가까운 응급실로 이어지는 웹서비스입니다.",
    tags: ["React", "Vite", "Kakao Map"],
    github: "https://github.com/soldesk7/gyeot",
    links: [],
    serviceNote: "이번 범위는 로컬 시연입니다. 공개 서버 배포는 하지 않았습니다.",
    sections: [
      {
        title: "개요",
        paragraphs: [
          "곁은 응급 상황에서 사진을 올리거나 상황을 고르면 응급조치 안내를 보여주고, 모든 화면에 119를 두며, 가까운 응급실을 지도로 보여 주는 서비스입니다. 계정은 없습니다.",
        ],
      },
      {
        title: "문제",
        paragraphs: [
          "안내를 찾지 못하거나, 조회가 실패했는데 화면이 계속 로딩 중으로 남으면 다음 행동을 할 수 없습니다. 서버가 죽었을 때 원인과 다른 오류 문구가 나오는 것도 같은 문제입니다.",
        ],
      },
      {
        title: "맡은 일",
        paragraphs: [
          "프론트엔드 F1입니다. 백엔드 폴더는 다른 담당입니다.",
          "주소 검색과 기준 시각, 홈으로 버튼을 공통 패턴으로 정리했습니다. 위치정보를 쓰도록 개발 서버를 HTTPS로 바꿨습니다. 응급실 조회가 실패하면 로딩이 끝나지 않던 문제와, 서버 실패 때 카카오맵 키 오류처럼 보이던 문구를 고쳤습니다.",
        ],
      },
      {
        title: "화면 흐름",
        paragraphs: [
          "홈에서 사진을 올리거나 화상·출혈·의식저하를 고릅니다. 안내 화면에는 119가 남아 있고, 이어서 응급실 지도로 이동합니다. 인식이 늦어도 119와 직접 선택은 막지 않는 것이 팀 원칙입니다.",
        ],
      },
      {
        title: "서버와 데이터",
        paragraphs: [
          "화면은 React입니다. 사진 인식, 가이드, 응급실 조회는 Spring Boot가 받아 Gemini와 공공데이터 API를 호출합니다.",
          "업로드한 사진은 서버에 저장하지 않고, 공공데이터 키와 Gemini 키는 서버 환경변수에만 둡니다. 이 경계는 팀 공통 규칙입니다.",
        ],
      },
      {
        title: "기술 선택",
        paragraphs: [
          "브라우저 위치정보는 보안 컨텍스트가 필요해서 개발 서버를 HTTPS로 전환했습니다. 커밋 메시지에 이 이유가 있습니다.",
          "파일 크기처럼 서버에 닿기 전에 알 수 있는 실패는 화면이 안내하고, 인식 결과와 공공데이터 상태는 서버가 안내합니다. 이 구분은 스프린트 회고에 정리되어 있습니다.",
        ],
      },
      {
        title: "문제 해결",
        paragraphs: [
          "지도 화면은 실패를 하나처럼 다뤄서, 서버가 죽어도 카카오맵 키를 확인하라는 문구가 나왔습니다. 조회 실패를 받는 처리가 없으면 로딩 문구도 남지 않았습니다.",
          "실패 종류를 나누고, 다시 받기가 조용히 실패하지 않도록 오류 문구를 붙였습니다. 스프린트 기록의 F1 수정과 본인 커밋이 같은 내용입니다.",
        ],
      },
      {
        title: "검증",
        paragraphs: [
          "공개 배포는 하지 않았습니다. 저장소에는 프론트와 백엔드 CI 워크플로가 있습니다. 본인이 측정해 남긴 응답 시간 수치는 없습니다.",
        ],
      },
      {
        title: "결과",
        paragraphs: [
          "응급실 지도에서 서버 실패와 지도 키 문제가 같은 문구로 보이지 않게 고쳤습니다.",
          "오프라인에서 새로고침하면 브라우저 오류 화면이 뜹니다. 팀 회고는 이것을 알려진 한계로 남겨 두었습니다.",
        ],
      },
    ],
    screens: [
      {
        src: "/projects/gyeot/gyeot1.png",
        width: 345,
        height: 752,
        alt: "곁 응급 도우미 첫 화면",
        mine: false,
        title: "홈",
        owner: "HomePage.jsx 주석의 담당은 F3입니다. 최민영(F1)은 이 화면 전체를 만들지 않았고, 지도에서 홈으로 돌아가는 버튼 패턴과 위치정보용 HTTPS 개발 서버를 맡았습니다.",
        tech: "React Router의 Link로 화면을 바꾸고, 119는 tel 링크입니다. 버튼은 공용 클래스 .action으로 같은 크기를 맞춥니다. 개발 서버는 브라우저 위치정보 때문에 Vite의 자체 서명 HTTPS로 뜹니다.",
        behavior: "홈에는 119 신고, 사진으로 상황 확인, 증상 직접 선택, 응급실 지도가 같은 크기의 행동으로 있습니다. App.jsx는 119 배너를 라우트 밖에 그려서, 어떤 페이지가 오류로 죽어도 배너는 남습니다. 페이지가 죽으면 화면을 불러오지 못했다는 안내로 바꾸고 배너는 계속 누를 수 있습니다.",
      },
      {
        src: "/projects/gyeot/gyeot2.png",
        width: 345,
        height: 751,
        alt: "곁 119 신고 안내 화면",
        mine: false,
        title: "119 안내",
        owner: "119 배너 담당 주석은 F3입니다. 신고 절차 문장은 가이드 콘텐츠 쪽이고, 최민영의 담당 파일로 적혀 있지 않습니다.",
        tech: "위쪽 빨간 줄은 모든 화면에 고정된 119 배너입니다. 본문은 화면 이동이 아니라, 신고할 때 말할 순서를 보여 주는 콘텐츠입니다.",
        behavior: "사용자는 환자 유무, 위치, 증상, 나이, 연락처, 응급처치 순서를 읽고 전화 앱의 119로 넘어갑니다. 배너는 스크롤해도 따라오고, 인식이나 지도가 실패해도 이 경로는 막지 않습니다. 팀 규칙 N-01이 이 배너를 항상 남기라고 적고 있습니다.",
      },
      {
        src: "/projects/gyeot/gyeot3.png",
        width: 347,
        height: 751,
        alt: "곁 사진으로 상황 확인 화면",
        mine: true,
        title: "사진 업로드",
        owner: "ResultPage 주석은 업로드와 API 연동을 F1, 확인 화면을 F3로 나눕니다. PhotoUploader.jsx 주석은 업로드 화면 담당을 F2로 적습니다. 최민영은 F1이라 인식 요청 연동이 본인 범위입니다.",
        tech: "파일 입력으로 사진을 고르고, api/recognitions.js가 FormData로 POST /api/v1/recognitions를 보냅니다. 10MB 제한은 서버 설정과 같은 값입니다. 확신도 숫자 기준은 프론트에 없고, BFF가 내려준 lowConfidence를 따릅니다.",
        behavior: "처리 고지에 동의한 뒤에만 사진을 고를 수 있습니다. 10MB를 넘으면 서버로 보내지 않고 화면에서 너무 큰 사진이라고 알립니다. 인식 중에도 증상 직접 선택 버튼은 같은 크기로 남아 있습니다. 요청이 실패하면 메시지와 다시 시도, 직접 선택을 함께 보여 줍니다. lowConfidence가 true면 확인 화면을 그리지 않고 /guide로 바꿔 치며, 낮은 확신이라는 state를 넘깁니다.",
      },
      {
        src: "/projects/gyeot/gyeot4.png",
        width: 347,
        height: 755,
        alt: "곁 증상 직접 선택 화면",
        mine: false,
        title: "증상 직접 선택",
        owner: "CategoryPickerPage.jsx에는 담당 주석이 없습니다. 가이드를 받아 오는 guides.js 주석은 담당을 F2로 적습니다. 최민영의 화면으로 단정하지 않고, 인식이 낮을 때 이 화면으로 보내는 연결만 ResultPage에 있습니다.",
        tech: "React가 api/guides.js의 fetchGuides로 BFF 가이드 목록을 받습니다. 목록 데이터는 서버가 주고, 화면은 그 결과를 버튼으로 그립니다.",
        behavior: "들어오면 로딩을 켜고 가이드 목록을 요청합니다. 성공하면 증상 버튼을 보여주고, 실패하면 오류 상태를 남깁니다. 사진 화면에서 확신도가 낮아 넘어온 경우에는 location.state의 lowConfidence로 그 사실을 함께 안내합니다. 인식이 늦어도 이 선택과 119는 막지 않습니다.",
      },
      {
        src: "/projects/gyeot/gyeot5.png",
        width: 327,
        height: 661,
        alt: "곁 주변 응급실 지도 화면",
        mine: true,
        title: "응급실 지도",
        owner: "HospitalMapPage.jsx 주석의 담당은 F1, 최민영입니다. 주소 검색, 기준 시각, 홈으로, 다시받기와 실패 문구 분리가 이 파일과 F1 커밋에 있습니다.",
        tech: "지도와 마커, 주소 검색은 카카오맵 JavaScript SDK를 프론트에서 직접 부릅니다. 키는 도메인 제한이 있는 VITE_KAKAO_MAP_KEY만 프론트에 둡니다. 응급실 목록과 병상, 기준 시각은 api/hospitals.js가 BFF의 /api/v1/emergency-rooms를 호출해 받습니다.",
        behavior: "화면이 열리면 카카오맵 로드와 현재 위치를 같이 기다립니다. 위치 권한이 없거나 시간이 넘으면 서울시청 좌표로 지도를 열고, 기본 위치를 표시했다는 문구를 보여 줍니다. 중심의 빨간 점 주변에 병원 마커를 찍고, 마커를 누르면 이름과 여유 병상, 기준 시각이 열립니다. 주소 검색은 Geocoder로 좌표를 찾아 같은 그리기 함수를 다시 씁니다. 다시받기는 마지막 좌표로 목록만 다시 요청합니다. 지도 스크립트가 실패하면 키와 도메인 등록을 확인하고, 병원 조회가 실패하면 그것과 다른 문구를 보여 줍니다. 기준 시각이 6분이 지나면 받은 지 몇 분 됐는지를 같이 표시합니다.",
      },
    ],
    beats: [
      {
        label: "01 경계",
        title: "지도는 브라우저, 병상은 서버",
        body: "카카오맵 SDK는 프론트가 직접 부르고, 응급실 목록은 BFF만 공공데이터를 조회합니다. 공공데이터 키와 Gemini 키는 서버 환경변수에만 있고, 업로드한 사진은 저장하지 않습니다.",
      },
      {
        label: "02 실패",
        title: "지도 키 오류와 병원 조회 실패를 나눴습니다",
        body: "한 상태로 묶여 있을 때는 서버가 죽어도 카카오맵 키를 확인하라는 문구가 나왔고, 조회 실패를 받지 않으면 로딩이 끝나지 않았습니다. 상태를 kakao-error와 hospitals-error로 나누고 다시받기에 오류 문구를 붙였습니다.",
      },
      {
        label: "03 기록",
        title: "가이드 CSS가 지도 마커로 샜습니다",
        body: "가이드 화면의 전역 img 규칙이 카카오 마커를 검은 네모로 만들었습니다. 트러블슈팅 문서 작성자는 최민영(F1)이고, 고칠 파일은 F2 담당이라 이슈로 넘겼습니다.",
      },
      {
        label: "04 한계",
        title: "오프라인 새로고침",
        body: "오프라인에서 새로고침하면 브라우저 오류 화면이 뜹니다. SP5 회고는 이것을 알려진 한계로 남겨 두었습니다. 공개 배포는 하지 않았습니다.",
      },
    ],
  },
  {
    index: "03",
    slug: "vibe-coding-project",
    name: "AI 캐릭터 게임",
    href: "/projects/vibe-coding-project",
    period: "2026.05 – 2026.06",
    team: "1인 · 7주",
    role: "클라이언트, API, 저장",
    summary:
      "외형과 무기, 컨셉을 입력하면 AI가 캐릭터를 만들고 그 캐릭터로 바로 플레이합니다.",
    tags: ["Unity", "Node.js", "Firebase", "Groq"],
    github: "https://github.com/alstjdalsdud12/vibe-coding-project",
    links: [
      {
        label: "발표 자료",
        href: "https://alstjdalsdud12.github.io/vibe-coding-project/",
      },
    ],
    serviceNote:
      "게임은 Unity 에디터와 로컬 API로 실행합니다. 공개된 것은 발표 자료입니다.",
    sections: [
      {
        title: "개요",
        paragraphs: [
          "유저가 외형, 무기, 컨셉, 세계관을 입력하면 AI가 이름과 스탯, 스킬, 배경을 만들고, 그 캐릭터로 마을과 던전을 플레이하는 2D 게임입니다. 기획서의 개발자는 1인입니다.",
        ],
      },
      {
        title: "문제",
        paragraphs: [
          "기존 방식은 만들어 둔 캐릭터 중에서 고릅니다. 이 프로젝트는 입력한 설정으로 그 판의 캐릭터를 만들고 바로 플레이하게 합니다.",
        ],
      },
      {
        title: "맡은 일",
        paragraphs: [
          "기획, Unity 클라이언트, Node.js API, Firestore 저장, 발표 자료를 한 저장소에서 다뤘습니다.",
          "확인된 게임 커밋에는 마을 씬과 캐릭터 미리보기 비율 수정이 있습니다. 후반 커밋은 발표 슬라이드와 README 정리입니다.",
        ],
      },
      {
        title: "화면 흐름",
        paragraphs: [
          "타이틀, 캐릭터 목록, 캐릭터 생성, 마을, 던전 순서로 씬이 넘어갑니다. 마을에서는 상점, 미션, 출석, 가방을 다루고 던전에서는 공격과 스킬, 아이템, 도망이 있습니다. 전투에서 죽으면 Firestore의 캐릭터를 지웁니다.",
        ],
      },
      {
        title: "서버와 데이터",
        paragraphs: [
          "Unity가 REST로 Node.js를 호출합니다. 캐릭터 생성과 소설 생성은 Groq의 Llama 3.3 70B를 쓰고, 캐릭터와 상태는 Firestore에 저장합니다.",
          "README에 있는 API는 목록 조회, 생성, 상태 수정, 삭제, 소설 생성입니다.",
        ],
      },
      {
        title: "기술 선택",
        paragraphs: [
          "씬을 나누고 Android와 iOS 빌드를 같이 보기 위해 Unity를 골랐습니다. AI 호출과 저장은 게임 클라이언트 밖에 두었습니다. 기획서와 README의 선정 이유입니다.",
        ],
      },
      {
        title: "검증",
        paragraphs: [
          "실행 안내는 Unity 2022.3에서 프로젝트를 열고, 백엔드는 로컬 3000번 포트입니다. 발표 자료는 GitHub Pages에 있습니다.",
          "후반 슬라이드 수정에서 APK 배포 설명은 빼고 에디터 실행으로 정리했습니다. 생성 시간이 30초 안이라는 문장은 기획서의 목표이고, 측정 기록은 아닙니다.",
        ],
      },
      {
        title: "결과",
        paragraphs: [
          "캐릭터 입력부터 마을, 던전, 소설 생성까지 한 저장소에 연결되어 있습니다. 계정과 멀티플레이는 범위 밖입니다.",
        ],
      },
    ],
    screens: [
      {
        src: "/projects/vibe/vibe1.png",
        width: 441,
        height: 796,
        alt: "AI 캐릭터 게임 타이틀 화면",
        mine: true,
        title: "타이틀",
        owner: "게임을 처음 열었을 때 나오는 시작 화면입니다. 제목은 나만의 스토리이고, 아래에 AI가 만드는 나만의 RPG와 탭하여 시작이 있습니다.",
        tech: "Unity 2022.3에서 UI를 코드로 만듭니다. 씬 순서는 README에 TitleScene, MainMenuScene, CharacterCreationScene, VillageScene, GameScene으로 적혀 있습니다.",
        behavior: "타이틀은 시작 문구를 깜빡이고, 화면을 누르면 MainMenuScene으로 넘어갑니다. 이 씬에서는 서버를 부르지 않습니다. 캐릭터 데이터는 다음 화면에서 Node API를 통해 Firestore를 읽습니다.",
      },
      {
        src: "/projects/vibe/vibe2.png",
        width: 440,
        height: 787,
        alt: "AI 캐릭터 게임 캐릭터 선택 화면",
        mine: true,
        title: "캐릭터 선택",
        owner: "저장해 둔 캐릭터를 고르는 화면입니다. 카드에는 초상, 번호, 이름, 무기, 한 줄 소개가 있고, 아래에서 새 캐릭터를 만들거나 타이틀로 돌아갑니다.",
        tech: "Unity의 UnityWebRequest를 감싼 ApiClient가 GET /api/characters와 DELETE /api/characters/:id를 호출합니다. 카드 초상은 RawImage와 AspectRatioFitter로 비율을 맞춥니다.",
        behavior: "씬이 시작되면 불러오는 중을 보여 주고 저장된 캐릭터를 전부 가져옵니다. 카드에는 번호, 미리보기, 삭제 버튼이 있고, 새 캐릭터 만들기는 CharacterCreationScene으로 갑니다. 생성 화면은 이름, 외형, 무기, 컨셉, 세계관을 POST /api/characters로 보냅니다. 서버는 Groq의 llama-3.3-70b-versatile에 JSON으로 답하게 한 뒤, 모델이 지은 이름을 사용자가 입력한 이름으로 바꿔 스토리에 반영하고 Firestore에 저장합니다. 스키마가 비면 한 번 더 호출합니다. 키가 없으면 mock 응답으로 바뀝니다.",
      },
      {
        src: "/projects/vibe/vibe3.png",
        width: 440,
        height: 786,
        alt: "AI 캐릭터 게임 마을 화면",
        mine: true,
        title: "마을",
        owner: "고른 캐릭터가 머무는 마을 화면입니다. 위에는 레벨, 체력, 공격력, 골드, 마나가 있고, 가방, 이벤트, 미션, 우편, 정보, 상점으로 마을 기능을 엽니다. 던전 입장으로 전투에 들어갑니다.",
        tech: "Unity UI를 코드로 배치합니다. 골드, 가방, 퀘스트, 출석, 원정은 PATCH /api/characters/:id/state로 Firestore에 저장합니다. 소설은 모험 기록이 있을 때 POST /api/characters/:id/novel을 호출합니다.",
        behavior: "마을에 들어오면 저장된 골드와 오늘 날짜의 출석을 복원합니다. 가방, 미션, 상점, 정보 버튼을 누르면 팝업이 열리고, 물건을 사거나 미션을 받으면 그 문장을 스토리 로그에 남긴 뒤 SaveState를 호출합니다. 던전 입장은 상태를 저장한 다음 GameScene으로 넘어갑니다. 기록이 없으면 소설 API는 NO_LOG로 거절합니다.",
      },
      {
        src: "/projects/vibe/vibe4.png",
        width: 442,
        height: 786,
        alt: "AI 캐릭터 게임 전투 화면",
        mine: true,
        title: "던전",
        owner: "던전 안에서 몬스터를 만나는 화면입니다. 위에는 캐릭터 이름과 체력, 마나, 레벨이 있고, 왼쪽 작은 지도로 지금 위치를 보여 줍니다.",
        tech: "전투 중 수치는 GameState에 두고, 마을과 던전이 같은 HP와 경험치를 봅니다. 스킬 목록은 생성 때 받은 uniqueSkill과 레벨별 스킬입니다. 사망 시 ApiClient가 DELETE /api/characters/:id를 호출합니다.",
        behavior: "던전에 들어가면 저장된 경험치로 레벨을 다시 계산하고, 현재 레벨까지 배운 스킬을 채웁니다. 화면에는 공격, 스킬, 아이템이 있고, 스킬 패널은 learnedSkills를 버튼으로 펼칩니다. 포션은 HP 또는 MP를 회복합니다. 체력이 0이 되면 사망 로그를 남기고 캐릭터를 삭제한 뒤, 캐릭터가 삭제되었다는 결과 문구를 보여 줍니다.",
      },
      {
        src: "/projects/vibe/vibe5.png",
        width: 445,
        height: 785,
        alt: "AI 캐릭터 게임 캐릭터 상태 화면",
        mine: true,
        title: "캐릭터 상태",
        owner: "마을에서 정보를 열었을 때 나오는 캐릭터 창입니다. 이름과 레벨, 체력, 공격력, 방어력, 마나, 경험치, 보유 스킬, 모험 기록을 한 화면에 보여 줍니다.",
        tech: "HP, ATK, DEF, MP는 Groq가 만든 JSON을 Firestore에 넣은 값입니다. 경험치 바는 GameState의 현재 경험치와 다음 레벨에 필요한 누적 경험치로 비율을 계산합니다. 팝업은 열 때마다 다시 만들어 레벨과 스킬을 최신으로 맞춥니다.",
        behavior: "정보 버튼을 누르면 이름과 레벨을 제목으로 하고, 네 능력치를 두 줄로 보여 줍니다. 그 아래 경험치 바는 이번 레벨에서 다음 레벨까지 채운 비율입니다. 상점에서 공격력이 오르거나 레벨이 바뀌면 문구를 다시 그리고 SaveState로 서버에 반영합니다.",
      },
    ],
    beats: [
      {
        label: "01 경계",
        title: "Unity는 화면, Node는 생성과 저장",
        body: "클라이언트는 ApiClient로만 서버를 부릅니다. Express의 /api/characters가 생성, 목록, 상태 수정, 삭제, 소설을 받고, Firestore에 캐릭터 문서를 남깁니다.",
      },
      {
        label: "02 모델",
        title: "이름만 사용자가 정하고 나머지는 JSON으로 받습니다",
        body: "생성 요청은 외형, 무기, 컨셉, 세계관을 llama-3.3-70b-versatile에 보냅니다. 응답이 JSON 스키마를 지키지 않으면 한 번 더 호출하고, 스토리 안의 모델 이름은 사용자가 입력한 이름으로 바꿉니다.",
      },
      {
        label: "03 기록",
        title: "플레이 문장이 소설의 입력이 됩니다",
        body: "상점 구매와 전투 사망은 storyLog에 날짜와 문장으로 쌓입니다. 기록이 없으면 소설 API는 400 NO_LOG를 돌려주고, 있으면 그 로그와 캐릭터 설정으로 소설을 만듭니다.",
      },
      {
        label: "04 실행",
        title: "에디터와 발표 자료",
        body: "게임은 Unity 2022.3과 로컬 API로 실행합니다. 공개된 것은 발표 자료입니다. 후반 슬라이드에서 APK 배포 설명은 빼고 에디터 실행으로 고쳤습니다.",
      },
    ],
  },
];

export const stackGroups: { title: string; items: string[] }[] = [
  {
    title: "화면",
    items: ["React, Vite — 가면가, 곁", "Unity — AI 캐릭터 게임"],
  },
  {
    title: "서버",
    items: [
      "Spring Boot — 가면가의 즐겨찾기·일정 API, 곁의 BFF",
      "Node.js, Express — 캐릭터 생성 API",
    ],
  },
  {
    title: "데이터",
    items: ["MySQL — 가면가", "Firebase Firestore — AI 캐릭터 게임"],
  },
  {
    title: "외부 API",
    items: [
      "카카오맵, TourAPI, Gemini — 가면가",
      "공공데이터, Gemini, 카카오맵 — 곁",
      "Groq Llama 3.3 — AI 캐릭터 게임",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectHref(href: string) {
  return process.env.FIGMA && process.env.NODE_ENV === "development"
    ? `${href}?preview=case-v2`
    : href;
}

export function getProjectTone(slug: string): "blue" | "red" | "lime" {
  if (slug === "gmg") return "blue";
  if (slug === "gyeot") return "red";
  return "lime";
}
