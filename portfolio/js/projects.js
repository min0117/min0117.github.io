/* =========================================================
   PROJECT LIST — edit this file to add, remove or reorder work.

   Each entry becomes one item on the WORK page and one project page
   (address: #work-<id>, e.g. #work-emora). Order here = order on the page,
   and the numbers 01, 02 … are given automatically.

   ▸ IMAGES (이미지 교체 위치)
     cover   – the image shown on the WORK page (.mp4 / .webm plays as a muted loop;
               put a .jpg with the same name next to it as the still frame)
     hover   – (optional) image that fades in when the WORK card is hovered
     images  – the images on the project page, top to bottom.
               Put two paths in [ ] to show them side by side.
     Put your files in assets/ and change the paths below.

   ▸ FEATURES (optional) – a walkthrough under the images:
     features: [{ label, title, text, shots: ['img', ...] }], plus accent / panel colours

   ▸ LINK (optional)
     live    – a website address; the project page then shows "Visit website ↗"

   ▸ LAYOUT on the WORK page (desktop; phones always use one column, 4:3)
     col     – which of the 12 columns it spans, e.g. '1 / 8' (start / end)
     ratio   – image shape, e.g. '4 / 3', '4 / 5', '16 / 9'
     offset  – extra space above it, e.g. '14vw' to push it down
     Leave layout out and a default is used.

   ※ year, and the descriptions marked "예시", are placeholders — replace them.
   ========================================================= */
window.PROJECTS = [
  {
    id: 'emora',
    title: 'Emora',
    category: 'UI/UX Design',
    year: '2026',
    cover: 'assets/work/emora-hover.jpg',
    hover: 'assets/work/emora-cover.png',   // optional: image shown when the WORK card is hovered
    images: ['assets/work/emora-mockup.jpg'],
    roles: ['UI/UX Design', 'Graduation Project'],
    description: ['일상 속 감정 변화와 충동적 행동에 주목하여, 사용자가 자신의 감정을 이해하고 능동적으로 관리할 수 있도록 설계했습니다.'],
    live: 'https://emora2026.github.io/emora___________2026/',   // optional: shows a "Visit website" link on the project page
    layout: { col: '1 / 8', ratio: '4 / 3', offset: '0vw' }
  },
  {
    id: 'funkita',
    title: 'FUNKITA Campaign',
    category: 'Branding',
    year: '2026',
    cover: 'assets/work/funkita-cover.mp4',   // video thumbnail (poster: funkita-cover.jpg)
    images: ['assets/work/funkita-campaign.jpg'],
    roles: ['Branding', 'Campaign Design'],
    description: [
      '호주 수영복 브랜드 FUNKITA의 대담한 컬러와 독창적인 패턴에 주목하여, 남들과 다른 개성을 자신감 있게 표현하는 브랜드 캠페인을 기획했습니다.',
      '‘TOO BOLD TO BLEND IN.’을 중심으로 강렬한 색채와 역동적인 그래픽을 활용해 브랜드의 시각적 정체성을 강화하고, 이를 SNS 콘텐츠와 공간, 다양한 브랜드 경험으로 확장한 캠페인 디자인 작업입니다.'
    ],
    live: 'https://min0117.github.io/funkita/',
    layout: { col: '9 / 13', ratio: '4 / 5', offset: '16vw' }
  },
  {
    id: 'yanolja',
    title: 'Yanolja Redesign',
    category: 'UI/UX Design',
    year: '2025',
    cover: 'assets/ux-cover.jpg',
    images: [
      'assets/ux-cover.jpg',
      ['assets/ux-home.webp', 'assets/ux-ticket.webp']
    ],
    roles: ['UI/UX Design', 'Redesign'],
    description: [
      '야놀자 앱의 복잡한 정보 구조를 분석하고, 사용자가 필요한 정보를 빠르게 찾을 수 있도록 화면의 우선순위와 구성을 재정리했습니다.',
      '블루 톤과 여행 오브제를 활용해 직관적이고 일관된 사용자 경험을 구성한 UI/UX 리디자인 작업입니다.'
    ],
    layout: { col: '3 / 13', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'retone',
    title: 'Retone',
    category: 'UI/UX Design',
    year: '2026',
    cover: 'assets/work/retone-cover.jpg',
    images: ['assets/work/retone-cover.jpg'],
    roles: ['UI/UX Design', 'App Design'],
    description: [
      '자신의 피부 톤과 맞지 않아 사용하지 않는 화장품이 버려지는 문제에 주목하여, 퍼스널 컬러 기반의 중고 화장품 거래 플랫폼을 기획했습니다.',
      '맞춤형 제품 탐색과 상세 정보, 판매자 채팅 등의 거래 기능을 설계하여 사용자에게는 효율적인 소비 경험을 제공하고, 화장품의 지속 가능한 재사용을 유도하는 UI/UX 디자인 작업입니다.'
    ],
    // feature walkthrough shown under the images on the project page (optional)
    accent: '#E8506A',
    panel: '#FEF4F5',
    features: [
      { label: '홈', title: '맞춤 상품 탐색', text: '내 톤에 맞는 제품을\n쉽게 탐색할 수 있습니다.', shots: ['s01'] },
      { label: '카테고리', title: '카테고리별 상품 탐색', text: '원하는 브랜드의 제품을\n한눈에 탐색할 수 있습니다.', shots: ['s02'] },
      { label: '제품상세', title: '제품 정보 확인', text: '제품 정보를 확인합니다.', shots: ['s03'] },
      { label: '채팅', title: '판매자와 소통', text: '거래 전 궁금한 내용을\n직접 문의할 수 있습니다.', shots: ['s04', 's05'] },
      { label: '좋아요', title: '관심 상품 관리', text: '관심 있는 제품을 저장하고\n판매 전까지 확인할 수 있습니다.', shots: ['s06', 's07'] },
      { label: '제품등록 1', title: '판매하기', text: '제품 상태를 보여줄 사진을\n등록할 수 있습니다.', shots: ['s08'] },
      { label: '제품등록 2', text: '제품의 기본 정보를\n입력할 수 있습니다.', shots: ['s09'] },
      { label: '제품등록 3', text: '사용 상태와 잔량 등\n제품 상태를 등록할 수 있습니다.', shots: ['s10'] },
      { label: '제품등록 4', text: '제품과 어울리는 톤을\n설정할 수 있습니다.', shots: ['s11'] },
      { label: '제품등록 5', text: '제품에 적합한 피부타입 정보를\n등록할 수 있습니다.', shots: ['s12'] },
      { label: '마이페이지', title: '마이페이지', text: '내 거래와 활동을\n한눈에 관리할 수 있습니다.', shots: ['s13'] }
    ].map(f => ({ ...f, shots: f.shots.map(s => `assets/work/retone/${s}.jpg`) })),
    layout: { col: '1 / 7', ratio: '2 / 1', offset: '0vw' }
  },
  {
    id: 'shape-color',
    title: 'Shape & Color',
    category: 'Visual Communication',
    year: '2025',
    cover: 'assets/vc-thumb.jpg',
    images: [
      ['assets/vc-wave.jpg', 'assets/vc-depth.jpg'],
      ['assets/vc-bon.jpg', 'assets/vc-force.jpg']
    ],
    roles: ['Visual Communication', 'Poster'],
    description: [
      '형태와 색의 관계를 탐구하고, 단순한 조형 요소를 반복·분할하며 화면 안에서 새로운 구조를 만든 포스터 작업입니다.',
      '기본 형태를 반복·분할·배치하며 화면의 균형과 리듬을 조절했고, 색의 대비와 조화를 통해 시각적 흐름을 구성했습니다.'
    ],
    layout: { col: '7 / 13', ratio: '2 / 1', offset: '12vw' }
  }
];
