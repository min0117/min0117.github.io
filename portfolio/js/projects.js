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

   ▸ SCREENS (optional) – a row of key screens under the images:
     screens: [{ img, title, text }], screensLead, plus accent / panel colours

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
    // key screens shown under the images on the project page (optional)
    accent: '#E8506A',
    panel: '#FEF4F5',
    screensLead: '퍼스널 컬러 진단부터 거래까지, 한 흐름으로 이어지는 핵심 화면입니다.',
    screens: [
      { img: 'assets/work/retone/s01.jpg', title: '톤 맞춤 추천', text: '홈에서 내 퍼스널 컬러에 맞는 제품을 먼저 보여줍니다.' },
      { img: 'assets/work/retone/s03.jpg', title: '한눈에 보는 상태', text: '사용감과 잔량, 가격을 상세 화면 한 장에 정리했습니다.' },
      { img: 'assets/work/retone/s05.jpg', title: '판매자 채팅', text: '구매 전 궁금한 점을 판매자에게 바로 묻고 거래를 이어갑니다.' },
      { img: 'assets/work/retone/s11.jpg', title: '톤 태그 등록', text: '판매할 때 어울리는 톤을 함께 지정해 맞는 구매자에게 닿게 합니다.' }
    ],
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
