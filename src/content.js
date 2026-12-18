const content = {
  brand: {
    name: '월드 나우',
    tagline: '세계의 계절을 읽는 여행 매거진',
  },
  navigation: {
    label: '페이지 메뉴',
    links: [
      { label: '시즌 큐레이션', href: '#curation' },
      { label: '떠나야 할 이유', href: '#timing' },
      { label: '둘러보는 방법', href: '#how-to' },
      { label: '자주 묻는 질문', href: '#faq' },
    ],
    action: '큐레이션 보기',
  },
  hero: {
    eyebrow: '세계 어딘가, 지금 이 계절',
    title: '지금만 열리는\n세계의 순간',
    description: '매달 한 번 계절을 전해드려요.',
    action: '대기자 등록하기',
    visualLabel: '계절을 따라 떠나는 여행',
    visualNote: '계절은 짧고, 순간은 특별하니까',
    stamps: ['01 — 발견하기', '02 — 떠나기'],
  },
  curation: {
    eyebrow: 'THIS MONTH',
    title: '이번 달, 세계에서 만나는 계절',
    description: '행사와 음식, 풍경 중 지금 놓치면 내년을 기다려야 할 경험을 골라 소개해요.',
    items: [
      {
        category: '행사',
        icon: '🎏',
        description: '이맘때 도시에서 만나는 시즌 한정 행사',
      },
      {
        category: '음식',
        icon: '🍊',
        description: '지금 계절에 즐기기 좋은 맛',
      },
      {
        category: '풍경',
        icon: '🌸',
        description: '특정 계절에 더욱 특별한 도시의 모습',
      },
    ],
  },
  timing: {
    eyebrow: 'RIGHT ON TIME',
    title: '놓치기 전에, 마감 타이밍까지',
    description: '시즌 한정 경험과 함께 언제까지 만날 수 있는지도 알려드려요.',
    labels: ['만날 수 있는 시기', '시즌이 끝나는 시점'],
    startLabel: '시즌의 시작',
    endLabel: '마지막 순간',
    startStatus: 'OPEN',
    endStatus: 'LAST CALL',
    note: '떠날 날짜를 정할 때 필요한 계절의 시작과 끝을 한눈에 확인해요.',
    visualLabel: '시즌 타이밍 안내 예시',
    footer: '시즌은 기다려주지 않으니까',
  },
  howTo: {
    eyebrow: 'YOUR WAY TO EXPLORE',
    title: '내 취향대로 골라보세요',
    description: '필터로 찾고, 카드를 뒤집고, 랜덤으로 새로운 순간을 발견해요.',
    items: [
      {
        number: '01',
        title: '대륙·취향 필터',
        description: '관심 있는 지역과 취향으로 둘러보기',
        icon: '⌕',
      },
      {
        number: '02',
        title: '카드 뒤집기',
        description: '카드를 넘기며 시즌 경험 발견하기',
        icon: '▱',
      },
      {
        number: '03',
        title: '랜덤 뽑기',
        description: '다음 여행의 아이디어를 가볍게 찾아보기',
        icon: '✳',
      },
    ],
  },
  faq: {
    eyebrow: 'GOOD TO KNOW',
    title: '자주 묻는 질문',
    items: [
      {
        question: '어떤 소식을 받을 수 있나요?',
        answer: '세계 도시의 시즌 한정 행사, 음식, 풍경을 소개해요.',
      },
      {
        question: '얼마나 자주 오나요?',
        answer: '매달 한 번 계절 소식을 전해드려요.',
      },
      {
        question: '어떤 기준으로 큐레이션하나요?',
        answer: '지금 놓치면 다음 기회까지 오래 기다려야 하는 경험을 중심으로 골라요.',
      },
    ],
  },
  closing: {
    eyebrow: 'THE WORLD, IN SEASON',
    title: '다음 계절의 순간도\n놓치지 않도록',
    description: '매달 한 번, 세계의 시즌 한정 소식을 받아보세요.',
    action: '이번 달 큐레이션 보기',
  },
  waitlist: {
    eyebrow: 'A NOTE FROM THE WORLD',
    title: '다음 계절의 순간을 먼저 만나보세요',
    description: '이메일을 등록하면 월드 나우의 시즌 소식을 받아볼 수 있어요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: '이메일 주소를 입력해 주세요',
    submit: '등록하기',
    error: '올바른 이메일 주소를 입력해 주세요.',
    done: '대기자 등록이 완료되었습니다.',
    duplicate: '이미 등록된 이메일 주소예요.',
    readError: '저장된 등록 정보를 읽지 못했어요. 잠시 후 다시 시도해 주세요.',
    saveError: '등록 정보를 저장하지 못했어요. 다시 시도해 주세요.',
    count: '이 브라우저에서 등록된 대기자: {count}명',
  },
  footer: '계절이 머무는 곳을 찾아, 월드 나우',
}

export default content
