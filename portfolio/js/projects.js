/* =========================================================
   PROJECT LIST — edit this file to add, remove or reorder work.

   Each entry becomes one item on the WORK page and one project page
   (address: #work-<id>, e.g. #work-emora). Order here = order on the page,
   and the numbers 01, 02 … are given automatically.

   ▸ IMAGES (이미지 교체 위치)
     Thumbnails share one look: 2400×1350, mockups centred on the project colour.
     cover   – the image shown on the WORK page (.mp4 / .webm plays as a muted loop;
               put a .jpg with the same name next to it as the still frame)
     hover   – (optional) image that fades in when the WORK card is hovered
     summary – one short line shown under the thumbnail on the WORK page
     images  – the images on the project page, top to bottom.
               Put two paths in [ ] to show them side by side.
     Put your files in assets/ and change the paths below.

   ▸ CASE STUDY (optional) – caseStudy: [{ type: 'overview' | 'problems' | 'persona' | 'concept' |
     'system' | 'gallery' | 'solutions', label, title, … }] – see the Yanolja entry for every field.

   ▸ SCREENS (optional) – a row of key screens under the images:
     screens: [{ img, title, text }], screensLead, plus accent / panel colours

   ▸ LINK (optional)
     live    – a website address; the project page then shows "Visit website ↗"

   ▸ LAYOUT on the WORK page (all cards now share one size: one per row, 16:9)
     col     – which of the 12 columns it spans, e.g. '1 / 8' (start / end)
     ratio   – image shape, e.g. '4 / 3', '4 / 5', '16 / 9'
     offset  – extra space above it, e.g. '14vw' to push it down
     fit     – 'contain' shows the whole image (with bg colour behind) instead of cropping
     Leave layout out and a default is used.

   ※ year, and the descriptions marked "예시", are placeholders — replace them.
   ========================================================= */
window.PROJECTS = [
  {
    id: 'emora',
    title: 'Emora',
    category: 'UI/UX Design',
    year: '2026',
    summary: '감정 변화를 기록하고 스스로 돌보도록 돕는 감정 관리 앱',
    cover: 'assets/work/emora-thumb.jpg',
    hover: 'assets/work/emora-logo.jpg',   // optional: image shown when the WORK card is hovered
    images: ['assets/work/emora-mockup.jpg'],
    roles: ['UI/UX Design', 'Graduation Project'],
    description: ['일상 속 감정 변화와 충동적 행동에 주목하여, 사용자가 자신의 감정을 이해하고 능동적으로 관리할 수 있도록 설계했습니다.'],
    live: 'https://emora2026.github.io/emora___________2026/',
    accent: '#0AC9B4',
    caseStudy: [
      { type: 'overview', label: 'Overview', title: '감정과 행동 사이에 틈을 만듭니다',
        text: 'emora는 서로 다른 감정이 얽힌 복합 감정을 알아차리고, 충동적으로 반응하기 전 잠시 멈출 틈을 만들어 주는 스마트워치 · 모바일 감정 케어 서비스입니다.' },
      { type: 'research', label: 'Research', title: '충동 유형이 다른 4인의 심층 인터뷰',
        text: '26~37세 스마트워치 사용자 4명을 인터뷰했습니다. 모두 충동 행동 대신 다른 행동을 원했지만, 감정의 원인과 대안을 찾기 어려워했습니다.',
        items: [
          { type: '(A) 회피 · 섭식', who: '대학원생, 26세', quote: '해야 할 일이 많아 불안하고 압박감을 느껴 미루거나 뭔가를 먹어요.', need: '현재 나의 감정 상태를 알고 싶다', insight: '충동 행동은 저마다 다른 복합감정의 반응' },
          { type: '(B) 비교 · 소비', who: '직장인, 34세', quote: '친구의 좋은 상황을 보면 부럽고 조급한 마음이 들어 충동 소비하게 돼요.', need: '감정과 행동의 연결, 관계를 알고 싶다', insight: '단순한 해결을 넘어 반복되는 패턴 발견 필요' },
          { type: '(C) 즉각 반응 · 소비', who: '프리랜서, 33세', quote: '바로 답장하기보다 잠깐 진정할 방법을 추천받고 싶어요.', need: '충동 행동이 아닌 다른 행동을 하고 싶다', insight: '충동 행동 전, 감정과 행동 사이의 틈 필요' },
          { type: '(D) SNS · 음주', who: '자영업자, 37세', quote: '혼자 일해 지치고 힘들어서 술과 함께 SNS를 보게 돼요.', need: '가벼운 대안과 그 뒤의 변화를 알고 싶다', insight: '맞춤형 대안 제시와 실제 변화 확인 필요' }
        ] },
      { type: 'concept', label: 'Design Concept', title: 'Flow like emotion', text: '감정처럼 흐르고, 유리처럼 투명하게. 그라데이션과 유리 질감으로 마음이 움직이는 순간을 표현했습니다.',
        keywords: [['Flexible', '감정에 따라 바뀌는 농도와 색'], ['Soft', '둥근 모서리와 낮은 대비'], ['Connected', '카드가 하나의 흐름으로']] },
      { type: 'gallery', label: 'Core Feature', title: '워치 알림에서 시작하는 감정 확인',
        text: '생체 신호가 평소와 다르면 워치가 먼저 묻고, 감정과 상황·충동을 고르면 맞춤 케어 3가지를 제안합니다.', imgs: ['assets/work/emora/core.mp4'] },
      { type: 'features', label: 'App Screens', title: '기록하고, 돌아보고, 나누는 앱',
        items: [
          { tag: '홈', title: '오늘의 감정 흐름', text: '감정에 따라 색과 형태가 바뀌는 그라데이션으로 지금 내 마음 상태를 한눈에 보여줍니다.', imgs: ['assets/work/emora/home-rainbow.jpg', 'assets/work/emora/home-green.jpg'] },
          { tag: '케어', title: '1분 회복 행동', text: '충동 대신 스트레칭 같은 짧은 회복 행동을 제안하고, 타이머로 함께 실천합니다.', imgs: ['assets/work/emora/care.jpg', 'assets/work/emora/timer.jpg'] },
          { tag: '아카이브', title: '일간 · 주간 감정 리포트', text: '시간대별 감정과 주요 감정 비율을 정리하고, 어떤 케어가 도움이 됐는지 돌아봅니다.', imgs: ['assets/work/emora/archive.mp4'] },
          { tag: '서클', title: '감정을 나누는 서클', text: '가까운 사람과 오늘의 감정 카드를 공유하며 서로의 마음을 살핍니다.', imgs: ['assets/work/emora/circle.mp4'] }
        ] },
      { type: 'outro', label: 'Takeaway', learned: '감정을 ‘기록’이 아니라 ‘행동 전의 틈’으로 다루면서, 기능보다 개입하는 타이밍이 경험을 결정한다는 걸 배웠습니다.', next: '실제 워치 사용 테스트로 알림 빈도와 문구가 부담 없이 받아들여지는지 검증해 보고 싶습니다.' }
    ],
   // optional: shows a "Visit website" link on the project page
    layout: { col: '3 / 11', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'funkita',
    title: 'FUNKITA Campaign',
    category: 'Branding',
    year: '2026',
    summary: '‘TOO BOLD TO BLEND IN.’ 대담한 개성을 보여주는 수영복 브랜드 캠페인',
    cover: 'assets/work/funkita-cover.mp4',   // logo motion (poster: funkita-cover.jpg)
    images: [],
    roles: ['Branding', 'Campaign Design'],
    description: [
      '호주 수영복 브랜드 FUNKITA의 대담한 컬러와 독창적인 패턴에 주목하여, 남들과 다른 개성을 자신감 있게 표현하는 브랜드 캠페인을 기획했습니다.',
      '‘TOO BOLD TO BLEND IN.’을 중심으로 강렬한 색채와 역동적인 그래픽을 활용해 브랜드의 시각적 정체성을 강화하고, 이를 SNS 콘텐츠와 공간, 다양한 브랜드 경험으로 확장한 캠페인 디자인 작업입니다.'
    ],
    live: 'https://min0117.github.io/funkita/',
    accent: '#437FB0',
    caseStudy: [
      { type: 'overview', label: 'Overview', title: '나만의 방식으로, 수영을 즐기다',
        text: '2004년 멜버른에서 시작해 27개국에 전개된 수영 브랜드 FUNKITA. 속도와 기록을 말하는 경쟁 브랜드와 달리, 패턴과 개성으로 국내 인지도를 넓히는 캠페인을 기획했습니다.' },
      { type: 'concept', label: 'Campaign Concept', title: 'TOO BOLD TO BLEND IN.', text: '평범함에 섞이기엔 너무 대담하니까. 각자의 수영 방식이 만드는 서로 다른 물결을 FUNKITA의 컬러와 프린트로 표현합니다.',
        keywords: [['Originality', '대담한 컬러와 프린트'], ['Fun', '에너지 넘치는 경험'], ['Performance', '훈련을 지원하는 기능성']] },
      { type: 'gallery', label: 'Campaign Logo', title: '볼드함은 그대로, 획은 물결처럼',
        text: '기존 FUNKITA 로고의 강렬하고 볼드한 인상은 유지하면서, 글자의 획과 실루엣을 물결처럼 유연한 곡선으로 바꿨습니다. 레터링을 조각으로 나눠 한 글자씩 튀어 오르듯 등장하고, 통통 튀는 바운스로 반복되는 로고 모션을 만들었습니다.',
        imgs: ['assets/work/funkita-cover.mp4'] },
      { type: 'benefits', label: 'Symbol', title: '섞이지 않는 것은, 반짝인다',
        text: '레터링 위에 떠오른 별은 평범함에 섞이지 않는 ‘나’를 상징합니다. 남들과 같지 않다는 건 결국 특‘별’하다는 뜻이니까요.',
        items: [
          { img: 'assets/work/funkita/star.svg', title: '8 Points', text: '정해진 방향 없이 사방으로 뻗는 8개의 꼭짓점 — 각자의 방식으로 자유롭게 수영하는 에너지.' },
          { img: 'assets/work/funkita/star.svg', tone: 'blue', title: 'Yellow on Blue', text: '청량한 블루 위에서 가장 먼저 눈에 띄는 옐로 — 배경에 묻히지 않는 개성.' },
          { img: 'assets/work/funkita/star.svg', tone: 'solo', title: 'Stand Alone', text: '레터링 없이 별 하나만으로도 캠페인이 떠오르도록, 굿즈·SNS에서 단독 심볼로 활용합니다.' }
        ] },
      { type: 'gallery', label: 'Poster', title: '로우 앵글과 과감한 포즈로 개성을 강조', cols: 3, imgs: ['assets/work/funkita/poster-01.jpg', 'assets/work/funkita/poster-03.jpg', 'assets/work/funkita/poster-02.jpg'] },
      { type: 'gallery', label: 'Instagram', title: '하나의 톤으로 이어지는 피드 9장', imgs: ['assets/work/funkita-campaign.jpg'] },
      { type: 'gallery', label: 'Story', title: '움직이는 스토리 3편', cols: 3, imgs: ['assets/work/funkita/story-01.mp4', 'assets/work/funkita/story-02.mp4', 'assets/work/funkita/story-03.mp4'] },
      { type: 'outro', label: 'Takeaway', learned: '하나의 메시지를 로고·포스터·SNS·공간으로 확장하며, 캠페인은 결국 일관된 톤을 지키는 일이라는 걸 체감했습니다.', next: '모션과 숏폼 콘텐츠를 더 발전시켜, 정적인 그래픽보다 움직임으로 브랜드 에너지를 전달해 보고 싶습니다.' }
    ],

    layout: { col: '3 / 11', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'yanolja',
    title: 'Yanolja Redesign',
    category: 'UI/UX Design',
    year: '2026',
    summary: '복잡한 여행 앱을 필요한 정보부터 보이도록 다시 정리한 리디자인',
    cover: 'assets/work/yanolja-thumb.jpg',
    images: ['assets/work/yanolja/hero.jpg'],
    roles: ['UI/UX Design', 'Redesign'],
    description: [
      '야놀자 앱의 복잡한 정보 구조를 분석하고, 사용자가 필요한 정보를 빠르게 찾을 수 있도록 화면의 우선순위와 구성을 재정리했습니다.',
      '블루 톤과 여행 오브제를 활용해 직관적이고 일관된 사용자 경험을 구성한 UI/UX 리디자인 작업입니다.'
    ],
    // case study shown under the images (sections render in this order)
    accent: '#326CFF',
    caseStudy: [
      { type: 'overview', label: 'Overview', title: '감성적이고 편안한 여행 경험을 제공하는 플랫폼',
        text: '야놀자는 단순한 숙소 예약을 넘어, 편안한 휴식과 직관적인 여행 경험을 주는 라이프스타일 여행 서비스입니다. 그런데 지금의 앱은 광고와 정보가 많아 그 경험을 가리고 있었습니다.' },
      { type: 'problems', label: 'Problem', title: '여행 무드보다 광고가 먼저 보이는 화면',
        items: [
          { img: 'assets/work/yanolja/before-1.webp', title: '복잡한 정보 구조', text: '핵심 정보보다 광고가 많아 사용자 피로도가 높습니다.' },
          { img: 'assets/work/yanolja/before-2.webp', title: '광고 중심 홈 화면', text: '여행 경험보다 프로모션 배너 노출이 강조됩니다.' },
          { img: 'assets/work/yanolja/before-3.webp', title: '프로모션 중심 레저', text: '경험 탐색보다 혜택 배너가 먼저 보입니다.' },
          { img: 'assets/work/yanolja/before-4.webp', title: '판매 중심 교통', text: '이동 경험 추천보다 할인 상품이 먼저 강조됩니다.' }
        ] },
      { type: 'persona', label: 'Persona', img: 'assets/work/yanolja/persona.png', name: '김서연', meta: '26세 · 직장인 · 주말 여행을 즐기는 사용자',
        quote: '복잡한 검색 없이 감성 여행을 찾고 싶어요.', tags: ['감성 여행 추구', '주말 여행 선호', '26세 직장인'],
        pain: ['정보가 많아 원하는 내용을 찾기 어려움', '광고성 배너로 핵심 정보가 묻힘', '예약·일정 관리가 분산되어 불편함'],
        need: ['빠르게 여행 정보를 찾고 싶음', '복잡한 비교 없이 직관적으로 예약하고 싶음', '모바일에서 간편하게 일정·예약을 관리하고 싶음'] },
      { type: 'concept', label: 'Design Concept', title: 'Blue Travel Flow',
        text: '블루 톤과 여행 오브제로 자유로운 이동감과 감각적인 여행 무드를 만들었습니다.',
        keywords: [['직관적인', '한눈에 찾는 구조'], ['감각적인', '여행 무드의 비주얼'], ['효율적인', '빠른 탐색과 비교']] },
      { type: 'system', label: 'Design System', title: '여행의 순간을 기록하는 스탬프 모티프',
        fonts: [['Pretendard', 'Bold · SemiBold · Medium', '정보 전달과 가독성'], ['마루부리', 'SemiBold · Regular', '감성적인 헤드라인']],
        colors: [['#326CFF', 'Blue', '브랜드 주요 컬러'], ['#0D308C', 'Navy', '강조 텍스트'], ['#111111', 'Black', '본문 텍스트'], ['#FFFFFF', 'White', '배경 · 카드']],
        imgs: ['assets/work/yanolja/icons-home.webp', 'assets/work/yanolja/icons-ticket.webp'] },
      { type: 'gallery', label: 'UI Kit', title: '티켓과 스탬프로 통일한 컴포넌트', imgs: ['assets/work/yanolja/uikit.webp'] },
      { type: 'gallery', label: 'Wireframe', title: '정보의 순서부터 다시 정리', cols: 4, imgs: ['assets/work/yanolja/wf-home.webp', 'assets/work/yanolja/wf-ticket.webp', 'assets/work/yanolja/wf-leisure.webp', 'assets/work/yanolja/wf-traffic.webp'] },
      { type: 'solutions', label: 'Solution', title: '광고는 줄이고, 여행 경험을 먼저',
        note: '각 화면 안에서 스크롤하면 전체 화면을 볼 수 있어요.',
        items: [
          { img: 'assets/work/yanolja/sol-home.webp', tag: '홈', points: [['감성 중심 추천 콘텐츠', '감성 키워드로 취향에 맞는 여행을 추천합니다.'], ['콘텐츠 탐색 강화', '인기 콘텐츠와 지역별 숙소를 메인에 배치했습니다.']] },
          { img: 'assets/work/yanolja/sol-ticket.webp', tag: '티켓', points: [['광고 중심 구조 축소', '배너 크기를 줄이고 탐색 흐름을 강화했습니다.']] },
          { img: 'assets/work/yanolja/sol-leisure.webp', tag: '국내레저', points: [['경험 중심 콘텐츠', '상품 나열보다 경험과 추천 흐름 중심으로 바꿨습니다.']] },
          { img: 'assets/work/yanolja/sol-traffic.webp', tag: '교통', points: [['교통 경험 중심 구조', '할인 배너보다 이동 탐색이 먼저 보이도록 했습니다.']] }
        ] },
      { type: 'outro', label: 'Takeaway', learned: '기존 서비스를 분석해 광고와 정보의 우선순위를 다시 세우며, 리디자인은 ‘더하기’보다 ‘덜어내기’에 가깝다는 걸 배웠습니다.', next: '실제 사용자 테스트로 탐색 시간이 얼마나 줄었는지 수치로 확인해 보고 싶습니다.' }
    ],
    layout: { col: '3 / 11', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'retone',
    title: 'Retone',
    category: 'UI/UX Design',
    year: '2026',
    summary: '퍼스널 컬러로 잘 맞는 제품을 연결하는 중고 화장품 거래 앱',
    cover: 'assets/work/retone-thumb.jpg',
    images: ['assets/work/retone-cover.jpg'],
    roles: ['Team Project — 담당', '앱 UI/UX 디자인', '앱 프로토타입 제작', '소개 웹페이지 제작'],
    description: [
      '자신의 피부 톤과 맞지 않아 사용하지 않는 화장품이 버려지는 문제에 주목하여, 퍼스널 컬러 기반의 중고 화장품 거래 플랫폼을 기획했습니다.',
      '맞춤형 제품 탐색과 상세 정보, 판매자 채팅 등의 거래 기능을 설계하여 사용자에게는 효율적인 소비 경험을 제공하고, 화장품의 지속 가능한 재사용을 유도하는 UI/UX 디자인 작업입니다.'
    ],
    // key screens shown under the images on the project page (optional)
    accent: '#F0425E',
    caseStudy: [
      { type: 'overview', label: 'Overview', title: '내 톤에 맞는 화장품을 찾다',
        text: 'Retone은 퍼스널 컬러 기반 중고 화장품 거래 플랫폼입니다. 톤이 맞지 않아 쓰지 않는 화장품을, 그 톤이 잘 맞는 사람에게 연결합니다.' },
      { type: 'concept', label: 'Concept', title: 'Retone', text: '중고 화장품, 이제는 걱정 없이.',
        keywords: [['더 알맞게', '제품 · 내 톤에 맞는 추천'], ['더 안심되게', '거래 · 상태와 정보를 한눈에'], ['더 합리적으로', '소비 · 필요한 만큼만']] },
      { type: 'features', label: 'Key Features', title: '찾고, 묻고, 고르는 흐름',
        items: [
          { tag: '홈', title: '맞춤 상품 탐색', text: '내 톤에 맞는 제품을 쉽게 탐색할 수 있습니다.', imgs: ['assets/work/retone/s01.jpg'] },
          { tag: '카테고리', title: '카테고리별 상품 탐색', text: '원하는 브랜드의 제품을 한눈에 탐색할 수 있습니다.', imgs: ['assets/work/retone/s02.jpg'] },
          { tag: '제품상세', title: '제품 정보 확인', text: '잔량, 개봉 여부, 사용 횟수, 유통기한까지 한 화면에서 확인합니다.', imgs: ['assets/work/retone/s03.jpg'] },
          { tag: '채팅', title: '판매자와 소통', text: '거래 전 궁금한 내용을 직접 문의할 수 있습니다.', imgs: ['assets/work/retone/s04.jpg', 'assets/work/retone/s05.jpg'] },
          { tag: '좋아요', title: '관심 상품 관리', text: '관심 있는 제품을 저장하고 판매 전까지 확인할 수 있습니다.', imgs: ['assets/work/retone/s06.jpg', 'assets/work/retone/s07.jpg'] },
          { tag: '마이페이지', title: '마이페이지', text: '내 거래와 활동을 한눈에 관리할 수 있습니다.', imgs: ['assets/work/retone/s13.jpg'] }
        ] },
      { type: 'flow', label: 'Selling Flow', title: '5단계로 끝나는 판매 등록',
        items: [
          { img: 'assets/work/retone/s08.jpg', text: '제품 상태를 보여줄 사진 등록' },
          { img: 'assets/work/retone/s09.jpg', text: '브랜드·카테고리·가격 등 기본 정보 입력' },
          { img: 'assets/work/retone/s10.jpg', text: '잔량과 사용 횟수 등 상태 입력' },
          { img: 'assets/work/retone/s11.jpg', text: '제품과 어울리는 퍼스널 컬러 설정' },
          { img: 'assets/work/retone/s12.jpg', text: '제품에 맞는 피부타입 등록' }
        ] },
      { type: 'benefits', label: 'Benefit', title: 'Retone이 만드는 4가지 변화',
        items: [
          { img: 'assets/work/retone/b1.png', title: '구매 실패 감소', text: '나에게 맞는 제품을 선택할 수 있습니다.' },
          { img: 'assets/work/retone/b2.png', title: '불필요한 소비 절감', text: '필요한 제품만 구매해 합리적으로 소비합니다.' },
          { img: 'assets/work/retone/b3.png', title: '화장품 재순환', text: '쓰지 않는 화장품을 필요한 사람에게 연결합니다.' },
          { img: 'assets/work/retone/b4.png', title: '중고 거래 신뢰 향상', text: '상태와 거래 정보를 확인하며 안심하고 거래합니다.' }
        ] },
      { type: 'outro', label: 'Takeaway', learned: '퍼스널 컬러라는 기준 하나로 탐색과 거래를 연결하며, 서비스의 핵심 기준이 명확할수록 화면이 단순해진다는 걸 느꼈습니다.', next: '거래 신뢰를 높이기 위한 검수·후기 흐름을 더 구체적으로 설계해 보고 싶습니다.' }
    ],
    layout: { col: '3 / 11', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'shape-color',
    title: 'Visual Language Study',
    category: 'Visual Communication',
    year: '2026',
    summary: '서체 · 형태 · 색 · 이미지, 네 챕터로 풀어낸 시각 언어 실험',
    cover: 'assets/work/shape-color-thumb.jpg',
    images: [],
    roles: ['Visual Communication', 'Typography', 'Poster'],
    description: [
      '서체 분석부터 형태, 색, 이미지까지 시각 언어의 기본 요소를 하나씩 다룬 네 개의 작업입니다.',
      '각 챕터마다 요소를 분석하고, 그 결과를 포스터로 완성했습니다.'
    ],
    accent: '#1F7BFF',
    // interactive mini-site: cover = table of contents, 4 chapters rebuilt as live pages
    lab: {
      cover: 'assets/work/sc/cover.jpg',
      chapters: [
        { num: '01', kind: 'type', name: '본고딕', sub: 'Noto Sans KR', hot: [17, 11, 31, 54],
          font: '"Noto Sans KR", sans-serif', display: '본고딕', glyph: '가',
          lead: '균형 잡힌 가독성',
          text: '획 굵기 대비가 거의 없는 균일한 스트로크와 단순한 구조를 가진 한글 산세리프입니다. 자간·행간·크기·굵기를 바꿔 가며 정보의 위계가 어떻게 달라지는지 실험했습니다.',
          facts: [['디자인', 'Adobe · Google'], ['출시', '2014'], ['분류', '산세리프']],
          sample: '간격이 분위기를 만든다',
          presets: [['강조문 · SemiBold −5%', 600, -5, 130, 64], ['강조문 · Bold −3%', 700, -3, 130, 64], ['설명문 · Regular 3%', 400, 3, 170, 24]],
          posters: [['assets/work/sc/ko-poster1.jpg', '자간 행간 포스터'], ['assets/work/sc/ko-poster2.jpg', '숨을 참다'], ['assets/work/sc/ko-p3a.jpg', '本 · 기본이 구조를 만든다'], ['assets/work/sc/ko-p3b.jpg', '本 · 질감']] },
        { num: '02', kind: 'type', name: 'Montserrat', sub: 'Geometric Sans', hot: [65, 11, 23, 20],
          font: '"Montserrat", sans-serif', display: 'Montserrat', glyph: 'Aa',
          lead: '기하학적 구조',
          text: '원과 직선을 바탕으로 한 Geometric Sans입니다. Helvetica와 Q·R·g·a 같은 글자를 비교하고, 간격과 굵기에 따라 달라지는 리듬을 포스터로 표현했습니다.',
          facts: [['디자인', 'Julieta Ulanovsky'], ['출시', '2011'], ['분류', 'Geometric Sans']],
          sample: 'Spacing creates the atmosphere',
          presets: [['Headline · SemiBold −2%', 600, -2, 120, 64], ['Headline · Black 0%', 900, 0, 115, 64], ['Body · Regular 5%', 400, 5, 165, 22]],
          posters: [['assets/work/sc/en-poster1.jpg', 'mont serrat'], ['assets/work/sc/en-poster2.jpg', 'Urgent Rhythm'], ['assets/work/sc/en-p3a.jpg', 'FORCE'], ['assets/work/sc/en-p3b.jpg', 'FORCE · Texture']] },
        { num: '03', kind: 'color', name: '형태와 컬러풀', sub: 'Shape and Color', hot: [16, 68, 16, 25],
          lead: '바다의 움직임과 고요함',
          text: '파도의 곡선은 반원으로, 심해의 깊이는 사각형 레이어로 단순화했습니다. 바다에서 뽑은 블루 계열에 핑크와 옐로로 포인트를 줬습니다.',
          hero: 'assets/work/sc/sc-hero.jpg', shape: 'assets/work/sc/sc-shape.jpg',
          palette: [['#012150', '심해'], ['#024395', '깊은 바다'], ['#46AEAF', '수면'], ['#64C2C1', '파도'], ['#84BBDA', '하늘'], ['#FFAF26', '햇빛'], ['#F87482', '산호'], ['#A27BBC', '노을'], ['#85316D', '심해 생물']],
          posters: [['assets/work/sc/sc-wave.jpg', 'WAVE · Flow'], ['assets/work/sc/sc-depth.jpg', 'DEPTH · Deep Sea']] },
        { num: '04', kind: 'image', name: '이미지, 실사의 위력', sub: 'Form of Silence', hot: [68, 67, 17, 27],
          lead: '움직임 속의 정적',
          text: '발레하는 손과 발에서 정적인 아름다움과 긴장감을 찾았습니다. Cormorant Garamond와 마루부리로 고전적인 분위기를 더하고, 기하 도형으로 균형을 잡았습니다.',
          hero: 'assets/work/sc/im-hero.jpg', before: 'assets/work/sc/im-step1.jpg', after: 'assets/work/sc/im-step2.jpg',
          posters: [['assets/work/sc/im-form.jpg', 'Form of Silence'], ['assets/work/sc/im-grace.jpg', 'Grace']] }
      ]
    },
    caseStudy: [
      { type: 'outro', label: 'Takeaway', learned: '서체·형태·색·이미지를 하나씩 분석하고 포스터로 옮기며, 감각보다 근거를 가지고 시각 요소를 고르는 습관이 생겼습니다.', next: '분석한 원칙을 브랜드나 UI 작업에도 적용해, 하나의 시각 언어로 이어지는 작업을 해 보고 싶습니다.' }
    ],
    layout: { col: '3 / 11', ratio: '16 / 9', offset: '0vw' }
  }
];
