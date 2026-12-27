// src/lib/i18n.js — 14-Language Internationalization (i18n) Engine & Dynamic Job Localizer for MyJob
// Supports: ko, en, hi, vi, fr, pt, es, id, ru, de, it, ja, zh, ms
// Domain: job.tellmyname.app

import { MASTER_JOBS } from './master_dataset.js';

export const SUPPORTED_LANGUAGES = [
  {
    code: 'ko',
    label: '한국어',
    native: '한국어',
    flag: '🇰🇷',
    locale: 'ko-KR',
    sampleNames: ['김서윤', '이민준', '홍길동', '박대기', '선우용녀']
  },
  {
    code: 'en',
    label: 'English',
    native: 'English',
    flag: '🇺🇸',
    locale: 'en-US',
    sampleNames: ['Steve', 'Emma', 'Liam', 'Olivia', 'Noah']
  },
  {
    code: 'hi',
    label: 'Hindi',
    native: 'हिन्दी',
    flag: '🇮🇳',
    locale: 'hi-IN',
    sampleNames: ['Aarav', 'Diya', 'Vihaan', 'Ananya', 'Rohan']
  },
  {
    code: 'vi',
    label: 'Vietnamese',
    native: 'Tiếng Việt',
    flag: '🇻🇳',
    locale: 'vi-VN',
    sampleNames: ['Minh', 'Linh', 'Anh', 'Hùng', 'Trang']
  },
  {
    code: 'fr',
    label: 'French',
    native: 'Français',
    flag: '🇫🇷',
    locale: 'fr-FR',
    sampleNames: ['Lucas', 'Emma', 'Gabriel', 'Chloé', 'Jules']
  },
  {
    code: 'pt',
    label: 'Portuguese',
    native: 'Português',
    flag: '🇧🇷',
    locale: 'pt-BR',
    sampleNames: ['Miguel', 'Helena', 'Arthur', 'Alice', 'Gael']
  },
  {
    code: 'es',
    label: 'Spanish',
    native: 'Español',
    flag: '🇪🇸',
    locale: 'es-ES',
    sampleNames: ['Mateo', 'Sofía', 'Santiago', 'Valentina', 'Leo']
  },
  {
    code: 'id',
    label: 'Indonesian',
    native: 'Bahasa Indonesia',
    flag: '🇮🇩',
    locale: 'id-ID',
    sampleNames: ['Budi', 'Siti', 'Rizky', 'Putri', 'Agus']
  },
  {
    code: 'ru',
    label: 'Russian',
    native: 'Русский',
    flag: '🇷🇺',
    locale: 'ru-RU',
    sampleNames: ['Александр', 'София', 'Максим', 'Анна', 'Михаил']
  },
  {
    code: 'de',
    label: 'German',
    native: 'Deutsch',
    flag: '🇩🇪',
    locale: 'de-DE',
    sampleNames: ['Noah', 'Emilia', 'Matteo', 'Mia', 'Leon']
  },
  {
    code: 'it',
    label: 'Italian',
    native: 'Italiano',
    flag: '🇮🇹',
    locale: 'it-IT',
    sampleNames: ['Leonardo', 'Sofia', 'Francesco', 'Aurora', 'Alessandro']
  },
  {
    code: 'ja',
    label: 'Japanese',
    native: '日本語',
    flag: '🇯🇵',
    locale: 'ja-JP',
    sampleNames: ['Haruto', 'Yui', 'Sora', 'Hina', 'Ren']
  },
  {
    code: 'zh',
    label: 'Chinese',
    native: '简体中文',
    flag: '🇨🇳',
    locale: 'zh-CN',
    sampleNames: ['Wei', 'Fang', 'Hao', 'Yuhan', 'Zihan']
  },
  {
    code: 'ms',
    label: 'Malay',
    native: 'Bahasa Melayu',
    flag: '🇲🇾',
    locale: 'ms-MY',
    sampleNames: ['Aisyah', 'Ahmad', 'Nur', 'Muhammad', 'Siti']
  }
];

export const LANGUAGE_MAP = Object.fromEntries(
  SUPPORTED_LANGUAGES.map(l => [l.code, l])
);

export const UI_DICTIONARY = {
  "ko": {
    "familyNav": {
      "job": "나에게 어울리는 직업",
      "myhome": "나에게 어울리는 집",
      "food": "나에게 어울리는 음식",
      "photodiary": "포토다이어리"
    },
    "brandHeader": "나에게 어울리는 직업",
    "brandSub": "이름만 입력해서 찾는 재미로 보는 내 직업 테스트 · 1,001개 직업 매칭",
    "searchPlaceholder": "이름을 입력하세요 (예: 김서윤, 박대기, 홍길동, Steve...)",
    "searchBtn": "내 직업 찾기",
    "sampleLabel": "추천 이름:",
    "ownerTitle": "{name}님에게 어울리는 직업은",
    "certificateTitle": "나에게 어울리는 직업",
    "zones": {
      "GOOD": "대박 직업",
      "BAD": "폭망 직업"
    },
    "reality": {
      "REAL": "실제 존재하는 직업·일거리",
      "FICTION": "허구·상상·SF·판타지 직업"
    },
    "categories": {
      "EXTREME_3D_LABOR": "3D 극한 노동·위험 현장 일거리",
      "PAST_EXTINCT_JOB": "고대·중세·근대 역사 속 사라진 직업",
      "ROOM_NEET_SURVIVAL": "골방백수·방구석 생존·기상천외 무직",
      "BIZARRE_PARTTIME": "세계의 황당한 알바·이색 상인",
      "ABSURD_PRO_REAL": "기상천외 실제 프로 직업·극한 취재",
      "FICTION_NOVEL_MOVIE": "영화·소설·애니·판타지 속 직업",
      "TOURISM_EVENT_MERCHANT": "이색 관광거리·축제 이벤트 요원",
      "CRYPTO_HACKER_TYCOON": "천재 해커·어둠의 크립토 괴짜",
      "GLOBAL_VIP_EXECUTIVE": "억만장자·초호화 꿀직업·재벌 특권직",
      "PLANETARY_TERRAFORM": "범지구 프로젝트·인류 구원 사령관",
      "SPACE_GALACTIC_CORP": "공상과학(SF)·우주 개척·외계 교섭직",
      "MULTIVERSE_DEITY_JOB": "초미래·다중우주·시공간 창조 아키텍트",
      "BACKSU_NEETS": "골방백수·방구석 잉여·기괴한 무직",
      "HISTORICAL_EXTREME": "고대·중세·근대 극한 역사 직업",
      "EXTREME_JOURNALISM": "극한 현장·방송·기상천외 취재",
      "WEIRD_BIZ_TRADE": "세계의 황당한 장사·이색 상인",
      "TOURISM_EVENT": "기상천외 관광거리·특별 이벤트 요원",
      "BIZARRE_REAL_JOB": "실제로 존재하는 신기한 이색 직업",
      "FANTASY_MEDIA_JOB": "판타지·영화·애니·소설 속 일자리",
      "HACKER_UNDERGROUND": "천재 해커·어둠의 일거리·크립토 괴짜",
      "TYCOON_LUXURY": "억만장자·초호화 꿀직업·재벌 특권직",
      "EARTH_MEGAPROJECT": "범지구 프로젝트·인류 구원 사령관",
      "SPACE_SCIFI_JOB": "공상과학(SF)·우주 개척·외계 교섭직",
      "MULTIVERSE_GOD": "초미래·다중우주·시공간 창조 아키텍트"
    },
    "specs": {
      "builtYearLabel": "언제 하던 직업인지",
      "estimatedValueLabel": "추산되는 연봉",
      "specialFeatureLabel": "직업의 특별한 역할·할일",
      "aiVerdictLabel": "AI 인사팀장 총평",
      "eraLabel": "언제 하던 직업인지",
      "salaryLabel": "추산되는 연봉",
      "dutyLabel": "직업의 특별한 역할·할일",
      "tierLabel": "티어",
      "levelLabel": "단계"
    },
    "tierTemplate": "Tier {tier}: {name}",
    "storyHeader": "\"{name}님에게 어울리는 직업은\"",
    "storyPhotoHint": "원하는 테마를 골라 이미지를 저장하거나 공유해보세요",
    "storySpecTitle": "직업 명세서",
    "saveStoryBtn": "이미지로 저장 · 공유하기",
    "shareMobileBtn": "모바일로 공유하기",
    "copyUrlBtn": "결과 링크 복사",
    "copiedToast": "링크가 클립보드에 복사되었습니다!",
    "prevHouseBtn": "◀ 이전 단계 직업 보기",
    "nextHouseBtn": "다음 단계 직업 보기 ▶",
    "randomHouseBtn": "🎲 랜덤 직업 보기",
    "scrollPreviewTitle": "단계별 직업 목록 (클릭하여 사진 열람)",
    "imageLockedBadge": "🔒 페이지에 들어가면 직업 사진이 공개됩니다",
    "enterHouseBtn": "이 직업 들어가서 사진 보기 👉",
    "linkedNameBadge": "👤 대표 취업자: {name}",
    "seoTitleWithName": "{name}님에게 어울리는 직업은? {title} | MyJob AI 인사발령",
    "seoDescWithName": "{name}님의 이름으로 찾은 평생 직업: {title} ({zoneLabel}, {realityLabel}).",
    "seoImageKeywords": "{name} 직업 추천, {title}, MyJob",
    "seoImgAltWithName": "{name}님에게 어울리는 직업: {title} ({categoryLabel}) - {name} job image",
    "openShareModalBtn": "이미지로 저장 · 공유하기",
    "shareModal": {
      "themeCert": "인사발령장",
      "themeCyber": "사이버 네온",
      "themeSunset": "노을 그라디언트",
      "instaDirectBtn": "인스타그램 스토리로 바로 보내기 / 공유",
      "tiktokDirectBtn": "틱톡 공유 (9:16 카드 & 링크)",
      "whatsappDirectBtn": "왓츠앱으로 공유하기",
      "savedToast": "📥 9:16 인스타 스토리 이미지가 저장되었습니다!",
      "instaDownloadedToast": "📸 스토리가 다운로드되고 링크가 복사되었습니다!",
      "tiktokDownloadedToast": "🎵 9:16 스토리가 다운로드되고 링크가 복사되었습니다!",
      "whatsappOpenedToast": "🟢 왓츠앱으로 공유 메시지가 전송됩니다!",
      "messengerCopiedToast": "💬 공유 주소가 복사되었습니다! 카카오톡 대화방에 붙여넣어 공유하세요."
    },
    "photoDiaryLink": "포토 다이어리",
    "photoDiaryTitle": "포토 다이어리 바로가기",
    "langSelectLabel": "언어 변경",
    "nameInputAria": "감정받을 이름 입력",
    "randomDiceTitle": "🎲 주사위 굴려 무작위 이름 보기",
    "randomDiceToast": "🎲 랜덤 이름 '{name}' 인사발령 완료!",
    "refreshChipsTitle": "새로운 추천 이름 뽑기",
    "refreshChipsToast": "🔄 추천 검색 이름이 새로고침되었습니다!",
    "enterNameToast": "이름을 입력해주세요!",
    "returnMyHouseText": "내 원래 직업({name} · Lv.{level})으로 돌아가기",
    "returnMyHouseDefault": "내 원래 직업으로 돌아가기",
    "adBadgeTop": "AD · GOOGLE ADSENSE (상단 배너 광고 영역)",
    "adBadgeMain": "AD · GOOGLE ADSENSE (추천 직업 하단 광고 영역)",
    "adBadgeFooter": "AD · GOOGLE ADSENSE (하단 멀티플렉스 광고 영역)",
    "adHintInfeed": "Sponsored ({index}번째 카드 하단 광고)",
    "scrollPreviewSubtitle": "제목을 클릭하면 해당 직업 페이지로 이동하여 사진을 확인할 수 있습니다.",
    "scrollSubtitleHigher": "현재 레벨(Lv.{current})보다 더 높은 단계(Lv.{start}~{max})만 표시 중입니다. '전체 (0~1000)'를 누르면 0레벨부터 볼 수 있습니다.",
    "scrollSubtitleAll": "0단계부터 {max}단계까지 제목을 클릭하면 해당 직업 페이지로 이동하여 사진을 확인할 수 있습니다.",
    "scrollFilterAll": "전체 (0~1000)",
    "scrollFilterBad": "💀 폭망 (Lv.0~499)",
    "scrollFilterGood": "🌟 대박 (Lv.500~1000)",
    "scrollFilterReal": "🏛️ 실존 50%",
    "scrollFilterFiction": "🦄 허구 50%",
    "previewEnterArrow": "사진 보기 ›",
    "dockKeyboardHint": "💡 키보드 좌우 방향키(← / →)로 단계 이동, 스페이스바(Space)로 랜덤 탐색할 수 있습니다.",
    "loadingText": "AI 인사팀장이 다중우주 직업 등기부를 조회하고 있습니다...",
    "loadingWithName": "AI 인사팀장이 [{name}]님의 발령 내역을 조회 중입니다...",
    "tiers": {
      "1": "Tier 01: 태초의 3D 막노동과 오물 처리",
      "2": "Tier 02: 역사 속 사라진 흑역사 직업",
      "3": "Tier 03: 골방 백수와 방구석 생존술",
      "4": "Tier 04: 세계의 기상천외 황당 알바",
      "5": "Tier 05: 극한 현장 방송과 목숨 건 취재",
      "6": "Tier 06: 눈물의 저임금 황당 장사치",
      "7": "Tier 07: 거리의 이색 삐끼와 이벤트 요원",
      "8": "Tier 08: 서브컬처·애니 속 불쌍한 졸개",
      "9": "Tier 09: 턱걸이 생계형 이색 전문가",
      "10": "Tier 10: 폭망 직업 마지노선 턱걸이",
      "11": "Tier 11: 대박 직업 입문 힐링 꿀보직",
      "12": "Tier 12: 천재 해커와 크립토 신흥 부자",
      "13": "Tier 13: 억만장자 개인 전담 특권직",
      "14": "Tier 14: 글로벌 대기업 총수와 거물",
      "15": "Tier 15: 심해·지하 메가프로젝트 사령관",
      "16": "Tier 16: 범지구 기후·인류 구원 프로젝트",
      "17": "Tier 17: 공상과학(SF) 궤도 기지 개척관",
      "18": "Tier 18: 행성간 무역상과 은하계 특사",
      "19": "Tier 19: 다이슨 스피어 우주 건설 총괄",
      "20": "Tier 20: 다중우주 시공간 창조 아키텍트"
    },
    "guide": {
      "sectionTitle": "💼 다중우주 인사발령원 안내서",
      "badBadge": "0 ~ 499단계",
      "badTitle": "💀 극단적 폭망 직업",
      "badDesc": "고대 로마 콜로세움 맹수 우리 맨손 배설물 청소부, 대설특보 눈사람 박대기 기자, 10년차 골방백수 등 상상을 초월하는 극한 노동과 황당 직업들만 모여있습니다.",
      "goodBadge": "500 ~ 1,000단계",
      "goodTitle": "🌟 극단적 대박 직업",
      "goodDesc": "남태평양 무인도 별장 관리인, 비트코인 8조원 화이트해커, 화성 테라포밍 총감독관, 다중우주 창조 아키텍트까지 펼쳐집니다.",
      "ruleBadge": "1단계 단위 교차",
      "ruleTitle": "🏛️ 실제 50% ↔ 🦄 허구 50%",
      "ruleDesc": "<strong>짝수 단계</strong>는 지구상에 실제로 존재하거나 역사적으로 실존했던 기상천외한 일자리, <strong>홀수 단계</strong>는 SF·판타지·영화·소설 속 허구의 직업이 1단계마다 정확히 번갈아 나타납니다."
    },
    "whitepaper": {
      "tag": "FUN OCCUPATION MATCHING GUIDE",
      "mainTitle": "이름만 입력해서 찾는 재미로 보는 나에게 어울리는 직업 (MyJob) 안내",
      "art1Title": "💼 1. 이름만 입력하면 끝! 재미로 보는 나에게 어울리는 직업 찾기",
      "art1P1": "나에게 어울리는 직업(MyJob)은 복잡한 가입이나 설문 없이 이름만 입력하면 나에게 어울리는 직업을 바로 찾을 수 있는 재미로 보는 직업 매칭 테스트입니다. 내 이름은 물론 가족, 친구, 연인, 좋아하는 최애의 이름만 입력해 보세요! 한글 자모 획수와 위치 가중치를 분석하여 0단계부터 1,000단계까지 1,001가지 기상천외한 직업 중 찰떡같이 어울리는 직업을 찾아줍니다.",
      "art1P2": "이름 한 글자나 획수 하나만 달라져도 0단계(폭망 직업)부터 1,000단계(대박 직업)까지 전혀 다른 직업이 배정됩니다. 같은 이름을 입력하면 언제나 똑같은 직업이 나오니, 친구들과 서로의 이름을 검색해 누가 더 웃기고 황당한 일자리나 초고연봉 미래 직업에 당첨되는지 재미로 비교하고 공유해 보세요!",
      "art2Title": "⚡ 2. 평범한 사무직은 없다! 1,001가지 극단적이고 웃긴 일자리",
      "art2P1": "이 테스트에는 흔하고 평범한 회사원이 없습니다. 눈보라 속 눈사람이 된 박대기 기자, 비트코인 8조 원을 탈환한 해커, 골방백수부터 화성 테라포밍 총감독관까지 황당하고 웃긴 1,001개의 독창적인 일자리가 준비되어 있습니다.",
      "art2P2": "또한 짝수 단계(0, 2, 4...)는 역사 속 실제 직업이나 지구상에 실존하는 기이한 일자리를, 홀수 단계(1, 3, 5...)는 SF·판타지 소설 속 상상의 직업을 정확히 1단계 단위로 50:50 번갈아 배치하여 지적 탐구와 유쾌한 웃음을 동시에 선사합니다.",
      "art3Title": "🛡️ 3. 개인정보 저장 없는 안전한 재미용 테스트",
      "art3P1": "나에게 어울리는 직업(MyJob)은 검색창에 입력한 어떠한 이름이나 검색 기록도 서버에 저장하지 않습니다. 모든 결과는 화면에서 즉시 계산되고 사라지므로 누구나 안심하고 재미로 이름을 검색해 볼 수 있습니다.",
      "art3P2": "직업마다 적혀 있는 활동 시대, 추산 연봉, 특별한 역할과 할일, AI 인사팀장 총평은 모두 유쾌한 웃음과 상상력을 위해 꾸며낸 엔터테인먼트 콘텐츠입니다. 결과 카드를 이미지로 저장해 인스타그램 스토리나 카카오톡으로 친구들에게 내 직업을 자랑해 보세요!",
      "art4Title": "🏆 4. 극한 직업 vs 대박 직업 월드컵 가이드",
      "art4P1": "16강부터 256강까지 1,001종의 직업을 토너먼트로 비교해 보세요. 0~499단계 극한 직업 중 그나마 출근할 만한 직업을 고르거나, 500~1,000단계 초고액 연봉 직업 중 의외로 하기 싫은 직업을 뽑을 수 있습니다.",
      "art4P2": "동일 대진표 링크를 공유해 친구와 같은 대진표로 직업 취향을 비교해 보세요."
    },
    "footer": {
      "brand": "나에게 어울리는 직업 (MyJob)",
      "about": "소개 (About)",
      "contact": "문의 (Contact)",
      "privacy": "개인정보처리방침 (Privacy Policy)",
      "terms": "이용약관 (Terms of Service)",
      "consent": "개인정보설정 (Consent)",
      "desc": "본 서비스는 이름만 입력해서 재미로 보는 나에게 어울리는 직업 매칭 테스트 및 나의 직업 고르기 이상형 월드컵입니다."
    },
    "nav": {
      "hub": "✨ TellMyName 허브",
      "homeShort": "내 집",
      "foodShort": "오늘 뭐 먹지?",
      "jobShort": "내 직업",
      "carShort": "내 자동차",
      "photodiary": "포토 다이어리",
      "footerHub": "✨ TellMyName 허브",
      "footerHome": "🏠 나에게 어울리는 집",
      "footerFood": "🍱 오늘 뭐 먹지?",
      "footerJob": "💼 내 직업 찾기",
      "footerCar": "🚗 내 자동차 찾기",
      "footerPhotodiary": "📸 포토 다이어리"
    },
    "inlineStory": {
      "titleHome": "📸 내 집 인스타 공유 이미지 미리보기 ({name}님 예시)",
      "subHome": "위 검색창에 이름만 입력하면 나에게 어울리는 집 인스타 스토리 이미지가 바로 만들어집니다!",
      "titleJob": "📸 내 직업 인스타 공유 이미지 미리보기 ({name}님 예시)",
      "subJob": "위 검색창에 이름만 입력하면 나에게 어울리는 직업 인스타 스토리 이미지가 바로 만들어집니다!",
      "titleCar": "📸 내 자동차 인스타 공유 이미지 미리보기 ({name}님 예시)",
      "subCar": "위 검색창에 이름만 입력하면 나에게 어울리는 자동차 인스타 스토리 이미지가 바로 만들어집니다!",
      "downloadBtn": "📥 이 인스타 이미지 바로 저장",
      "themeSunset": "노을",
      "themeCert": "감정서",
      "themeCyber": "네온"
    }
  },
  "en": {
    "familyNav": {
      "job": "My Job",
      "myhome": "My Home",
      "food": "My Food",
      "photodiary": "Photo Diary"
    },
    "brandHeader": "The Job That Suits You",
    "brandSub": "Fun Name-Based Job Matching Test · 1,001 Career Matching",
    "searchPlaceholder": "Enter a name (e.g. Steve, Emma, Alex, Noah...)",
    "searchBtn": "Find My Job",
    "sampleLabel": "Trending Names:",
    "ownerTitle": "The job that suits {name} is",
    "certificateTitle": "The Job That Suits You",
    "zones": {
      "GOOD": "Dream Job",
      "BAD": "Nightmare Job"
    },
    "reality": {
      "REAL": "Real-World Job",
      "FICTION": "Fictional & Sci-Fi Job"
    },
    "categories": {
      "EXTREME_3D_LABOR": "Extreme 3D Hazard Labor",
      "PAST_EXTINCT_JOB": "Extinct Historical Occupations",
      "ROOM_NEET_SURVIVAL": "Room NEET & Slacker Survival",
      "BIZARRE_PARTTIME": "Bizarre & Odd Part-Time Jobs",
      "ABSURD_PRO_REAL": "Absurd Real Professional Work",
      "FICTION_NOVEL_MOVIE": "Fictional & Sci-Fi Roles",
      "TOURISM_EVENT_MERCHANT": "Tourism, Event & Street Vendor",
      "CRYPTO_HACKER_TYCOON": "Genius Hacker & Crypto Rogue",
      "GLOBAL_VIP_EXECUTIVE": "Billionaire VIP & Executive",
      "PLANETARY_TERRAFORM": "Planetary Terraform Commander",
      "SPACE_GALACTIC_CORP": "Intergalactic Corp Specialist",
      "MULTIVERSE_DEITY_JOB": "Multiverse Timeline Architect",
      "BACKSU_NEETS": "Room NEET & Slacker Survival",
      "HISTORICAL_EXTREME": "Extinct Historical Occupations",
      "EXTREME_JOURNALISM": "Absurd Real Professional Work",
      "WEIRD_BIZ_TRADE": "Bizarre & Odd Part-Time Jobs",
      "TOURISM_EVENT": "Tourism, Event & Street Vendor",
      "BIZARRE_REAL_JOB": "Extreme 3D Hazard Labor",
      "FANTASY_MEDIA_JOB": "Fictional & Sci-Fi Roles",
      "HACKER_UNDERGROUND": "Genius Hacker & Crypto Rogue",
      "TYCOON_LUXURY": "Billionaire VIP & Executive",
      "EARTH_MEGAPROJECT": "Planetary Terraform Commander",
      "SPACE_SCIFI_JOB": "Intergalactic Corp Specialist",
      "MULTIVERSE_GOD": "Multiverse Timeline Architect"
    },
    "specs": {
      "builtYearLabel": "Era / When Active",
      "estimatedValueLabel": "Estimated Salary",
      "specialFeatureLabel": "Special Role & Duty",
      "aiVerdictLabel": "AI HR Director Verdict",
      "eraLabel": "Era / When Active",
      "salaryLabel": "Estimated Salary",
      "dutyLabel": "Special Role & Duty",
      "tierLabel": "Tier",
      "levelLabel": "Level"
    },
    "tierTemplate": "Tier {tier}: {name}",
    "storyHeader": "\"The Job That Suits {name}\"",
    "storyPhotoHint": "Pick a theme to save or share your card",
    "storySpecTitle": "Career Specification",
    "saveStoryBtn": "Save & Share Image",
    "shareMobileBtn": "Share on Mobile",
    "copyUrlBtn": "Copy Result Link",
    "copiedToast": "Link copied to clipboard!",
    "prevHouseBtn": "◀ Previous Job",
    "nextHouseBtn": "Next Job ▶",
    "randomHouseBtn": "🎲 Random Job",
    "scrollPreviewTitle": "Job List by Level (Click to View Photo)",
    "imageLockedBadge": "🔒 Photo unlocks on page visit",
    "enterHouseBtn": "View Job & Photo 👉",
    "linkedNameBadge": "👤 Featured Match: {name}",
    "seoTitleWithName": "The Job That Suits {name}? {title} | MyJob AI HR Appraisal",
    "seoDescWithName": "Lifelong career for {name}: {title} ({zoneLabel}, {realityLabel}).",
    "seoImageKeywords": "{title}, MyJob, TellMyName",
    "seoImgAltWithName": "The job that suits {name}: {title} ({categoryLabel}) - {name} job image",
    "openShareModalBtn": "Save & Share Image",
    "shareModal": {
      "themeCert": "Official Appointment",
      "themeCyber": "Cyber Neon",
      "themeSunset": "Sunset Gradient",
      "instaDirectBtn": "Share to Instagram Story Directly",
      "tiktokDirectBtn": "Share to TikTok (9:16 Card & Link)",
      "whatsappDirectBtn": "Share via WhatsApp",
      "savedToast": "📥 9:16 Instagram Story image saved!",
      "instaDownloadedToast": "📸 Story downloaded and link copied to clipboard!",
      "tiktokDownloadedToast": "🎵 9:16 Story downloaded and link copied to clipboard!",
      "whatsappOpenedToast": "🟢 WhatsApp share message opened!",
      "messengerCopiedToast": "💬 Share URL copied! Paste and share in chat."
    },
    "photoDiaryLink": "Photo Diary",
    "photoDiaryTitle": "Go to Photo Diary",
    "langSelectLabel": "Change Language",
    "nameInputAria": "Enter a name to appraise",
    "randomDiceTitle": "🎲 Roll dice for a random name",
    "randomDiceToast": "🎲 Random name '{name}' assigned!",
    "refreshChipsTitle": "Get new trending names",
    "refreshChipsToast": "🔄 Trending names refreshed!",
    "enterNameToast": "Please enter a name!",
    "returnMyHouseText": "Return to My Job ({name} · Lv.{level})",
    "returnMyHouseDefault": "Return to My Job",
    "adBadgeTop": "AD · GOOGLE ADSENSE",
    "adBadgeMain": "AD · GOOGLE ADSENSE",
    "adBadgeFooter": "AD · GOOGLE ADSENSE",
    "adHintInfeed": "Sponsored (Ad below card #{index})",
    "scrollPreviewSubtitle": "Click any title to view the full appraisal card and illustration.",
    "scrollSubtitleHigher": "Showing levels (Lv.{start}~{max}) higher than current (Lv.{current}). Click 'All (0~1000)' to see from Level 0.",
    "scrollSubtitleAll": "Click any title from Level 0 to Level {max} to view details and photos.",
    "scrollFilterAll": "All (0~1000)",
    "scrollFilterBad": "💀 Nightmare (Lv.0~499)",
    "scrollFilterGood": "🌟 Dream (Lv.500~1000)",
    "scrollFilterReal": "🏛️ Real 50%",
    "scrollFilterFiction": "🦄 Fiction 50%",
    "previewEnterArrow": "View Photo ›",
    "dockKeyboardHint": "💡 Use Left/Right Arrow keys (← / →) to step levels, Spacebar to explore randomly.",
    "loadingText": "AI HR Director is querying the multiverse career registry...",
    "loadingWithName": "AI HR Director is appraising the career registry for [{name}]...",
    "tiers": {
      "1": "Tier 01: Extreme 3D Labor & Waste Handler",
      "2": "Tier 02: Extinct Historical Hardship Jobs",
      "3": "Tier 03: Room NEET & Slacker Survivalist",
      "4": "Tier 04: Bizarre Oddity & Novelty Part-timers",
      "5": "Tier 05: Extreme Hazard Journalism & Media",
      "6": "Tier 06: Absurd Low-Pay Street Peddler",
      "7": "Tier 07: Bizarre Tourism & Mascot Agent",
      "8": "Tier 08: Subculture & Fictional Underdog",
      "9": "Tier 09: Curious Professional Realist",
      "10": "Tier 10: Barely Surviving Threshold",
      "11": "Tier 11: Chill & Healing Dream Careers",
      "12": "Tier 12: Genius Hacker & Crypto Tycoon",
      "13": "Tier 13: Luxury Billionaire Concierge",
      "14": "Tier 14: Global Executive & Media Titan",
      "15": "Tier 15: Deep-Sea & Megastructure Leader",
      "16": "Tier 16: Earth Megaproject Commander",
      "17": "Tier 17: Sci-Fi Orbital Colony Director",
      "18": "Tier 18: Intergalactic Envoy & Trader",
      "19": "Tier 19: Dyson Sphere Cosmic Architect",
      "20": "Tier 20: Multiverse Timeline Creator"
    },
    "guide": {
      "sectionTitle": "💼 Multiverse HR Career Guide",
      "badBadge": "Levels 0 ~ 499",
      "badTitle": "💀 Extreme Nightmare Jobs",
      "badDesc": "Barehanded Colosseum lion cage cleaners, snowstorm frozen reporters, 10-year bedroom hermits, and bizarre survival tasks.",
      "goodBadge": "Levels 500 ~ 1,000",
      "goodTitle": "🌟 Extreme Dream Jobs",
      "goodDesc": "Private tropical island caretakers, 8-billion-dollar crypto whitehats, Mars terraforming directors, and cosmic architects.",
      "ruleBadge": "1-Level Alternating Rule",
      "ruleTitle": "🏛️ Real 50% ↔ 🦄 Fiction 50%",
      "ruleDesc": "<strong>Even levels</strong> feature real-world or historical occupations; <strong>odd levels</strong> feature imaginative sci-fi and fantasy careers, alternating strictly every single level."
    },
    "whitepaper": {
      "tag": "FUN OCCUPATION MATCHING GUIDE",
      "mainTitle": "About The Job That Suits You (MyJob) — Fun Name-Based Career Test",
      "art1Title": "💼 1. Just Enter Your Name! Find Your Ideal Career For Fun",
      "art1P1": "MyJob is a fun, zero-signup name-based career matching test. Just type your name, or friends, family, and celebrities! Using algorithmic stroke and phoneme mapping, it finds your destiny among 1,001 bizarre jobs from Level 0 to Level 1,000.",
      "art1P2": "Changing even one letter or stroke completely changes your destiny from a nightmare job to an ultra-wealthy dream career. Share with friends to see who gets the funniest job!",
      "art2Title": "⚡ 2. No Boring Office Jobs! 1,001 Bizarre Careers",
      "art2P1": "You will find no boring corporate cubicle jobs here. From snowstorm reporters to bitcoin recovery hackers and Mars terraforming leaders, enjoy 1,001 unique, humorous occupations.",
      "art2P2": "Even levels showcase real historical or bizarre existing jobs, while odd levels bring fictional sci-fi and fantasy roles to life, alternating 50:50 every single level.",
      "art3Title": "🛡️ 3. Safe Fun with Zero Personal Data Storage",
      "art3P1": "MyJob stores no search logs or names on any server. Every result is computed instantly in your browser or edge worker and disappears upon leaving.",
      "art3P2": "All eras, salaries, duties, and verdicts are curated entertainment designed to spark laughter and imagination. Save your Instagram story card and share your job!",
      "art4Title": "🏆 4. Extreme Jobs vs. Dream Jobs Tournament Guide",
      "art4P1": "Compare 1,001 jobs in a head-to-head bracket from 16 to 256 contenders. Pick the job you could actually clock into from extreme tiers 0–499, or choose the ultra-high-paying role you'd surprisingly turn down from tiers 500–1,000.",
      "art4P2": "Share the same bracket link to compare career tastes with your friends on an identical lineup."
    },
    "footer": {
      "brand": "The Job That Suits You (MyJob)",
      "about": "About",
      "contact": "Contact",
      "privacy": "Privacy Policy",
      "terms": "Terms of Service",
      "consent": "Consent Settings",
      "desc": "This service is a fun name-based job matching test and career tournament for entertainment purposes."
    },
    "nav": {
      "hub": "✨ TellMyName Hub",
      "homeShort": "My Home",
      "foodShort": "What to Eat?",
      "jobShort": "My Job",
      "carShort": "My Car",
      "photodiary": "Photo Diary",
      "footerHub": "✨ TellMyName Hub",
      "footerHome": "🏠 My Matching Home",
      "footerFood": "🍱 What to Eat Today?",
      "footerJob": "💼 Find My Job",
      "footerCar": "🚗 Find My Car",
      "footerPhotodiary": "📸 Photo Diary"
    },
    "inlineStory": {
      "titleHome": "📸 Instagram Share Image Preview ({name} example)",
      "subHome": "Just type your name in the search box above to generate your matching home Instagram Story image instantly!",
      "titleJob": "📸 Instagram Share Image Preview ({name} example)",
      "subJob": "Just type your name in the search box above to generate your matching job Instagram Story image instantly!",
      "titleCar": "📸 Instagram Share Image Preview ({name} example)",
      "subCar": "Just type your name in the search box above to generate your matching car Instagram Story image instantly!",
      "downloadBtn": "📥 Save This Instagram Image",
      "themeSunset": "Sunset",
      "themeCert": "Certificate",
      "themeCyber": "Neon"
    }
  }
};

// 12 Additional Native Language Configurations
const MULTILANG_DEFINITIONS = {
  hi: {
    familyNav: {
      job: 'मेरी नौकरी',
      myhome: 'मेरा घर',
      food: 'मेरा भोजन',
      photodiary: 'फोटो डायरी'
    },
    brandHeader: 'आपके लिए उपयुक्त नौकरी',
    brandSub: 'नाम से जानें अपनी नियति • 1,001 नौकरियों का मिलान',
    searchPlaceholder: 'नाम दर्ज करें (उदा. Aarav, Diya, Steve...)',
    searchBtn: 'मेरी नौकरी खोजें',
    sampleLabel: 'लोकप्रिय नाम:',
    ownerTitle: '{name} के लिए सबसे उपयुक्त नौकरी है',
    certificateTitle: 'आपके लिए उपयुक्त नौकरी',
    zones: { GOOD: 'शानदार नौकरी', BAD: 'बदहाल नौकरी' },
    reality: { REAL: 'वास्तविक दुनिया की नौकरी', FICTION: 'काल्पनिक व विज्ञान-कथा नौकरी' },
    specs: {
      builtYearLabel: 'सक्रिय काल / युग',
      estimatedValueLabel: 'अनुमानित वेतन',
      specialFeatureLabel: 'विशेष भूमिका व कर्तव्य',
      aiVerdictLabel: 'AI एचआर निदेशक का फैसला',
      eraLabel: 'सक्रिय काल / युग',
      salaryLabel: 'अनुमानित वेतन',
      dutyLabel: 'विशेष भूमिका व कर्तव्य',
      tierLabel: 'टियर',
      levelLabel: 'स्तर'
    },
    storyHeader: '"{name} के लिए उपयुक्त नौकरी"',
    storyPhotoHint: "थीम चुनें और अपनी कार्ड इमेज सेव या शेयर करें",
    storySpecTitle: 'करियर विनिर्देश',
    saveStoryBtn: "इमेज सेव और शेयर करें",
    shareMobileBtn: 'मोबाइल पर साझा करें',
    copyUrlBtn: 'परिणाम लिंक कॉपी करें',
    copiedToast: 'लिंक क्लिपबोर्ड पर कॉपी हो गया!',
    openShareModalBtn: "इमेज सेव और शेयर करें",
    shareModal: {
      themeCert: 'आधिकारिक नियुक्ति',
      themeCyber: 'साइबर नियॉन',
      themeSunset: 'सूर्यास्त ढाल',
      instaDirectBtn: 'सीधे इंस्टाग्राम स्टोरी पर साझा करें',
      tiktokDirectBtn: 'टिकटॉक पर साझा करें (9:16 कार्ड और लिंक)',
      whatsappDirectBtn: 'व्हाट्सएप के जरिए साझा करें',
      savedToast: '📥 9:16 इंस्टाग्राम स्टोरी इमेज सहेजी गई!',
      instaDownloadedToast: '📸 स्टोरी डाउनलोड हुई और लिंक कॉपी हुआ!',
      tiktokDownloadedToast: '🎵 9:16 स्टोरी डाउनलोड हुई और लिंक कॉपी हुआ!',
      whatsappOpenedToast: '🟢 व्हाट्सएप शेयर संदेश खोला गया!',
      messengerCopiedToast: '💬 शेयर लिंक कॉपी हो गया! चैट में पेस्ट करें।'
    }
  },

  vi: {
    familyNav: {
      job: 'Nghề của tôi',
      myhome: 'Nhà của tôi',
      food: 'Món ăn của tôi',
      photodiary: 'Nhật ký ảnh'
    },
    brandHeader: 'Nghề Nghiệp Phù Hợp Với Bạn',
    brandSub: 'Trắc nghiệm nghề nghiệp theo tên vui nhộn · Khớp nối 1.001 công việc',
    searchPlaceholder: 'Nhập tên của bạn (vd: Minh, Linh, Steve...)',
    searchBtn: 'Tìm nghề của tôi',
    sampleLabel: 'Tên phổ biến:',
    ownerTitle: 'Công việc phù hợp với {name} là',
    certificateTitle: 'Nghề Nghiệp Phù Hợp Với Bạn',
    zones: { GOOD: 'Nghề Hoàng Kim', BAD: 'Nghề Thảm Họa' },
    reality: { REAL: 'Nghề Có Thật Ngoài Đời', FICTION: 'Nghề Hư Cấu & Viễn Tưởng' },
    specs: {
      builtYearLabel: 'Thời kỳ / Niên đại hoạt động',
      estimatedValueLabel: 'Mức lương ước tính',
      specialFeatureLabel: 'Vai trò & Nhiệm vụ đặc biệt',
      aiVerdictLabel: 'Đánh giá của Giám đốc Nhân sự AI',
      eraLabel: 'Thời kỳ / Niên đại hoạt động',
      salaryLabel: 'Mức lương ước tính',
      dutyLabel: 'Vai trò & Nhiệm vụ đặc biệt',
      tierLabel: 'Hạng',
      levelLabel: 'Cấp'
    },
    storyHeader: '"Nghề Nghiệp Phù Hợp Với {name}"',
    storyPhotoHint: "Chọn giao diện để lưu hoặc chia sẻ thẻ ảnh",
    storySpecTitle: 'Hồ sơ nghề nghiệp',
    saveStoryBtn: "Lưu & Chia sẻ ảnh",
    shareMobileBtn: 'Chia sẻ qua điện thoại',
    copyUrlBtn: 'Sao chép liên kết kết quả',
    copiedToast: 'Đã sao chép liên kết vào bộ nhớ tạm!',
    openShareModalBtn: "Lưu & Chia sẻ ảnh",
    shareModal: {
      themeCert: 'Quyết định bổ nhiệm',
      themeCyber: 'Cyber Neon',
      themeSunset: 'Hoàng hôn rực rỡ',
      instaDirectBtn: 'Chia sẻ trực tiếp lên Instagram Story',
      tiktokDirectBtn: 'Chia sẻ lên TikTok (Thẻ 9:16 & link)',
      whatsappDirectBtn: 'Chia sẻ qua WhatsApp',
      savedToast: '📥 Đã lưu ảnh Instagram Story 9:16!',
      instaDownloadedToast: '📸 Đã tải ảnh Story và sao chép liên kết!',
      tiktokDownloadedToast: '🎵 Đã tải ảnh 9:16 và sao chép liên kết!',
      whatsappOpenedToast: '🟢 Đang mở chia sẻ WhatsApp!',
      messengerCopiedToast: '💬 Đã sao chép liên kết! Hãy dán vào ứng dụng nhắn tin.'
    }
  },

  fr: {
    familyNav: {
      job: 'Mon Métier',
      myhome: 'Ma Maison',
      food: 'Mon Repas',
      photodiary: 'Journal Photo'
    },
    brandHeader: 'Le Métier Qui Vous Correspond',
    brandSub: 'Test amusant de métier basé sur votre prénom · 1 001 carrières',
    searchPlaceholder: 'Entrez un prénom (ex: Lucas, Emma, Steve...)',
    searchBtn: 'Trouver mon métier',
    sampleLabel: 'Prénoms populaires :',
    ownerTitle: 'Le métier qui correspond à {name} est',
    certificateTitle: 'Le Métier Qui Vous Correspond',
    zones: { GOOD: 'Métier de Rêve', BAD: 'Métier Cauchemar' },
    reality: { REAL: 'Métier du Monde Réel', FICTION: 'Métier Fictif & Sci-Fi' },
    specs: {
      builtYearLabel: 'Époque / Période d’activité',
      estimatedValueLabel: 'Salaire estimé',
      specialFeatureLabel: 'Rôle & Mission spéciale',
      aiVerdictLabel: 'Verdict du Directeur RH IA',
      eraLabel: 'Époque / Période',
      salaryLabel: 'Salaire estimé',
      dutyLabel: 'Rôle & Mission spéciale',
      tierLabel: 'Rang',
      levelLabel: 'Niveau'
    },
    storyHeader: '"Le Métier Qui Correspond à {name}"',
    storyPhotoHint: "Choisissez un thème pour enregistrer ou partager",
    storySpecTitle: 'Spécification de carrière',
    saveStoryBtn: "Enregistrer et partager l’image",
    shareMobileBtn: 'Partager sur mobile',
    copyUrlBtn: 'Copier le lien du résultat',
    copiedToast: 'Lien copié dans le presse-papiers !',
    openShareModalBtn: "Enregistrer et partager l’image",
    shareModal: {
      themeCert: 'Avis officiel de nomination',
      themeCyber: 'Cyber Néon',
      themeSunset: 'Dégradé Crépuscule',
      instaDirectBtn: 'Partager directement sur Instagram Story',
      tiktokDirectBtn: 'Partager sur TikTok (Carte 9:16 & lien)',
      whatsappDirectBtn: 'Partager via WhatsApp',
      savedToast: '📥 Image Instagram Story 9:16 enregistrée !',
      instaDownloadedToast: '📸 Story téléchargée et lien copié !',
      tiktokDownloadedToast: '🎵 Image 9:16 téléchargée et lien copié !',
      whatsappOpenedToast: '🟢 Partage WhatsApp ouvert !',
      messengerCopiedToast: '💬 Lien copié ! Collez-le dans votre messagerie.'
    }
  },

  pt: {
    familyNav: {
      job: 'Minha Profissão',
      myhome: 'Minha Casa',
      food: 'Minha Comida',
      photodiary: 'Diário de Fotos'
    },
    brandHeader: 'A Profissão Ideal Para Você',
    brandSub: 'Teste divertido de profissão baseado no seu nome · 1.001 carreiras',
    searchPlaceholder: 'Digite um nome (ex: Miguel, Helena, Steve...)',
    searchBtn: 'Encontrar Minha Profissão',
    sampleLabel: 'Nomes populares:',
    ownerTitle: 'A profissão ideal para {name} é',
    certificateTitle: 'A Profissão Ideal Para Você',
    zones: { GOOD: 'Profissão dos Sonhos', BAD: 'Profissão Pesadelo' },
    reality: { REAL: 'Profissão Real', FICTION: 'Profissão Fictícia & Sci-Fi' },
    specs: {
      builtYearLabel: 'Época / Período em atividade',
      estimatedValueLabel: 'Salário estimado',
      specialFeatureLabel: 'Função & Dever especial',
      aiVerdictLabel: 'Veredito do Diretor de RH IA',
      eraLabel: 'Época / Período',
      salaryLabel: 'Salário estimado',
      dutyLabel: 'Função & Dever especial',
      tierLabel: 'Nível',
      levelLabel: 'Grau'
    },
    storyHeader: '"A Profissão Ideal Para {name}"',
    storyPhotoHint: "Escolha um tema para salvar ou compartilhar",
    storySpecTitle: 'Ficha da Carreira',
    saveStoryBtn: "Salvar e compartilhar imagem",
    shareMobileBtn: 'Compartilhar no Celular',
    copyUrlBtn: 'Copiar Link do Resultado',
    copiedToast: 'Link copiado para a área de transferência!',
    openShareModalBtn: "Salvar e compartilhar imagem",
    shareModal: {
      themeCert: 'Aviso de Nomeação Oficial',
      themeCyber: 'Cyber Neon',
      themeSunset: 'Pôr do Sol Gradiente',
      instaDirectBtn: 'Compartilhar direto no Instagram Story',
      tiktokDirectBtn: 'Compartilhar no TikTok (Cartão 9:16 e link)',
      whatsappDirectBtn: 'Compartilhar via WhatsApp',
      savedToast: '📥 Imagem 9:16 do Instagram Story salva!',
      instaDownloadedToast: '📸 Story baixado e link copiado!',
      tiktokDownloadedToast: '🎵 Imagem 9:16 baixada e link copiado!',
      whatsappOpenedToast: '🟢 Compartilhamento no WhatsApp aberto!',
      messengerCopiedToast: '💬 Link copiado! Cole no seu aplicativo de mensagens.'
    }
  },

  es: {
    familyNav: {
      job: 'Mi Trabajo',
      myhome: 'Mi Casa',
      food: 'Mi Comida',
      photodiary: 'Diario de Fotos'
    },
    brandHeader: 'El Trabajo Ideal Para Ti',
    brandSub: 'Test divertido de profesión según tu nombre · 1.001 empleos únicos',
    searchPlaceholder: 'Ingresa un nombre (ej: Mateo, Sofía, Steve...)',
    searchBtn: 'Buscar Mi Trabajo',
    sampleLabel: 'Nombres populares:',
    ownerTitle: 'El trabajo ideal para {name} es',
    certificateTitle: 'El Trabajo Ideal Para Ti',
    zones: { GOOD: 'Trabajo Soñado', BAD: 'Trabajo Pesadilla' },
    reality: { REAL: 'Trabajo Real', FICTION: 'Trabajo Ficticio & Sci-Fi' },
    specs: {
      builtYearLabel: 'Época / Período en activo',
      estimatedValueLabel: 'Salario estimado',
      specialFeatureLabel: 'Función & Tarea especial',
      aiVerdictLabel: 'Veredicto del Director de RRHH con IA',
      eraLabel: 'Época / Período',
      salaryLabel: 'Salario estimado',
      dutyLabel: 'Función & Tarea especial',
      tierLabel: 'Rango',
      levelLabel: 'Nivel'
    },
    storyHeader: '"El Trabajo Ideal Para {name}"',
    storyPhotoHint: "Elige un tema para guardar o compartir tu tarjeta",
    storySpecTitle: 'Ficha de la profesión',
    saveStoryBtn: "Guardar y compartir imagen",
    shareMobileBtn: 'Compartir en Móvil',
    copyUrlBtn: 'Copiar Enlace del Resultado',
    copiedToast: '¡Enlace copiado al portapapeles!',
    openShareModalBtn: "Guardar y compartir imagen",
    shareModal: {
      themeCert: 'Nombramiento Oficial',
      themeCyber: 'Cyber Neón',
      themeSunset: 'Atardecer Gradiente',
      instaDirectBtn: 'Compartir directamente en Instagram Story',
      tiktokDirectBtn: 'Compartir en TikTok (Tarjeta 9:16 y link)',
      whatsappDirectBtn: 'Compartir por WhatsApp',
      savedToast: '📥 ¡Imagen 9:16 de Instagram Story guardada!',
      instaDownloadedToast: '📸 ¡Story descargado y enlace copiado!',
      tiktokDownloadedToast: '🎵 ¡Tarjeta 9:16 descargada y enlace copiado!',
      whatsappOpenedToast: '🟢 ¡Mensaje para WhatsApp abierto!',
      messengerCopiedToast: '💬 ¡Enlace copiado! Pégalo en tu aplicación de mensajería.'
    }
  },

  id: {
    familyNav: {
      job: 'Pekerjaan Saya',
      myhome: 'Rumah Saya',
      food: 'Makanan Saya',
      photodiary: 'Buku Harian Foto'
    },
    brandHeader: 'Pekerjaan yang Cocok untuk Anda',
    brandSub: 'Tes kecocokan karier berdasarkan nama · 1.001 pekerjaan unik',
    searchPlaceholder: 'Masukkan nama (contoh: Budi, Siti, Steve...)',
    searchBtn: 'Cari Pekerjaan Saya',
    sampleLabel: 'Nama populer:',
    ownerTitle: 'Pekerjaan yang cocok untuk {name} adalah',
    certificateTitle: 'Pekerjaan yang Cocok untuk Anda',
    zones: { GOOD: 'Pekerjaan Impian', BAD: 'Pekerjaan Mimpi Buruk' },
    reality: { REAL: 'Pekerjaan Nyata', FICTION: 'Pekerjaan Fiksi & Fiksi Ilmiah' },
    specs: {
      builtYearLabel: 'Era / Masa aktif',
      estimatedValueLabel: 'Perkiraan gaji',
      specialFeatureLabel: 'Peran & Tugas khusus',
      aiVerdictLabel: 'Keputusan Direktur HR AI',
      eraLabel: 'Era / Masa aktif',
      salaryLabel: 'Perkiraan gaji',
      dutyLabel: 'Peran & Tugas khusus',
      tierLabel: 'Tingkat',
      levelLabel: 'Level'
    },
    storyHeader: '"Pekerjaan yang Cocok untuk {name}"',
    storyPhotoHint: "Pilih tema untuk menyimpan atau membagikan kartu",
    storySpecTitle: 'Spesifikasi Karier',
    saveStoryBtn: "Simpan & Bagikan Gambar",
    shareMobileBtn: 'Bagikan via Ponsel',
    copyUrlBtn: 'Salin Tautan Hasil',
    copiedToast: 'Tautan disalin ke papan klip!',
    openShareModalBtn: "Simpan & Bagikan Gambar",
    shareModal: {
      themeCert: 'Surat Keputusan Resmi',
      themeCyber: 'Cyber Neon',
      themeSunset: 'Gradien Senja',
      instaDirectBtn: 'Bagikan langsung ke Instagram Story',
      tiktokDirectBtn: 'Bagikan ke TikTok (Kartu 9:16 & tautan)',
      whatsappDirectBtn: 'Bagikan lewat WhatsApp',
      savedToast: '📥 Gambar 9:16 Instagram Story tersimpan!',
      instaDownloadedToast: '📸 Story diunduh dan tautan disalin!',
      tiktokDownloadedToast: '🎵 Gambar 9:16 diunduh dan tautan disalin!',
      whatsappOpenedToast: '🟢 Pesan WhatsApp terbuka!',
      messengerCopiedToast: '💬 Tautan disalin! Tempelkan di obrolan Anda.'
    }
  },

  ru: {
    familyNav: {
      job: 'Моя Профессия',
      myhome: 'Мой Дом',
      food: 'Моя Еда',
      photodiary: 'Фотодневник'
    },
    brandHeader: 'Подходящая Вам Профессия',
    brandSub: 'Шуточный тест подбора профессии по имени · 1 001 вакансия',
    searchPlaceholder: 'Введите имя (напр. Александр, София, Steve...)',
    searchBtn: 'Найти мою профессию',
    sampleLabel: 'Популярные имена:',
    ownerTitle: 'Профессия, которая подходит {name}:',
    certificateTitle: 'Подходящая Вам Профессия',
    zones: { GOOD: 'Работа Мечты', BAD: 'Работа-Кошмар' },
    reality: { REAL: 'Реальная профессия', FICTION: 'Вымышленная и Sci-Fi' },
    specs: {
      builtYearLabel: 'Эпоха / Период активности',
      estimatedValueLabel: 'Примерная зарплата',
      specialFeatureLabel: 'Особая роль и обязанности',
      aiVerdictLabel: 'Вердикт ИИ HR-директора',
      eraLabel: 'Эпоха / Период',
      salaryLabel: 'Примерная зарплата',
      dutyLabel: 'Особая роль и обязанности',
      tierLabel: 'Тир',
      levelLabel: 'Уровень'
    },
    storyHeader: '"Профессия, подходящая {name}"',
    storyPhotoHint: "Выберите тему, чтобы сохранить или поделиться",
    storySpecTitle: 'Характеристики профессии',
    saveStoryBtn: "Сохранить и поделиться",
    shareMobileBtn: 'Поделиться с телефона',
    copyUrlBtn: 'Скопировать ссылку',
    copiedToast: 'Ссылка скопирована в буфер обмена!',
    openShareModalBtn: "Сохранить и поделиться",
    shareModal: {
      themeCert: 'Официальный приказ',
      themeCyber: 'Кибернеон',
      themeSunset: 'Закатный градиент',
      instaDirectBtn: 'Отправить напрямую в Instagram Story',
      tiktokDirectBtn: 'Поделиться в TikTok (формат 9:16 и ссылка)',
      whatsappDirectBtn: 'Поделиться через WhatsApp',
      savedToast: '📥 Изображение 9:16 для Instagram Story сохранено!',
      instaDownloadedToast: '📸 Стори скачана, ссылка скопирована!',
      tiktokDownloadedToast: '🎵 Формат 9:16 скачан, ссылка скопирована!',
      whatsappOpenedToast: '🟢 Диалог WhatsApp открыт!',
      messengerCopiedToast: '💬 Ссылка скопирована! Вставьте ее в мессенджер.'
    }
  },

  de: {
    familyNav: {
      job: 'Mein Beruf',
      myhome: 'Mein Zuhause',
      food: 'Mein Essen',
      photodiary: 'Fototagebuch'
    },
    brandHeader: 'Der Beruf, Der Zu Dir Passt',
    brandSub: 'Unterhaltsamer Namens-Berufstest · 1.001 einzigartige Berufe',
    searchPlaceholder: 'Namen eingeben (z. B. Noah, Emilia, Steve...)',
    searchBtn: 'Meinen Beruf Finden',
    sampleLabel: 'Beliebte Namen:',
    ownerTitle: 'Der Beruf, der zu {name} passt, ist',
    certificateTitle: 'Der Beruf, Der Zu Dir Passt',
    zones: { GOOD: 'Traumberuf', BAD: 'Albtraum-Beruf' },
    reality: { REAL: 'Echter Beruf', FICTION: 'Fiktiver & Sci-Fi-Beruf' },
    specs: {
      builtYearLabel: 'Epoche / Tätigkeitszeitraum',
      estimatedValueLabel: 'Geschätztes Gehalt',
      specialFeatureLabel: 'Besondere Rolle & Aufgabe',
      aiVerdictLabel: 'Urteil des KI-Personalleiters',
      eraLabel: 'Epoche / Zeitraum',
      salaryLabel: 'Geschätztes Gehalt',
      dutyLabel: 'Besondere Rolle & Aufgabe',
      tierLabel: 'Rang',
      levelLabel: 'Stufe'
    },
    storyHeader: '"Der Beruf, der zu {name} passt"',
    storyPhotoHint: "Thema wählen und Karte speichern oder teilen",
    storySpecTitle: 'Berufsspezifikation',
    saveStoryBtn: "Bild speichern & teilen",
    shareMobileBtn: 'Auf dem Smartphone teilen',
    copyUrlBtn: 'Ergebnislink kopieren',
    copiedToast: 'Link in die Zwischenablage kopiert!',
    openShareModalBtn: "Bild speichern & teilen",
    shareModal: {
      themeCert: 'Offizielle Ernennungsurkunde',
      themeCyber: 'Cyber-Neon',
      themeSunset: 'Sonnenuntergangs-Verlauf',
      instaDirectBtn: 'Direkt in Instagram Story teilen',
      tiktokDirectBtn: 'Auf TikTok teilen (9:16-Karte & Link)',
      whatsappDirectBtn: 'Über WhatsApp teilen',
      savedToast: '📥 9:16 Instagram Story-Bild gespeichert!',
      instaDownloadedToast: '📸 Story heruntergeladen und Link kopiert!',
      tiktokDownloadedToast: '🎵 9:16-Bild heruntergeladen und Link kopiert!',
      whatsappOpenedToast: '🟢 WhatsApp-Nachricht geöffnet!',
      messengerCopiedToast: '💬 Link kopiert! In Chat-App einfügen.'
    }
  },

  it: {
    familyNav: {
      job: 'Il Mio Lavoro',
      myhome: 'La Mia Casa',
      food: 'Il Mio Cibo',
      photodiary: 'Diario Fotografico'
    },
    brandHeader: 'Il Lavoro Che Fa Per Te',
    brandSub: 'Divertente test della carriera basato sul tuo nome · 1.001 professioni',
    searchPlaceholder: 'Inserisci un nome (es: Leonardo, Sofia, Steve...)' ,
    searchBtn: 'Trova Il Mio Lavoro',
    sampleLabel: 'Nomi di tendenza:',
    ownerTitle: 'Il lavoro ideale per {name} è',
    certificateTitle: 'Il Lavoro Che Fa Per Te',
    zones: { GOOD: 'Lavoro da Sogno', BAD: 'Lavoro da Incubo' },
    reality: { REAL: 'Lavoro Reale', FICTION: 'Lavoro Fittizio & Sci-Fi' },
    specs: {
      builtYearLabel: 'Epoca / Periodo di attività',
      estimatedValueLabel: 'Stipendio stimato',
      specialFeatureLabel: 'Ruolo & Compito speciale',
      aiVerdictLabel: 'Verdetto del Direttore HR IA',
      eraLabel: 'Epoca / Periodo',
      salaryLabel: 'Stipendio stimato',
      dutyLabel: 'Ruolo & Compito speciale',
      tierLabel: 'Livello',
      levelLabel: 'Grado'
    },
    storyHeader: '"Il Lavoro Che Fa Per {name}"',
    storyPhotoHint: "Scegli un tema per salvare o condividere",
    storySpecTitle: 'Specifiche della carriera',
    saveStoryBtn: "Salva e condividi immagine",
    shareMobileBtn: 'Condividi su cellulare',
    copyUrlBtn: 'Copia Link del Risultato',
    copiedToast: 'Link copiato negli appunti!',
    openShareModalBtn: "Salva e condividi immagine",
    shareModal: {
      themeCert: 'Decreto Ufficiale di Nomina',
      themeCyber: 'Cyber Neon',
      themeSunset: 'Tramonto Gradiente',
      instaDirectBtn: 'Condividi direttamente su Instagram Story',
      tiktokDirectBtn: 'Condividi su TikTok (Scheda 9:16 e link)',
      whatsappDirectBtn: 'Condividi via WhatsApp',
      savedToast: '📥 Immagine 9:16 di Instagram Story salvata!',
      instaDownloadedToast: '📸 Story scaricata e link copiato!',
      tiktokDownloadedToast: '🎵 Immagine 9:16 scaricata e link copiato!',
      whatsappOpenedToast: '🟢 Messaggio WhatsApp aperto!',
      messengerCopiedToast: '💬 Link copiato! Incollalo nella tua app di messaggistica.'
    }
  },

  ja: {
    familyNav: {
      job: '私の職業',
      myhome: '私の家',
      food: '私の料理',
      photodiary: 'フォトダイアリー'
    },
    brandHeader: 'あなたに似合う職業',
    brandSub: '名前を入力するだけ！おもしろ適職診断 · 1,001の職業マッチング',
    searchPlaceholder: '名前を入力してください（例: 翔太, 結衣, Steve...）',
    searchBtn: '私の職業を見つける',
    sampleLabel: '注目の名前:',
    ownerTitle: '{name}さんにぴったりの職業は',
    certificateTitle: 'あなたに似合う職業',
    zones: { GOOD: '大金持ち職業', BAD: '爆死ブラック職業' },
    reality: { REAL: '実在する職業・仕事', FICTION: '架空・空想・SF職業' },
    specs: {
      builtYearLabel: '活動時代・年代',
      estimatedValueLabel: '推定年収',
      specialFeatureLabel: '特別な役割・仕事内容',
      aiVerdictLabel: 'AI人事部長の総評',
      eraLabel: '活動時代・年代',
      salaryLabel: '推定年収',
      dutyLabel: '特別な役割・仕事内容',
      tierLabel: 'ティア',
      levelLabel: 'レベル'
    },
    storyHeader: '"{name}さんに似合う職業は"',
    storyPhotoHint: "テーマを選んで画像を保存・共有しましょう",
    storySpecTitle: '職業明細書',
    saveStoryBtn: "画像を保存・共有",
    shareMobileBtn: 'スマホでシェア',
    copyUrlBtn: '結果リンクをコピー',
    copiedToast: 'リンクがクリップボードにコピーされました！',
    openShareModalBtn: "画像を保存・共有",
    shareModal: {
      themeCert: '公式辞令書',
      themeCyber: 'サイバーネオン',
      themeSunset: '夕暮れグラデーション',
      instaDirectBtn: 'Instagramストーリーに直接シェア',
      tiktokDirectBtn: 'TikTokでシェア（9:16カード＆リンク）',
      whatsappDirectBtn: 'WhatsAppでシェア',
      savedToast: '📥 9:16 Instagramストーリー画像を保存しました！',
      instaDownloadedToast: '📸 ストーリー画像が保存され、リンクがコピーされました！',
      tiktokDownloadedToast: '🎵 9:16画像が保存され、リンクがコピーされました！',
      whatsappOpenedToast: '🟢 WhatsAppを開きました！',
      messengerCopiedToast: '💬 リンクがコピーされました！チャットに貼り付けてシェアしてください。'
    }
  },

  zh: {
    familyNav: {
      job: '我的职业',
      myhome: '我的理想家',
      food: '我的美食',
      photodiary: '照片日记'
    },
    brandHeader: '最适合你的奇葩职业',
    brandSub: '输入名字测你适合什么职业 · 1,001个脑洞大开的神奇职业',
    searchPlaceholder: '请输入姓名（例: 伟, 芳, Steve...）',
    searchBtn: '寻找我的职业',
    sampleLabel: '热门推荐姓名:',
    ownerTitle: '适合{name}的职业是',
    certificateTitle: '最适合你的奇葩职业',
    zones: { GOOD: '神仙梦幻职业', BAD: '血亏地狱职业' },
    reality: { REAL: '现实存在的职业', FICTION: '虚构·科幻·奇幻职业' },
    specs: {
      builtYearLabel: '活跃时代 / 年代',
      estimatedValueLabel: '预估年薪',
      specialFeatureLabel: '专属职责与特殊任务',
      aiVerdictLabel: 'AI人事总监终审评价',
      eraLabel: '活跃时代 / 年代',
      salaryLabel: '预估年薪',
      dutyLabel: '专属职责与特殊任务',
      tierLabel: '梯队',
      levelLabel: '等级'
    },
    storyHeader: '"适合{name}的职业是"',
    storyPhotoHint: "选择主题即可保存或分享图片卡片",
    storySpecTitle: '职业履历明细',
    saveStoryBtn: "保存并分享图片",
    shareMobileBtn: '手机快捷分享',
    copyUrlBtn: '复制结果链接',
    copiedToast: '链接已成功复制到剪贴板！',
    openShareModalBtn: "保存并分享图片",
    shareModal: {
      themeCert: '官方任命状',
      themeCyber: '赛博霓虹',
      themeSunset: '日落渐变',
      instaDirectBtn: '直接分享到Instagram Story',
      tiktokDirectBtn: '分享到TikTok/抖音 (9:16卡片及链接)',
      whatsappDirectBtn: '通过WhatsApp分享',
      savedToast: '📥 9:16快拍图片已成功保存！',
      instaDownloadedToast: '📸 快拍图已保存，链接已复制！',
      tiktokDownloadedToast: '🎵 9:16卡片已保存，链接已复制！',
      whatsappOpenedToast: '🟢 已开启WhatsApp分享！',
      messengerCopiedToast: '💬 链接已复制！快去聊天中粘贴分享吧。'
    }
  },

  ms: {
    familyNav: {
      job: 'Pekerjaan Saya',
      myhome: 'Rumah Saya',
      food: 'Makanan Saya',
      photodiary: 'Diari Foto'
    },
    brandHeader: 'Pekerjaan Yang Sesuai Untuk Anda',
    brandSub: 'Ujian padanan kerjaya nama yang menyeronokkan · 1,001 pekerjaan unik',
    searchPlaceholder: 'Masukkan nama (cth: Aisyah, Ahmad, Steve...)',
    searchBtn: 'Cari Pekerjaan Saya',
    sampleLabel: 'Nama popular:',
    ownerTitle: 'Pekerjaan yang sesuai untuk {name} ialah',
    certificateTitle: 'Pekerjaan Yang Sesuai Untuk Anda',
    zones: { GOOD: 'Pekerjaan Impian', BAD: 'Pekerjaan Mimpi Ngeri' },
    reality: { REAL: 'Pekerjaan Nyata', FICTION: 'Pekerjaan Fiksyen & Sains Fiksyen' },
    specs: {
      builtYearLabel: 'Era / Tempoh aktif',
      estimatedValueLabel: 'Anggaran gaji',
      specialFeatureLabel: 'Peranan & Tugas khas',
      aiVerdictLabel: 'Keputusan Pengarah HR AI',
      eraLabel: 'Era / Tempoh aktif',
      salaryLabel: 'Anggaran gaji',
      dutyLabel: 'Peranan & Tugas khas',
      tierLabel: 'Tahap',
      levelLabel: 'Gred'
    },
    storyHeader: '"Pekerjaan Yang Sesuai Untuk {name}"',
    storyPhotoHint: "Pilih tema untuk simpan atau kongsi kad imej",
    storySpecTitle: 'Spesifikasi Kerjaya',
    saveStoryBtn: "Simpan & Kongsi Imej",
    shareMobileBtn: 'Kongsi di Telefon',
    copyUrlBtn: 'Salin Pautan Keputusan',
    copiedToast: 'Pautan disalin ke papan keratan!',
    openShareModalBtn: "Simpan & Kongsi Imej",
    shareModal: {
      themeCert: 'Surat Pelantikan Rasmi',
      themeCyber: 'Cyber Neon',
      themeSunset: 'Kecerunan Senja',
      instaDirectBtn: 'Kongsi terus ke Instagram Story',
      tiktokDirectBtn: 'Kongsi ke TikTok (Kad 9:16 & pautan)',
      whatsappDirectBtn: 'Kongsi melalui WhatsApp',
      savedToast: '📥 Imej 9:16 Instagram Story disimpan!',
      instaDownloadedToast: '📸 Story dimuat turun dan pautan disalin!',
      tiktokDownloadedToast: '🎵 Imej 9:16 dimuat turun dan pautan disalin!',
      whatsappOpenedToast: '🟢 Mesej WhatsApp dibuka!',
      messengerCopiedToast: '💬 Pautan disalin! Tampal dalam sembang anda.'
    }
  }
};

for (const [code, custom] of Object.entries(MULTILANG_DEFINITIONS)) {
  UI_DICTIONARY[code] = {
    ...UI_DICTIONARY.en,
    ...custom,
    familyNav: { ...UI_DICTIONARY.en.familyNav, ...custom.familyNav },
    zones: { ...UI_DICTIONARY.en.zones, ...custom.zones },
    reality: { ...UI_DICTIONARY.en.reality, ...custom.reality },
    specs: { ...UI_DICTIONARY.en.specs, ...custom.specs },
    shareModal: { ...UI_DICTIONARY.en.shareModal, ...custom.shareModal }
  };
}

export const WORLDCUP_I18N = {
  ko: {
    tabSearch: '내 직업 찾기',
    tabWorst: '최악 중 최선 월드컵',
    tabBest: '최선 중 최악 월드컵',
    roundSuffix: '강',
    finalLabel: '결승전',
    semiFinalLabel: '준결승 (4강)',
    totalMatchesPrefix: '총 ',
    totalMatchesSuffix: '경기',
    recommended: ' · 추천',
    selectRoundLabel: '토너먼트 강수 선택',
    startBtnSuffix: '강 랜덤 대진표 시작하기',
    lobbyHint1: '매 판마다 {min}~{max}단계 중 중복 없이 무작위로 뽑힙니다.',
    lobbyHint2: '모바일에서는 위·아래로 스크롤하며 두 직업을 비교한 뒤 선택할 수 있습니다.',
    matchCounter: '{cur} / {total} 경기',
    resetBtn: '🔄 처음으로',
    pickBtn: '👆 이 직업 선택하기',
    realBadge: '🏛️ 실제 직업',
    fictionBadge: '🦄 허구·상상',
    realFullBadge: '🏛️ 실제 존재하는 직업·일거리',
    fictionFullBadge: '🦄 허구·상상·SF·판타지 직업',
    builtYearLabel: '⏰ 언제 하던 직업인지',
    valueLabel: '💰 추산되는 연봉',
    featureLabel: '🛠️ 역할·할일',
    featureFullLabel: '🛠️ 직업의 특별한 역할·할일',
    verdictLabel: '🤖 AI 인사팀장 총평',
    championBadgeSuffix: '강 우승',
    replayBtn: '🔄 같은 모드로 다시 하기',
    replaySameBtn: '🔁 같은 조건(동일 대진표)으로 다시 하기',
    replayNewRandomBtn: '🎲 새로운 랜덤 대진표로 하기',
    restartSameBtn: '🔁 이 대진표 처음부터',
    copyBtn: '📋 우승 결과 복사하기',
    viewDetailBtn: '💼 이 직업 상세 감정서 보기',
    copiedToast: '📋 우승 결과가 클립보드에 복사되었습니다!',
    copyFailToast: '결과 복사에 실패했습니다.',
    shareBracketBtn: '🔗 같은 조건으로 다시 할 수 있는 URL 공유',
    shareBracketToast: '🔗 같은 조건(강수·대진표)으로 다시 할 수 있는 URL이 복사되었습니다!',
    sameConditionBoxTitle: '🔗 같은 조건으로 다시 하기 / 친구에게 같은 대진표 공유',
    sameConditionBoxDesc: '아래 URL로 접속하면 동일한 모드({mode}) · {round}강 · 동일한 후보 대진표(시드 #{seed}) 조건으로 똑같이 다시 플레이할 수 있습니다.',
    copyUrlShortBtn: 'URL 복사',
    worstToBest: {
      badge: 'Lv.0 ~ 499 폭망 직업',
      title: '💀 최악의 직업 중 최선의 직업 월드컵',
      subtitle: '연봉 바닥·극한 노동 폭망 직업 500종 중, 그나마 출근할 만한 최선의 직업을 골라보세요!',
      questionPrompt: '이 최악의 직업들 중 그나마 할 만한 최선의 직업은?',
      championTitle: '🏆 최악의 직업들 중 살아남은 최선의 직업!',
      oppositeLabel: '🌟 최선 중 최악 월드컵 도전'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 대박 직업',
      title: '🌟 최선의 직업 중 최악의 직업 월드컵',
      subtitle: '초고액 연봉·미래 대박 직업 501종 중, 의외로 가장 하기 싫거나 아찔한 최악의 직업을 뽑아보세요!',
      questionPrompt: '이 대박 직업들 중 의외로 제일 하기 싫은 최악의 직업은?',
      championTitle: '💀 대박 직업 중 뽑힌 최악의 직업!',
      oppositeLabel: '💀 최악 중 최선 월드컵 도전'
    }
  },

  en: {
    tabSearch: 'Find My Job',
    tabWorst: 'Best of the Worst',
    tabBest: 'Worst of the Best',
    roundSuffix: ' Teams',
    finalLabel: 'Final',
    semiFinalLabel: 'Semifinal (Top 4)',
    totalMatchesPrefix: '',
    totalMatchesSuffix: ' matches',
    recommended: ' · Best',
    selectRoundLabel: 'Select Tournament Size',
    startBtnSuffix: '-Job Random Bracket',
    lobbyHint1: 'Randomly draws unique occupations from Lv.{min}~{max} every game.',
    lobbyHint2: 'On mobile, scroll up and down to compare both jobs before picking.',
    matchCounter: 'Match {cur} / {total}',
    resetBtn: '🔄 Restart',
    pickBtn: '👆 Choose This Job',
    realBadge: '🏛️ Real Job',
    fictionBadge: '🦄 Fiction',
    realFullBadge: '🏛️ Real-World Occupation',
    fictionFullBadge: '🦄 Fictional & Sci-Fi Job',
    builtYearLabel: '⏰ Era / Active',
    valueLabel: '💰 Est. Salary',
    featureLabel: '🛠️ Special Duty',
    featureFullLabel: '🛠️ Special Role & Duty',
    verdictLabel: '🤖 AI Verdict',
    championBadgeSuffix: ' Champion',
    replayBtn: '🔄 Play Again',
    replaySameBtn: '🔁 Replay Exact Same Bracket',
    replayNewRandomBtn: '🎲 Play New Random Bracket',
    restartSameBtn: '🔁 Restart Same Bracket',
    copyBtn: '📋 Copy Result',
    viewDetailBtn: '💼 View Full Appraisal',
    copiedToast: '📋 Champion result copied to clipboard!',
    copyFailToast: 'Failed to copy result.',
    shareBracketBtn: '🔗 Share URL for Same Conditions',
    shareBracketToast: '🔗 Same-condition replay URL copied to clipboard!',
    sameConditionBoxTitle: '🔗 Replay Same Conditions / Share Exact Bracket URL',
    sameConditionBoxDesc: 'Anyone visiting this URL will play the exact same mode ({mode}), {round}-round size, and identical candidate bracket (Seed #{seed}).',
    copyUrlShortBtn: 'Copy URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Nightmare Jobs',
      title: '💀 Best of the Worst Job World Cup',
      subtitle: 'Out of 500 grueling nightmare jobs, which one is the most bearable to work at?',
      questionPrompt: 'Which worst job would you rather clock in for?',
      championTitle: '🏆 The Best Survivor Among the Worst Jobs!',
      oppositeLabel: '🌟 Try Worst of the Best'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 Dream Jobs',
      title: '🌟 Worst of the Best Job World Cup',
      subtitle: 'Out of 501 ultra-wealthy dream careers, which one is surprisingly the worst or most stressful?',
      questionPrompt: 'Which luxury dream job is actually the worst to perform?',
      championTitle: '💀 The Worst Pick Among Dream Jobs!',
      oppositeLabel: '💀 Try Best of the Worst'
    }
  }
};

const MULTILANG_WORLDCUP_DEFINITIONS = {
  hi: {
    tabSearch: 'मेरी नौकरी खोजें',
    tabWorst: 'बदतरीन में सर्वश्रेष्ठ',
    tabBest: 'सर्वश्रेष्ठ में बदतरीन',
    roundSuffix: ' टीमें',
    finalLabel: 'फाइनल',
    semiFinalLabel: 'सेमीफाइनल (शीर्ष 4)',
    totalMatchesPrefix: 'कुल ',
    totalMatchesSuffix: ' मैच',
    recommended: ' · अनुशंसित',
    selectRoundLabel: 'टूर्नामेंट का आकार चुनें',
    startBtnSuffix: '-नौकरी ब्रैकेट शुरू करें',
    lobbyHint1: 'हर खेल में Lv.{min}~{max} से यादृच्छिक नौकरियां चुनी जाती हैं।',
    lobbyHint2: 'मोबाइल पर दोनों नौकरियों की तुलना करने के लिए ऊपर-नीचे स्क्रॉल करें।',
    matchCounter: 'मैच {cur} / {total}',
    resetBtn: '🔄 पुनः प्रारंभ करें',
    pickBtn: '👆 इस नौकरी को चुनें',
    realBadge: '🏛️ वास्तविक नौकरी',
    fictionBadge: '🦄 काल्पनिक',
    realFullBadge: '🏛️ वास्तविक दुनिया की नौकरी',
    fictionFullBadge: '🦄 काल्पनिक व विज्ञान-कथा नौकरी',
    builtYearLabel: '⏰ सक्रिय काल',
    valueLabel: '💰 अनु. वेतन',
    featureLabel: '🛠️ विशेष कर्तव्य',
    featureFullLabel: '🛠️ विशेष भूमिका व कर्तव्य',
    verdictLabel: '🤖 AI फैसला',
    championBadgeSuffix: ' विजेता',
    replayBtn: '🔄 फिर से खेलें',
    replaySameBtn: '🔁 समान ब्रैकेट दोबारा खेलें',
    replayNewRandomBtn: '🎲 नया यादृच्छिक ब्रैकेट खेलें',
    restartSameBtn: '🔁 यह ब्रैकेट शुरू से खेलें',
    copyBtn: '📋 परिणाम कॉपी करें',
    viewDetailBtn: '💼 पूर्ण मूल्यांकन देखें',
    copiedToast: '📋 विजेता परिणाम क्लिपबोर्ड पर कॉपी हो गया!',
    copyFailToast: 'परिणाम कॉपी करने में विफल।',
    shareBracketBtn: '🔗 समान शर्तों के लिए URL साझा करें',
    shareBracketToast: '🔗 समान शर्तों का लिंक क्लिपबोर्ड पर कॉपी हो गया!',
    sameConditionBoxTitle: '🔗 समान शर्तें दोबारा खेलें / ब्रैकेट साझा करें',
    sameConditionBoxDesc: 'इस लिंक पर जाने वाला कोई भी व्यक्ति समान मोड ({mode}), {round}-दौर आकार और समान ब्रैकेट (सीड #{seed}) खेलेगा।',
    copyUrlShortBtn: 'URL कॉपी करें',
    worstToBest: {
      badge: 'Lv.0 ~ 499 बदहाल नौकरियां',
      title: '💀 बदतरीन में सर्वश्रेष्ठ नौकरी विश्व कप',
      subtitle: '500 सबसे कठिन नौकरियों में से, कौन सी नौकरी करना सबसे आसान है?',
      questionPrompt: 'इन खराब नौकरियों में से आप कौन सी नौकरी चुनेंगे?',
      championTitle: '🏆 बदतरीन नौकरियों में से चुनी गई सर्वश्रेष्ठ नौकरी!',
      oppositeLabel: '🌟 सर्वश्रेष्ठ में बदतरीन खेलें'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 सपनों की नौकरियां',
      title: '🌟 सर्वश्रेष्ठ में बदतरीन नौकरी विश्व कप',
      subtitle: '501 शानदार नौकरियों में से कौन सी नौकरी सबसे तनावपूर्ण या अवांछित है?',
      questionPrompt: 'इन सपनों की नौकरियों में से वास्तव में सबसे खराब कौन सी है?',
      championTitle: '💀 सपनों की नौकरियों में से चुनी गई सबसे खराब नौकरी!',
      oppositeLabel: '💀 बदतरीन में सर्वश्रेष्ठ खेलें'
    }
  },

  vi: {
    tabSearch: 'Tìm nghề của tôi',
    tabWorst: 'Tốt nhất trong tệ nhất',
    tabBest: 'Tệ nhất trong tốt nhất',
    roundSuffix: ' đội',
    finalLabel: 'Chung kết',
    semiFinalLabel: 'Bán kết (Top 4)',
    totalMatchesPrefix: 'Tổng ',
    totalMatchesSuffix: ' trận',
    recommended: ' · Khuyên dùng',
    selectRoundLabel: 'Chọn quy mô giải đấu',
    startBtnSuffix: ' nghề - Bắt đầu nhánh đấu ngẫu nhiên',
    lobbyHint1: 'Mỗi lượt chơi sẽ chọn ngẫu nhiên các nghề từ Cấp {min}~{max} không trùng lặp.',
    lobbyHint2: 'Trên điện thoại, cuộn lên xuống để so sánh cả hai nghề trước khi chọn.',
    matchCounter: 'Trận {cur} / {total}',
    resetBtn: '🔄 Bắt đầu lại',
    pickBtn: '👆 Chọn nghề này',
    realBadge: '🏛️ Nghề có thật',
    fictionBadge: '🦄 Hư cấu',
    realFullBadge: '🏛️ Nghề nghiệp có thật ngoài đời',
    fictionFullBadge: '🦄 Nghề hư cấu & viễn tưởng',
    builtYearLabel: '⏰ Niên đại',
    valueLabel: '💰 Lương ước tính',
    featureLabel: '🛠️ Nhiệm vụ đặc biệt',
    featureFullLabel: '🛠️ Vai trò & Nhiệm vụ đặc biệt',
    verdictLabel: '🤖 Đánh giá AI',
    championBadgeSuffix: ' Quán quân',
    replayBtn: '🔄 Chơi lại chế độ này',
    replaySameBtn: '🔁 Chơi lại đúng nhánh đấu này',
    replayNewRandomBtn: '🎲 Chơi nhánh đấu ngẫu nhiên mới',
    restartSameBtn: '🔁 Chơi lại nhánh này từ đầu',
    copyBtn: '📋 Sao chép kết quả',
    viewDetailBtn: '💼 Xem hồ sơ đánh giá chi tiết',
    copiedToast: '📋 Đã sao chép kết quả quán quân vào bộ nhớ tạm!',
    copyFailToast: 'Không thể sao chép kết quả.',
    shareBracketBtn: '🔗 Chia sẻ liên kết nhánh đấu cùng điều kiện',
    shareBracketToast: '🔗 Đã sao chép liên kết nhánh đấu cùng điều kiện!',
    sameConditionBoxTitle: '🔗 Chơi lại cùng điều kiện / Chia sẻ nhánh đấu',
    sameConditionBoxDesc: 'Bất kỳ ai truy cập liên kết này sẽ chơi cùng chế độ ({mode}), quy mô {round} đội và đúng nhánh ứng viên (Seed #{seed}).',
    copyUrlShortBtn: 'Sao chép URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Nghề Thảm Họa',
      title: '💀 World Cup Chọn Nghề Đỡ Tệ Nhất Trong Các Nghề Khủng Khiếp',
      subtitle: 'Trong 500 nghề thảm họa lương đáy, nghề nào bạn thấy còn chấp nhận được nhất để đi làm?',
      questionPrompt: 'Trong hai nghề tệ hại này, bạn thà đi làm nghề nào hơn?',
      championTitle: '🏆 Nghề đỡ tệ nhất sống sót qua các nghề thảm họa!',
      oppositeLabel: '🌟 Thử World Cup Tệ Nhất Trong Nghề Tốt'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 Nghề Hoàng Kim',
      title: '🌟 World Cup Chọn Nghề Tệ Nhất Trong Các Nghề Hoàng Kim',
      subtitle: 'Trong 501 nghề hoàng kim siêu lương, nghề nào bất ngờ lại gây ngột ngạt hoặc áp lực nhất?',
      questionPrompt: 'Trong hai nghề trong mơ này, nghề nào thực chất tệ hơn?',
      championTitle: '💀 Nghề tệ nhất bị loại trong các nghề hoàng kim!',
      oppositeLabel: '💀 Thử World Cup Đỡ Tệ Nhất'
    }
  },

  fr: {
    tabSearch: 'Trouver mon métier',
    tabWorst: 'Le meilleur du pire',
    tabBest: 'Le pire du meilleur',
    roundSuffix: ' Équipes',
    finalLabel: 'Finale',
    semiFinalLabel: 'Demi-finale (Top 4)',
    totalMatchesPrefix: '',
    totalMatchesSuffix: ' matchs',
    recommended: ' · Recommandé',
    selectRoundLabel: 'Sélectionner la taille du tournoi',
    startBtnSuffix: ' métiers - Lancer le tournoi aléatoire',
    lobbyHint1: 'Tirage aléatoire sans doublon parmi les niveaux {min} à {max}.',
    lobbyHint2: 'Sur mobile, faites défiler pour comparer les deux métiers avant de choisir.',
    matchCounter: 'Match {cur} / {total}',
    resetBtn: '🔄 Recommencer',
    pickBtn: '👆 Choisir ce métier',
    realBadge: '🏛️ Métier réel',
    fictionBadge: '🦄 Fiction',
    realFullBadge: '🏛️ Métier du monde réel',
    fictionFullBadge: '🦄 Métier fictif & science-fiction',
    builtYearLabel: '⏰ Époque',
    valueLabel: '💰 Salaire est.',
    featureLabel: '🛠️ Mission spéciale',
    featureFullLabel: '🛠️ Rôle & Mission spéciale',
    verdictLabel: '🤖 Verdict IA',
    championBadgeSuffix: ' Champion',
    replayBtn: '🔄 Rejouer ce mode',
    replaySameBtn: '🔁 Rejouer avec exactement le même tableau',
    replayNewRandomBtn: '🎲 Nouveau tableau aléatoire',
    restartSameBtn: '🔁 Recommencer ce tableau depuis le début',
    copyBtn: '📋 Copier le résultat',
    viewDetailBtn: '💼 Voir l’expertise complète',
    copiedToast: '📋 Résultat champion copié dans le presse-papiers !',
    copyFailToast: 'Échec de la copie du résultat.',
    shareBracketBtn: '🔗 Partager le lien du tableau identique',
    shareBracketToast: '🔗 Lien du tableau identique copié !',
    sameConditionBoxTitle: '🔗 Rejouer aux mêmes conditions / Partager ce tableau',
    sameConditionBoxDesc: 'Quiconque visite cette URL jouera au même mode ({mode}), avec {round} équipes et le même tableau de candidats (Seed #{seed}).',
    copyUrlShortBtn: 'Copier l’URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Métiers Cauchemar',
      title: '💀 World Cup du Meilleur Métier Parmi les Pires',
      subtitle: 'Parmi 500 métiers atroces sous-payés, lequel supporteriez-vous le mieux ?',
      questionPrompt: 'Pour lequel de ces deux pires métiers préféreriez-vous pointer ?',
      championTitle: '🏆 Le métier le plus tolérable parmi les pires !',
      oppositeLabel: '🌟 Essayer le Pire du Meilleur'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1 000 Métiers de Rêve',
      title: '🌟 World Cup du Pire Métier Parmi les Meilleurs',
      subtitle: 'Parmi 501 carrières dorées richissimes, laquelle est étrangement la plus stressante ou détestable ?',
      questionPrompt: 'Quel métier de rêve est en réalité le plus pénible ?',
      championTitle: '💀 Le pire métier désigné parmi les carrières de rêve !',
      oppositeLabel: '💀 Essayer le Meilleur du Pire'
    }
  },

  pt: {
    tabSearch: 'Encontrar Minha Profissão',
    tabWorst: 'Melhor do Pior',
    tabBest: 'Pior do Melhor',
    roundSuffix: ' Equipes',
    finalLabel: 'Final',
    semiFinalLabel: 'Semifinal (Top 4)',
    totalMatchesPrefix: '',
    totalMatchesSuffix: ' partidas',
    recommended: ' · Recomendado',
    selectRoundLabel: 'Selecione o tamanho do torneio',
    startBtnSuffix: ' empregos - Iniciar chave aleatória',
    lobbyHint1: 'Sorteia empregos únicos entre os níveis {min} e {max} a cada partida.',
    lobbyHint2: 'No celular, deslize para cima e para baixo para comparar as duas profissões.',
    matchCounter: 'Partida {cur} / {total}',
    resetBtn: '🔄 Reiniciar',
    pickBtn: '👆 Escolher esta profissão',
    realBadge: '🏛️ Profissão real',
    fictionBadge: '🦄 Ficção',
    realFullBadge: '🏛️ Profissão do mundo real',
    fictionFullBadge: '🦄 Profissão fictícia e de ficção científica',
    builtYearLabel: '⏰ Época',
    valueLabel: '💰 Salário est.',
    featureLabel: '🛠️ Função especial',
    featureFullLabel: '🛠️ Função & Dever especial',
    verdictLabel: '🤖 Veredito IA',
    championBadgeSuffix: ' Campeão',
    replayBtn: '🔄 Jogar novamente',
    replaySameBtn: '🔁 Jogar novamente com a mesma chave',
    replayNewRandomBtn: '🎲 Nova chave aleatória',
    restartSameBtn: '🔁 Reiniciar esta chave do início',
    copyBtn: '📋 Copiar resultado',
    viewDetailBtn: '💼 Ver avaliação completa',
    copiedToast: '📋 Resultado do campeão copiado!',
    copyFailToast: 'Falha ao copiar o resultado.',
    shareBracketBtn: '🔗 Compartilhar URL da mesma chave',
    shareBracketToast: '🔗 Link da mesma chave copiado para a área de transferência!',
    sameConditionBoxTitle: '🔗 Jogar com as mesmas condições / Compartilhar chave',
    sameConditionBoxDesc: 'Quem acessar esta URL jogará no mesmo modo ({mode}), com {round} equipes e a mesma chave de candidatos (Seed #{seed}).',
    copyUrlShortBtn: 'Copiar URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Profissões Pesadelo',
      title: '💀 Copa do Mundo do Melhor Entre os Piores Empregos',
      subtitle: 'Entre 500 empregos desastrosos de salário mínimo, qual seria o mais suportável?',
      questionPrompt: 'Em qual desses dois piores empregos você preferiria bater ponto?',
      championTitle: '🏆 O melhor sobrevivente entre as piores profissões!',
      oppositeLabel: '🌟 Jogar Pior do Melhor'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1.000 Profissões dos Sonhos',
      title: '🌟 Copa do Mundo do Pior Entre os Melhores Empregos',
      subtitle: 'Entre 501 carreiras luxuosas milionárias, qual é surpreendentemente a mais estressante ou indesejável?',
      questionPrompt: 'Qual profissão dos sonhos é na verdade a mais desgastante?',
      championTitle: '💀 A pior profissão escolhida entre as carreiras dos sonhos!',
      oppositeLabel: '💀 Jogar Melhor do Pior'
    }
  },

  es: {
    tabSearch: 'Buscar Mi Trabajo',
    tabWorst: 'Lo mejor de lo peor',
    tabBest: 'Lo peor de lo mejor',
    roundSuffix: ' Equipos',
    finalLabel: 'Final',
    semiFinalLabel: 'Semifinal (Top 4)',
    totalMatchesPrefix: '',
    totalMatchesSuffix: ' partidos',
    recommended: ' · Recomendado',
    selectRoundLabel: 'Selecciona el tamaño del torneo',
    startBtnSuffix: ' empleos - Iniciar llave aleatoria',
    lobbyHint1: 'Selecciona al azar empleos de Lv.{min}~{max} sin repetición en cada partida.',
    lobbyHint2: 'En móvil, desplázate verticalmente para comparar ambos trabajos antes de elegir.',
    matchCounter: 'Partido {cur} / {total}',
    resetBtn: '🔄 Reiniciar',
    pickBtn: '👆 Elegir este trabajo',
    realBadge: '🏛️ Trabajo real',
    fictionBadge: '🦄 Ficción',
    realFullBadge: '🏛️ Trabajo del mundo real',
    fictionFullBadge: '🦄 Trabajo ficticio y de ciencia ficción',
    builtYearLabel: '⏰ Época',
    valueLabel: '💰 Salario est.',
    featureLabel: '🛠️ Tarea especial',
    featureFullLabel: '🛠️ Función & Tarea especial',
    verdictLabel: '🤖 Veredicto IA',
    championBadgeSuffix: ' Campeón',
    replayBtn: '🔄 Jugar de nuevo',
    replaySameBtn: '🔁 Jugar de nuevo con la misma llave',
    replayNewRandomBtn: '🎲 Nueva llave aleatoria',
    restartSameBtn: '🔁 Reiniciar esta llave desde el principio',
    copyBtn: '📋 Copiar resultado',
    viewDetailBtn: '💼 Ver evaluación completa',
    copiedToast: '📋 ¡Resultado del campeón copiado al portapapeles!',
    copyFailToast: 'No se pudo copiar el resultado.',
    shareBracketBtn: '🔗 Compartir URL de la misma llave',
    shareBracketToast: '🔗 ¡Enlace de la misma llave copiado al portapapeles!',
    sameConditionBoxTitle: '🔗 Jugar con las mismas condiciones / Compartir llave',
    sameConditionBoxDesc: 'Cualquiera que visite este enlace jugará en el mismo modo ({mode}), con {round} equipos y la misma llave de candidatos (Seed #{seed}).',
    copyUrlShortBtn: 'Copiar URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Trabajos Pesadilla',
      title: '💀 Mundial del Mejor Trabajo Entre los Peores',
      subtitle: 'Entre 500 trabajos desastrosos y precarios, ¿en cuál soportarías más trabajar?',
      questionPrompt: '¿En cuál de estos dos pésimos trabajos preferirías fichar?',
      championTitle: '🏆 ¡El trabajo más tolerable entre los peores!',
      oppositeLabel: '🌟 Jugar Lo Peor de lo Mejor'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1.000 Trabajos Soñados',
      title: '🌟 Mundial del Peor Trabajo Entre los Mejores',
      subtitle: 'Entre 501 carreras doradas multimillonarias, ¿cuál es sorprendentemente la más insoportable o estresante?',
      questionPrompt: '¿Qué trabajo soñado resulta ser en realidad el peor?',
      championTitle: '💀 ¡El peor trabajo elegido entre las carreras soñadas!',
      oppositeLabel: '💀 Jugar Lo Mejor de lo Peor'
    }
  },

  id: {
    tabSearch: 'Cari Pekerjaan Saya',
    tabWorst: 'Terbaik dari yang Terburuk',
    tabBest: 'Terburuk dari yang Terbaik',
    roundSuffix: ' Tim',
    finalLabel: 'Final',
    semiFinalLabel: 'Semifinal (4 Besar)',
    totalMatchesPrefix: 'Total ',
    totalMatchesSuffix: ' pertandingan',
    recommended: ' · Disarankan',
    selectRoundLabel: 'Pilih jumlah tim turnamen',
    startBtnSuffix: ' pekerjaan - Mulai bagan acak',
    lobbyHint1: 'Mengundi pekerjaan unik dari Lv.{min}~{max} di setiap permainan.',
    lobbyHint2: 'Di ponsel, gulir ke atas dan bawah untuk membandingkan kedua pekerjaan sebelum memilih.',
    matchCounter: 'Pertandingan {cur} / {total}',
    resetBtn: '🔄 Ulangi',
    pickBtn: '👆 Pilih pekerjaan ini',
    realBadge: '🏛️ Pekerjaan nyata',
    fictionBadge: '🦄 Fiksi',
    realFullBadge: '🏛️ Pekerjaan di dunia nyata',
    fictionFullBadge: '🦄 Pekerjaan fiksi & fiksi ilmiah',
    builtYearLabel: '⏰ Era',
    valueLabel: '💰 Est. Gaji',
    featureLabel: '🛠️ Tugas khusus',
    featureFullLabel: '🛠️ Peran & Tugas khusus',
    verdictLabel: '🤖 Keputusan AI',
    championBadgeSuffix: ' Juara',
    replayBtn: '🔄 Main lagi',
    replaySameBtn: '🔁 Mainkan kembali bagan yang sama persis',
    replayNewRandomBtn: '🎲 Mainkan bagan acak baru',
    restartSameBtn: '🔁 Ulangi bagan ini dari awal',
    copyBtn: '📋 Salin hasil',
    viewDetailBtn: '💼 Lihat ulasan lengkap',
    copiedToast: '📋 Hasil juara disalin ke papan klip!',
    copyFailToast: 'Gagal menyalin hasil.',
    shareBracketBtn: '🔗 Bagikan URL bagan yang sama',
    shareBracketToast: '🔗 Tautan bagan kondisi sama disalin ke papan klip!',
    sameConditionBoxTitle: '🔗 Main kondisi sama / Bagikan bagan turnamen',
    sameConditionBoxDesc: 'Siapa pun yang membuka URL ini akan memainkan mode ({mode}), ukuran {round} tim, dan bagan kandidat yang sama (Seed #{seed}).',
    copyUrlShortBtn: 'Salin URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Pekerjaan Mimpi Buruk',
      title: '💀 Piala Dunia Pekerjaan Terbaik di Antara yang Terburuk',
      subtitle: 'Dari 500 pekerjaan menyedihkan berupah rendah, mana yang paling mending untuk dijalani?',
      questionPrompt: 'Dari dua pekerjaan terburuk ini, mana yang lebih rela Anda jalani?',
      championTitle: '🏆 Pekerjaan paling mending yang bertahan di antara yang terburuk!',
      oppositeLabel: '🌟 Coba Terburuk dari yang Terbaik'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1.000 Pekerjaan Impian',
      title: '🌟 Piala Dunia Pekerjaan Terburuk di Antara yang Terbaik',
      subtitle: 'Dari 501 karier mewah bergaji fantastis, mana yang ternyata paling menyiksa atau tidak disukai?',
      questionPrompt: 'Pekerjaan impian mana yang sebenarnya paling menyiksa?',
      championTitle: '💀 Pekerjaan terburuk yang terpilih di antara karier impian!',
      oppositeLabel: '💀 Coba Terbaik dari yang Terburuk'
    }
  },

  ru: {
    tabSearch: 'Найти мою профессию',
    tabWorst: 'Лучшее из худшего',
    tabBest: 'Худшее из лучшего',
    roundSuffix: ' участников',
    finalLabel: 'Финал',
    semiFinalLabel: 'Полуфинал (Топ-4)',
    totalMatchesPrefix: 'Всего ',
    totalMatchesSuffix: ' матчей',
    recommended: ' · Рекомендуем',
    selectRoundLabel: 'Выберите масштаб турнира',
    startBtnSuffix: ' профессий - Начать случайную сетку',
    lobbyHint1: 'Каждую игру выбираются случайные профессии с Lv.{min}~{max} без повторений.',
    lobbyHint2: 'На телефоне листайте вверх и вниз, чтобы сравнить профессии перед выбором.',
    matchCounter: 'Матч {cur} / {total}',
    resetBtn: '🔄 Заново',
    pickBtn: '👆 Выбрать эту профессию',
    realBadge: '🏛️ Реальная профессия',
    fictionBadge: '🦄 Вымысел',
    realFullBadge: '🏛️ Профессия из реального мира',
    fictionFullBadge: '🦄 Вымышленная и фантастическая профессия',
    builtYearLabel: '⏰ Эпоха',
    valueLabel: '💰 Оценка зарплаты',
    featureLabel: '🛠️ Особая обязанность',
    featureFullLabel: '🛠️ Особая роль и обязанности',
    verdictLabel: '🤖 Вердикт ИИ',
    championBadgeSuffix: ' Чемпион',
    replayBtn: '🔄 Сыграть снова',
    replaySameBtn: '🔁 Повторить с той же сеткой',
    replayNewRandomBtn: '🎲 Новая случайная сетка',
    restartSameBtn: '🔁 Начать эту сетку сначала',
    copyBtn: '📋 Скопировать результат',
    viewDetailBtn: '💼 Подробная экспертиза',
    copiedToast: '📋 Результат чемпиона скопирован!',
    copyFailToast: 'Не удалось скопировать результат.',
    shareBracketBtn: '🔗 Поделиться ссылкой на ту же сетку',
    shareBracketToast: '🔗 Ссылка на сетку скопирована в буфер обмена!',
    sameConditionBoxTitle: '🔗 Сыграть на тех же условиях / Поделиться сеткой',
    sameConditionBoxDesc: 'Любой, кто откроет эту ссылку, сыграет в том же режиме ({mode}), на {round} участников и с той же сеткой (Seed #{seed}).',
    copyUrlShortBtn: 'Копировать URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Работы-Кошмары',
      title: '💀 Чемпионат: Лучшая из Худших Профессий',
      subtitle: 'Из 500 ужасных низкооплачиваемых профессий — на какую вы согласились бы выйти хоть как-то?',
      questionPrompt: 'На какую из двух ужасных работ вы бы скорее вышли?',
      championTitle: '🏆 Лучшая профессия, выжившая среди худших!',
      oppositeLabel: '🌟 Сыграть в Худшее из Лучшего'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1 000 Работы Мечты',
      title: '🌟 Чемпионат: Худшая из Лучших Профессий',
      subtitle: 'Из 501 элитной сверхдоходной профессии — какая на самом деле самая невыносимая или нервная?',
      questionPrompt: 'Какая работа мечты на поверку оказалась самой ужасной?',
      championTitle: '💀 Худшая профессия среди работ мечты!',
      oppositeLabel: '💀 Сыграть в Лучшее из Худшего'
    }
  },

  de: {
    tabSearch: 'Meinen Beruf Finden',
    tabWorst: 'Das Beste vom Schlimmsten',
    tabBest: 'Das Schlimmste vom Besten',
    roundSuffix: ' Teams',
    finalLabel: 'Finale',
    semiFinalLabel: 'Halbfinale (Top 4)',
    totalMatchesPrefix: 'Gesamt ',
    totalMatchesSuffix: ' Spiele',
    recommended: ' · Empfohlen',
    selectRoundLabel: 'Turniergröße wählen',
    startBtnSuffix: ' Berufe - Zufälligen Turnierbaum starten',
    lobbyHint1: 'Zieht in jedem Spiel einzigartige Berufe von Lv.{min}~{max} ohne Wiederholung.',
    lobbyHint2: 'Auf dem Handy nach oben und unten scrollen, um beide Berufe zu vergleichen.',
    matchCounter: 'Spiel {cur} / {total}',
    resetBtn: '🔄 Neustart',
    pickBtn: '👆 Diesen Beruf wählen',
    realBadge: '🏛️ Realer Beruf',
    fictionBadge: '🦄 Fiktion',
    realFullBadge: '🏛️ Beruf aus der realen Welt',
    fictionFullBadge: '🦄 Fiktiver & Sci-Fi-Beruf',
    builtYearLabel: '⏰ Epoche',
    valueLabel: '💰 Geschätztes Gehalt',
    featureLabel: '🛠️ Besondere Aufgabe',
    featureFullLabel: '🛠️ Besondere Rolle & Aufgabe',
    verdictLabel: '🤖 KI-Urteil',
    championBadgeSuffix: ' Champion',
    replayBtn: '🔄 Erneut spielen',
    replaySameBtn: '🔁 Genau denselben Turnierbaum wiederholen',
    replayNewRandomBtn: '🎲 Neuen zufälligen Turnierbaum spielen',
    restartSameBtn: '🔁 Diesen Turnierbaum von vorne starten',
    copyBtn: '📋 Ergebnis kopieren',
    viewDetailBtn: '💼 Vollständiges Gutachten ansehen',
    copiedToast: '📋 Champion-Ergebnis in die Zwischenablage kopiert!',
    copyFailToast: 'Kopieren des Ergebnisses fehlgeschlagen.',
    shareBracketBtn: '🔗 Link für denselben Turnierbaum teilen',
    shareBracketToast: '🔗 Link für identische Bedingungen kopiert!',
    sameConditionBoxTitle: '🔗 Gleiche Bedingungen wiederholen / Turnierbaum teilen',
    sameConditionBoxDesc: 'Jeder mit dieser URL spielt denselben Modus ({mode}), dieselbe Größe ({round} Teams) und denselben Kandidatenbaum (Seed #{seed}).',
    copyUrlShortBtn: 'URL kopieren',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Albtraum-Berufe',
      title: '💀 World Cup des besten Berufs unter den schlimmsten',
      subtitle: 'Welcher von 500 miserablen Niedriglohn-Jobs wäre für dich am ehesten erträglich?',
      questionPrompt: 'Zu welchem dieser beiden Horror-Jobs würdest du eher antreten?',
      championTitle: '🏆 Der erträglichste Beruf unter den schlimmsten!',
      oppositeLabel: '🌟 Das Schlimmste vom Besten spielen'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1.000 Traumberufe',
      title: '🌟 World Cup des schlimmsten Berufs unter den besten',
      subtitle: 'Welcher von 501 milliardenschweren Luxusberufen ist überraschenderweise am stressigsten oder nervigsten?',
      questionPrompt: 'Welcher Traumberuf ist in Wahrheit der schlimmste?',
      championTitle: '💀 Der schlimmste Beruf unter den Traumberufen!',
      oppositeLabel: '💀 Das Beste vom Schlimmsten spielen'
    }
  },

  it: {
    tabSearch: 'Trova Il Mio Lavoro',
    tabWorst: 'Il migliore del peggio',
    tabBest: 'Il peggiore del meglio',
    roundSuffix: ' Squadre',
    finalLabel: 'Finale',
    semiFinalLabel: 'Semifinale (Top 4)',
    totalMatchesPrefix: '',
    totalMatchesSuffix: ' partite',
    recommended: ' · Consigliato',
    selectRoundLabel: 'Seleziona la dimensione del torneo',
    startBtnSuffix: ' professioni - Avvia tabellone casuale',
    lobbyHint1: 'Estrae professioni uniche da Lv.{min}~{max} in ogni partita senza ripetizioni.',
    lobbyHint2: 'Su cellulare, scorri in alto e in basso per confrontare i due lavori prima di scegliere.',
    matchCounter: 'Partita {cur} / {total}',
    resetBtn: '🔄 Ricomincia',
    pickBtn: '👆 Scegli questo lavoro',
    realBadge: '🏛️ Lavoro reale',
    fictionBadge: '🦄 Finzione',
    realFullBadge: '🏛️ Professione del mondo reale',
    fictionFullBadge: '🦄 Professione fittizia e sci-fi',
    builtYearLabel: '⏰ Epoca',
    valueLabel: '💰 Stipendio stimato',
    featureLabel: '🛠️ Compito speciale',
    featureFullLabel: '🛠️ Ruolo & Compito speciale',
    verdictLabel: '🤖 Verdetto IA',
    championBadgeSuffix: ' Campione',
    replayBtn: '🔄 Gioca di nuovo',
    replaySameBtn: '🔁 Rigioca con lo stesso identico tabellone',
    replayNewRandomBtn: '🎲 Gioca con un nuovo tabellone casuale',
    restartSameBtn: '🔁 Ricomincia questo tabellone dall’inizio',
    copyBtn: '📋 Copia risultato',
    viewDetailBtn: '💼 Visualizza perizia completa',
    copiedToast: '📋 Risultato del vincitore copiato negli appunti!',
    copyFailToast: 'Impossibile copiare il risultato.',
    shareBracketBtn: '🔗 Condividi URL dello stesso tabellone',
    shareBracketToast: '🔗 Link del tabellone identico copiato negli appunti!',
    sameConditionBoxTitle: '🔗 Rigioca alle stesse condizioni / Condividi tabellone',
    sameConditionBoxDesc: 'Chiunque visiti questo URL giocherà con la stessa modalità ({mode}), dimensione ({round} squadre) e tabellone candidati (Seed #{seed}).',
    copyUrlShortBtn: 'Copia URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Lavori da Incubo',
      title: '💀 World Cup del Miglior Lavoro Tra i Peggiori',
      subtitle: 'Tra 500 lavori disastrosi sottopagati, quale sarebbe il più sopportabile per andare a lavorare?',
      questionPrompt: 'In quale di questi due pessimi lavori preferiresti timbrare il cartellino?',
      championTitle: '🏆 Il lavoro più sopportabile sopravvissuto tra i peggiori!',
      oppositeLabel: '🌟 Gioca a Il Peggiore del Meglio'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1.000 Lavori da Sogno',
      title: '🌟 World Cup del Peggior Lavoro Tra i Migliori',
      subtitle: 'Tra 501 carriere dorate multimilionarie, quale si rivela sorprendentemente la più stressante o odiosa?',
      questionPrompt: 'Quale lavoro da sogno è in realtà il peggiore da svolgere?',
      championTitle: '💀 Il peggior lavoro votato tra le carriere da sogno!',
      oppositeLabel: '💀 Gioca a Il Migliore del Peggio'
    }
  },

  ja: {
    tabSearch: '私の職業を見つける',
    tabWorst: '最悪の中で最善',
    tabBest: '最高の中で最悪',
    roundSuffix: '強',
    finalLabel: '決勝戦',
    semiFinalLabel: '準決勝 (ベスト4)',
    totalMatchesPrefix: '全',
    totalMatchesSuffix: '試合',
    recommended: ' · おすすめ',
    selectRoundLabel: 'トーナメント規模を選択',
    startBtnSuffix: '強 ランダム対戦スタート',
    lobbyHint1: '毎回 Lv.{min}~{max} から重複なしでランダム選出されます。',
    lobbyHint2: 'スマホでは上下にスクロールして2つの職業を見比べて選べます。',
    matchCounter: '{cur} / {total} 試合',
    resetBtn: '🔄 最初から',
    pickBtn: '👆 この職業を選ぶ',
    realBadge: '🏛️ 実在する職業',
    fictionBadge: '🦄 架空・空想',
    realFullBadge: '🏛️ 実在する職業・仕事',
    fictionFullBadge: '🦄 架空・空想・SF職業',
    builtYearLabel: '⏰ 活動時代',
    valueLabel: '💰 推定年収',
    featureLabel: '🛠️ 特別な仕事',
    featureFullLabel: '🛠️ 特別な役割・仕事内容',
    verdictLabel: '🤖 AI総評',
    championBadgeSuffix: '強 優勝',
    replayBtn: '🔄 同じモードでもう一度',
    replaySameBtn: '🔁 同じ条件（同一対戦表）でもう一度',
    replayNewRandomBtn: '🎲 新しいランダム対戦表で遊ぶ',
    restartSameBtn: '🔁 この対戦表を最初から',
    copyBtn: '📋 結果をコピー',
    viewDetailBtn: '💼 この職業の詳細を見る',
    copiedToast: '📋 優勝結果をクリップボードにコピーしました！',
    copyFailToast: 'コピーに失敗しました。',
    shareBracketBtn: '🔗 同じ条件で遊べるURLを共有',
    shareBracketToast: '🔗 同じ条件（規模・対戦表）で遊べるURLがコピーされました！',
    sameConditionBoxTitle: '🔗 同じ条件でもう一度 / 友達に対戦表を共有',
    sameConditionBoxDesc: 'このURLにアクセスすると、同じモード（{mode}）· {round}強 · 同一候補対戦表（シード #{seed}）でそのままプレイできます。',
    copyUrlShortBtn: 'URLコピー',
    worstToBest: {
      badge: 'Lv.0 ~ 499 爆死ブラック職業',
      title: '💀 最悪の職業の中で一番マシな職業ワールドカップ',
      subtitle: '過酷労働＆低賃金の最悪職業500種の中から、まだ出勤できそうな一番マシな職業を選ぼう！',
      questionPrompt: 'この最悪な2つの仕事のうち、まだ働けるマシな方はどっち？',
      championTitle: '🏆 最悪な職業の中で生き残った一番マシな職業！',
      oppositeLabel: '🌟 最高の中で最悪ワールドカップに挑戦'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 大金持ち職業',
      title: '🌟 最高の職業の中で一番やりたくない最悪職業ワールドカップ',
      subtitle: '超高収入・未来の大当たり職業501種の中から、意外と一番やりたくない最悪の職業を選ぼう！',
      questionPrompt: 'この憧れの職業のうち、実は一番やりたくない職業は？',
      championTitle: '💀 大当たり職業の中で選ばれた最悪の職業！',
      oppositeLabel: '💀 最悪の中で最善ワールドカップに挑戦'
    }
  },

  zh: {
    tabSearch: '寻找我的职业',
    tabWorst: '最烂之中选最好',
    tabBest: '最好之中选最烂',
    roundSuffix: '强',
    finalLabel: '总决赛',
    semiFinalLabel: '半决赛 (四强)',
    totalMatchesPrefix: '共 ',
    totalMatchesSuffix: ' 场对决',
    recommended: ' · 推荐',
    selectRoundLabel: '选择淘汰赛规模',
    startBtnSuffix: '强 随机对决开始',
    lobbyHint1: '每局对决在 Lv.{min}~{max} 随机抽取且不重复。',
    lobbyHint2: '手机端可上下滑动对比两项职业后再作抉择。',
    matchCounter: '第 {cur} / {total} 场',
    resetBtn: '🔄 重新开始',
    pickBtn: '👆 选择此职业',
    realBadge: '🏛️ 现实职业',
    fictionBadge: '🦄 虚构职业',
    realFullBadge: '🏛️ 现实存在的真实职业',
    fictionFullBadge: '🦄 虚构·想象·科幻职业',
    builtYearLabel: '⏰ 活跃时代',
    valueLabel: '💰 预估年薪',
    featureLabel: '🛠️ 专属职责',
    featureFullLabel: '🛠️ 专属职责与特殊任务',
    verdictLabel: '🤖 AI评价',
    championBadgeSuffix: '强 最终优胜',
    replayBtn: '🔄 重新再玩一次',
    replaySameBtn: '🔁 相同条件（完全相同对阵表）重玩',
    replayNewRandomBtn: '🎲 开启全新随机对阵表',
    restartSameBtn: '🔁 从头重玩此对阵表',
    copyBtn: '📋 复制获胜结果',
    viewDetailBtn: '💼 查看该职业完整鉴定书',
    copiedToast: '📋 冠军结果已复制到剪贴板！',
    copyFailToast: '复制结果失败。',
    shareBracketBtn: '🔗 分享相同条件重玩的URL链接',
    shareBracketToast: '🔗 相同对阵表链接已复制到剪贴板！',
    sameConditionBoxTitle: '🔗 相同条件重玩 / 给朋友分享同款对阵表',
    sameConditionBoxDesc: '访问此链接即可在完全相同的模式（{mode}）· {round}强 · 相同候选对阵表（种子码 #{seed}）下进行对决。',
    copyUrlShortBtn: '复制链接',
    worstToBest: {
      badge: 'Lv.0 ~ 499 地狱级职业',
      title: '💀 最烂职业里选最好的工作世界杯',
      subtitle: '在500个极度辛苦且工资垫底的地狱职业中，选出你最愿意去打工的那一个！',
      questionPrompt: '在这两份糟糕的工作中，你更愿意去哪家上班？',
      championTitle: '🏆 从最烂地狱职业中杀出重围的相对最佳职业！',
      oppositeLabel: '🌟 挑战神仙职业选最烂'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 神仙梦幻职业',
      title: '🌟 神仙职业里选最不想干的工作世界杯',
      subtitle: '在501个超高年薪的梦幻神仙职业中，挑出意外最让人抗拒或压力最大的那一个！',
      questionPrompt: '在这两份梦幻职业中，实际上哪份你最不想干？',
      championTitle: '💀 神仙职业中被大家评选出的最烂职业！',
      oppositeLabel: '💀 挑战最烂职业选最好'
    }
  },

  ms: {
    tabSearch: 'Cari Pekerjaan Saya',
    tabWorst: 'Terbaik daripada yang Terburuk',
    tabBest: 'Terburuk daripada yang Terbaik',
    roundSuffix: ' Pasukan',
    finalLabel: 'Peringkat Akhir',
    semiFinalLabel: 'Separuh Akhir (Top 4)',
    totalMatchesPrefix: 'Jumlah ',
    totalMatchesSuffix: ' perlawanan',
    recommended: ' · Disyorkan',
    selectRoundLabel: 'Pilih saiz kejohanan',
    startBtnSuffix: ' pekerjaan - Mulakan carta rawak',
    lobbyHint1: 'Cabutan rawak pekerjaan unik dari Lv.{min}~{max} setiap pusingan.',
    lobbyHint2: 'Di telefon, tatal ke atas dan ke bawah untuk membandingkan kedua-dua pekerjaan sebelum memilih.',
    matchCounter: 'Perlawanan {cur} / {total}',
    resetBtn: '🔄 Mulakan semula',
    pickBtn: '👆 Pilih pekerjaan ini',
    realBadge: '🏛️ Pekerjaan nyata',
    fictionBadge: '🦄 Fiksyen',
    realFullBadge: '🏛️ Pekerjaan di dunia nyata',
    fictionFullBadge: '🦄 Pekerjaan fiksyen & sains fiksyen',
    builtYearLabel: '⏰ Era',
    valueLabel: '💰 Anggaran Gaji',
    featureLabel: '🛠️ Tugas khas',
    featureFullLabel: '🛠️ Peran & Tugas khas',
    verdictLabel: '🤖 Keputusan AI',
    championBadgeSuffix: ' Juara',
    replayBtn: '🔄 Main semula',
    replaySameBtn: '🔁 Main semula dengan carta yang sama persis',
    replayNewRandomBtn: '🎲 Main carta rawak baharu',
    restartSameBtn: '🔁 Mulakan semula carta ini dari awal',
    copyBtn: '📋 Salin keputusan',
    viewDetailBtn: '💼 Lihat penilaian penuh',
    copiedToast: '📋 Keputusan juara disalin ke papan keratan!',
    copyFailToast: 'Gagal menyalin keputusan.',
    shareBracketBtn: '🔗 Kongsi URL untuk carta yang sama',
    shareBracketToast: '🔗 Pautan carta keadaan sama disalin ke papan keratan!',
    sameConditionBoxTitle: '🔗 Main semula keadaan sama / Kongsi carta perlawanan',
    sameConditionBoxDesc: 'Sesiapa yang membuka URL ini akan bermain mod yang sama ({mode}), saiz {round} pasukan, dan carta calon yang serupa (Seed #{seed}).',
    copyUrlShortBtn: 'Salin URL',
    worstToBest: {
      badge: 'Lv.0 ~ 499 Pekerjaan Mimpi Ngeri',
      title: '💀 Piala Dunia Pekerjaan Terbaik Antara yang Terburuk',
      subtitle: 'Daripada 500 pekerjaan teruk dengan gaji rendah, yang manakah paling boleh anda tahan untuk bekerja?',
      questionPrompt: 'Antara dua kerja terburuk ini, yang mana anda rela masuk bertugas?',
      championTitle: '🏆 Pekerjaan paling boleh tahan yang terselamat antara yang terburuk!',
      oppositeLabel: '🌟 Cuba Terburuk Antara yang Terbaik'
    },
    bestToWorst: {
      badge: 'Lv.500 ~ 1,000 Pekerjaan Impian',
      title: '🌟 Piala Dunia Pekerjaan Terburuk Antara yang Terbaik',
      subtitle: 'Daripada 501 kerjaya mewah berpendapatan tinggi, yang manakah mengejutkan kerana paling membosankan atau tertekan?',
      questionPrompt: 'Pekerjaan impian manakah yang sebenarnya paling tidak diingini?',
      championTitle: '💀 Pekerjaan terburuk yang dipilih antara kerjaya impian!',
      oppositeLabel: '💀 Cuba Terbaik Antara yang Terburuk'
    }
  }
};

for (const [code, custom] of Object.entries(MULTILANG_WORLDCUP_DEFINITIONS)) {
  WORLDCUP_I18N[code] = {
    ...WORLDCUP_I18N.en,
    ...custom,
    worstToBest: { ...WORLDCUP_I18N.en.worstToBest, ...custom.worstToBest },
    bestToWorst: { ...WORLDCUP_I18N.en.bestToWorst, ...custom.bestToWorst }
  };
}

/**
 * Nested path translation retriever with English and Korean fallbacks
 * @param {string} lang
 * @param {string} pathStr
 * @param {Record<string, string|number>} [params={}]
 * @returns {any}
 */
export function getTranslation(lang, pathStr, params = {}) {
  const selectedLang = UI_DICTIONARY[lang] ? lang : 'ko';
  const parts = pathStr.split('.');
  let current = UI_DICTIONARY[selectedLang];

  for (const part of parts) {
    if (current && current[part] !== undefined) {
      current = current[part];
    } else {
      let fb = UI_DICTIONARY['en'];
      for (const p of parts) fb = fb?.[p];
      if (fb !== undefined) {
        current = fb;
        break;
      }
      let fbKo = UI_DICTIONARY['ko'];
      for (const p of parts) fbKo = fbKo?.[p];
      current = fbKo;
      break;
    }
  }

  if (typeof current === 'string') {
    let result = current;
    for (const [k, v] of Object.entries(params)) {
      result = result.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
    }
    return result;
  }
  return current;
}

/**
 * Returns World Cup translation dictionary for the given language
 * @param {string} [lang='ko']
 * @returns {object}
 */
export function getWorldCupTranslation(lang = 'ko') {
  return WORLDCUP_I18N[lang] || WORLDCUP_I18N.ko;
}

/**
 * Localizes an occupation object for any of the 14 supported languages.
 * Guarantees 0 Korean leakage when lang !== 'ko'.
 * @param {object} job Base occupation concept
 * @param {string} [lang='ko'] Target language code
 * @param {string|null} [nameQuery=null] Current candidate name
 * @returns {object}
 */
const RUNTIME_LANG_BUNDLES = {};
const RUNTIME_LANG_PROMISES = {};

export async function ensureLangBundle(lang) {
  if (!lang || lang === 'ko' || lang === 'en') return false;
  if (RUNTIME_LANG_BUNDLES[lang]) return false;
  if (typeof fetch !== 'function') return false;
  if (RUNTIME_LANG_PROMISES[lang]) return RUNTIME_LANG_PROMISES[lang];
  RUNTIME_LANG_PROMISES[lang] = (async () => {
    const urls = [`/data/i18n/${encodeURIComponent(lang)}.json`, `/job/data/i18n/${encodeURIComponent(lang)}.json`];
    for (const url of urls) {
      try {
        const resp = await fetch(url);
        if (resp.ok) {
          const ct = resp.headers.get('content-type') || '';
          if (ct.includes('json')) {
            RUNTIME_LANG_BUNDLES[lang] = await resp.json();
            return true;
          }
        }
      } catch (_) {}
    }
    return false;
  })();
  return RUNTIME_LANG_PROMISES[lang];
}

export function localizeJob(job, lang = 'ko', nameQuery = null) {
  if (!job) return job;

  // For Korean: preserve 100% original strings and dual property aliases
  if (!lang || lang === 'ko') {
    return {
      ...job,
      era: job.era || job.builtYear,
      builtYear: job.builtYear || job.era,
      estimatedSalary: job.estimatedSalary || job.estimatedValue,
      estimatedValue: job.estimatedValue || job.estimatedSalary,
      specialDuty: job.specialDuty || job.specialFeature,
      specialFeature: job.specialFeature || job.specialDuty
    };
  }

  const selectedLang = UI_DICTIONARY[lang] ? lang : 'en';
  const dict = UI_DICTIONARY[selectedLang] || UI_DICTIONARY['en'];
  const enDict = UI_DICTIONARY['en'];
  const lv = Number(job.level) || 0;

  const zoneLabel = dict.zones?.[job.zone] || enDict.zones?.[job.zone] || job.zone;
  const realityLabel = dict.reality?.[job.realityType] || enDict.reality?.[job.realityType] || job.realityType;
  const categoryLabel = dict.categories?.[job.category] || enDict.categories?.[job.category] || 'Special Occupation';
  const tierName = dict.tiers?.[job.tier] || enDict.tiers?.[job.tier] || `Tier ${job.tier}`;

  const masterJob = MASTER_JOBS?.[lv];
  const masterEn = job.en || masterJob?.en;
  const rtEntry = RUNTIME_LANG_BUNDLES[selectedLang]?.[String(lv)];

  const rawTitle = rtEntry?.t || masterEn?.title || (/[가-힣]/.test(String(job.title || '')) ? `Level ${lv} Special Occupation` : job.title);
  const title = String(rawTitle || '').replace(/\s*[—-]\s*Tier\s*#\d+/gi, '').replace(/\s*\(Tier\s*#\d+\)/gi, '').trim();
  let era = rtEntry?.y || masterEn?.era || masterEn?.builtYear || (/[가-힣]/.test(String(job.era || job.builtYear || '')) ? 'Contemporary & Multiverse' : (job.era || job.builtYear));
  let estimatedSalary = rtEntry?.v || masterEn?.estimatedSalary || masterEn?.estimatedValue || (/[가-힣]/.test(String(job.estimatedSalary || job.estimatedValue || '')) ? '$50,000 / year' : (job.estimatedSalary || job.estimatedValue));
  const rawDuty = rtEntry?.f || masterEn?.specialDuty || masterEn?.specialFeature || (/[가-힣]/.test(String(job.specialDuty || job.specialFeature || '')) ? 'Performs unique tasks across the multiverse.' : (job.specialDuty || job.specialFeature));
  const specialDuty = String(rawDuty || '').replace(/\s*[—-]\s*Tier\s*#\d+/gi, '').trim();
  const rawVerdict = rtEntry?.a || masterEn?.aiVerdict || (/[가-힣]/.test(String(job.aiVerdict || '')) ? 'An iconic career certified by the Multiverse Career Registry.' : job.aiVerdict);
  const aiVerdict = String(rawVerdict || '').replace(/\s*[—-]\s*Tier\s*#\d+/gi, '').trim();

  return {
    ...job,
    title,
    zoneLabel,
    realityLabel,
    categoryLabel,
    tierName,
    era,
    builtYear: era,
    estimatedSalary,
    estimatedValue: estimatedSalary,
    specialDuty,
    specialFeature: specialDuty,
    aiVerdict
  };
}

// Backward-compatible alias
export const localizeHouse = localizeJob;

// === HELIUM_14LANG_PATCH_START ===
(function applyHeliumMultilangPatch(targetDict, patch) {
  function cloneMerge(dst, src) {
    const out = (dst && typeof dst === 'object' && !Array.isArray(dst)) ? { ...dst } : {};
    for (const [k, v] of Object.entries(src)) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        out[k] = cloneMerge(out[k], v);
      } else {
        out[k] = v;
      }
    }
    return out;
  }
  for (const [lang, data] of Object.entries(patch)) {
    if (targetDict[lang]) targetDict[lang] = cloneMerge(targetDict[lang], data);
  }
})(UI_DICTIONARY, {"ko":{"nav":{"hub":"✨ TellMyName 허브","homeShort":"내 집","foodShort":"오늘 뭐 먹지?","jobShort":"내 직업","carShort":"내 자동차","photodiary":"포토 다이어리","footerHub":"✨ TellMyName 허브","footerHome":"🏠 나에게 어울리는 집","footerFood":"🍱 오늘 뭐 먹지?","footerJob":"💼 내 직업 찾기","footerCar":"🚗 내 자동차 찾기","footerPhotodiary":"📸 포토 다이어리"},"inlineStory":{"titleHome":"📸 내 집 인스타 공유 이미지 미리보기 ({name}님 예시)","subHome":"위 검색창에 이름만 입력하면 나에게 어울리는 집 인스타 스토리 이미지가 바로 만들어집니다!","titleJob":"📸 내 직업 인스타 공유 이미지 미리보기 ({name}님 예시)","subJob":"위 검색창에 이름만 입력하면 나에게 어울리는 직업 인스타 스토리 이미지가 바로 만들어집니다!","titleCar":"📸 내 자동차 인스타 공유 이미지 미리보기 ({name}님 예시)","subCar":"위 검색창에 이름만 입력하면 나에게 어울리는 자동차 인스타 스토리 이미지가 바로 만들어집니다!","downloadBtn":"📥 이 인스타 이미지 바로 저장","themeSunset":"노을","themeCert":"감정서","themeCyber":"네온"},"whitepaper":{"art4Title":"🏆 4. 극한 직업 vs 대박 직업 월드컵 가이드","art4P1":"16강부터 256강까지 1,001종의 직업을 토너먼트로 비교해 보세요. 0~499단계 극한 직업 중 그나마 출근할 만한 직업을 고르거나, 500~1,000단계 초고액 연봉 직업 중 의외로 하기 싫은 직업을 뽑을 수 있습니다.","art4P2":"동일 대진표 링크를 공유해 친구와 같은 대진표로 직업 취향을 비교해 보세요."}},"en":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"My Home","foodShort":"What to Eat?","jobShort":"My Job","carShort":"My Car","photodiary":"Photo Diary","footerHub":"✨ TellMyName Hub","footerHome":"🏠 My Matching Home","footerFood":"🍱 What to Eat Today?","footerJob":"💼 Find My Job","footerCar":"🚗 Find My Car","footerPhotodiary":"📸 Photo Diary"},"inlineStory":{"titleHome":"📸 Instagram Share Image Preview ({name} example)","subHome":"Just type your name in the search box above to generate your matching home Instagram Story image instantly!","titleJob":"📸 Instagram Share Image Preview ({name} example)","subJob":"Just type your name in the search box above to generate your matching job Instagram Story image instantly!","titleCar":"📸 Instagram Share Image Preview ({name} example)","subCar":"Just type your name in the search box above to generate your matching car Instagram Story image instantly!","downloadBtn":"📥 Save This Instagram Image","themeSunset":"Sunset","themeCert":"Certificate","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Extreme Jobs vs. Dream Jobs Tournament Guide","art4P1":"Compare 1,001 jobs in a head-to-head bracket from 16 to 256 contenders. Pick the job you could actually clock into from extreme tiers 0–499, or choose the ultra-high-paying role you'd surprisingly turn down from tiers 500–1,000.","art4P2":"Share the same bracket link to compare career tastes with your friends on an identical lineup."}},"ja":{"nav":{"hub":"✨ TellMyName ハブ","homeShort":"マイホーム","foodShort":"今日何食べる？","jobShort":"私の仕事","carShort":"私の車","photodiary":"フォト日記","footerHub":"✨ TellMyName ハブ","footerHome":"🏠 私に似合う家","footerFood":"🍱 今日何食べる？","footerJob":"💼 私の仕事診断","footerCar":"🚗 私の車診断","footerPhotodiary":"📸 フォト日記"},"inlineStory":{"titleHome":"📸 インスタ共有画像プレビュー（{name}さんの例）","subHome":"上の検索欄に名前を入力するだけで、あなたに合う家のインスタストーリー画像がすぐ作れます！","titleJob":"📸 インスタ共有画像プレビュー（{name}さんの例）","subJob":"上の検索欄に名前を入力するだけで、あなたに合う仕事のインスタストーリー画像がすぐ作れます！","titleCar":"📸 インスタ共有画像プレビュー（{name}さんの例）","subCar":"上の検索欄に名前を入力するだけで、あなたに合う車のインスタストーリー画像がすぐ作れます！","downloadBtn":"📥 このインスタ画像を保存","themeSunset":"夕焼け","themeCert":"鑑定書","themeCyber":"ネオン"},"whitepaper":{"art4Title":"🏆 4. 過酷な仕事 vs 夢の仕事・トーナメントガイド","art4P1":"16強から256強まで1,001種類の仕事をトーナメントで比較できます。0〜499段階の過酷な仕事からまだ通えそうな仕事を選ぶか、500〜1,000段階の超高収入な仕事から意外とやりたくない仕事を選べます。","art4P2":"同じトーナメント表リンクを共有して、友達と同じ候補で仕事の好みを比べてみてください。","art1P1":"MyJob（あなたにぴったりの職業）は、面倒な登録やアンケートなしで名前を入れるだけで楽しめる職業マッチング診断です。自分はもちろん、家族や友達、推しの名前を入れてみてください！レベル0からレベル1,000まで、1,001種類のユニークな職業からぴったりの一つを見つけます。","art1P2":"たった1文字違うだけで、過酷な仕事から夢の超豪華キャリアまで結果がガラリと変わります。同じ名前ならいつでも同じ職業が出るので、友達と比べて盛り上がれます。","art1Title":"💼 1. 名前を入れるだけ！気軽に楽しめる適職診断","art2P1":"よくある退屈な会社員は登場しません。猛吹雪の中継リポーターや暗号資産ハッカー、火星テラフォーミング総監督まで、ユーモアあふれる1,001の職業が待っています。","art2P2":"偶数レベル（0, 2, 4...）には歴史上や実在のユニークな仕事を、奇数レベル（1, 3, 5...）にはSF・ファンタジー世界の仕事を50:50で交互に配置しています。","art2Title":"⚡ 2. 普通の事務職はなし！1,001種類の奇想天外な仕事","art3P1":"MyJobは入力された名前や検索履歴をサーバーに一切保存しません。すべての結果はブラウザ上で即座に計算され、ページを閉じると消えます。","art3P2":"時代背景、推定年収、仕事内容、AI人事部長の総評はすべて笑いと思考の遊びのためのエンターテインメントコンテンツです。結果カードを保存してSNSでシェアしてみてください！","art3Title":"🛡️ 3. 個人情報を保存しない安心のエンタメ診断","mainTitle":"MyJobのご案内 — 名前でわかるおもしろ職業診断","tag":"おもしろ職業マッチングガイド"},"adBadgeFooter":"広告 · GOOGLE ADSENSE（下部広告エリア）","adBadgeMain":"広告 · GOOGLE ADSENSE（おすすめ職業の下部広告）","adBadgeTop":"広告 · GOOGLE ADSENSE（上部バナー広告）","adHintInfeed":"スポンサー（{index}番目のカード下部広告）","categories":{"ABSURD_PRO_REAL":"奇想天外な実在プロ職業・極限取材","BACKSU_NEETS":"引きこもり・自宅警備・個性派無職","BIZARRE_PARTTIME":"世界の奇妙なバイト・珍商人","BIZARRE_REAL_JOB":"実在する不思議な珍職業","CRYPTO_HACKER_TYCOON":"天才ハッカー・暗号資産の異才","EARTH_MEGAPROJECT":"地球規模プロジェクト・人類救済司令官","EXTREME_3D_LABOR":"過酷な3K労働・危険現場の仕事","EXTREME_JOURNALISM":"極限現場・放送・奇想天外な取材","FANTASY_MEDIA_JOB":"ファンタジー・映画・アニメ・小説の仕事","FICTION_NOVEL_MOVIE":"映画・小説・アニメ・ファンタジーの職業","GLOBAL_VIP_EXECUTIVE":"億万長者・超豪華お仕事・VIP特権職","HACKER_UNDERGROUND":"天才ハッカー・裏社会の仕事・暗号資産オタク","HISTORICAL_EXTREME":"古代・中世・近代の過酷な歴史職業","MULTIVERSE_DEITY_JOB":"超未来・マルチバース・時空創造アーキテクト","MULTIVERSE_GOD":"超未来・マルチバース・時空創造アーキテクト","PAST_EXTINCT_JOB":"古代・中世・近代の歴史に消えた職業","PLANETARY_TERRAFORM":"惑星テラフォーミング・人類救済司令官","ROOM_NEET_SURVIVAL":"部屋こもり生活・サバイバル無職","SPACE_GALACTIC_CORP":"SF・宇宙開拓・宇宙人交渉職","SPACE_SCIFI_JOB":"SF・宇宙開拓・異星人交渉職","TOURISM_EVENT":"ユニーク観光・特別イベント要員","TOURISM_EVENT_MERCHANT":"珍観光スポット・フェスイベント要員","TYCOON_LUXURY":"億万長者・超豪華お仕事・財閥VIP職","WEIRD_BIZ_TRADE":"世界の奇妙な商売・個性派商人"},"dockKeyboardHint":"💡 左右の矢印キー（← / →）でレベル移動、スペースキー（Space）でランダム探索できます。","enterHouseBtn":"この職業の写真と詳細を見る 👉","enterNameToast":"名前を入力してください！","footer":{"brand":"あなたにぴったりの職業（MyJob）","consent":"プライバシー設定","contact":"お問い合わせ","desc":"名前を入力するだけで気軽に楽しめる、適職マッチング診断＆キャリアワールドカップです。","privacy":"プライバシーポリシー","terms":"利用規約"},"guide":{"badBadge":"レベル 0 ~ 499","badDesc":"古代ローマ・コロッセオで素手のライオン檻掃除、吹雪の中で雪だるまになる記者、10年目の自宅警備員など、想像を超える過酷でユニークな仕事が集結しています。","badTitle":"💀 超過酷なハズレ職業","goodBadge":"レベル 500 ~ 1,000","goodDesc":"南太平洋の無人島ヴィラ管理人、巨額の暗号資産を守るホワイトハッカー、火星テラフォーミング総監督、マルチバース創造アーキテクトまで広がります。","goodTitle":"🌟 超豪華なアタリ職業","ruleBadge":"1レベルごとに交互配置","ruleDesc":"<strong>偶数レベル</strong>には地球上に実在する、または歴史上存在した不思議な仕事が、<strong>奇数レベル</strong>にはSF・ファンタジー・映画・小説の中の架空の職業が1レベルごとに交互に登場します。","ruleTitle":"🏛️ 実在 50% ↔ 🦄 架空 50%","sectionTitle":"💼 マルチバース人事異動ガイド"},"imageLockedBadge":"🔒 ページを開くと職業の写真が公開されます","langSelectLabel":"言語を変更","linkedNameBadge":"👤 代表マッチ: {name}","loadingText":"AI人事部長がマルチバース職業台帳を照会しています...","loadingWithName":"AI人事部長が[{name}]さんの配属記録を確認しています...","nameInputAria":"診断する名前を入力","nextHouseBtn":"次の職業を見る ▶","photoDiaryLink":"フォトダイアリー","photoDiaryTitle":"フォトダイアリーへ","prevHouseBtn":"◀ 前の職業を見る","previewEnterArrow":"写真を見る ›","randomDiceTitle":"🎲 サイコロを振ってランダムな名前を表示","randomDiceToast":"🎲 ランダムな名前「{name}」が配属されました！","randomHouseBtn":"🎲 ランダム職業を見る","refreshChipsTitle":"新しいおすすめ名前を取得","refreshChipsToast":"🔄 おすすめの名前を更新しました！","returnMyHouseDefault":"自分の元の職業に戻る","returnMyHouseText":"自分の職業（{name} · Lv.{level}）に戻る","scrollFilterAll":"すべて (0~1000)","scrollFilterBad":"💀 ハズレ (Lv.0~499)","scrollFilterFiction":"🦄 架空 50%","scrollFilterGood":"🌟 アタリ (Lv.500~1000)","scrollFilterReal":"🏛️ 実在 50%","scrollPreviewSubtitle":"タイトルをクリックすると、詳細カードとイラストを確認できます。","scrollPreviewTitle":"レベル別職業リスト（クリックで写真表示）","scrollSubtitleAll":"レベル0からレベル{max}まで、タイトルをクリックすると詳細と写真を確認できます。","scrollSubtitleHigher":"現在のレベル（Lv.{current}）より高い段階（Lv.{start}~{max}）のみ表示中です。「すべて (0~1000)」を押すと0から確認できます。","seoDescWithName":"{name}さんの名前で見つけた生涯の職業：{title}（{zoneLabel}、{realityLabel}）。","seoImgAltWithName":"{name}さんにぴったりの職業：{title}（{categoryLabel}）- {name}の職業イメージ","seoTitleWithName":"{name}さんにぴったりの職業は？ {title} | MyJob AI人事診断","shareModal":{"themeCyber":"サイバーネオン"}},"zh":{"nav":{"hub":"✨ TellMyName 中心","homeShort":"我的家","foodShort":"今天吃什么？","jobShort":"我的职业","carShort":"我的座驾","photodiary":"摄影日记","footerHub":"✨ TellMyName 中心","footerHome":"🏠 适合我的家","footerFood":"🍱 今天吃什么？","footerJob":"💼 查找我的职业","footerCar":"🚗 查找我的座驾","footerPhotodiary":"📸 摄影日记"},"inlineStory":{"titleHome":"📸 社交分享图预览（{name} 示例）","subHome":"只需在上方搜索框输入名字，即可马上生成适合你的房屋竖版分享图！","titleJob":"📸 社交分享图预览（{name} 示例）","subJob":"只需在上方搜索框输入名字，即可马上生成适合你的职业竖版分享图！","titleCar":"📸 社交分享图预览（{name} 示例）","subCar":"只需在上方搜索框输入名字，即可马上生成适合你的座驾竖版分享图！","downloadBtn":"📥 立即保存此分享图","themeSunset":"晚霞","themeCert":"鉴定书","themeCyber":"霓虹"},"whitepaper":{"art4Title":"🏆 4. 极限职业 vs 神仙职业 职业锦标赛指南","art4P1":"从 16 强到 256 强，用淘汰赛比较 1,001 种职业。从 0~499 级极限职业中选出勉强能上班的岗位，或从 500~1,000 级超高薪职业中选出你意外不想做的工作。","art4P2":"分享相同的对阵链接，和朋友用同一套签表比较职业偏好吧。","art1P1":"MyJob（适合你的职业）是一款无需注册或填写复杂问卷的趣味姓名职业匹配测试。输入你自己的名字，或是家人、朋友和偶像的名字，系统就会从 0 级到 1,000 级的 1,001 种奇特职业中找出最适合你的一种。","art1P2":"哪怕只改动一个字，结果就可能从最离谱的极限苦差变成超豪华梦想职业。同样的名字永远对应同样的结果，快和朋友比一比谁的职业更搞笑吧！","art1Title":"💼 1. 只需输入名字！趣味寻找你的理想职业","art2P1":"这里没有千篇一律的枯燥白领工作。从暴风雪中直播的记者、加密资产黑客到火星地球化改造总指挥，1,001 个脑洞大开的职业等你探索。","art2P2":"偶数等级（0、2、4…）收录历史或现实中的奇特职业，奇数等级（1、3、5…）则呈现科幻与奇幻世界中的虚构岗位，以 50:50 的比例交替出现。","art2Title":"⚡ 2. 拒绝枯燥办公室！1,001 种脑洞职业","art3P1":"MyJob 不会在服务器上保存任何你输入的名字或搜索记录。所有结果都在浏览器中即时计算，关闭页面即清除。","art3P2":"每个职业的时代背景、预估年薪、工作职责和 AI 人事总监评语均为娱乐与想象力创作。保存你的结果卡片并分享给朋友吧！","art3Title":"🛡️ 3. 不保存个人隐私的安全趣味测试","mainTitle":"关于 MyJob — 趣味姓名职业匹配测试指南","tag":"趣味职业匹配指南"},"adBadgeFooter":"广告 · GOOGLE ADSENSE（底部广告区域）","adBadgeMain":"广告 · GOOGLE ADSENSE（推荐职业下方广告）","adBadgeTop":"广告 · GOOGLE ADSENSE（顶部横幅广告）","adHintInfeed":"赞助广告（第 {index} 张卡片下方）","categories":{"ABSURD_PRO_REAL":"奇葩真实职业·极限采访","BACKSU_NEETS":"宅家无业·躺平生存·奇特无业者","BIZARRE_PARTTIME":"世界奇葩兼职·特色商人","BIZARRE_REAL_JOB":"真实存在的奇特小众职业","CRYPTO_HACKER_TYCOON":"天才黑客·加密圈奇才","EARTH_MEGAPROJECT":"全球超级工程·人类拯救指挥官","EXTREME_3D_LABOR":"极限高危体力劳动·艰苦现场","EXTREME_JOURNALISM":"极限现场·播报·奇特采访","FANTASY_MEDIA_JOB":"奇幻·电影·动漫·小说中的职业","FICTION_NOVEL_MOVIE":"电影·小说·动漫·奇幻虚构职业","GLOBAL_VIP_EXECUTIVE":"亿万富豪·超豪华爽职·顶级特权岗","HACKER_UNDERGROUND":"天才黑客·暗网世界·加密鬼才","HISTORICAL_EXTREME":"古代·中世纪·近代极限历史职业","MULTIVERSE_DEITY_JOB":"超未来·多元宇宙·时空创造架构师","MULTIVERSE_GOD":"超未来·多元宇宙·时空创造架构师","PAST_EXTINCT_JOB":"历史长河中已经消失的古老职业","PLANETARY_TERRAFORM":"行星地球化改造·人类救援指挥官","ROOM_NEET_SURVIVAL":"宅家生存·传奇无业游民","SPACE_GALACTIC_CORP":"科幻·宇宙开拓·外星外交官","SPACE_SCIFI_JOB":"科幻·星际探索·外星交涉职业","TOURISM_EVENT":"奇特旅游·特别活动专员","TOURISM_EVENT_MERCHANT":"特色旅游景点·庆典活动专员","TYCOON_LUXURY":"亿万富豪·顶级豪华岗·高管特权","WEIRD_BIZ_TRADE":"世界奇葩生意·特色小商贩"},"dockKeyboardHint":"💡 使用左右方向键（← / →）切换等级，按空格键（Space）随机探索。","enterHouseBtn":"查看该职业照片与详情 👉","enterNameToast":"请输入一个名字！","footer":{"brand":"适合你的职业（MyJob）","consent":"隐私许可设置","contact":"联系我们","desc":"本服务是一款仅凭输入姓名即可体验的趣味职业匹配测试与职业锦标赛，仅供娱乐。","privacy":"隐私政策","terms":"服务条款"},"guide":{"badBadge":"0 ~ 499 级","badDesc":"从古罗马斗兽场徒手清理狮笼、暴风雪中冻成雪人的记者，到十年不出门的资深宅家无业者，汇聚各种超乎想象的硬核奇葩工作。","badTitle":"💀 极度噩梦职业","goodBadge":"500 ~ 1,000 级","goodDesc":"从南太平洋私人热带岛屿管家、挽回巨额加密资产的白帽黑客，到火星地球化改造总指挥和多元宇宙创造架构师。","goodTitle":"🌟 极度梦想职业","ruleBadge":"每 1 级交替出现","ruleDesc":"<strong>偶数等级</strong>为真实存在或历史上出现过的奇特工作，<strong>奇数等级</strong>为科幻、奇幻、电影与小说中的虚构职业，每隔 1 级严格交替呈现。","ruleTitle":"🏛️ 现实 50% ↔ 🦄 虚构 50%","sectionTitle":"💼 多元宇宙 HR 职业指南"},"imageLockedBadge":"🔒 进入页面后解锁职业照片","langSelectLabel":"切换语言","linkedNameBadge":"👤 代表匹配：{name}","loadingText":"AI 人事总监正在查询多元宇宙职业档案库...","loadingWithName":"AI 人事总监正在核查 [{name}] 的任职档案...","nameInputAria":"输入要评估的名字","nextHouseBtn":"查看下一个职业 ▶","photoDiaryLink":"照片日记","photoDiaryTitle":"前往照片日记","prevHouseBtn":"◀ 查看上一个职业","previewEnterArrow":"查看照片 ›","randomDiceTitle":"🎲 掷骰子生成随机名字","randomDiceToast":"🎲 随机名字“{name}”已完成分配！","randomHouseBtn":"🎲 随机职业","refreshChipsTitle":"换一批推荐名字","refreshChipsToast":"🔄 推荐名字已刷新！","returnMyHouseDefault":"返回我原本的职业","returnMyHouseText":"返回我的职业（{name} · Lv.{level}）","scrollFilterAll":"全部 (0~1000)","scrollFilterBad":"💀 噩梦 (Lv.0~499)","scrollFilterFiction":"🦄 虚构 50%","scrollFilterGood":"🌟 梦想 (Lv.500~1000)","scrollFilterReal":"🏛️ 现实 50%","scrollPreviewSubtitle":"点击任意标题即可打开完整评估卡片与插图。","scrollPreviewTitle":"按等级浏览职业列表（点击查看照片）","scrollSubtitleAll":"点击 0 级至 {max} 级中的任意标题即可查看详情与照片。","scrollSubtitleHigher":"当前仅显示高于目前等级（Lv.{current}）的区间（Lv.{start}~{max}）。点击“全部 (0~1000)”可从 0 级开始查看。","seoDescWithName":"{name} 的终身职业匹配：{title}（{zoneLabel}，{realityLabel}）。","seoImgAltWithName":"适合 {name} 的职业：{title}（{categoryLabel}）- {name} 职业图片","seoTitleWithName":"什么职业适合 {name}？{title} | MyJob AI 人事评估","shareModal":{"themeCyber":"赛博霓虹"}},"es":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Mi casa","foodShort":"¿Qué comer?","jobShort":"Mi trabajo","carShort":"Mi auto","photodiary":"Diario fotográfico","footerHub":"✨ TellMyName Hub","footerHome":"🏠 Mi casa ideal","footerFood":"🍱 ¿Qué comer hoy?","footerJob":"💼 Encuentra mi trabajo","footerCar":"🚗 Encuentra mi auto","footerPhotodiary":"📸 Diario fotográfico"},"inlineStory":{"titleHome":"📸 Vista previa para Instagram ({name}, ejemplo)","subHome":"Escribe tu nombre en el buscador de arriba y crea al instante tu imagen para historias de Instagram con tu casa ideal.","titleJob":"📸 Vista previa para Instagram ({name}, ejemplo)","subJob":"Escribe tu nombre en el buscador de arriba y crea al instante tu imagen para historias de Instagram con tu trabajo ideal.","titleCar":"📸 Vista previa para Instagram ({name}, ejemplo)","subCar":"Escribe tu nombre en el buscador de arriba y crea al instante tu imagen para historias de Instagram con tu auto ideal.","downloadBtn":"📥 Guardar esta imagen para Instagram","themeSunset":"Atardecer","themeCert":"Certificado","themeCyber":"Neón"},"whitepaper":{"art4Title":"🏆 4. Guía del torneo de trabajos: extremos vs. de ensueño","art4P1":"Compara 1.001 trabajos en rondas eliminatorias de 16 a 256 opciones. Elige el puesto en el que aún podrías trabajar entre los niveles extremos 0–499 o descarta el empleo mejor pagado que menos te gustaría en los niveles 500–1.000.","art4P2":"Comparte el mismo enlace de llaves para comparar gustos laborales con tus amigos sobre el mismo cuadro.","art1P1":"MyJob es un test divertido y sin registro para descubrir un oficio insólito con solo escribir un nombre. Prueba con el tuyo o con el de amigos, familiares y celebridades. Nuestro algoritmo asigna uno entre 1.001 empleos creativos del Nivel 0 al Nivel 1.000.","art1P2":"Cambiar una sola letra transforma por completo tu destino, desde un trabajo infernal hasta una carrera millonaria de ensueño. Un mismo nombre siempre arroja el mismo resultado: ¡compártelo y compáralo con tus amigos!","art1Title":"💼 1. ¡Solo escribe tu nombre! Encuentra tu empleo ideal por diversión","art2P1":"Aquí no encontrarás trabajos de oficina aburridos. Desde reporteros congelados en ventiscas hasta hackers cripto y directores de terraformación en Marte, disfruta de 1.001 profesiones únicas y divertidas.","art2P2":"Los niveles pares (0, 2, 4...) incluyen empleos reales o históricos, mientras que los impares (1, 3, 5...) dan vida a roles de ciencia ficción y fantasía, alternando 50:50 en cada nivel.","art2Title":"⚡ 2. ¡Sin oficinas aburridas! 1.001 profesiones sorprendentes","art3P1":"MyJob no guarda ningún nombre ni historial de búsqueda en servidores. Cada resultado se calcula al instante en tu navegador y desaparece al cerrar la página.","art3P2":"Las épocas, salarios estimados, tareas y comentarios del director de RR. HH. IA son contenido de entretenimiento creado para despertar risas e imaginación. ¡Guarda tu tarjeta y compártela con tus amigos!","art3Title":"🛡️ 3. Diversión segura sin almacenar datos personales","mainTitle":"Acerca de MyJob — Test divertido de profesiones por nombre","tag":"GUÍA DIVERTIDA DE PROFESIONES"},"adBadgeFooter":"ANUNCIO · GOOGLE ADSENSE (Espacio publicitario inferior)","adBadgeMain":"ANUNCIO · GOOGLE ADSENSE (Anuncio bajo el empleo sugerido)","adBadgeTop":"ANUNCIO · GOOGLE ADSENSE (Banner publicitario superior)","adHintInfeed":"Patrocinado (Anuncio debajo de la tarjeta #{index})","categories":{"ABSURD_PRO_REAL":"Profesiones reales absurdas y reportajes extremos","BACKSU_NEETS":"Ermitaños de cuarto, vida ociosa y desempleo insólito","BIZARRE_PARTTIME":"Trabajos temporales raros y comerciantes curiosos del mundo","BIZARRE_REAL_JOB":"Trabajos extraños que existen en la vida real","CRYPTO_HACKER_TYCOON":"Hackers geniales y excéntricos del mundo cripto","EARTH_MEGAPROJECT":"Megaproyectos planetarios y comandantes de la humanidad","EXTREME_3D_LABOR":"Trabajo extremo, pesado y peligroso","EXTREME_JOURNALISM":"Periodismo extremo, transmisiones y reportajes insólitos","FANTASY_MEDIA_JOB":"Oficios de fantasía, cine, anime y novelas","FICTION_NOVEL_MOVIE":"Profesiones ficticias de películas, novelas y fantasía","GLOBAL_VIP_EXECUTIVE":"Multimillonarios, empleos de ultralujo y privilegios VIP","HACKER_UNDERGROUND":"Hackers geniales, mundo subterráneo y expertos cripto","HISTORICAL_EXTREME":"Oficios históricos extremos desde la Antigüedad hasta la era moderna","MULTIVERSE_DEITY_JOB":"Arquitectos del multiverso, futuro lejano y espacio-tiempo","MULTIVERSE_GOD":"Arquitectos del multiverso, futuro lejano y espacio-tiempo","PAST_EXTINCT_JOB":"Oficios extintos a lo largo de la historia","PLANETARY_TERRAFORM":"Terraformación planetaria y líderes de rescate global","ROOM_NEET_SURVIVAL":"Supervivencia en habitación y ocio extremo","SPACE_GALACTIC_CORP":"Ciencia ficción, exploración espacial y diplomacia alienígena","SPACE_SCIFI_JOB":"Ciencia ficción, colonización espacial y contacto galáctico","TOURISM_EVENT":"Turismo insólito y agentes de eventos especiales","TOURISM_EVENT_MERCHANT":"Atracciones turísticas curiosas y personal de festivales","TYCOON_LUXURY":"Multimillonarios, cargos de lujo y ejecutivos VIP","WEIRD_BIZ_TRADE":"Negocios absurdos y mercaderes singulares del mundo"},"dockKeyboardHint":"💡 Usa las flechas Izquierda/Derecha (← / →) para cambiar de nivel y Espacio para explorar al azar.","enterHouseBtn":"Ver este trabajo y su foto 👉","enterNameToast":"¡Por favor, introduce un nombre!","footer":{"brand":"El Trabajo Ideal Para Ti (MyJob)","consent":"Configuración de privacidad","contact":"Contacto","desc":"Un divertido test de compatibilidad laboral basado en el nombre, pensado únicamente para entretenimiento.","privacy":"Política de privacidad","terms":"Términos de servicio"},"guide":{"badBadge":"Niveles 0 ~ 499","badDesc":"Limpiador de jaulas de leones en el Coliseo con las manos desnudas, reportero congelado en plena nevada y ermitaño de cuarto durante 10 años, entre otras locuras.","badTitle":"💀 Trabajos Pesadilla Extremos","goodBadge":"Niveles 500 ~ 1.000","goodDesc":"Cuidador de isla tropical privada, hacker ético multimillonario en criptomonedas, director de terraformación de Marte y arquitecto del multiverso.","goodTitle":"🌟 Trabajos Soñados Extremos","ruleBadge":"Alternancia por nivel","ruleDesc":"Los <strong>niveles pares</strong> muestran profesiones reales o históricas; los <strong>niveles impares</strong> presentan roles de ciencia ficción y fantasía, alternando exactamente en cada nivel.","ruleTitle":"🏛️ Real 50% ↔ 🦄 Ficción 50%","sectionTitle":"💼 Guía de RR. HH. del Multiverso"},"imageLockedBadge":"🔒 La foto se desbloquea al entrar en la página","langSelectLabel":"Cambiar idioma","linkedNameBadge":"👤 Perfil destacado: {name}","loadingText":"El director de RR. HH. IA está consultando el registro del multiverso...","loadingWithName":"El director de RR. HH. IA está evaluando el puesto de [{name}]...","nameInputAria":"Introduce un nombre para evaluar","nextHouseBtn":"Siguiente trabajo ▶","photoDiaryLink":"Diario de fotos","photoDiaryTitle":"Ir al Diario de fotos","prevHouseBtn":"◀ Trabajo anterior","previewEnterArrow":"Ver foto ›","randomDiceTitle":"🎲 Tirar el dado para un nombre aleatorio","randomDiceToast":"🎲 ¡Nombre aleatorio '{name}' asignado!","randomHouseBtn":"🎲 Trabajo aleatorio","refreshChipsTitle":"Obtener nuevos nombres sugeridos","refreshChipsToast":"🔄 ¡Los nombres sugeridos se han actualizado!","returnMyHouseDefault":"Volver a mi trabajo original","returnMyHouseText":"Volver a mi trabajo ({name} · Lv.{level})","scrollFilterAll":"Todos (0~1000)","scrollFilterBad":"💀 Pesadilla (Lv.0~499)","scrollFilterFiction":"🦄 Ficción 50%","scrollFilterGood":"🌟 Soñado (Lv.500~1000)","scrollFilterReal":"🏛️ Real 50%","scrollPreviewSubtitle":"Haz clic en cualquier título para abrir la ficha completa y la ilustración.","scrollPreviewTitle":"Lista de trabajos por nivel (clic para ver la foto)","scrollSubtitleAll":"Haz clic en cualquier título del nivel 0 al nivel {max} para ver detalles y fotos.","scrollSubtitleHigher":"Mostrando niveles superiores (Lv.{start}~{max}) al actual (Lv.{current}). Pulsa 'Todos (0~1000)' para ver desde el nivel 0.","seoDescWithName":"Carrera de por vida para {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"El trabajo ideal para {name}: {title} ({categoryLabel}) - imagen del trabajo de {name}","seoTitleWithName":"¿Qué trabajo va con {name}? {title} | Evaluación RR. HH. IA MyJob","shareModal":{"themeCyber":"Cyber Neón"}},"fr":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Ma maison","foodShort":"On mange quoi ?","jobShort":"Mon métier","carShort":"Ma voiture","photodiary":"Journal photo","footerHub":"✨ TellMyName Hub","footerHome":"🏠 La maison qui me va","footerFood":"🍱 On mange quoi aujourd'hui ?","footerJob":"💼 Trouver mon métier","footerCar":"🚗 Trouver ma voiture","footerPhotodiary":"📸 Journal photo"},"inlineStory":{"titleHome":"📸 Aperçu de l'image Instagram (exemple {name})","subHome":"Tapez simplement votre prénom ci-dessus pour créer aussitôt votre story Instagram de maison assortie !","titleJob":"📸 Aperçu de l'image Instagram (exemple {name})","subJob":"Tapez simplement votre prénom ci-dessus pour créer aussitôt votre story Instagram de métier assorti !","titleCar":"📸 Aperçu de l'image Instagram (exemple {name})","subCar":"Tapez simplement votre prénom ci-dessus pour créer aussitôt votre story Instagram de voiture assortie !","downloadBtn":"📥 Enregistrer cette image Instagram","themeSunset":"Coucher de soleil","themeCert":"Certificat","themeCyber":"Néon"},"whitepaper":{"art4Title":"🏆 4. Guide du tournoi métiers : extrêmes vs de rêve","art4P1":"Comparez 1 001 métiers en tournoi de 16 à 256 choix. Choisissez le poste supportable dans les niveaux extrêmes 0–499 ou le métier très bien payé que vous refuseriez malgré tout dans les niveaux 500–1 000.","art4P2":"Partagez le même lien de tableau pour comparer vos préférences de carrière avec vos amis sur la même sélection.","art1P1":"MyJob est un test ludique sans inscription pour découvrir un métier insolite à partir d'un simple nom. Tapez votre prénom ou celui de vos amis, de votre famille ou de vos célébrités préférées ! Notre algorithme associe votre nom à l'un des 1 001 métiers les plus fous, du niveau 0 au niveau 1 000.","art1P2":"Changer une seule lettre suffit à bouleverser votre destin, du job le plus infernal à la carrière la plus fastueuse. Un même nom donne toujours le même résultat : comparez vos tirages entre amis !","art1Title":"💼 1. Entrez un nom et découvrez votre métier idéal pour rire","art2P1":"Ici, aucun travail de bureau banal. Du reporter figé dans une tempête de neige au hacker crypto en passant par le directeur de la terraformation de Mars, explorez 1 001 professions hilarantes et originales.","art2P2":"Les niveaux pairs (0, 2, 4...) réunissent des métiers réels ou historiques, tandis que les niveaux impairs (1, 3, 5...) mettent en scène des rôles de science-fiction et de fantasy, avec une alternance parfaite 50/50.","art2Title":"⚡ 2. Fini le métro-boulot-dodo ! 1 001 métiers déjantés","art3P1":"MyJob ne conserve ni nom ni historique de recherche sur ses serveurs. Chaque résultat est calculé instantanément dans votre navigateur et disparaît dès que vous quittez la page.","art3P2":"Les époques, salaires estimés, missions et avis du DRH IA sont purement fictifs et conçus pour vous faire sourire. Enregistrez votre carte résultat et partagez-la avec vos amis !","art3Title":"🛡️ 3. Un test amusant et sûr, sans stockage de données personnelles","mainTitle":"À propos de MyJob — Test ludique de métier par le nom","tag":"GUIDE LUDIQUE DES MÉTIERS"},"adBadgeFooter":"PUB · GOOGLE ADSENSE (Zone publicitaire inférieure)","adBadgeMain":"PUB · GOOGLE ADSENSE (Annonce sous le métier suggéré)","adBadgeTop":"PUB · GOOGLE ADSENSE (Bannière publicitaire supérieure)","adHintInfeed":"Sponsorisé (Publicité sous la carte #{index})","categories":{"ABSURD_PRO_REAL":"Vrais métiers absurdes et reportages extrêmes","BACKSU_NEETS":"Ermites de chambre, flemmards et chômage insolite","BIZARRE_PARTTIME":"Petits boulots bizarres et marchands insolites du monde","BIZARRE_REAL_JOB":"Métiers insolites qui existent vraiment","CRYPTO_HACKER_TYCOON":"Hackers de génie et rois de la crypto","EARTH_MEGAPROJECT":"Mégaprojets planétaires et commandants du salut humain","EXTREME_3D_LABOR":"Travaux extrêmes, pénibles et dangereux","EXTREME_JOURNALISM":"Journalisme extrême, terrain et reportages insolites","FANTASY_MEDIA_JOB":"Métiers de la fantasy, du cinéma, des mangas et romans","FICTION_NOVEL_MOVIE":"Métiers fictifs de films, romans et univers fantastiques","GLOBAL_VIP_EXECUTIVE":"Milliardaires, emplois ultra-luxe et privilèges exécutifs","HACKER_UNDERGROUND":"Hackers de génie, monde souterrain et génies crypto","HISTORICAL_EXTREME":"Métiers historiques extrêmes de l'Antiquité à l'époque moderne","MULTIVERSE_DEITY_JOB":"Architectes du multivers, du futur lointain et de l'espace-temps","MULTIVERSE_GOD":"Architectes du multivers, du futur lointain et de l'espace-temps","PAST_EXTINCT_JOB":"Métiers disparus de l'histoire ancienne à moderne","PLANETARY_TERRAFORM":"Terraformation planétaire et commandants de l'humanité","ROOM_NEET_SURVIVAL":"Survie en chambre et inactivité légendaire","SPACE_GALACTIC_CORP":"Science-fiction, conquête spatiale et diplomatie extraterrestre","SPACE_SCIFI_JOB":"Science-fiction, exploration spatiale et contact alien","TOURISM_EVENT":"Tourisme insolite et agents d'événements spéciaux","TOURISM_EVENT_MERCHANT":"Attractions touristiques originales et animateurs de festivals","TYCOON_LUXURY":"Milliardaires, postes ultra-VIP et grand luxe","WEIRD_BIZ_TRADE":"Commerces absurdes et marchands singuliers du monde"},"dockKeyboardHint":"💡 Utilisez les flèches Gauche/Droite (← / →) pour changer de niveau, Espace pour explorer au hasard.","enterHouseBtn":"Voir ce métier et sa photo 👉","enterNameToast":"Veuillez saisir un nom !","footer":{"brand":"Le Métier Qui Vous Va (MyJob)","consent":"Paramètres de confidentialité","contact":"Contact","desc":"Un test ludique de compatibilité professionnelle basé sur le nom, conçu uniquement pour le divertissement.","privacy":"Politique de confidentialité","terms":"Conditions d'utilisation"},"guide":{"badBadge":"Niveaux 0 ~ 499","badDesc":"Nettoyeur de cages de lions au Colisée à mains nues, reporter glacé en pleine tempête de neige, ermite de chambre depuis 10 ans et autres corvées incroyables.","badTitle":"💀 Métiers Cauchemardesques Extrêmes","goodBadge":"Niveaux 500 ~ 1 000","goodDesc":"Gardien d'île privée tropicale, hacker éthique ayant récupéré des milliards en crypto, directeur de la terraformation de Mars et architecte du multivers.","goodTitle":"🌟 Métiers de Rêve Extrêmes","ruleBadge":"Alternance à chaque niveau","ruleDesc":"Les <strong>niveaux pairs</strong> présentent des métiers réels ou historiques, tandis que les <strong>niveaux impairs</strong> proposent des carrières de science-fiction et de fantasy, en alternance stricte à chaque niveau.","ruleTitle":"🏛️ Réel 50% ↔ 🦄 Fiction 50%","sectionTitle":"💼 Guide RH du Multivers"},"imageLockedBadge":"🔒 La photo se débloque en visitant la page","langSelectLabel":"Changer de langue","linkedNameBadge":"👤 Profil associé : {name}","loadingText":"Le DRH IA consulte le registre des carrières du multivers...","loadingWithName":"Le DRH IA examine l'affectation de [{name}]...","nameInputAria":"Saisissez un nom à évaluer","nextHouseBtn":"Métier suivant ▶","photoDiaryLink":"Journal photo","photoDiaryTitle":"Aller au Journal photo","prevHouseBtn":"◀ Métier précédent","previewEnterArrow":"Voir la photo ›","randomDiceTitle":"🎲 Lancer le dé pour un nom aléatoire","randomDiceToast":"🎲 Nom aléatoire « {name} » affecté !","randomHouseBtn":"🎲 Métier aléatoire","refreshChipsTitle":"Afficher de nouveaux noms populaires","refreshChipsToast":"🔄 Les noms suggérés ont été actualisés !","returnMyHouseDefault":"Revenir à mon métier d'origine","returnMyHouseText":"Revenir à mon métier ({name} · Lv.{level})","scrollFilterAll":"Tous (0~1000)","scrollFilterBad":"💀 Cauchemar (Lv.0~499)","scrollFilterFiction":"🦄 Fiction 50%","scrollFilterGood":"🌟 Rêve (Lv.500~1000)","scrollFilterReal":"🏛️ Réel 50%","scrollPreviewSubtitle":"Cliquez sur un titre pour ouvrir la fiche complète et voir l'illustration.","scrollPreviewTitle":"Liste des métiers par niveau (cliquer pour voir la photo)","scrollSubtitleAll":"Cliquez sur n'importe quel titre du niveau 0 au niveau {max} pour voir les détails et photos.","scrollSubtitleHigher":"Affichage des niveaux supérieurs (Lv.{start}~{max}) au niveau actuel (Lv.{current}). Cliquez sur « Tous (0~1000) » pour tout voir dès le niveau 0.","seoDescWithName":"Carrière idéale pour {name} : {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Le métier idéal pour {name} : {title} ({categoryLabel}) - image du métier de {name}","seoTitleWithName":"Quel métier va à {name} ? {title} | Évaluation RH IA MyJob","shareModal":{"themeCyber":"Cyber Néon"}},"de":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Mein Haus","foodShort":"Was essen?","jobShort":"Mein Job","carShort":"Mein Auto","photodiary":"Fototagebuch","footerHub":"✨ TellMyName Hub","footerHome":"🏠 Mein passendes Haus","footerFood":"🍱 Was essen wir heute?","footerJob":"💼 Meinen Job finden","footerCar":"🚗 Mein Auto finden","footerPhotodiary":"📸 Fototagebuch"},"inlineStory":{"titleHome":"📸 Instagram-Vorschaubild (Beispiel: {name})","subHome":"Gib einfach oben deinen Namen ein, um sofort dein passendes Haus-Bild für Instagram Stories zu erstellen!","titleJob":"📸 Instagram-Vorschaubild (Beispiel: {name})","subJob":"Gib einfach oben deinen Namen ein, um sofort dein passendes Job-Bild für Instagram Stories zu erstellen!","titleCar":"📸 Instagram-Vorschaubild (Beispiel: {name})","subCar":"Gib einfach oben deinen Namen ein, um sofort dein passendes Auto-Bild für Instagram Stories zu erstellen!","downloadBtn":"📥 Dieses Instagram-Bild speichern","themeSunset":"Abendrot","themeCert":"Urkunde","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Job-Turnier-Guide: Extremjobs vs. Traumjobs","art4P1":"Vergleiche 1.001 Berufe im K.-o.-Turnier von 16 bis 256 Teilnehmern. Wähle den erträglichsten Job aus den Extremstufen 0–499 oder den Spitzenverdiener-Job, den du überraschend meiden würdest, aus den Stufen 500–1.000.","art4P2":"Teile denselben Turnierplan-Link, um deine Berufsvorlieben mit Freunden bei identischer Auswahl zu vergleichen.","art1P1":"MyJob ist ein spaßiger Berufstest ohne Anmeldung. Gib einfach deinen Namen oder den von Freunden, Familie und Stars ein! Unser Algorithmus ordnet deinen Namen einem von 1.001 verrückten Berufen von Stufe 0 bis Stufe 1.000 zu.","art1P2":"Schon ein einziger anderer Buchstabe kann dein Schicksal vom schlimmsten Horrorjob zum luxuriösen Traumkarriere-Level drehen. Derselbe Name liefert immer dasselbe Ergebnis – ideal zum Vergleichen mit Freunden!","art1Title":"💼 1. Einfach Namen eingeben! Deinen Wunschberuf zum Spaß finden","art2P1":"Hier gibt es keine langweiligen Bürojobs. Vom Schneesturm-Reporter über den Krypto-Hacker bis hin zum Leiter des Mars-Terraformings erwarten dich 1.001 originelle und lustige Berufe.","art2P2":"Gerade Stufen (0, 2, 4...) zeigen echte und historische Berufe, während ungerade Stufen (1, 3, 5...) Sci-Fi- und Fantasy-Rollen im perfekten 50:50-Wechsel bieten.","art2Title":"⚡ 2. Schluss mit Büroalltag! 1.001 abgefahrene Karrieren","art3P1":"MyJob speichert weder Namen noch Suchverläufe auf Servern. Jedes Ergebnis wird sofort im Browser berechnet und beim Verlassen der Seite verworfen.","art3P2":"Alle Epochen, geschätzten Gehälter, Aufgaben und Urteile des KI-Personalleiters sind reine Unterhaltung für gute Laune und Fantasie. Speichere deine Karte und teile sie mit Freunden!","art3Title":"🛡️ 3. Sicherer Spaß ohne Speicherung persönlicher Daten","mainTitle":"Über MyJob — Unterhaltsamer Berufstest per Name","tag":"SPASS-RATGEBER FÜR BERUFE"},"adBadgeFooter":"ANZEIGE · GOOGLE ADSENSE (Unterer Werbebereich)","adBadgeMain":"ANZEIGE · GOOGLE ADSENSE (Werbung unter dem Jobvorschlag)","adBadgeTop":"ANZEIGE · GOOGLE ADSENSE (Oberes Werbebanner)","adHintInfeed":"Gesponsert (Anzeige unter Karte #{index})","categories":{"ABSURD_PRO_REAL":"Absurde echte Berufe & Extrem-Reportagen","BACKSU_NEETS":"Zimmer-Einsiedler, Stubenhocker & kuriose Arbeitslosigkeit","BIZARRE_PARTTIME":"Bizarre Nebenjobs & schräge Händler weltweit","BIZARRE_REAL_JOB":"Kuriose Berufe, die es wirklich gibt","CRYPTO_HACKER_TYCOON":"Genie-Hacker & Krypto-Exzentriker","EARTH_MEGAPROJECT":"Planetare Megaprojekte & Retter der Menschheit","EXTREME_3D_LABOR":"Extreme Knochenarbeit & gefährliche Einsätze","EXTREME_JOURNALISM":"Extremjournalismus, Live-Einsätze & verrückte Reportagen","FANTASY_MEDIA_JOB":"Berufe aus Fantasy, Film, Anime & Romanen","FICTION_NOVEL_MOVIE":"Fiktive Berufe aus Filmen, Büchern & Fantasiewelten","GLOBAL_VIP_EXECUTIVE":"Milliardäre, Ultra-Luxus-Jobs & VIP-Privilegien","HACKER_UNDERGROUND":"Genie-Hacker, Untergrund-Szene & Krypto-Pioniere","HISTORICAL_EXTREME":"Extreme historische Berufe von der Antike bis zur Neuzeit","MULTIVERSE_DEITY_JOB":"Architekten der fernen Zukunft, des Multiversums & der Raumzeit","MULTIVERSE_GOD":"Architekten der fernen Zukunft, des Multiversums & der Raumzeit","PAST_EXTINCT_JOB":"Ausgestorbene Berufe aus der Menschheitsgeschichte","PLANETARY_TERRAFORM":"Planeten-Terraforming & globale Rettungskommandanten","ROOM_NEET_SURVIVAL":"Überleben im Zimmer & legendäres Nichtstun","SPACE_GALACTIC_CORP":"Sci-Fi, Raumfahrt & Alien-Diplomatie","SPACE_SCIFI_JOB":"Science-Fiction, Weltraumbesiedlung & galaktischer Kontakt","TOURISM_EVENT":"Außergewöhnlicher Tourismus & Spezial-Event-Agenten","TOURISM_EVENT_MERCHANT":"Skurrile Touristenattraktionen & Festival-Organisatoren","TYCOON_LUXURY":"Milliardäre, Luxusposten & Spitzen-VIP-Rollen","WEIRD_BIZ_TRADE":"Verrückte Geschäfte & schräge Straßenhändler"},"dockKeyboardHint":"💡 Mit den Pfeiltasten Links/Rechts (← / →) wechselst du die Stufe, mit der Leertaste (Space) erkundest du zufällig.","enterHouseBtn":"Diesen Beruf & Foto ansehen 👉","enterNameToast":"Bitte gib einen Namen ein!","footer":{"brand":"Der Beruf, der zu dir passt (MyJob)","consent":"Datenschutzeinstellungen","contact":"Kontakt","desc":"Ein unterhaltsamer Namens-Berufstest und Karriere-Vergleich ausschließlich zu Spaß- und Unterhaltungszwecken.","privacy":"Datenschutzerklärung","terms":"Nutzungsbedingungen"},"guide":{"badBadge":"Stufen 0 ~ 499","badDesc":"Löwenkäfigreiniger im Kolosseum mit bloßen Händen, im Schneesturm eingefrorene Reporter und 10-jährige Zimmer-Einsiedler.","badTitle":"💀 Extreme Albtraum-Jobs","goodBadge":"Stufen 500 ~ 1.000","goodDesc":"Verwalter einer privaten Tropeninsel, Krypto-Whitehat-Hacker in Milliardenhöhe, Mars-Terraforming-Direktor und Multiversum-Architekt.","goodTitle":"🌟 Extreme Traumjobs","ruleBadge":"Wechsel jede Stufe","ruleDesc":"<strong>Gerade Stufen</strong> zeigen reale oder historische Berufe, <strong>ungerade Stufen</strong> präsentieren Sci-Fi- und Fantasy-Karrieren – im strengen Wechsel Stufe für Stufe.","ruleTitle":"🏛️ Real 50% ↔ 🦄 Fiktion 50%","sectionTitle":"💼 Multiversum-HR-Karriereratgeber"},"imageLockedBadge":"🔒 Das Berufsfoto wird beim Öffnen der Seite freigeschaltet","langSelectLabel":"Sprache ändern","linkedNameBadge":"👤 Top-Treffer: {name}","loadingText":"Der KI-Personalleiter durchsucht das Multiversum-Berufsregister...","loadingWithName":"Der KI-Personalleiter prüft die Zuweisung für [{name}]...","nameInputAria":"Namen zur Bewertung eingeben","nextHouseBtn":"Nächster Beruf ▶","photoDiaryLink":"Fototagebuch","photoDiaryTitle":"Zum Fototagebuch","prevHouseBtn":"◀ Vorheriger Beruf","previewEnterArrow":"Foto ansehen ›","randomDiceTitle":"🎲 Würfeln für einen zufälligen Namen","randomDiceToast":"🎲 Zufallsname '{name}' wurde zugewiesen!","randomHouseBtn":"🎲 Zufälliger Beruf","refreshChipsTitle":"Neue Namensvorschläge laden","refreshChipsToast":"🔄 Vorgeschlagene Namen wurden aktualisiert!","returnMyHouseDefault":"Zu meinem ursprünglichen Beruf zurückkehren","returnMyHouseText":"Zurück zu meinem Beruf ({name} · Lv.{level})","scrollFilterAll":"Alle (0~1000)","scrollFilterBad":"💀 Albtraum (Lv.0~499)","scrollFilterFiction":"🦄 Fiktion 50%","scrollFilterGood":"🌟 Traumjob (Lv.500~1000)","scrollFilterReal":"🏛️ Real 50%","scrollPreviewSubtitle":"Klicke auf einen Titel, um die vollständige Karte und Illustration zu öffnen.","scrollPreviewTitle":"Berufsliste nach Stufen (klicken für Foto)","scrollSubtitleAll":"Klicke auf einen beliebigen Titel von Stufe 0 bis Stufe {max}, um Details und Fotos zu sehen.","scrollSubtitleHigher":"Es werden höhere Stufen (Lv.{start}~{max}) als deine aktuelle Stufe (Lv.{current}) angezeigt. Klicke auf 'Alle (0~1000)', um ab Stufe 0 zu sehen.","seoDescWithName":"Lebenskarriere für {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Der passende Beruf für {name}: {title} ({categoryLabel}) - Berufsbild von {name}","seoTitleWithName":"Welcher Beruf passt zu {name}? {title} | MyJob KI-HR-Bewertung","shareModal":{"themeCyber":"Cyber-Neon"}},"it":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"La mia casa","foodShort":"Cosa mangio?","jobShort":"Il mio lavoro","carShort":"La mia auto","photodiary":"Diario foto","footerHub":"✨ TellMyName Hub","footerHome":"🏠 La casa che fa per me","footerFood":"🍱 Cosa mangio oggi?","footerJob":"💼 Trova il mio lavoro","footerCar":"🚗 Trova la mia auto","footerPhotodiary":"📸 Diario foto"},"inlineStory":{"titleHome":"📸 Anteprima immagine Instagram (esempio {name})","subHome":"Scrivi il tuo nome nella barra sopra per creare subito la storia Instagram della casa adatta a te!","titleJob":"📸 Anteprima immagine Instagram (esempio {name})","subJob":"Scrivi il tuo nome nella barra sopra per creare subito la storia Instagram del lavoro adatto a te!","titleCar":"📸 Anteprima immagine Instagram (esempio {name})","subCar":"Scrivi il tuo nome nella barra sopra per creare subito la storia Instagram dell'auto adatta a te!","downloadBtn":"📥 Salva subito questa immagine Instagram","themeSunset":"Tramonto","themeCert":"Certificato","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Guida al torneo dei lavori: estremi vs da sogno","art4P1":"Metti a confronto 1.001 lavori in un torneo da 16 a 256 partecipanti. Scegli l'impiego più sopportabile tra i livelli estremi 0–499 o il ruolo super pagato che rifiuteresti comunque tra i livelli 500–1.000.","art4P2":"Condividi lo stesso link del tabellone per confrontare le preferenze lavorative con gli amici sulla stessa selezione.","art1P1":"MyJob è un test divertente senza registrazione per scoprire un mestiere insolito inserendo solo un nome. Prova con il tuo, quello degli amici, dei familiari o delle tue celebrità preferite! L'algoritmo ti abbina a una delle 1.001 professioni dal Livello 0 al Livello 1.000.","art1P2":"Basta cambiare una lettera per passare dal lavoro più assurdo a una carriera da sogno ultra-milionaria. Lo stesso nome restituisce sempre lo stesso risultato: confrontati con gli amici!","art1Title":"💼 1. Inserisci un nome! Scopri il tuo lavoro ideale per gioco","art2P1":"Qui non troverai noiosi lavori d'ufficio. Dal reporter travolto dalla neve all'hacker delle criptovalute fino al capo della terraformazione di Marte, scopri 1.001 professioni irresistibili.","art2P2":"I livelli pari (0, 2, 4...) propongono mestieri reali o storici, mentre i dispari (1, 3, 5...) danno vita a ruoli di fantascienza e fantasy in alternanza perfetta 50:50.","art2Title":"⚡ 2. Addio ufficio noioso! 1.001 carriere straordinarie","art3P1":"MyJob non memorizza alcun nome o cronologia di ricerca sui server. Ogni risultato viene elaborato all'istante nel browser e sparisce appena chiudi la pagina.","art3P2":"Epoche, stipendi stimati, mansioni e commenti del direttore HR IA sono puro intrattenimento pensato per far sorridere. Salva la tua scheda e condividila con gli amici!","art3Title":"🛡️ 3. Divertimento sicuro senza salvataggio di dati personali","mainTitle":"Informazioni su MyJob — Test divertente del lavoro dal nome","tag":"GUIDA DIVERTENTE AI MESTIERI"},"adBadgeFooter":"ANNUNCIO · GOOGLE ADSENSE (Area pubblicitaria inferiore)","adBadgeMain":"ANNUNCIO · GOOGLE ADSENSE (Annuncio sotto il lavoro consigliato)","adBadgeTop":"ANNUNCIO · GOOGLE ADSENSE (Banner pubblicitario superiore)","adHintInfeed":"Sponsorizzato (Annuncio sotto la scheda #{index})","categories":{"ABSURD_PRO_REAL":"Veri mestieri assurdi e reportage estremi","BACKSU_NEETS":"Eremiti da cameretta, ozio totale e disoccupazione curiosa","BIZARRE_PARTTIME":"Lavoretti bizzarri e commercianti insoliti nel mondo","BIZARRE_REAL_JOB":"Lavori strani che esistono davvero","CRYPTO_HACKER_TYCOON":"Hacker geniali ed eccentrici delle criptovalute","EARTH_MEGAPROJECT":"Megaprogetti planetari e comandanti dell'umanità","EXTREME_3D_LABOR":"Lavoro estremo, faticoso e ad alto rischio","EXTREME_JOURNALISM":"Giornalismo estremo, dirette e reportage fuori dal comune","FANTASY_MEDIA_JOB":"Mestieri di fantasy, cinema, anime e romanzi","FICTION_NOVEL_MOVIE":"Professioni immaginarie di film, libri e fantasia","GLOBAL_VIP_EXECUTIVE":"Miliardari, lavori extra-lusso e privilegi VIP","HACKER_UNDERGROUND":"Hacker geniali, mondo sotterraneo e maestri crypto","HISTORICAL_EXTREME":"Mestieri storici estremi dall'antichità all'era moderna","MULTIVERSE_DEITY_JOB":"Architetti del futuro remoto, multiverso e spaziotempo","MULTIVERSE_GOD":"Architetti del futuro remoto, multiverso e spaziotempo","PAST_EXTINCT_JOB":"Antichi mestieri scomparsi nella storia","PLANETARY_TERRAFORM":"Terraformazione planetaria e leader della salvezza globale","ROOM_NEET_SURVIVAL":"Sopravvivenza in stanza e inattività leggendaria","SPACE_GALACTIC_CORP":"Fantascienza, esplorazione spaziale e diplomazia aliena","SPACE_SCIFI_JOB":"Fantascienza, colonizzazione spaziale e contatto galattico","TOURISM_EVENT":"Turismo insolito e agenti di eventi speciali","TOURISM_EVENT_MERCHANT":"Attrazioni turistiche originali e animatori di festival","TYCOON_LUXURY":"Miliardari, incarichi di lusso e ruoli VIP","WEIRD_BIZ_TRADE":"Affari assurdi e mercanti singolari del mondo"},"dockKeyboardHint":"💡 Usa le frecce Sinistra/Destra (← / →) per cambiare livello e Spazio per esplorare a caso.","enterHouseBtn":"Scopri questo lavoro e guarda la foto 👉","enterNameToast":"Per favore, inserisci un nome!","footer":{"brand":"Il Lavoro Che Fa Per Te (MyJob)","consent":"Impostazioni privacy","contact":"Contatti","desc":"Un divertente test di abbinamento professionale basato sul nome, realizzato solo per intrattenimento.","privacy":"Informativa sulla privacy","terms":"Termini di servizio"},"guide":{"badBadge":"Livelli 0 ~ 499","badDesc":"Pulitore di gabbie dei leoni al Colosseo a mani nude, reporter congelato sotto la bufera di neve ed eremita di stanza da 10 anni.","badTitle":"💀 Lavori da Incubo Estremi","goodBadge":"Livelli 500 ~ 1.000","goodDesc":"Custode di isola tropicale privata, hacker etico multimiliardario in criptovalute, direttore della terraformazione di Marte e architetto del multiverso.","goodTitle":"🌟 Lavori dei Sogni Estremi","ruleBadge":"Alternanza ogni livello","ruleDesc":"I <strong>livelli pari</strong> mostrano mestieri reali o storici; i <strong>livelli dispari</strong> presentano ruoli di fantascienza e fantasy, alternandosi esattamente a ogni livello.","ruleTitle":"🏛️ Reale 50% ↔ 🦄 Finzione 50%","sectionTitle":"💼 Guida HR del Multiverso"},"imageLockedBadge":"🔒 La foto si sblocca aprendo la pagina","langSelectLabel":"Cambia lingua","linkedNameBadge":"👤 Profilo associato: {name}","loadingText":"Il direttore HR IA sta consultando il registro del multiverso...","loadingWithName":"Il direttore HR IA sta valutando l'assegnazione per [{name}]...","nameInputAria":"Inserisci un nome da valutare","nextHouseBtn":"Lavoro successivo ▶","photoDiaryLink":"Diario Fotografico","photoDiaryTitle":"Vai al Diario Fotografico","prevHouseBtn":"◀ Lavoro precedente","previewEnterArrow":"Vedi foto ›","randomDiceTitle":"🎲 Tira il dado per un nome casuale","randomDiceToast":"🎲 Nome casuale '{name}' assegnato!","randomHouseBtn":"🎲 Lavoro casuale","refreshChipsTitle":"Mostra nuovi nomi consigliati","refreshChipsToast":"🔄 Nomi consigliati aggiornati!","returnMyHouseDefault":"Torna al mio lavoro originale","returnMyHouseText":"Torna al mio lavoro ({name} · Lv.{level})","scrollFilterAll":"Tutti (0~1000)","scrollFilterBad":"💀 Incubo (Lv.0~499)","scrollFilterFiction":"🦄 Finzione 50%","scrollFilterGood":"🌟 Sogno (Lv.500~1000)","scrollFilterReal":"🏛️ Reale 50%","scrollPreviewSubtitle":"Clicca su qualsiasi titolo per aprire la scheda completa e l'illustrazione.","scrollPreviewTitle":"Elenco lavori per livello (clicca per la foto)","scrollSubtitleAll":"Clicca su qualsiasi titolo dal Livello 0 al Livello {max} per vedere dettagli e foto.","scrollSubtitleHigher":"Stai vedendo i livelli superiori (Lv.{start}~{max}) rispetto al livello attuale (Lv.{current}). Clicca 'Tutti (0~1000)' per vedere dal Livello 0.","seoDescWithName":"Carriera ideale per {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Il lavoro adatto a {name}: {title} ({categoryLabel}) - immagine del lavoro di {name}","seoTitleWithName":"Quale lavoro si addice a {name}? {title} | Valutazione HR IA MyJob","shareModal":{"themeCyber":"Cyber Neon"}},"pt":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Minha casa","foodShort":"O que comer?","jobShort":"Meu trabalho","carShort":"Meu carro","photodiary":"Diário de fotos","footerHub":"✨ TellMyName Hub","footerHome":"🏠 A casa que combina comigo","footerFood":"🍱 O que comer hoje?","footerJob":"💼 Encontrar meu trabalho","footerCar":"🚗 Encontrar meu carro","footerPhotodiary":"📸 Diário de fotos"},"inlineStory":{"titleHome":"📸 Prévia da imagem para Instagram (exemplo {name})","subHome":"Basta digitar seu nome acima para gerar na hora a imagem para stories do Instagram com a casa ideal para você!","titleJob":"📸 Prévia da imagem para Instagram (exemplo {name})","subJob":"Basta digitar seu nome acima para gerar na hora a imagem para stories do Instagram com o trabalho ideal para você!","titleCar":"📸 Prévia da imagem para Instagram (exemplo {name})","subCar":"Basta digitar seu nome acima para gerar na hora a imagem para stories do Instagram com o carro ideal para você!","downloadBtn":"📥 Salvar esta imagem para Instagram","themeSunset":"Pôr do sol","themeCert":"Certificado","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Guia do torneio de empregos: extremos vs. dos sonhos","art4P1":"Compare 1.001 profissões em um torneio de 16 a 256 opções. Escolha a vaga ainda aceitável entre os níveis extremos 0–499 ou o cargo milionário que você recusaria entre os níveis 500–1.000.","art4P2":"Compartilhe o mesmo link de chaves para comparar preferências de carreira com amigos na mesma disputa.","art1P1":"O MyJob é um teste divertido sem cadastro para descobrir uma profissão inusitada apenas digitando um nome. Teste com o seu nome, de amigos, familiares ou celebridades! Nosso algoritmo combina seu nome com uma entre 1.001 profissões criativas do Nível 0 ao Nível 1.000.","art1P2":"Mudar uma única letra pode transformar completamente o resultado, de um trabalho caótico a uma carreira bilionária dos sonhos. O mesmo nome sempre gera o mesmo resultado — compare com os amigos e divirta-se!","art1Title":"💼 1. Basta digitar um nome! Descubra sua profissão por diversão","art2P1":"Esqueça empregos de escritório comuns. De repórter congelado em nevascas a hacker recuperador de criptomoedas e líder da terraformação em Marte, há 1.001 profissões originais e bem-humoradas.","art2P2":"Os níveis pares (0, 2, 4...) reúnem profissões reais ou históricas, enquanto os ímpares (1, 3, 5...) trazem funções de ficção científica e fantasia, alternando 50:50 a cada nível.","art2Title":"⚡ 2. Nada de trabalho entediante! 1.001 carreiras bizarras","art3P1":"O MyJob não armazena nenhum nome ou histórico de busca em servidores. Tudo é calculado na hora no navegador e apagado assim que você fecha a página.","art3P2":"Épocas, salários estimados, tarefas e pareceres do RH IA são conteúdos criados para arrancar risadas e estimular a imaginação. Salve seu cartão e compartilhe nas redes sociais!","art3Title":"🛡️ 3. Diversão segura sem armazenamento de dados pessoais","mainTitle":"Sobre o MyJob — Teste divertido de profissão pelo nome","tag":"GUIA DIVERTIDO DE PROFISSÕES"},"adBadgeFooter":"ANÚNCIO · GOOGLE ADSENSE (Área de anúncio inferior)","adBadgeMain":"ANÚNCIO · GOOGLE ADSENSE (Anúncio abaixo da profissão)","adBadgeTop":"ANÚNCIO · GOOGLE ADSENSE (Banner publicitário superior)","adHintInfeed":"Patrocinado (Anúncio abaixo do card #{index})","categories":{"ABSURD_PRO_REAL":"Profissões reais absurdas e reportagens extremas","BACKSU_NEETS":"Eremitas de quarto, preguiça máxima e desemprego peculiar","BIZARRE_PARTTIME":"Trabalhos temporários bizarros e comerciantes curiosos","BIZARRE_REAL_JOB":"Profissões curiosas que existem de verdade","CRYPTO_HACKER_TYCOON":"Hackers geniais e figuras excêntricas das criptomoedas","EARTH_MEGAPROJECT":"Megaprojetos planetários e comandantes da humanidade","EXTREME_3D_LABOR":"Trabalho pesado, extremo e de alto risco","EXTREME_JOURNALISM":"Jornalismo extremo, coberturas arriscadas e curiosas","FANTASY_MEDIA_JOB":"Profissões de fantasia, cinema, anime e literatura","FICTION_NOVEL_MOVIE":"Profissões fictícias de filmes, livros e universos mágicos","GLOBAL_VIP_EXECUTIVE":"Bilionários, empregos de luxo e privilégios VIP","HACKER_UNDERGROUND":"Hackers geniais, submundo digital e especialistas crypto","HISTORICAL_EXTREME":"Profissões extremas da Antiguidade à era moderna","MULTIVERSE_DEITY_JOB":"Arquitetos do multiverso, futuro distante e espaço-tempo","MULTIVERSE_GOD":"Arquitetos do multiverso, futuro distante e espaço-tempo","PAST_EXTINCT_JOB":"Profissões extintas ao longo da história","PLANETARY_TERRAFORM":"Terraformação planetária e liderança de salvamento global","ROOM_NEET_SURVIVAL":"Sobrevivência no quarto e ócio extraordinário","SPACE_GALACTIC_CORP":"Ficção científica, exploração espacial e diplomacia alienígena","SPACE_SCIFI_JOB":"Ficção científica, colonização espacial e contato intergaláctico","TOURISM_EVENT":"Turismo inusitado e agentes de eventos especiais","TOURISM_EVENT_MERCHANT":"Atrações turísticas curiosas e equipe de festivais","TYCOON_LUXURY":"Bilionários, cargos de alto luxo e executivos VIP","WEIRD_BIZ_TRADE":"Negócios bizarros e mercadores exóticos pelo mundo"},"dockKeyboardHint":"💡 Use as setas Esquerda/Direita (← / →) para navegar e Barra de Espaço para sortear.","enterHouseBtn":"Ver detalhes e foto desta profissão 👉","enterNameToast":"Por favor, digite um nome!","footer":{"brand":"A Profissão Que Combina Com Você (MyJob)","consent":"Configurações de privacidade","contact":"Contato","desc":"Um teste divertido de combinação de profissões pelo nome, feito apenas para entretenimento.","privacy":"Política de privacidade","terms":"Termos de serviço"},"guide":{"badBadge":"Níveis 0 ~ 499","badDesc":"Limpador de jaulas de leões no Coliseu com as mãos nuas, repórter congelado em nevasca e eremita de quarto há 10 anos, entre outras tarefas absurdas.","badTitle":"💀 Empregos Pesadelo Extremos","goodBadge":"Níveis 500 ~ 1.000","goodDesc":"Caseiro de ilha tropical paradisíaca, hacker ético bilionário em criptomoedas, diretor de terraformação de Marte e arquiteto do multiverso.","goodTitle":"🌟 Empregos dos Sonhos Extremos","ruleBadge":"Alternância a cada nível","ruleDesc":"Os <strong>níveis pares</strong> trazem profissões reais ou históricas; os <strong>níveis ímpares</strong> trazem carreiras de ficção científica e fantasia, alternando rigorosamente a cada nível.","ruleTitle":"🏛️ Real 50% ↔ 🦄 Ficção 50%","sectionTitle":"💼 Guia de RH do Multiverso"},"imageLockedBadge":"🔒 A foto é liberada ao abrir a página","langSelectLabel":"Alterar idioma","linkedNameBadge":"👤 Nome em destaque: {name}","loadingText":"O Diretor de RH IA está consultando o registro do multiverso...","loadingWithName":"O Diretor de RH IA está avaliando o cargo de [{name}]...","nameInputAria":"Digite um nome para avaliar","nextHouseBtn":"Próxima profissão ▶","photoDiaryLink":"Diário de Fotos","photoDiaryTitle":"Ir para o Diário de Fotos","prevHouseBtn":"◀ Profissão anterior","previewEnterArrow":"Ver foto ›","randomDiceTitle":"🎲 Rolar o dado para um nome aleatório","randomDiceToast":"🎲 Nome aleatório '{name}' designado!","randomHouseBtn":"🎲 Profissão aleatória","refreshChipsTitle":"Gerar novos nomes sugeridos","refreshChipsToast":"🔄 Os nomes sugeridos foram atualizados!","returnMyHouseDefault":"Voltar à minha profissão original","returnMyHouseText":"Voltar à minha profissão ({name} · Lv.{level})","scrollFilterAll":"Todos (0~1000)","scrollFilterBad":"💀 Pesadelo (Lv.0~499)","scrollFilterFiction":"🦄 Ficção 50%","scrollFilterGood":"🌟 Sonhos (Lv.500~1000)","scrollFilterReal":"🏛️ Real 50%","scrollPreviewSubtitle":"Clique em qualquer título para abrir a ficha completa e a ilustração.","scrollPreviewTitle":"Lista de profissões por nível (clique para ver a foto)","scrollSubtitleAll":"Clique em qualquer título do nível 0 ao nível {max} para ver detalhes e fotos.","scrollSubtitleHigher":"Mostrando níveis acima do atual (Lv.{current}): Lv.{start}~{max}. Clique em 'Todos (0~1000)' para ver desde o nível 0.","seoDescWithName":"Carreira vitalícia para {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"A profissão ideal para {name}: {title} ({categoryLabel}) - imagem da profissão de {name}","seoTitleWithName":"Qual profissão combina com {name}? {title} | Avaliação RH IA MyJob","shareModal":{"themeCyber":"Cyber Neon"}},"ru":{"nav":{"hub":"✨ TellMyName Хаб","homeShort":"Мой дом","foodShort":"Что поесть?","jobShort":"Моя работа","carShort":"Моя машина","photodiary":"Фотодневник","footerHub":"✨ TellMyName Хаб","footerHome":"🏠 Дом, который мне подходит","footerFood":"🍱 Что поесть сегодня?","footerJob":"💼 Найти мою работу","footerCar":"🚗 Найти мою машину","footerPhotodiary":"📸 Фотодневник"},"inlineStory":{"titleHome":"📸 Предпросмотр картинки для соцсетей (пример: {name})","subHome":"Просто введите имя в строку поиска выше, и вертикальная картинка с вашим домом будет готова!","titleJob":"📸 Предпросмотр картинки для соцсетей (пример: {name})","subJob":"Просто введите имя в строку поиска выше, и вертикальная картинка с вашей работой будет готова!","titleCar":"📸 Предпросмотр картинки для соцсетей (пример: {name})","subCar":"Просто введите имя в строку поиска выше, и вертикальная картинка с вашей машиной будет готова!","downloadBtn":"📥 Сохранить эту картинку","themeSunset":"Закат","themeCert":"Сертификат","themeCyber":"Неон"},"whitepaper":{"art4Title":"🏆 4. Гид по турниру профессий: экстремальные vs работы мечты","art4P1":"Сравните 1 001 профессию в турнире от 16 до 256 участников. Выберите работу, на которую ещё можно ходить, из уровней 0–499, или высокооплачиваемую должность, от которой вы бы отказались, из уровней 500–1 000.","art4P2":"Поделитесь ссылкой на ту же сетку, чтобы сравнить карьерные вкусы с друзьями на одинаковом списке.","art1P1":"MyJob — это весёлый тест без регистрации: просто введите имя, чтобы узнать необычную профессию. Попробуйте своё имя или имена друзей, родных и кумиров! Алгоритм подбирает результат среди 1 001 уникальной профессии от уровня 0 до 1 000.","art1P2":"Изменение всего одной буквы способно перенести вас из самой суровой работы к сказочной карьере мечты. Одно и то же имя всегда даёт одинаковый результат — сравните с друзьями!","art1Title":"💼 1. Просто введите имя! Найдите идеальную профессию ради смеха","art2P1":"Здесь нет скучной офисной рутины. От репортёра в снежную бурю до крипто-хакера и главы терраформирования Марса — вас ждёт 1 001 яркая и остроумная профессия.","art2P2":"Чётные уровни (0, 2, 4...) содержат реальные и исторические занятия, а нечётные (1, 3, 5...) — роли из научной фантастики и фэнтези с точным чередованием 50:50.","art2Title":"⚡ 2. Никакой скуки в офисе! 1 001 невероятная карьера","art3P1":"MyJob не сохраняет введённые имена и историю поиска на серверах. Все расчёты происходят мгновенно в браузере и исчезают после закрытия страницы.","art3P2":"Эпохи, предполагаемые зарплаты, обязанности и отзывы ИИ-директора по персоналу созданы исключительно для развлечения. Сохраните карточку и поделитесь ею с друзьями!","art3Title":"🛡️ 3. Безопасное развлечение без хранения личных данных","mainTitle":"О MyJob — весёлый тест профессий по имени","tag":"ГИД ПО ВЕСЁЛОМУ ПОДБОРУ ПРОФЕССИЙ"},"adBadgeFooter":"РЕКЛАМА · GOOGLE ADSENSE (Нижний рекламный блок)","adBadgeMain":"РЕКЛАМА · GOOGLE ADSENSE (Реклама под рекомендованной профессией)","adBadgeTop":"РЕКЛАМА · GOOGLE ADSENSE (Верхний рекламный баннер)","adHintInfeed":"Реклама (Под карточкой #{index})","categories":{"ABSURD_PRO_REAL":"Невероятные реальные профессии и экстремальные репортажи","BACKSU_NEETS":"Затворники, бездельники и курьёзная безработица","BIZARRE_PARTTIME":"Странные подработки и необычные торговцы мира","BIZARRE_REAL_JOB":"Удивительные профессии, существующие в реальности","CRYPTO_HACKER_TYCOON":"Гениальные хакеры и эксцентрики криптомира","EARTH_MEGAPROJECT":"Планетарные мегапроекты и командиры спасения человечества","EXTREME_3D_LABOR":"Экстремально тяжёлый и опасный физический труд","EXTREME_JOURNALISM":"Экстремальная журналистика, эфиры и дерзкие репортажи","FANTASY_MEDIA_JOB":"Профессии из фэнтези, кино, аниме и романов","FICTION_NOVEL_MOVIE":"Вымышленные профессии из фильмов, книг и фантастики","GLOBAL_VIP_EXECUTIVE":"Миллиардеры, сверхроскошная работа и VIP-привилегии","HACKER_UNDERGROUND":"Гениальные хакеры, теневая сеть и криптогении","HISTORICAL_EXTREME":"Экстремальные исторические профессии древности и нового времени","MULTIVERSE_DEITY_JOB":"Архитекторы сверхбудущего, мультивселенной и пространства-времени","MULTIVERSE_GOD":"Архитекторы сверхбудущего, мультивселенной и пространства-времени","PAST_EXTINCT_JOB":"Исчезнувшие профессии в истории человечества","PLANETARY_TERRAFORM":"Терраформирование планет и руководство спасением мира","ROOM_NEET_SURVIVAL":"Выживание в комнате и легендарное ничегонеделание","SPACE_GALACTIC_CORP":"Научная фантастика, освоение космоса и дипломатия с пришельцами","SPACE_SCIFI_JOB":"Научная фантастика, покорение космоса и контакт с инопланетянами","TOURISM_EVENT":"Необычный туризм и организаторы особых событий","TOURISM_EVENT_MERCHANT":"Экзотический туризм и агенты праздничных мероприятий","TYCOON_LUXURY":"Миллиардеры, работа мечты и элитные руководящие посты","WEIRD_BIZ_TRADE":"Абсурдный бизнес и необычные торговцы со всего света"},"dockKeyboardHint":"💡 Используйте стрелки влево/вправо (← / →) для смены уровня и пробел (Space) для случайного выбора.","enterHouseBtn":"Открыть профессию и посмотреть фото 👉","enterNameToast":"Пожалуйста, введите имя!","footer":{"brand":"Ваша идеальная профессия (MyJob)","consent":"Настройки конфиденциальности","contact":"Контакты","desc":"Развлекательный тест на совместимость профессий по имени и шуточный турнир карьеры.","privacy":"Политика конфиденциальности","terms":"Условия использования"},"guide":{"badBadge":"Уровни 0 ~ 499","badDesc":"Чистильщик львиных клеток в Колизее голыми руками, репортёр в ледяную бурю, десятилетний затворник и другие невероятные испытания.","badTitle":"💀 Экстремально кошмарная работа","goodBadge":"Уровни 500 ~ 1 000","goodDesc":"Смотритель частного тропического острова, белый хакер с миллиардами в криптовалюте, директор терраформирования Марса и архитектор мультивселенной.","goodTitle":"🌟 Экстремальная работа мечты","ruleBadge":"Чередование каждый уровень","ruleDesc":"На <strong>чётных уровнях</strong> представлены реальные или исторические профессии, а на <strong>нечётных уровнях</strong> — вымышленные роли из научной фантастики и фэнтези, строго чередуясь через один уровень.","ruleTitle":"🏛️ Реальность 50% ↔ 🦄 Вымысел 50%","sectionTitle":"💼 Справочник HR мультивселенной"},"imageLockedBadge":"🔒 Фото профессии откроется при переходе на страницу","langSelectLabel":"Сменить язык","linkedNameBadge":"👤 Главный пример: {name}","loadingText":"ИИ-директор по персоналу проверяет реестр профессий мультивселенной...","loadingWithName":"ИИ-директор по персоналу изучает назначение для [{name}]...","nameInputAria":"Введите имя для оценки","nextHouseBtn":"Следующая профессия ▶","photoDiaryLink":"Фотодневник","photoDiaryTitle":"Перейти в Фотодневник","prevHouseBtn":"◀ Предыдущая профессия","previewEnterArrow":"Смотреть фото ›","randomDiceTitle":"🎲 Бросить кубик для случайного имени","randomDiceToast":"🎲 Случайное имя «{name}» назначено!","randomHouseBtn":"🎲 Случайная профессия","refreshChipsTitle":"Показать новые рекомендуемые имена","refreshChipsToast":"🔄 Список имён обновлён!","returnMyHouseDefault":"Вернуться к моей исходной профессии","returnMyHouseText":"Вернуться к моей профессии ({name} · Lv.{level})","scrollFilterAll":"Все (0~1000)","scrollFilterBad":"💀 Кошмар (Lv.0~499)","scrollFilterFiction":"🦄 Вымысел 50%","scrollFilterGood":"🌟 Мечта (Lv.500~1000)","scrollFilterReal":"🏛️ Реал 50%","scrollPreviewSubtitle":"Нажмите на любой заголовок, чтобы открыть полную карточку и иллюстрацию.","scrollPreviewTitle":"Список профессий по уровням (нажмите для фото)","scrollSubtitleAll":"Нажмите на любой заголовок от уровня 0 до уровня {max}, чтобы увидеть детали и фото.","scrollSubtitleHigher":"Показаны уровни выше текущего (Lv.{current}): Lv.{start}~{max}. Нажмите «Все (0~1000)», чтобы начать с уровня 0.","seoDescWithName":"Профессия жизни для {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Идеальная профессия для {name}: {title} ({categoryLabel}) - изображение профессии {name}","seoTitleWithName":"Какая профессия подходит {name}? {title} | ИИ-оценка HR MyJob","shareModal":{"themeCyber":"Кибер-неон"}},"hi":{"nav":{"hub":"✨ TellMyName हब","homeShort":"मेरा घर","foodShort":"आज क्या खाएँ?","jobShort":"मेरी नौकरी","carShort":"मेरी कार","photodiary":"फोटो डायरी","footerHub":"✨ TellMyName हब","footerHome":"🏠 मेरे लिए सही घर","footerFood":"🍱 आज क्या खाएँ?","footerJob":"💼 मेरी नौकरी खोजें","footerCar":"🚗 मेरी कार खोजें","footerPhotodiary":"📸 फोटो डायरी"},"inlineStory":{"titleHome":"📸 इंस्टाग्राम शेयर छवि पूर्वावलोकन ({name} उदाहरण)","subHome":"ऊपर खोज बॉक्स में बस अपना नाम लिखें और तुरंत अपने अनुकूल घर की इंस्टाग्राम स्टोरी छवि तैयार करें!","titleJob":"📸 इंस्टाग्राम शेयर छवि पूर्वावलोकन ({name} उदाहरण)","subJob":"ऊपर खोज बॉक्स में बस अपना नाम लिखें और तुरंत अपनी अनुकूल नौकरी की इंस्टाग्राम स्टोरी छवि तैयार करें!","titleCar":"📸 इंस्टाग्राम शेयर छवि पूर्वावलोकन ({name} उदाहरण)","subCar":"ऊपर खोज बॉक्स में बस अपना नाम लिखें और तुरंत अपनी अनुकूल कार की इंस्टाग्राम स्टोरी छवि तैयार करें!","downloadBtn":"📥 यह इंस्टाग्राम छवि सहेजें","themeSunset":"सूर्यास्त","themeCert":"प्रमाणपत्र","themeCyber":"निऑन"},"whitepaper":{"art4Title":"🏆 4. कठिन नौकरियाँ बनाम ड्रीम नौकरियाँ टूर्नामेंट गाइड","art4P1":"16 से 256 विकल्पों के टूर्नामेंट में 1,001 नौकरियों की तुलना करें। 0–499 स्तर की कठिन नौकरियों में से काम लायक नौकरी चुनें, या 500–1,000 स्तर की ऊँची सैलरी वाली नौकरी में से वह चुनें जिसे आप टालना चाहेंगे।","art4P2":"एक ही ड्रॉ लिंक साझा करके दोस्तों के साथ समान विकल्पों पर करियर की पसंद की तुलना करें।","art1P1":"MyJob (आपके लिए उपयुक्त नौकरी) बिना किसी साइन-अप या जटिल फ़ॉर्म के नाम के आधार पर नौकरी खोजने वाला एक मज़ेदार टेस्ट है। बस अपना नाम, या दोस्तों, परिवार और पसंदीदा सेलिब्रिटी का नाम दर्ज करें! यह अक्षरों और उनके संयोजन के आधार पर स्तर 0 से 1,000 तक की 1,001 अनोखी नौकरियों में से आपकी सबसे सटीक नौकरी खोज निकालता है।","art1P2":"नाम का एक अक्षर या मात्रा बदलने से ही आपका भाग्य स्तर 0 (सबसे कठिन काम) से स्तर 1,000 (सपनों का करियर) तक पूरी तरह बदल सकता है। एक ही नाम डालने पर हमेशा वही परिणाम आता है, इसलिए दोस्तों के साथ तुलना करें और देखें कि किसे सबसे मज़ेदार नौकरी मिलती है!","art1Title":"💼 1. बस अपना नाम डालें! मज़े के लिए अपनी आदर्श नौकरी खोजें","art2P1":"यहाँ कोई उबाऊ दफ़्तर की नौकरी नहीं मिलेगी। बर्फीले तूफ़ान में खड़े रिपोर्टर और क्रिप्टो हैकर से लेकर मंगल ग्रह टेराफ़ॉर्मिंग प्रमुख तक, यहाँ 1,001 बेहद अनोखे और मनोरंजक पेशे हैं।","art2P2":"सम स्तर (0, 2, 4...) पर इतिहास और वास्तविक दुनिया की अजीबोगरीब नौकरियाँ हैं, जबकि विषम स्तर (1, 3, 5...) पर साइंस-फ़िक्शन और फैंटेसी की काल्पनिक भूमिकाएँ हैं। हर 1 स्तर पर 50:50 का संतुलन ज्ञान और हास्य दोनों देता है।","art2Title":"⚡ 2. कोई बोरिंग ऑफ़िस जॉब नहीं! 1,001 अनोखे और मज़ेदार करियर","art3P1":"MyJob किसी भी सर्वर पर आपके द्वारा दर्ज किए गए नाम या खोज इतिहास को सहेजता नहीं है। हर परिणाम तुरंत आपके ब्राउज़र में तैयार होता है और पेज बंद करते ही मिट जाता है।","art3P2":"हर नौकरी का कालखंड, अनुमानित वेतन, कार्य और AI HR निदेशक की टिप्पणी पूरी तरह मनोरंजन और कल्पना को बढ़ावा देने के लिए बनाई गई है। अपना परिणाम कार्ड सहेजें और सोशल मीडिया पर दोस्तों के साथ साझा करें!","art3Title":"🛡️ 3. बिना व्यक्तिगत डेटा सहेजे सुरक्षित मनोरंजन टेस्ट","mainTitle":"आपके लिए उपयुक्त नौकरी (MyJob) — नाम आधारित मज़ेदार करियर टेस्ट गाइड","tag":"मज़ेदार करियर मिलान गाइड"},"adBadgeFooter":"विज्ञापन · GOOGLE ADSENSE (निचला विज्ञापन क्षेत्र)","adBadgeMain":"विज्ञापन · GOOGLE ADSENSE (सुझाई गई नौकरी के नीचे का विज्ञापन)","adBadgeTop":"विज्ञापन · GOOGLE ADSENSE (शीर्ष बैनर विज्ञापन)","adHintInfeed":"प्रायोजित (कार्ड #{index} के नीचे विज्ञापन)","categories":{"ABSURD_PRO_REAL":"अनोखी असली पेशेवर नौकरियाँ और चरम रिपोर्टिंग","BACKSU_NEETS":"कमरे में बंद बेरोज़गार और अजीबोगरीब आलसी जीवन","BIZARRE_PARTTIME":"दुनिया की अजीब पार्ट-टाइम नौकरियाँ और अनोखे व्यापारी","BIZARRE_REAL_JOB":"वास्तव में मौजूद अजीबोगरीब नौकरियाँ","CRYPTO_HACKER_TYCOON":"प्रतिभाशाली हैकर और क्रिप्टो दुनिया के अद्भुत लोग","EARTH_MEGAPROJECT":"ग्रह-स्तरीय मेगाप्रोजेक्ट और मानवता रक्षक कमांडर","EXTREME_3D_LABOR":"अत्यंत कठिन और खतरनाक मैदानी श्रम","EXTREME_JOURNALISM":"खतरनाक मैदान, प्रसारण और अनोखी पत्रकारिता","FANTASY_MEDIA_JOB":"फैंटेसी, फ़िल्म, एनीमे और उपन्यासों की नौकरियाँ","FICTION_NOVEL_MOVIE":"फ़िल्म, उपन्यास, एनीमे और फैंटेसी की काल्पनिक नौकरियाँ","GLOBAL_VIP_EXECUTIVE":"अरबपति, सुपर-लक्ज़री और विशेषाधिकार प्राप्त नौकरियाँ","HACKER_UNDERGROUND":"प्रतिभाशाली हैकर, अंडरग्राउंड काम और क्रिप्टो जीनियस","HISTORICAL_EXTREME":"प्राचीन, मध्यकालीन और आधुनिक युग की चरम ऐतिहासिक नौकरियाँ","MULTIVERSE_DEITY_JOB":"अति-भविष्य, मल्टीवर्स और समय-अंतराल निर्माता आर्किटेक्ट","MULTIVERSE_GOD":"अति-भविष्य, मल्टीवर्स और समय-अंतराल निर्माता आर्किटेक्ट","PAST_EXTINCT_JOB":"प्राचीन, मध्यकालीन और आधुनिक इतिहास की विलुप्त नौकरियाँ","PLANETARY_TERRAFORM":"ग्रह-स्तरीय टेराफ़ॉर्मिंग और मानवता रक्षक कमांडर","ROOM_NEET_SURVIVAL":"कमरे में बंद बेरोज़गार और अद्भुत आलसी सर्वाइवल","SPACE_GALACTIC_CORP":"साइंस-फ़िक्शन, अंतरिक्ष विस्तार और एलियन कूटनीति","SPACE_SCIFI_JOB":"साइंस-फ़िक्शन, अंतरिक्ष अन्वेषण और एलियन संवाद","TOURISM_EVENT":"अनोखा पर्यटन और विशेष कार्यक्रम एजेंट","TOURISM_EVENT_MERCHANT":"अजीबोगरीब पर्यटन आकर्षण और उत्सव कार्यक्रम एजेंट","TYCOON_LUXURY":"अरबपति, अति-विलासिता और शीर्ष कार्यकारी पद","WEIRD_BIZ_TRADE":"दुनिया के अजीब व्यापार और अनोखे विक्रेता"},"dockKeyboardHint":"💡 स्तर बदलने के लिए बाएँ/दाएँ तीर कुंजी (← / →) और रैंडम खोज के लिए स्पेसबार (Space) दबाएँ।","enterHouseBtn":"इस नौकरी की फ़ोटो और विवरण देखें 👉","enterNameToast":"कृपया एक नाम दर्ज करें!","footer":{"brand":"आपके लिए उपयुक्त नौकरी (MyJob)","consent":"गोपनीयता सहमति सेटिंग्स","contact":"संपर्क करें","desc":"यह सेवा केवल मनोरंजन के लिए नाम के आधार पर आपके लिए उपयुक्त नौकरी खोजने का मज़ेदार टेस्ट और करियर टूर्नामेंट है।","privacy":"गोपनीयता नीति","terms":"सेवा की शर्तें"},"guide":{"badBadge":"स्तर 0 ~ 499","badDesc":"प्राचीन रोम के कोलोसियम में नंगे हाथों से शेर के पिंजरे की सफ़ाई, बर्फीले तूफ़ान में जमे हुए रिपोर्टर और 10 साल से कमरे में बंद बेरोज़गार जैसे अकल्पनीय और अजीब काम शामिल हैं।","badTitle":"💀 बेहद भयानक नौकरियाँ","goodBadge":"स्तर 500 ~ 1,000","goodDesc":"निजी उष्णकटिबंधीय द्वीप के केयरटेकर, 8 ट्रिलियन क्रिप्टो बचाने वाले व्हाइट-हैट हैकर, मंगल ग्रह टेराफ़ॉर्मिंग निदेशक और मल्टीवर्स निर्माता आर्किटेक्ट तक के शानदार काम।","goodTitle":"🌟 बेहद शानदार सपनों की नौकरियाँ","ruleBadge":"1 स्तर पर अदला-बदली नियम","ruleDesc":"<strong>सम स्तर (Even)</strong> पर पृथ्वी पर वास्तव में मौजूद या ऐतिहासिक रूप से अस्तित्व में रहीं अनोखी नौकरियाँ होती हैं, और <strong>विषम स्तर (Odd)</strong> पर साइंस-फ़िक्शन, फैंटेसी, फ़िल्म व उपन्यासों की काल्पनिक नौकरियाँ हर 1 स्तर पर सटीक रूप से बारी-बारी आती हैं।","ruleTitle":"🏛️ वास्तविक 50% ↔ 🦄 काल्पनिक 50%","sectionTitle":"💼 मल्टीवर्स HR करियर गाइड"},"imageLockedBadge":"🔒 पेज खोलने पर नौकरी की फ़ोटो अनलॉक होगी","langSelectLabel":"भाषा बदलें","linkedNameBadge":"👤 प्रमुख मैच: {name}","loadingText":"AI HR निदेशक मल्टीवर्स करियर रजिस्ट्री की जाँच कर रहे हैं...","loadingWithName":"AI HR निदेशक [{name}] के करियर रिकॉर्ड की जाँच कर रहे हैं...","nameInputAria":"मूल्यांकन के लिए नाम दर्ज करें","nextHouseBtn":"अगली नौकरी देखें ▶","photoDiaryLink":"फ़ोटो डायरी","photoDiaryTitle":"फ़ोटो डायरी पर जाएँ","prevHouseBtn":"◀ पिछली नौकरी देखें","previewEnterArrow":"फ़ोटो देखें ›","randomDiceTitle":"🎲 रैंडम नाम के लिए पासा फेंकें","randomDiceToast":"🎲 रैंडम नाम '{name}' को नियुक्ति मिल गई!","randomHouseBtn":"🎲 रैंडम नौकरी देखें","refreshChipsTitle":"नए सुझाए गए नाम लाएँ","refreshChipsToast":"🔄 सुझाए गए नाम ताज़ा हो गए हैं!","returnMyHouseDefault":"मेरी मूल नौकरी पर लौटें","returnMyHouseText":"मेरी मूल नौकरी ({name} · Lv.{level}) पर लौटें","scrollFilterAll":"सभी (0~1000)","scrollFilterBad":"💀 भयानक (Lv.0~499)","scrollFilterFiction":"🦄 काल्पनिक 50%","scrollFilterGood":"🌟 शानदार (Lv.500~1000)","scrollFilterReal":"🏛️ वास्तविक 50%","scrollPreviewSubtitle":"पूरा मूल्यांकन कार्ड और चित्र देखने के लिए किसी भी शीर्षक पर क्लिक करें।","scrollPreviewTitle":"स्तर के अनुसार नौकरियों की सूची (फ़ोटो देखने के लिए क्लिक करें)","scrollSubtitleAll":"विवरण और फ़ोटो देखने के लिए स्तर 0 से स्तर {max} तक किसी भी शीर्षक पर क्लिक करें।","scrollSubtitleHigher":"वर्तमान स्तर (Lv.{current}) से ऊँचे स्तर (Lv.{start}~{max}) दिखाए जा रहे हैं। स्तर 0 से देखने के लिए 'सभी (0~1000)' पर क्लिक करें।","seoDescWithName":"{name} के नाम से मिला आजीवन करियर: {title} ({zoneLabel}, {realityLabel})।","seoImgAltWithName":"{name} के लिए उपयुक्त नौकरी: {title} ({categoryLabel}) - {name} की नौकरी की छवि","seoTitleWithName":"{name} के लिए कौन-सी नौकरी सही है? {title} | MyJob AI HR मूल्यांकन","shareModal":{"themeCyber":"साइबर नियॉन"}},"vi":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Nhà của tôi","foodShort":"Hôm nay ăn gì?","jobShort":"Nghề của tôi","carShort":"Xe của tôi","photodiary":"Nhật ký ảnh","footerHub":"✨ TellMyName Hub","footerHome":"🏠 Ngôi nhà hợp với tôi","footerFood":"🍱 Hôm nay ăn gì?","footerJob":"💼 Tìm nghề của tôi","footerCar":"🚗 Tìm xe của tôi","footerPhotodiary":"📸 Nhật ký ảnh"},"inlineStory":{"titleHome":"📸 Xem trước ảnh chia sẻ Instagram (ví dụ {name})","subHome":"Chỉ cần nhập tên ở ô tìm kiếm phía trên là bạn có ngay ảnh Story Instagram về ngôi nhà hợp với mình!","titleJob":"📸 Xem trước ảnh chia sẻ Instagram (ví dụ {name})","subJob":"Chỉ cần nhập tên ở ô tìm kiếm phía trên là bạn có ngay ảnh Story Instagram về nghề nghiệp hợp với mình!","titleCar":"📸 Xem trước ảnh chia sẻ Instagram (ví dụ {name})","subCar":"Chỉ cần nhập tên ở ô tìm kiếm phía trên là bạn có ngay ảnh Story Instagram về chiếc xe hợp với mình!","downloadBtn":"📥 Lưu ngay ảnh Instagram này","themeSunset":"Hoàng hôn","themeCert":"Chứng nhận","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Hướng dẫn giải đấu nghề nghiệp: Cực nhọc vs Mơ ước","art4P1":"So sánh 1.001 nghề nghiệp trong giải đấu từ 16 đến 256 lựa chọn. Chọn công việc bạn vẫn có thể đi làm trong nhóm 0–499, hoặc chọn nghề lương cao ngất nhưng bạn lại ngại làm trong nhóm 500–1.000.","art4P2":"Chia sẻ cùng một liên kết nhánh đấu để so sánh gu nghề nghiệp với bạn bè trên cùng bộ lựa chọn.","art1P1":"MyJob (Nghề Nghiệp Phù Hợp Với Bạn) là bài kiểm tra tìm nghề vui nhộn chỉ cần nhập tên, không cần đăng ký hay khảo sát rườm rà. Hãy thử nhập tên bạn, người thân, bạn bè hay thần tượng! Hệ thống phân tích cấu trúc ký tự để chọn ra nghề hợp nhất với bạn trong 1.001 nghề kỳ thú từ Cấp 0 đến Cấp 1.000.","art1P2":"Chỉ cần đổi một chữ cái cũng có thể thay đổi hoàn toàn vận mệnh từ nghề cực khổ (Cấp 0) sang nghề siêu giàu trong mơ (Cấp 1.000). Cùng một cái tên sẽ luôn ra cùng một kết quả, hãy rủ bạn bè so xem ai nhận được công việc hài hước nhất!","art1Title":"💼 1. Chỉ cần nhập tên! Tìm nghề lý tưởng cực vui","art2P1":"Ở đây không có những công việc văn phòng nhàm chán. Từ phóng viên hóa người tuyết giữa bão băng, hacker thu hồi tiền mã hóa cho đến tổng giám đốc cải tạo sao Hỏa, 1.001 nghề độc đáo và hài hước đang chờ bạn khám phá.","art2P2":"Các cấp độ chẵn (0, 2, 4...) là những nghề có thật trong lịch sử hoặc hiện tại, còn các cấp độ lẻ (1, 3, 5...) là những nghề bước ra từ thế giới khoa học viễn tưởng và giả tưởng, đan xen 50:50 đầy thú vị.","art2Title":"⚡ 2. Không có việc văn phòng nhàm chán! 1.001 nghề cực chất","art3P1":"MyJob không lưu trữ bất kỳ tên hay lịch sử tìm kiếm nào trên máy chủ. Mọi kết quả đều được tính toán ngay lập tức trên trình duyệt và biến mất khi bạn rời trang.","art3P2":"Tất cả thông tin về thời đại, mức lương ước tính, nhiệm vụ và nhận xét của giám đốc nhân sự AI đều là nội dung giải trí nhằm mang lại tiếng cười và trí tưởng tượng. Hãy lưu thẻ kết quả và chia sẻ lên mạng xã hội nhé!","art3Title":"🛡️ 3. Giải trí an toàn, không lưu dữ liệu cá nhân","mainTitle":"Hướng dẫn MyJob — Bài kiểm tra chọn nghề vui nhộn qua tên","tag":"CẨM NANG GHÉP ĐÔI NGHỀ NGHIỆP VUI NHỘN"},"adBadgeFooter":"QUẢNG CÁO · GOOGLE ADSENSE (Khu vực quảng cáo cuối trang)","adBadgeMain":"QUẢNG CÁO · GOOGLE ADSENSE (Quảng cáo dưới nghề gợi ý)","adBadgeTop":"QUẢNG CÁO · GOOGLE ADSENSE (Quảng cáo biểu ngữ đầu trang)","adHintInfeed":"Được tài trợ (Quảng cáo dưới thẻ #{index})","categories":{"ABSURD_PRO_REAL":"Nghề chuyên nghiệp có thật cực kỳ kỳ quặc & phóng sự mạo hiểm","BACKSU_NEETS":"Ở nhà ăn bám, sống khép kín & thất nghiệp kỳ lạ","BIZARRE_PARTTIME":"Việc làm thêm kỳ quặc & thương nhân độc lạ thế giới","BIZARRE_REAL_JOB":"Những nghề nghiệp kỳ lạ có thật ngoài đời","CRYPTO_HACKER_TYCOON":"Hacker thiên tài & quái kiệt tiền điện tử","EARTH_MEGAPROJECT":"Siêu dự án toàn cầu & chỉ huy giải cứu nhân loại","EXTREME_3D_LABOR":"Lao động cực nhọc, nguy hiểm & độc hại","EXTREME_JOURNALISM":"Phóng viên hiện trường khắc nghiệt & săn tin táo bạo","FANTASY_MEDIA_JOB":"Nghề nghiệp trong phim, truyện, anime & giả tưởng","FICTION_NOVEL_MOVIE":"Nghề nghiệp trong điện ảnh, tiểu thuyết & thế giới kỳ ảo","GLOBAL_VIP_EXECUTIVE":"Tỷ phú, công việc siêu sang & đặc quyền giới thượng lưu","HACKER_UNDERGROUND":"Hacker thiên tài, thế giới ngầm & quái kiệt crypto","HISTORICAL_EXTREME":"Nghề nghiệp khắc nghiệt thời cổ đại, trung đại & cận đại","MULTIVERSE_DEITY_JOB":"Kiến trúc sư siêu tương lai, đa vũ trụ & dòng thời gian","MULTIVERSE_GOD":"Kiến trúc sư siêu tương lai, đa vũ trụ & dòng thời gian","PAST_EXTINCT_JOB":"Nghề nghiệp đã tuyệt chủng trong lịch sử nhân loại","PLANETARY_TERRAFORM":"Siêu dự án cải tạo hành tinh & chỉ huy cứu thế","ROOM_NEET_SURVIVAL":"Sinh tồn trong phòng kín & thất nghiệp bá đạo","SPACE_GALACTIC_CORP":"Khoa học viễn tưởng, khai phá vũ trụ & ngoại giao ngoài hành tinh","SPACE_SCIFI_JOB":"Khoa học viễn tưởng, chinh phục không gian & đàm phán liên hành tinh","TOURISM_EVENT":"Du lịch độc lạ & nhân viên sự kiện đặc biệt","TOURISM_EVENT_MERCHANT":"Điểm du lịch kỳ thú & nhân viên lễ hội sự kiện","TYCOON_LUXURY":"Tỷ phú, việc nhẹ lương khủng & ghế VIP tài phiệt","WEIRD_BIZ_TRADE":"Nghề buôn bán kỳ quặc & tiểu thương độc lạ thế giới"},"dockKeyboardHint":"💡 Dùng phím mũi tên Trái/Phải (← / →) để chuyển cấp độ, phím Cách (Space) để khám phá ngẫu nhiên.","enterHouseBtn":"Xem chi tiết & ảnh nghề này 👉","enterNameToast":"Vui lòng nhập một cái tên!","footer":{"brand":"Nghề Nghiệp Phù Hợp Với Bạn (MyJob)","consent":"Cài đặt quyền riêng tư","contact":"Liên hệ","desc":"Đây là bài kiểm tra ghép đôi nghề nghiệp theo tên và giải đấu chọn nghề mang tính giải trí vui vẻ.","privacy":"Chính sách bảo mật","terms":"Điều khoản dịch vụ"},"guide":{"badBadge":"Cấp 0 ~ 499","badDesc":"Từ dọn phân sư tử bằng tay không tại đấu trường La Mã cổ đại, phóng viên đóng băng giữa bão tuyết đến thanh niên 10 năm không bước chân ra khỏi phòng.","badTitle":"💀 Nghề Ác Mộng Cực Độ","goodBadge":"Cấp 500 ~ 1.000","goodDesc":"Từ quản gia biệt thự đảo hoang Nam Thái Bình Dương, hacker mũ trắng cứu 8 tỷ đô la crypto, tổng chỉ huy cải tạo sao Hỏa đến kiến trúc sư sáng tạo đa vũ trụ.","goodTitle":"🌟 Nghề Mơ Ước Siêu Đỉnh","ruleBadge":"Xen kẽ từng cấp độ","ruleDesc":"<strong>Cấp độ chẵn</strong> là các nghề nghiệp có thật ngoài đời hoặc từng tồn tại trong lịch sử; <strong>cấp độ lẻ</strong> là các nghề hư cấu trong thế giới khoa học viễn tưởng, giả tưởng, phim ảnh và tiểu thuyết, xen kẽ chính xác theo từng cấp.","ruleTitle":"🏛️ Thực tế 50% ↔ 🦄 Hư cấu 50%","sectionTitle":"💼 Cẩm Nang Nhân Sự Đa Vũ Trụ"},"imageLockedBadge":"🔒 Ảnh nghề nghiệp sẽ mở khóa khi bạn vào xem trang","langSelectLabel":"Đổi ngôn ngữ","linkedNameBadge":"👤 Nhân vật tiêu biểu: {name}","loadingText":"Giám đốc nhân sự AI đang tra cứu sổ đăng ký nghề nghiệp đa vũ trụ...","loadingWithName":"Giám đốc nhân sự AI đang thẩm định hồ sơ bổ nhiệm cho [{name}]...","nameInputAria":"Nhập tên để thẩm định","nextHouseBtn":"Xem nghề tiếp theo ▶","photoDiaryLink":"Nhật ký ảnh","photoDiaryTitle":"Đi tới Nhật ký ảnh","prevHouseBtn":"◀ Xem nghề trước đó","previewEnterArrow":"Xem ảnh ›","randomDiceTitle":"🎲 Tung xúc xắc lấy tên ngẫu nhiên","randomDiceToast":"🎲 Đã bổ nhiệm tên ngẫu nhiên '{name}'!","randomHouseBtn":"🎲 Xem nghề ngẫu nhiên","refreshChipsTitle":"Lấy danh sách tên gợi ý mới","refreshChipsToast":"🔄 Đã làm mới danh sách tên gợi ý!","returnMyHouseDefault":"Quay về nghề gốc của tôi","returnMyHouseText":"Quay về nghề gốc ({name} · Lv.{level})","scrollFilterAll":"Tất cả (0~1000)","scrollFilterBad":"💀 Ác mộng (Lv.0~499)","scrollFilterFiction":"🦄 Hư cấu 50%","scrollFilterGood":"🌟 Mơ ước (Lv.500~1000)","scrollFilterReal":"🏛️ Thực tế 50%","scrollPreviewSubtitle":"Nhấp vào bất kỳ tiêu đề nào để xem thẻ thẩm định đầy đủ và hình minh họa.","scrollPreviewTitle":"Danh sách nghề theo cấp độ (Nhấp để xem ảnh)","scrollSubtitleAll":"Nhấp vào bất kỳ tiêu đề nào từ Cấp 0 đến Cấp {max} để xem chi tiết và hình ảnh.","scrollSubtitleHigher":"Đang hiển thị các cấp độ cao hơn (Lv.{start}~{max}) so với cấp hiện tại (Lv.{current}). Nhấn 'Tất cả (0~1000)' để xem từ Cấp 0.","seoDescWithName":"Sự nghiệp trọn đời theo tên {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Nghề nghiệp phù hợp với {name}: {title} ({categoryLabel}) - ảnh nghề của {name}","seoTitleWithName":"Nghề phù hợp với {name} là gì? {title} | Thẩm định nhân sự AI MyJob","shareModal":{"themeCyber":"Cyber Neon"}},"id":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Rumahku","foodShort":"Makan apa?","jobShort":"Pekerjaanku","carShort":"Mobilku","photodiary":"Diari Foto","footerHub":"✨ TellMyName Hub","footerHome":"🏠 Rumah yang Cocok","footerFood":"🍱 Makan Apa Hari Ini?","footerJob":"💼 Cari Pekerjaanku","footerCar":"🚗 Cari Mobilku","footerPhotodiary":"📸 Diari Foto"},"inlineStory":{"titleHome":"📸 Pratinjau Gambar Instagram (contoh {name})","subHome":"Cukup ketik namamu di kotak pencarian di atas untuk langsung membuat gambar Story Instagram rumah yang cocok!","titleJob":"📸 Pratinjau Gambar Instagram (contoh {name})","subJob":"Cukup ketik namamu di kotak pencarian di atas untuk langsung membuat gambar Story Instagram pekerjaan yang cocok!","titleCar":"📸 Pratinjau Gambar Instagram (contoh {name})","subCar":"Cukup ketik namamu di kotak pencarian di atas untuk langsung membuat gambar Story Instagram mobil yang cocok!","downloadBtn":"📥 Simpan Gambar Instagram Ini","themeSunset":"Senja","themeCert":"Sertifikat","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Panduan Turnamen Pekerjaan: Ekstrem vs Impian","art4P1":"Bandingkan 1.001 pekerjaan dalam turnamen 16 hingga 256 pilihan. Pilih pekerjaan yang masih sanggup dijalani dari tingkat ekstrem 0–499, atau pekerjaan bergaji tinggi yang ternyata tidak ingin kamu ambil dari tingkat 500–1.000.","art4P2":"Bagikan tautan bagan yang sama untuk membandingkan selera karier dengan temanmu di daftar pilihan yang identik.","art1P1":"MyJob adalah tes pencocokan karier seru tanpa perlu daftar atau mengisi survei rumit. Cukup ketik namamu, teman, keluarga, atau idola favorit! Algoritma kami memetakan namamu ke salah satu dari 1.001 pekerjaan unik dari Level 0 hingga Level 1.000.","art1P2":"Mengubah satu huruf saja dapat membalikkan takdirmu dari pekerjaan ekstrem paling berat menjadi karier impian super mewah. Nama yang sama selalu menghasilkan jawaban yang sama, jadi bandingkan dengan teman-temanmu!","art1Title":"💼 1. Cukup masukkan nama! Temukan pekerjaan ideal untuk hiburan","art2P1":"Tidak ada pekerjaan kantoran yang membosankan di sini. Dari reporter badai salju hingga peretas penyelamat kripto dan pemimpin terraformasi Mars, nikmati 1.001 profesi lucu dan orisinal.","art2P2":"Level genap (0, 2, 4...) menampilkan pekerjaan nyata dalam sejarah atau masa kini, sementara level ganjil (1, 3, 5...) menghadirkan profesi fiksi ilmiah dan fantasi dengan perbandingan 50:50.","art2Title":"⚡ 2. Tanpa kerja kantoran membosankan! 1.001 karier unik","art3P1":"MyJob tidak menyimpan nama atau riwayat pencarian apa pun di server. Semua hasil dihitung langsung di peramban dan hilang saat halaman ditutup.","art3P2":"Era, perkiraan gaji, tugas, serta komentar Direktur HR AI dibuat khusus untuk menghadirkan tawa dan imajinasi. Simpan kartu hasilmu dan bagikan ke media sosial!","art3Title":"🛡️ 3. Hiburan aman tanpa penyimpanan data pribadi","mainTitle":"Tentang MyJob — Tes pekerjaan seru berdasarkan nama","tag":"PANDUAN KARIER SERU"},"adBadgeFooter":"IKLAN · GOOGLE ADSENSE (Area iklan bawah)","adBadgeMain":"IKLAN · GOOGLE ADSENSE (Iklan di bawah rekomendasi pekerjaan)","adBadgeTop":"IKLAN · GOOGLE ADSENSE (Banner iklan atas)","adHintInfeed":"Bersponsor (Iklan di bawah kartu #{index})","categories":{"ABSURD_PRO_REAL":"Pekerjaan profesional nyata yang absurd & liputan ekstrem","BACKSU_NEETS":"Pertapa kamar, kaum rebahan & pengangguran unik","BIZARRE_PARTTIME":"Kerja paruh waktu aneh & pedagang unik dunia","BIZARRE_REAL_JOB":"Pekerjaan unik yang benar-benar ada di dunia nyata","CRYPTO_HACKER_TYCOON":"Peretas jenius & tokoh nyentrik dunia kripto","EARTH_MEGAPROJECT":"Megaproyek bumi & komandan penyelamat umat manusia","EXTREME_3D_LABOR":"Pekerjaan fisik ekstrem, berat & berisiko tinggi","EXTREME_JOURNALISM":"Jurnalisme ekstrem, liputan berbahaya & siaran unik","FANTASY_MEDIA_JOB":"Pekerjaan dunia fantasi, film, anime & novel","FICTION_NOVEL_MOVIE":"Pekerjaan fiksi dari film, novel, anime & fantasi","GLOBAL_VIP_EXECUTIVE":"Miliarder, pekerjaan super mewah & hak istimewa VIP","HACKER_UNDERGROUND":"Peretas jenius, dunia bawah tanah & jagoan kripto","HISTORICAL_EXTREME":"Pekerjaan sejarah ekstrem era kuno, abad pertengahan & modern","MULTIVERSE_DEITY_JOB":"Arsitek masa depan super, multisemesta & ruang-waktu","MULTIVERSE_GOD":"Arsitek masa depan super, multisemesta & ruang-waktu","PAST_EXTINCT_JOB":"Pekerjaan yang telah punah dalam sejarah","PLANETARY_TERRAFORM":"Terraformasi planet & komandan penyelamat manusia","ROOM_NEET_SURVIVAL":"Bertahan hidup di kamar & pengangguran legendaris","SPACE_GALACTIC_CORP":"Fiksi ilmiah, penjelajahan luar angkasa & diplomasi alien","SPACE_SCIFI_JOB":"Fiksi ilmiah, kolonisasi ruang angkasa & negosiasi alien","TOURISM_EVENT":"Wisata unik & agen acara spesial","TOURISM_EVENT_MERCHANT":"Atraksi wisata nyeleneh & petugas festival acara","TYCOON_LUXURY":"Miliarder, posisi super mewah & eksekutif VIP","WEIRD_BIZ_TRADE":"Bisnis absurd & pedagang nyentrik di dunia"},"dockKeyboardHint":"💡 Gunakan tombol panah Kiri/Kanan (← / →) untuk pindah level, Spasi untuk menjelajah secara acak.","enterHouseBtn":"Lihat detail & foto pekerjaan ini 👉","enterNameToast":"Silakan masukkan sebuah nama!","footer":{"brand":"Pekerjaan yang Cocok Untukmu (MyJob)","consent":"Pengaturan privasi","contact":"Kontak","desc":"Layanan tes kecocokan pekerjaan berdasarkan nama dan turnamen karier seru untuk hiburan semata.","privacy":"Kebijakan privasi","terms":"Syarat layanan"},"guide":{"badBadge":"Level 0 ~ 499","badDesc":"Mulai dari pembersih kandang singa Colosseum dengan tangan kosong, reporter membeku di tengah badai salju, hingga pertapa kamar selama 10 tahun.","badTitle":"💀 Pekerjaan Mimpi Buruk Ekstrem","goodBadge":"Level 500 ~ 1.000","goodDesc":"Mulai dari penjaga pulau tropis pribadi, peretas etis miliarder kripto, direktur terraformasi Mars, hingga arsitek multisemesta.","goodTitle":"🌟 Pekerjaan Impian Ekstrem","ruleBadge":"Bergantian tiap 1 level","ruleDesc":"<strong>Level genap</strong> menampilkan pekerjaan nyata atau sejarah; <strong>level ganjil</strong> menghadirkan karier fiksi ilmiah dan fantasi yang bergantian secara tepat di setiap level.","ruleTitle":"🏛️ Nyata 50% ↔ 🦄 Fiksi 50%","sectionTitle":"💼 Panduan Karier HR Multisemesta"},"imageLockedBadge":"🔒 Foto pekerjaan terbuka saat halaman dibuka","langSelectLabel":"Ganti bahasa","linkedNameBadge":"👤 Kecocokan utama: {name}","loadingText":"Direktur HR AI sedang memeriksa daftar karier multisemesta...","loadingWithName":"Direktur HR AI sedang menilai penempatan karier untuk [{name}]...","nameInputAria":"Masukkan nama untuk dinilai","nextHouseBtn":"Pekerjaan berikutnya ▶","photoDiaryLink":"Diari Foto","photoDiaryTitle":"Buka Diari Foto","prevHouseBtn":"◀ Pekerjaan sebelumnya","previewEnterArrow":"Lihat foto ›","randomDiceTitle":"🎲 Kocok dadu untuk nama acak","randomDiceToast":"🎲 Nama acak '{name}' telah ditetapkan!","randomHouseBtn":"🎲 Pekerjaan acak","refreshChipsTitle":"Ambil saran nama baru","refreshChipsToast":"🔄 Saran nama telah diperbarui!","returnMyHouseDefault":"Kembali ke pekerjaan asalku","returnMyHouseText":"Kembali ke pekerjaan asalku ({name} · Lv.{level})","scrollFilterAll":"Semua (0~1000)","scrollFilterBad":"💀 Mimpi buruk (Lv.0~499)","scrollFilterFiction":"🦄 Fiksi 50%","scrollFilterGood":"🌟 Impian (Lv.500~1000)","scrollFilterReal":"🏛️ Nyata 50%","scrollPreviewSubtitle":"Klik judul mana saja untuk membuka kartu penilaian lengkap dan ilustrasi.","scrollPreviewTitle":"Daftar pekerjaan per level (klik untuk melihat foto)","scrollSubtitleAll":"Klik judul mana saja dari Level 0 hingga Level {max} untuk melihat detail dan foto.","scrollSubtitleHigher":"Menampilkan level lebih tinggi (Lv.{start}~{max}) dari saat ini (Lv.{current}). Klik 'Semua (0~1000)' untuk melihat mulai dari Level 0.","seoDescWithName":"Karier seumur hidup untuk {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Pekerjaan yang cocok untuk {name}: {title} ({categoryLabel}) - gambar pekerjaan {name}","seoTitleWithName":"Pekerjaan apa yang cocok untuk {name}? {title} | Penilaian HR AI MyJob","shareModal":{"themeCyber":"Cyber Neon"}},"ms":{"nav":{"hub":"✨ TellMyName Hub","homeShort":"Rumah Saya","foodShort":"Makan apa?","jobShort":"Kerja Saya","carShort":"Kereta Saya","photodiary":"Diari Foto","footerHub":"✨ TellMyName Hub","footerHome":"🏠 Rumah yang Sesuai","footerFood":"🍱 Nak Makan Apa Hari Ini?","footerJob":"💼 Cari Kerja Saya","footerCar":"🚗 Cari Kereta Saya","footerPhotodiary":"📸 Diari Foto"},"inlineStory":{"titleHome":"📸 Pratonton Imej Instagram (contoh {name})","subHome":"Taip sahaja nama anda di kotak carian di atas untuk terus menjana imej Story Instagram rumah yang sesuai dengan anda!","titleJob":"📸 Pratonton Imej Instagram (contoh {name})","subJob":"Taip sahaja nama anda di kotak carian di atas untuk terus menjana imej Story Instagram pekerjaan yang sesuai dengan anda!","titleCar":"📸 Pratonton Imej Instagram (contoh {name})","subCar":"Taip sahaja nama anda di kotak carian di atas untuk terus menjana imej Story Instagram kereta yang sesuai dengan anda!","downloadBtn":"📥 Simpan Imej Instagram Ini","themeSunset":"Senja","themeCert":"Sijil","themeCyber":"Neon"},"whitepaper":{"art4Title":"🏆 4. Panduan Kejohanan Kerjaya: Ekstrem vs Idaman","art4P1":"Bandingkan 1,001 pekerjaan dalam kejohanan 16 hingga 256 pilihan. Pilih kerja yang masih mampu dilakukan dalam tahap ekstrem 0–499, atau kerja bergaji tinggi yang rupa-rupanya tidak mahu anda pilih dalam tahap 500–1,000.","art4P2":"Kongsi pautan carta yang sama untuk membandingkan minat kerjaya dengan rakan menggunakan senarai yang serupa.","art1P1":"MyJob ialah ujian padanan kerjaya yang menyeronokkan tanpa perlu mendaftar atau menjawab soal selidik. Masukkan sahaja nama anda, rakan, keluarga atau selebriti kegemaran! Algoritma kami memadankan nama anda dengan salah satu daripada 1,001 pekerjaan unik dari Tahap 0 hingga Tahap 1,000.","art1P2":"Menukar satu huruf sahaja boleh mengubah nasib anda daripada pekerjaan paling ekstrem kepada kerjaya impian mewah. Nama yang sama sentiasa memberikan hasil yang sama — bandingkan dengan rakan-rakan anda!","art1Title":"💼 1. Masukkan nama sahaja! Cari pekerjaan ideal untuk hiburan","art2P1":"Tiada kerja pejabat yang membosankan di sini. Daripada wartawan ribut salji hingga penggodam kripto dan ketua terraformasi Marikh, terokai 1,001 profesion yang lucu dan kreatif.","art2P2":"Tahap genap (0, 2, 4...) menampilkan pekerjaan sebenar atau sejarah, manakala tahap ganjil (1, 3, 5...) menghidupkan peranan fiksyen sains dan fantasi dengan imbangan 50:50.","art2Title":"⚡ 2. Tiada kerja pejabat membosankan! 1,001 kerjaya pelik","art3P1":"MyJob tidak menyimpan sebarang nama atau sejarah carian di pelayan. Semua hasil dikira serta-merta di pelayar anda dan hilang apabila halaman ditutup.","art3P2":"Semua era, anggaran gaji, tugasan dan ulasan Pengarah HR AI direka khusus untuk hiburan dan imaginasi. Simpan kad keputusan anda dan kongsikan bersama rakan!","art3Title":"🛡️ 3. Hiburan selamat tanpa penyimpanan data peribadi","mainTitle":"Tentang MyJob — Ujian pekerjaan menyeronokkan mengikut nama","tag":"PANDUAN PADANAN KERJAYA SERONOK"},"adBadgeFooter":"IKLAN · GOOGLE ADSENSE (Ruang iklan bawah)","adBadgeMain":"IKLAN · GOOGLE ADSENSE (Iklan di bawah pekerjaan cadangan)","adBadgeTop":"IKLAN · GOOGLE ADSENSE (Sepanduk iklan atas)","adHintInfeed":"Ditaja (Iklan di bawah kad #{index})","categories":{"ABSURD_PRO_REAL":"Pekerjaan profesional sebenar yang pelik & liputan ekstrem","BACKSU_NEETS":"Terperap di bilik, santai melampau & pengangguran unik","BIZARRE_PARTTIME":"Kerja sambilan pelik & peniaga unik dunia","BIZARRE_REAL_JOB":"Pekerjaan unik yang benar-benar wujud","CRYPTO_HACKER_TYCOON":"Penggodam genius & tokoh pelik dunia kripto","EARTH_MEGAPROJECT":"Projek mega bumi & komander penyelamat manusia","EXTREME_3D_LABOR":"Kerja fizikal ekstrem, berat & berisiko tinggi","EXTREME_JOURNALISM":"Kewartawanan ekstrem, liputan lasak & siaran unik","FANTASY_MEDIA_JOB":"Pekerjaan dunia fantasi, filem, anime & novel","FICTION_NOVEL_MOVIE":"Pekerjaan fiksyen daripada filem, novel & fantasi","GLOBAL_VIP_EXECUTIVE":"Jutawan bilionair, kerja mewah & keistimewaan VIP","HACKER_UNDERGROUND":"Penggodam genius, dunia bawah tanah & pakar kripto","HISTORICAL_EXTREME":"Pekerjaan sejarah ekstrem zaman purba, pertengahan & moden","MULTIVERSE_DEITY_JOB":"Arkitek masa depan super, multisemesta & ruang-masa","MULTIVERSE_GOD":"Arkitek masa depan super, multisemesta & ruang-masa","PAST_EXTINCT_JOB":"Pekerjaan yang telah pupus dalam sejarah","PLANETARY_TERRAFORM":"Terraformasi planet & komander penyelamat global","ROOM_NEET_SURVIVAL":"Ikhtiar hidup di bilik & pengangguran legenda","SPACE_GALACTIC_CORP":"Fiksyen sains, penerokaan angkasa & diplomasi makhluk asing","SPACE_SCIFI_JOB":"Fiksyen sains, penjelajahan angkasa & rundingan alien","TOURISM_EVENT":"Pelancongan unik & ejen acara khas","TOURISM_EVENT_MERCHANT":"Tarikan pelancongan pelik & petugas festival","TYCOON_LUXURY":"Bilionair, jawatan mewah & eksekutif VIP","WEIRD_BIZ_TRADE":"Perniagaan pelik & pedagang unik sedunia"},"dockKeyboardHint":"💡 Gunakan kekunci anak panah Kiri/Kanan (← / →) untuk tukar tahap, Spacebar untuk meneroka secara rawak.","enterHouseBtn":"Lihat butiran & foto pekerjaan ini 👉","enterNameToast":"Sila masukkan satu nama!","footer":{"brand":"Pekerjaan yang Sesuai Untuk Anda (MyJob)","consent":"Tetapan privasi","contact":"Hubungi kami","desc":"Ujian padanan pekerjaan berasaskan nama dan pertandingan kerjaya yang menyeronokkan untuk tujuan hiburan semata-mata.","privacy":"Dasar privasi","terms":"Syarat perkhidmatan"},"guide":{"badBadge":"Tahap 0 ~ 499","badDesc":"Daripada pencuci sangkar singa Colosseum dengan tangan kosong, wartawan beku di ribut salji, hingga penghuni bilik selama 10 tahun.","badTitle":"💀 Pekerjaan Mimpi Ngeri Ekstrem","goodBadge":"Tahap 500 ~ 1,000","goodDesc":"Daripada penjaga pulau tropika peribadi, penggodam beretika bilionair kripto, pengarah terraformasi Marikh hingga arkitek multisemesta.","goodTitle":"🌟 Pekerjaan Impian Ekstrem","ruleBadge":"Berselang-seli setiap 1 tahap","ruleDesc":"<strong>Tahap genap</strong> memaparkan pekerjaan sebenar atau sejarah; <strong>tahap ganjil</strong> menampilkan kerjaya fiksyen sains dan fantasi yang berselang-seli tepat setiap satu tahap.","ruleTitle":"🏛️ Sebenar 50% ↔ 🦄 Fiksyen 50%","sectionTitle":"💼 Panduan Kerjaya HR Multisemesta"},"imageLockedBadge":"🔒 Foto pekerjaan akan dibuka apabila anda melawat halaman","langSelectLabel":"Tukar bahasa","linkedNameBadge":"👤 Padanan utama: {name}","loadingText":"Pengarah HR AI sedang menyemak daftar kerjaya multisemesta...","loadingWithName":"Pengarah HR AI sedang menilai penempatan kerjaya untuk [{name}]...","nameInputAria":"Masukkan nama untuk dinilai","nextHouseBtn":"Pekerjaan seterusnya ▶","photoDiaryLink":"Diari Foto","photoDiaryTitle":"Pergi ke Diari Foto","prevHouseBtn":"◀ Pekerjaan sebelumnya","previewEnterArrow":"Lihat foto ›","randomDiceTitle":"🎲 Baling dadu untuk nama rawak","randomDiceToast":"🎲 Nama rawak '{name}' telah ditetapkan!","randomHouseBtn":"🎲 Pekerjaan rawak","refreshChipsTitle":"Dapatkan cadangan nama baharu","refreshChipsToast":"🔄 Senarai cadangan nama telah dikemas kini!","returnMyHouseDefault":"Kembali ke pekerjaan asal saya","returnMyHouseText":"Kembali ke pekerjaan asal ({name} · Lv.{level})","scrollFilterAll":"Semua (0~1000)","scrollFilterBad":"💀 Mimpi ngeri (Lv.0~499)","scrollFilterFiction":"🦄 Fiksyen 50%","scrollFilterGood":"🌟 Impian (Lv.500~1000)","scrollFilterReal":"🏛️ Sebenar 50%","scrollPreviewSubtitle":"Klik mana-mana tajuk untuk membuka kad penilaian penuh dan ilustrasi.","scrollPreviewTitle":"Senarai pekerjaan mengikut tahap (klik untuk lihat foto)","scrollSubtitleAll":"Klik mana-mana tajuk dari Tahap 0 hingga Tahap {max} untuk melihat butiran dan foto.","scrollSubtitleHigher":"Memaparkan tahap lebih tinggi (Lv.{start}~{max}) daripada tahap semasa (Lv.{current}). Klik 'Semua (0~1000)' untuk melihat dari Tahap 0.","seoDescWithName":"Kerjaya seumur hidup untuk {name}: {title} ({zoneLabel}, {realityLabel}).","seoImgAltWithName":"Pekerjaan yang sesuai untuk {name}: {title} ({categoryLabel}) - imej pekerjaan {name}","seoTitleWithName":"Pekerjaan apa yang sesuai dengan {name}? {title} | Penilaian HR AI MyJob","shareModal":{"themeCyber":"Cyber Neon"}}});
// === HELIUM_14LANG_PATCH_END ===
