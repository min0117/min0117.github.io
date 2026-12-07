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
    live: 'https://emora2026.github.io/emora___________2026/',   // optional: shows a "Visit website" link on the project page
    layout: { col: '2 / 12', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'funkita',
    title: 'FUNKITA Campaign',
    category: 'Branding',
    year: '2026',
    summary: '‘TOO BOLD TO BLEND IN.’ 대담한 개성을 보여주는 수영복 브랜드 캠페인',
    cover: 'assets/work/funkita-thumb.mp4',   // video thumbnail (poster: funkita-thumb.jpg)
    images: ['assets/work/funkita-campaign.jpg'],
    roles: ['Branding', 'Campaign Design'],
    description: [
      '호주 수영복 브랜드 FUNKITA의 대담한 컬러와 독창적인 패턴에 주목하여, 남들과 다른 개성을 자신감 있게 표현하는 브랜드 캠페인을 기획했습니다.',
      '‘TOO BOLD TO BLEND IN.’을 중심으로 강렬한 색채와 역동적인 그래픽을 활용해 브랜드의 시각적 정체성을 강화하고, 이를 SNS 콘텐츠와 공간, 다양한 브랜드 경험으로 확장한 캠페인 디자인 작업입니다.'
    ],
    live: 'https://min0117.github.io/funkita/',
    layout: { col: '2 / 12', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'yanolja',
    title: 'Yanolja Redesign',
    category: 'UI/UX Design',
    year: '2025',
    summary: '복잡한 여행 앱을 필요한 정보부터 보이도록 다시 정리한 리디자인',
    cover: 'assets/work/yanolja-thumb.jpg',
    images: ['assets/work/yanolja-cover.jpg', 'assets/work/yanolja/icons.webp'],
    roles: ['UI/UX Design', 'Redesign'],
    description: [
      '야놀자 앱의 복잡한 정보 구조를 분석하고, 사용자가 필요한 정보를 빠르게 찾을 수 있도록 화면의 우선순위와 구성을 재정리했습니다.',
      '블루 톤과 여행 오브제를 활용해 직관적이고 일관된 사용자 경험을 구성한 UI/UX 리디자인 작업입니다.'
    ],
    accent: '#2F6BEA',
    screensLead: '자주 쓰는 기능이 먼저 보이도록, 화면마다 정보의 순서를 다시 세웠습니다.',
    screens: [
      { img: 'assets/work/yanolja/s01.webp', title: '홈', text: '숙소·교통·레저를 아이콘 하나로 바로 찾도록 첫 화면을 정리했습니다.' },
      { img: 'assets/work/yanolja/s02.webp', title: '티켓', text: '공연과 전시를 장르별로 나눠 원하는 표를 빠르게 고를 수 있습니다.' },
      { img: 'assets/work/yanolja/s03.webp', title: '국내레저', text: '인기 장소와 취향별 레저를 나눠 둘러보는 흐름을 만들었습니다.' },
      { img: 'assets/work/yanolja/s04.webp', title: '교통', text: '출발지와 도착지를 티켓처럼 보여주고 수단별 가격을 비교합니다.' }
    ],
    layout: { col: '2 / 12', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'retone',
    title: 'Retone',
    category: 'UI/UX Design',
    year: '2026',
    summary: '퍼스널 컬러로 잘 맞는 제품을 연결하는 중고 화장품 거래 앱',
    cover: 'assets/work/retone-thumb.jpg',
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
    layout: { col: '2 / 12', ratio: '16 / 9', offset: '0vw' }
  },
  {
    id: 'shape-color',
    title: 'Shape & Color',
    category: 'Visual Communication',
    year: '2025',
    summary: '기본 형태와 색의 반복으로 구조를 만든 포스터 시리즈',
    cover: 'assets/work/shape-color-thumb.jpg',
    images: ['assets/work/shape-color-cover.jpg'],
    roles: ['Visual Communication', 'Poster'],
    description: [
      '형태와 색의 관계를 탐구하고, 단순한 조형 요소를 반복·분할하며 화면 안에서 새로운 구조를 만든 포스터 작업입니다.',
      '기본 형태를 반복·분할·배치하며 화면의 균형과 리듬을 조절했고, 색의 대비와 조화를 통해 시각적 흐름을 구성했습니다.'
    ],
    accent: '#1f5df2',
    screensLead: '같은 원리, 다른 표정. 기본 형태를 반복하고 나누어 만든 네 장의 포스터입니다.',
    screens: [
      { img: 'assets/vc-wave.jpg', title: 'WAVE', text: '반원을 겹쳐 쌓아 파도의 흐름과 리듬을 표현했습니다.' },
      { img: 'assets/vc-depth.jpg', title: 'DEPTH', text: '사각 분할과 색의 명도로 깊어지는 바다를 나타냈습니다.' },
      { img: 'assets/vc-bon.jpg', title: '本', text: '종이를 겹친 획으로 ‘기본이 구조를 만든다’를 형태로 보여줍니다.' },
      { img: 'assets/vc-force.jpg', title: 'FORCE', text: '단단한 금속 글자와 휘어지는 문장으로 힘의 방향을 표현했습니다.' }
    ],
    layout: { col: '2 / 12', ratio: '16 / 9', offset: '0vw' }
  }
];
