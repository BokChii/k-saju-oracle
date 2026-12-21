/* =========================================================
   K-Saju Oracle — 2026·2027 신년 사주·오행 오라클
   Single-page static web app (no server, 0 cost).
   ========================================================= */
(() => {
  'use strict';

  /* ---------------------------------------------------------
     CONFIG — set your support link here (Buy Me a Coffee etc.)
     ---------------------------------------------------------
     supportUrl를 채우면 하단 후원 버튼이 실제 링크로 활성화됩니다.
     예) supportUrl: 'https://buymeacoffee.com/bokchii'           */
  const CONFIG = {
    siteUrl: 'https://bokchii.github.io/k-saju-oracle/',
    supportUrl: ''
  };

  /* ------------------- Fonts for canvas ------------------- */
  const SERIF = "'Noto Serif KR', 'Nanum Myeongjo', 'Malgun Gothic', Georgia, serif";
  const SANS = "'Noto Sans KR', 'Pretendard', 'Malgun Gothic', 'Segoe UI', sans-serif";

  /* ------------------- Four Pillars data ------------------- */
  const STEMS = [
    { ko: '갑', hanja: '甲', el: 'wood',  yang: true,  roman: 'Gap'    },
    { ko: '을', hanja: '乙', el: 'wood',  yang: false, roman: 'Eul'    },
    { ko: '병', hanja: '丙', el: 'fire',  yang: true,  roman: 'Byeong' },
    { ko: '정', hanja: '丁', el: 'fire',  yang: false, roman: 'Jeong'  },
    { ko: '무', hanja: '戊', el: 'earth', yang: true,  roman: 'Mu'     },
    { ko: '기', hanja: '己', el: 'earth', yang: false, roman: 'Gi'     },
    { ko: '경', hanja: '庚', el: 'metal', yang: true,  roman: 'Gyeong' },
    { ko: '신', hanja: '辛', el: 'metal', yang: false, roman: 'Sin'    },
    { ko: '임', hanja: '壬', el: 'water', yang: true,  roman: 'Im'     },
    { ko: '계', hanja: '癸', el: 'water', yang: false, roman: 'Gye'    }
  ];
  const BRANCHES = [
    { ko: '자', hanja: '子', el: 'water', yang: true,  roman: 'Ja'  },
    { ko: '축', hanja: '丑', el: 'earth', yang: false, roman: 'Chuk' },
    { ko: '인', hanja: '寅', el: 'wood',  yang: true,  roman: 'In'  },
    { ko: '묘', hanja: '卯', el: 'wood',  yang: false, roman: 'Myo' },
    { ko: '진', hanja: '辰', el: 'earth', yang: true,  roman: 'Jin' },
    { ko: '사', hanja: '巳', el: 'fire',  yang: false, roman: 'Sa'  },
    { ko: '오', hanja: '午', el: 'fire',  yang: true,  roman: 'O'   },
    { ko: '미', hanja: '未', el: 'earth', yang: false, roman: 'Mi'  },
    { ko: '신', hanja: '申', el: 'metal', yang: true,  roman: 'Sin' },
    { ko: '유', hanja: '酉', el: 'metal', yang: false, roman: 'Yu'  },
    { ko: '술', hanja: '戌', el: 'earth', yang: true,  roman: 'Sul' },
    { ko: '해', hanja: '亥', el: 'water', yang: false, roman: 'Hae' }
  ];

  const ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'];
  const EL_META = {
    wood:  { ko: '목', hanja: '木', en: 'Wood',  color: '#57b984', soft: 'rgba(87,185,132,.45)',  dirKo: '동쪽(東)', dirEn: 'East',   nums: [3, 8], colorKo: '에메랄드 그린', colorEn: 'Emerald Green', hex: '#2f9e63' },
    fire:  { ko: '화', hanja: '火', en: 'Fire',  color: '#f0675f', soft: 'rgba(240,103,95,.45)',  dirKo: '남쪽(南)', dirEn: 'South',  nums: [2, 7], colorKo: '크림슨 레드',  colorEn: 'Crimson Red',   hex: '#d94b4b' },
    earth: { ko: '토', hanja: '土', en: 'Earth', color: '#e0b25a', soft: 'rgba(224,178,90,.45)',  dirKo: '중앙(中)', dirEn: 'Center', nums: [5, 0], colorKo: '오커 골드',    colorEn: 'Ochre Gold',    hex: '#c9973b' },
    metal: { ko: '금', hanja: '金', en: 'Metal', color: '#d8dbe4', soft: 'rgba(216,219,228,.45)', dirKo: '서쪽(西)', dirEn: 'West',   nums: [4, 9], colorKo: '펄 화이트',    colorEn: 'Pearl White',   hex: '#cfd2dc' },
    water: { ko: '수', hanja: '水', en: 'Water', color: '#5f8fe8', soft: 'rgba(95,143,232,.45)',  dirKo: '북쪽(北)', dirEn: 'North',  nums: [1, 6], colorKo: '미드나잇 블루', colorEn: 'Midnight Blue', hex: '#3e62b8' }
  };
  const GEN  = { wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood' }; // 상생
  const CTRL = { wood: 'earth', earth: 'water', water: 'fire', fire: 'metal', metal: 'wood' }; // 상극

  /* ------------------- Day Master (일간) ------------------- */
  const DAY_MASTER = [
    { ko: '갑목', en: 'Gap Wood', titleKo: '곧게 뻗는 큰 나무', titleEn: 'The Upright Oak',
      kwKo: ['리더십', '성장', '원칙'], kwEn: ['Leadership', 'Growth', 'Principle'],
      descKo: '곧게 자라는 큰 나무처럼 방향이 분명하고 책임감이 강해요. 정직하고 추진력이 있어 주변에서 신뢰를 받지만, 가끔은 고집이 세 보일 수 있어요.',
      descEn: 'Like a tall tree reaching for the sky, you have a clear direction and a strong sense of responsibility. People trust your honesty and drive — though your firmness can sometimes read as stubbornness.' },
    { ko: '을목', en: 'Eul Wood', titleKo: '부드러운 덩굴과 꽃', titleEn: 'The Flexible Vine',
      kwKo: ['유연함', '감수성', '인내'], kwEn: ['Adaptability', 'Empathy', 'Resilience'],
      descKo: '시련 속에서도 꺾이지 않고 휘어지며 자라는 덩굴처럼 유연하고 끈질겨요. 섬세한 감수성으로 사람들의 마음을 잘 읽고, 어떤 환경에서도 적응해 꽃을 피웁니다.',
      descEn: 'Like a vine that bends without breaking, you are flexible and persistent. Your delicate sensitivity lets you read people\'s hearts and bloom in any environment.' },
    { ko: '병화', en: 'Byeong Fire', titleKo: '세상을 밝히는 태양', titleEn: 'The Radiant Sun',
      kwKo: ['열정', '활발함', '솔직함'], kwEn: ['Passion', 'Charisma', 'Candor'],
      descKo: '태양처럼 밝고 열정적이며 감추지 못하는 솔직함이 매력이에요. 사람을 끌어모으는 에너지가 크지만, 쉽게 달아오르는 만큼 감정 조절이 숙제입니다.',
      descEn: 'Bright and passionate like the sun, your open-hearted candor is magnetic. You draw people in with your energy, though your quick spark means managing emotion is your lifelong craft.' },
    { ko: '정화', en: 'Jeong Fire', titleKo: '어둠을 밝히는 촛불', titleEn: 'The Lantern Flame',
      kwKo: ['섬세함', '통찰력', '따뜻함'], kwEn: ['Insight', 'Warmth', 'Devotion'],
      descKo: '작은 촛불처럼 은은하지만 깊은 온기로 주변을 밝힙니다. 직관과 통찰이 뛰어나고, 한 번 마음을 주면 오래 곁을 지키는 다정한 사람이에요.',
      descEn: 'A quiet lantern that warms a whole room, you shine with intuition and insight. Once you give your heart, you stay — steady and devoted.' },
    { ko: '무토', en: 'Mu Earth', titleKo: '듬직한 큰 산', titleEn: 'The Mountain',
      kwKo: ['신뢰', '포용력', '안정'], kwEn: ['Reliability', 'Endurance', 'Stability'],
      descKo: '산처럼 묵직하고 흔들리지 않는 신뢰의 사람이에요. 포용력이 커서 사람들이 기대고 싶어 하지만, 변화 앞에서는 한 발 늦게 움직일 수 있어요.',
      descEn: 'Steady as a mountain, you are the person others rely on. Your generous tolerance draws people in, though change can catch you moving a step late.' },
    { ko: '기토', en: 'Gi Earth', titleKo: '비옥한 논밭', titleEn: 'The Fertile Field',
      kwKo: ['다재다능', '배려', '실용'], kwEn: ['Versatility', 'Care', 'Practicality'],
      descKo: '기름진 흙처럼 무엇이든 심으면 키워내는 실용적 재능이 있어요. 주변을 세심하게 챙기며 일을 알차게 해내지만, 지나친 배려로 속앓이를 하기도 합니다.',
      descEn: 'Like rich soil that grows whatever is planted, you are versatile and practical. You care for everyone around you — sometimes too much, keeping worries to yourself.' },
    { ko: '경금', en: 'Gyeong Metal', titleKo: '벼려낸 강철 검', titleEn: 'The Forged Sword',
      kwKo: ['결단력', '의리', '추진력'], kwEn: ['Decisiveness', 'Honor', 'Drive'],
      descKo: '단단한 쇠처럼 결단이 빠르고 의리가 있어요. 불의를 못 참고 정면으로 부딪히는 추진력이 크지만, 날카로운 말이 누군가에겐 상처가 될 수 있어요.',
      descEn: 'Hard as forged steel, you decide fast and stand by your word. Your drive to face injustice head-on is powerful — just watch that a sharp tongue does not cut too deep.' },
    { ko: '신금', en: 'Sin Metal', titleKo: '빛나는 보석', titleEn: 'The Jewel',
      kwKo: ['세련됨', '예리함', '자존심'], kwEn: ['Refinement', 'Precision', 'Pride'],
      descKo: '정교하게 다듬어진 보석처럼 감각이 세련되고 디테일을 놓치지 않아요. 미적 안목과 예리한 판단이 돋보이지만, 기대치가 높아 스스로를 자주 몰아세우기도 합니다.',
      descEn: 'A finely cut jewel, you are refined and exacting. Your aesthetic eye and sharp judgment shine — though high standards mean you often push yourself hard.' },
    { ko: '임수', en: 'Im Water', titleKo: '흐르는 큰 강', titleEn: 'The Great River',
      kwKo: ['지혜', '포부', '자유'], kwEn: ['Wisdom', 'Ambition', 'Freedom'],
      descKo: '큰 강처럼 스케일이 크고 지혜가 깊어요. 구애받지 않는 자유로운 사고로 큰일을 해내지만, 흐름을 정하지 못하면 마음이 산만해질 수 있습니다.',
      descEn: 'Vast and deep like a great river, you think big and dream freely. Your independent mind is made for grand ventures — though without a channel, your energy can scatter.' },
    { ko: '계수', en: 'Gye Water', titleKo: '이슬과 빗물', titleEn: 'The Morning Dew',
      kwKo: ['직관', '감성', '순응력'], kwEn: ['Intuition', 'Sensitivity', 'Flow'],
      descKo: '이슬처럼 맑고 섬세한 영감의 소유자예요. 조용히 스며들어 사람의 마음을 어루만지는 직관과 상상력이 뛰어나지만, 생각이 많아지면 쉽게 지치기도 합니다.',
      descEn: 'Clear and delicate like morning dew, you carry quiet inspiration. Your intuition and imagination seep into hearts — just beware that overthinking drains you fast.' }
  ];

  /* ------------------- Zodiac (띠, branch index 0..11) ------------------- */
  const ZODIAC = [
    { ko: '쥐', en: 'Rat',     titleKo: '총명한 기회주의자', titleEn: 'Clever Opportunist', descKo: '영리하고 눈치가 빨라 기회를 놓치지 않아요.', descEn: 'Quick-witted and observant, you never miss a chance.' },
    { ko: '소', en: 'Ox',      titleKo: '성실한 개척자',     titleEn: 'Steady Builder',     descKo: '묵묵히 쌓아 올려 결국 해내는 사람이에요.', descEn: 'Slow, steady and unstoppable — you build things to last.' },
    { ko: '호랑이', en: 'Tiger', titleKo: '용맹한 도전자',   titleEn: 'Bold Trailblazer',   descKo: '겁 없이 앞장서는 카리스마가 있어요.', descEn: 'Fearless and magnetic, you go first so others can follow.' },
    { ko: '토끼', en: 'Rabbit',  titleKo: '섬세한 평화주의자', titleEn: 'Gentle Diplomat',   descKo: '부드럽고 예의 바르며 분위기를 잘 살려요.', descEn: 'Soft-spoken and gracious, you keep the peace with style.' },
    { ko: '용', en: 'Dragon',  titleKo: '비범한 야망가',     titleEn: 'Visionary Powerhouse', descKo: '큰 꿈을 품고 하늘로 오르는 존재감이 있어요.', descEn: 'You carry big dreams and a presence that commands the room.' },
    { ko: '뱀', en: 'Snake',   titleKo: '지혜로운 전략가',   titleEn: 'Quiet Strategist',   descKo: '고요하지만 누구보다 깊게 계산해요.', descEn: 'Still on the outside, ten steps ahead on the inside.' },
    { ko: '말', en: 'Horse',   titleKo: '자유로운 질주자',   titleEn: 'Free-Spirited Runner', descKo: '지루함을 참지 못하고 뜨겁게 달려요.', descEn: 'You cannot stand standing still — life is a ride to run.' },
    { ko: '양', en: 'Goat',    titleKo: '다정한 예술가',     titleEn: 'Warm Aesthete',      descKo: '감성과 배려가 넘쳐 사람을 편하게 해요.', descEn: 'Gentle and artistic, you make people feel at home.' },
    { ko: '원숭이', en: 'Monkey', titleKo: '재치만렙 해결사', titleEn: 'Ingenious Fixer',   descKo: '머리 회전이 빨라 어떤 문제든 요리조리 빠져나가요.', descEn: 'Nimble-minded and creative, you find a way around any wall.' },
    { ko: '닭', en: 'Rooster', titleKo: '정확한 완벽주의자', titleEn: 'Precise Perfectionist', descKo: '시간 약속과 디테일을 칼같이 지켜요.', descEn: 'Punctual, crisp and precise — you notice what others miss.' },
    { ko: '개', en: 'Dog',     titleKo: '의리 충직 수호자', titleEn: 'Loyal Guardian',     descKo: '한 번 믿으면 끝까지 곁을 지켜요.', descEn: 'Faithful to the core, you stand by your people to the end.' },
    { ko: '돼지', en: 'Pig',   titleKo: '복 넘치는 낙천가', titleEn: 'Lucky Optimist',     descKo: '넉넉한 마음에 복과 재물이 따르는 행운아예요.', descEn: 'Generous and easygoing, good fortune tends to follow you.' }
  ];

  /* ------------------- 2026 / 2027 yearly keywords ------------------- */
  const YEAR_META = {
    2026: { ganjiKo: '병오', hanja: '丙午', roman: 'Byeong-O', animalKo: '붉은 말', animalEn: 'Fire Horse', stem: 2, branch: 6 },
    2027: { ganjiKo: '정미', hanja: '丁未', roman: 'Jeong-Mi', animalKo: '붉은 양', animalEn: 'Fire Goat',  stem: 3, branch: 7 }
  };
  const FORTUNE = {
    2026: {
      wood:  { score: 88, kwKo: ['표현', '확장', '주목'], kwEn: ['Expression', 'Expansion', 'Spotlight'],
        descKo: '당신의 아이디어가 불꽃을 만나 세상 밖으로 드러나는 해. 그동안 쌓아둔 것을 적극적으로 꺼내 보여 주세요. 다만 불이 빨리 번지듯 일정이 과열되기 쉬우니, 잠과 휴식도 일정표에 넣어야 오래 갑니다.',
        descEn: 'Your ideas meet the spark and step into the light this year. Put your long-held plans on stage — just remember that fire spreads fast, so schedule rest before you burn too hot.' },
      fire:  { score: 84, kwKo: ['열정', '자신감', '경쟁'], kwEn: ['Passion', 'Confidence', 'Competition'],
        descKo: '기운이 최고조로 오르는 해. 자신감이 넘치고 무대가 어디든 찾아옵니다. 다만 같은 불끼리 부딪히면 경쟁이 치열해지니, 남을 이기기보다 내 페이스를 지키는 사람이 이깁니다.',
        descEn: 'Your energy hits its peak — confidence is high and the spotlight finds you. With fire meeting fire, competition heats up, so the winner is whoever keeps their own pace.' },
      earth: { score: 90, kwKo: ['수확', '안정', '성장'], kwEn: ['Harvest', 'Stability', 'Growth'],
        descKo: '그동안 묵묵히 가꾼 노력이 결실로 돌아오는 해. 주변이 불처럼 바빠도 당신은 흔들리지 않는 중심이 되어 주고, 그 안정감이 오히려 큰 기회를 불러옵니다.',
        descEn: 'Quiet effort from past years comes back to you as harvest. While the world rushes like wildfire, your steadiness becomes the calm center that attracts the big opportunities.' },
      metal: { score: 72, kwKo: ['단련', '결단', '재정비'], kwEn: ['Refinement', 'Decisive Cuts', 'Reset'],
        descKo: '불이 쇠를 벼리듯 압박과 시련이 당신을 더 단단하게 만드는 해. 버릴 것을 과감히 덜어내고 중요한 것에만 집중하면, 내년에 더 반짝이는 날이 옵니다. 무리한 승부는 피하세요.',
        descEn: 'Like fire tempering steel, pressure this year sharpens you. Be bold in cutting what no longer serves you and focus on the essentials — next year you will shine brighter. Avoid head-on showdowns.' },
      water: { score: 82, kwKo: ['재능 발휘', '결실', '균형'], kwEn: ['Mastery', 'Results', 'Balance'],
        descKo: '물이 불을 다스리듯 당신의 지혜가 흐름을 잡아 주는 해. 실무와 재물에서 알찬 성과를 거두기 좋습니다. 다만 일이 많아지면 체력이 먼저 빠지니 물처럼 유연하게 페이스를 조절하세요.',
        descEn: 'As water balances fire, your wisdom steers the current. It is a strong year for tangible results and money — just keep your pace fluid, since workload can drain you first.' }
    },
    2027: {
      wood:  { score: 80, kwKo: ['도전', '개척', '내실'], kwEn: ['Challenge', 'Pioneering', 'Substance'],
        descKo: '나무가 흙을 뚫고 뿌리내리듯, 직접 길을 만들어 가는 해. 새로운 분야에 도전하기 좋지만 뿌리를 단단히 내리는 실속이 중요합니다.',
        descEn: 'Like roots breaking through the soil, you forge your own path this year. A good time to try something new — just make sure the foundation is solid, not only bold.' },
      fire:  { score: 86, kwKo: ['결실', '휴식', '신뢰'], kwEn: ['Fruition', 'Rest', 'Trust'],
        descKo: '열정이 차분한 결실로 익어 가는 해. 관계와 일 모두에서 신뢰가 쌓이고, 바쁘게 뛰기보다 곁을 챙기며 회복할 때 복이 따릅니다.',
        descEn: 'Your fire ripens into steady fruit this year. Trust deepens at work and in love; you gain more by tending your circle and resting than by racing ahead.' },
      earth: { score: 84, kwKo: ['자립', '동료', '협업'], kwEn: ['Self-reliance', 'Peers', 'Collaboration'],
        descKo: '흙이 흙을 만나 든든해지는 해. 혼자 힘으로 서는 자신감이 생기고, 좋은 동료·팀과 함께하면 시너지가 배로 납니다.',
        descEn: 'Earth meets earth and you feel grounded. You grow confident standing on your own, and a good team multiplies everything you touch.' },
      metal: { score: 92, kwKo: ['귀인', '지원', '성장'], kwEn: ['Mentors', 'Support', 'Growth'],
        descKo: '흙이 쇠를 길러내듯 귀인과 지원이 따르는 해. 주변의 도움이 자연스럽게 모이고, 배움과 성장에 투자하면 크게 돌아옵니다.',
        descEn: 'As earth nourishes metal, mentors and support gather around you this year. Help arrives naturally, and investing in learning pays off many times over.' },
      water: { score: 74, kwKo: ['계획', '관리', '회복'], kwEn: ['Planning', 'Management', 'Recovery'],
        descKo: '흙이 물을 가두듯 흐름이 잠시 잔잔해지는 해. 크게 벌리기보다 계획을 다지고 체력과 재정을 관리하며 회복하는 데 집중하세요. 조용히 준비한 사람이 다음 해에 웃습니다.',
        descEn: 'As earth holds the water, the current slows this year. Rather than expanding, tighten your plans and tend to health and finances. Whoever prepares quietly smiles next year.' }
    }
  };

  /* ------------------- Element guidance ------------------- */
  const ADVICE = {
    wood:  { ko: '새벽 산책, 초록빛 소품, 책 읽기와 성장하는 습관이 기운을 채워 줘요.', en: 'Morning walks, green accents, reading and a growing habit will refill it.' },
    fire:  { ko: '햇볕 쬐기, 붉은 포인트 소품, 따뜻한 대화와 표현이 기운을 채워 줘요.', en: 'Sunlight, warm red accents, heartfelt conversations and self-expression will refill it.' },
    earth: { ko: '규칙적인 식사, 흙길 산책, 공간 정리와 일상 루틴이 기운을 채워 줘요.', en: 'Regular meals, walks on earth, tidying your space and steady routines will refill it.' },
    metal: { ko: '미련 없이 버리기, 흰색·금속 소품, 호흡과 정리가 기운을 채워 줘요.', en: 'Letting go of clutter, white and metallic accents, and breathwork will refill it.' },
    water: { ko: '물 충분히 마시기, 물가 산책, 조용한 휴식과 명상이 기운을 채워 줘요.', en: 'Drinking water, waterside walks, quiet rest and meditation will refill it.' }
  };
  const STRONG_NOTE = {
    wood:  { ko: '추진력이 앞서 주변이 지칠 수 있어요. 가끔은 속도를 낮추고 결과를 음미해 보세요.', en: 'Your drive can outrun everyone around you — slow down and savor the results once in a while.' },
    fire:  { ko: '열정이 과열되기 쉬워요. 식히는 시간, 수분, 깊은 호흡이 약입니다.', en: 'Your enthusiasm can overheat — cooling breaks, water and slow breaths are your medicine.' },
    earth: { ko: '안정을 좇다 변화의 타이밍을 놓칠 수 있어요. 작은 변화부터 시도해 보세요.', en: 'Seeking comfort can make you miss the moment to change — start small.' },
    metal: { ko: '원칙과 결단이 날카로워요. 때로는 한 발 물러서 부드럽게 말해 보세요.', en: 'Your principles and decisiveness are sharp — step back and soften your edge sometimes.' },
    water: { ko: '생각이 많아 흐름이 흩어지기 쉬워요. 한 가지 목표에 물길을 모아 보세요.', en: 'Many thoughts scatter your flow — channel your energy into one goal.' }
  };
  const YINYANG_NOTE = {
    yang: { ko: '양(陽) 기운이 강한 편 — 추진력이 좋지만, 가끔은 쉬어 가는 여유가 필요해요.', en: 'Yang-dominant — great drive, but remember to pause and recharge.' },
    yin:  { ko: '음(陰) 기운이 강한 편 — 섬세하고 차분하며, 때로는 먼저 다가가는 용기가 약이 돼요.', en: 'Yin-dominant — sensitive and calm; sometimes boldness is your medicine.' },
    bal:  { ko: '음양이 고르게 균형 잡힌 편 — 상황에 따라 유연하게 오가는 사람이에요.', en: 'Well-balanced Yin and Yang — you move fluidly with the moment.' }
  };
  const LUCK_DIR = {
    forward: { ko: '대운 흐름: 순행(順行) — 시간이 갈수록 기운이 밖으로 뻗어 나가는 흐름이에요.', en: 'Luck cycle: forward — your energy unfolds outward as time goes on.' },
    reverse: { ko: '대운 흐름: 역행(逆行) — 안으로 단단히 다지며 내실을 쌓는 흐름이에요.', en: 'Luck cycle: reverse — you build strength inward and deepen your foundation.' }
  };
  const DAILY_VIBE = {
    same:     { ko: '오늘은 부족한 기운이 그대로 채워지는 날 — 평소 미뤄 둔 일을 시작하기 좋아요.', en: 'Today fills your missing element — a good day to begin what you have been putting off.' },
    feeds:    { ko: '오늘의 기운이 당신의 부족한 기운을 불어넣어 주는 날. 도움과 기회가 잘 들어와요.', en: 'Today\'s energy feeds your missing element — help and openings flow in.' },
    drains:   { ko: '당신의 기운이 밖으로 쓰이는 날. 무리하지 말고 한 박자 쉬어 가세요.', en: 'Your energy flows outward today — do not overdo it; pace yourself.' },
    pressure: { ko: '오늘의 기운이 부족한 곳을 눌러 주는 날. 결정은 천천히, 감정 소모를 조심하세요.', en: 'Today\'s energy presses your weak spot — decide slowly and guard your energy.' },
    control:  { ko: '당신의 부족한 기운이 오늘의 기운을 다스려요. 주도권을 잡기 좋은 날, 협상·재물에 유리해요.', en: 'Your weakest element takes charge today — a good day for negotiation and money.' }
  };

  /* ------------------- i18n (UI strings) ------------------- */
  const I18N = {
    ko: {
      docTitle: 'K-Saju Oracle — 2026·2027 신년 사주·오행 오라클',
      metaDesc: '생년월일 하나로 음양오행 밸런스, 일간·띠 성격, 2026·2027 신년 키워드, 오늘의 행운까지 — 한국 전통 사주를 현대적으로 즐기는 무료 K-Saju 오라클 (KR/EN).',
      heroEyebrow: '2026 · 2027 NEW YEAR ORACLE',
      heroTitle: '2026·2027 신년 사주·오행 오라클',
      heroSub: '생년월일 하나로 나의 음양오행 밸런스와 일간·띠 성격, 2026·2027 신년 키워드, 오늘의 행운까지 한 번에 확인해 보세요. 한국 전통 사주(四柱)를 누구나 즐길 수 있게 풀어낸 무료 도구입니다.',
      badge1: '음양오행 밸런스', badge2: '일간·띠 성격', badge3: '신년 키워드', badge4: '오늘의 행운',
      lblDate: '생년월일 (양력)', lblTime: '출생 시간 (KST)', lblUnknown: '시간 모름', lblGender: '성별',
      optFemale: '여성', optMale: '남성', optNone: '밝히지 않음',
      btnReveal: '내 사주 보기',
      formNote: '입력한 정보는 서버로 전송되지 않고 이 브라우저 안에서만 계산돼요.',
      errDate: '생년월일을 먼저 선택해 주세요.',
      errRange: '1900년 1월 1일 이후 날짜를 선택해 주세요.',
      errFuture: '오늘 이전 날짜를 선택해 주세요.',
      resTitle: '당신의 사주 리포트',
      pillarMain: { year: '년주', month: '월주', day: '일주', hour: '시주' },
      pillarSub: { year: 'Year', month: 'Month', day: 'Day', hour: 'Hour' },
      hourUnknownShort: '시간 모름',
      elTitle: '오행 밸런스', elEyebrow: 'FIVE ELEMENTS',
      strongest: '가장 강한 기운', weakest: '보완이 필요한 기운',
      yang: '양(陽)', yin: '음(陰)',
      dmEyebrow: '일간 · DAY MASTER', zodiacEyebrow: '띠 · ZODIAC',
      zodiacSuffix: '띠', zodiacBorn: '년생',
      yearsTitle: '신년 핵심 키워드',
      yearsSub: (el) => `일간 ${EL_META[el].ko}(${EL_META[el].hanja}) 흐름으로 본`,
      todayTitle: '오늘의 행운', todayEn: "TODAY'S LUCK",
      luckyColor: '행운의 컬러', luckyNumber: '행운의 숫자', luckyDirection: '행운의 방향',
      iljinLabel: '오늘의 일진',
      luckyBasis: (el) => `부족한 ${EL_META[el].ko}(${EL_META[el].hanja}) 기운을 채워 주는 오늘의 아이템이에요.`,
      btnSave: '이미지로 저장', btnCopy: '텍스트 복사', btnShare: '공유하기', btnAgain: '다른 생일로 보기',
      previewCap: '공유 카드 미리보기 — 이미지로 저장해 SNS에 올려 보세요',
      previewAria: '공유 카드 이미지 미리보기',
      toastCopied: '리포트 텍스트를 복사했어요 📋',
      toastSaved: '공유 카드 이미지를 저장했어요 ✦',
      toastShareFallback: '공유를 지원하지 않는 브라우저라 링크와 텍스트를 복사했어요.',
      toastCopyFail: '복사에 실패했어요. 화면의 글을 길게 눌러 직접 복사해 주세요.',
      toastSaveFail: '이미지 저장에 실패했어요. 다시 시도해 주세요.',
      toastSupportSoon: '☕ 후원 링크를 준비 중이에요. 곧 열립니다!',
      glossaryTitle: 'K-Saju 용어 한눈에 보기 · K-Saju glossary',
      g1t: '사주(四柱)란?', g1d: '태어난 연·월·일·시를 각각 천간과 지지의 두 글자(기둥)로 바꾼 여덟 글자예요. 이 여덟 글자의 음양오행 균형으로 타고난 성향과 흐름을 읽습니다.',
      g2t: '일간(Day Master)', g2d: '태어난 날의 천간 한 글자로, 사주의 주인공이에요. 나의 타고난 성향을 대표합니다.',
      g3t: '오행(Five Elements)', g3d: '목(木)·화(火)·토(土)·금(金)·수(水) 다섯 기운. 서로 돕고(상생) 제어하며(상극) 균형을 이뤄요.',
      g4t: '간지(干支)와 띠', g4d: '10개의 천간(갑·을·병…)과 12개의 지지(자·축·인… = 쥐·소·호랑이…)가 짝을 이뤄 60갑자를 만듭니다.',
      g5t: '신년 키워드', g5d: '2026년 병오(丙午)는 붉은 말의 해, 2027년 정미(丁未)는 붉은 양의 해. 일간 오행과의 관계에서 그 해의 키워드를 뽑았어요.',
      g6t: '안내', g6d: '이 결과는 전통 명리학 계산 방식을 바탕으로 한 오락·자기성찰용 콘텐츠이며, 의학·투자·법률 등 전문적 판단의 근거가 아닙니다.',
      supportEyebrow: 'SUPPORT', supportTitle: '이 도구가 도움이 되었다면 ☕',
      supportDesc: 'K-Saju Oracle은 광고 없이 0원으로 운영되는 무료 도구예요. 커피 한 잔으로 응원해 주시면 더 많은 무료 오라클을 만드는 데 큰 힘이 됩니다.',
      supportBtn: '커피 한 잔 후원하기', supportBtnPending: '후원 링크 준비 중',
      footerLine: 'K-Saju Oracle · 오락과 자기성찰을 위한 무료 도구이며, 전문 상담을 대신하지 않습니다.',
      footerHome: '처음으로'
    },
    en: {
      docTitle: 'K-Saju Oracle — 2026·2027 Saju & Five Elements Oracle',
      metaDesc: 'One birth date reveals your Five Elements balance, Day Master & zodiac personality, 2026·2027 keywords and today\'s luck — a free K-Saju oracle (KR/EN).',
      heroEyebrow: '2026 · 2027 NEW YEAR ORACLE',
      heroTitle: '2026·2027 K-Saju & Five Elements Oracle',
      heroSub: 'Enter your birth date once to see your Yin-Yang & Five Elements balance, Day Master and zodiac personality, 2026·2027 keywords and today\'s luck — a free, playful take on the traditional Korean Four Pillars (Saju).',
      badge1: 'Five Elements balance', badge2: 'Day Master & zodiac', badge3: '2026·2027 keywords', badge4: "Today's luck",
      lblDate: 'Birth date (Solar)', lblTime: 'Birth time (KST)', lblUnknown: 'Time unknown', lblGender: 'Gender',
      optFemale: 'Female', optMale: 'Male', optNone: 'Private',
      btnReveal: 'Reveal My Oracle',
      formNote: 'Nothing is sent to a server — everything is calculated inside your browser.',
      errDate: 'Please choose your birth date first.',
      errRange: 'Please choose a date after Jan 1, 1900.',
      errFuture: 'Please choose a date before today.',
      resTitle: 'Your Saju Report',
      pillarMain: { year: 'Year', month: 'Month', day: 'Day', hour: 'Hour' },
      pillarSub: { year: '년주', month: '월주', day: '일주', hour: '시주' },
      hourUnknownShort: 'Unknown',
      elTitle: 'Five Elements Balance', elEyebrow: 'FIVE ELEMENTS',
      strongest: 'Strongest energy', weakest: 'Needs balancing',
      yang: 'Yang', yin: 'Yin',
      dmEyebrow: 'DAY MASTER', zodiacEyebrow: 'ZODIAC',
      zodiacSuffix: '', zodiacBorn: ' year',
      yearsTitle: 'New Year Keywords',
      yearsSub: (el) => `Based on your ${EL_META[el].en} Day Master`,
      todayTitle: "Today\'s Luck", todayEn: 'TODAY',
      luckyColor: 'Lucky color', luckyNumber: 'Lucky number', luckyDirection: 'Lucky direction',
      iljinLabel: "Today's pillar",
      luckyBasis: (el) => `Today\'s items carry ${EL_META[el].en}, the element you need most today.`,
      btnSave: 'Save as image', btnCopy: 'Copy text', btnShare: 'Share', btnAgain: 'Try another birthday',
      previewCap: 'Share card preview — save the image and post it',
      previewAria: 'Share card image preview',
      toastCopied: 'Report text copied 📋',
      toastSaved: 'Share card image saved ✦',
      toastShareFallback: 'Sharing is not supported here — the link and text were copied instead.',
      toastCopyFail: 'Copy failed — please select and copy the text manually.',
      toastSaveFail: 'Could not save the image. Please try again.',
      toastSupportSoon: '☕ Support link is coming soon!',
      glossaryTitle: 'K-Saju glossary · 용어 설명',
      g1t: 'What is Saju?', g1d: 'Saju (사주) turns your birth year, month, day and hour into four pairs of characters (eight letters in total). The balance of Yin-Yang and the Five Elements in those characters is read as your nature and rhythm.',
      g2t: 'Day Master', g2d: 'The single heavenly stem of your birth day — the main character at the center of your chart, representing your core temperament.',
      g3t: 'Five Elements', g3d: 'Wood, Fire, Earth, Metal and Water: five energies that generate, balance and check one another.',
      g4t: 'Ganji & zodiac', g4d: 'Ten heavenly stems (Gap, Eul, Byeong…) pair with twelve earthly branches (Ja, Chuk, In… — the zodiac animals) to form the 60-cycle calendar.',
      g5t: 'New year keywords', g5d: '2026 is the year of the Fire Horse (Byeong-O) and 2027 the Fire Goat (Jeong-Mi). Keywords come from how each year\'s energy interacts with your Day Master element.',
      g6t: 'Disclaimer', g6d: 'This result is an entertainment and self-reflection tool based on traditional Korean saju calculation. It is not medical, financial or legal advice.',
      supportEyebrow: 'SUPPORT', supportTitle: 'Enjoyed your reading? ☕',
      supportDesc: 'K-Saju Oracle is free and ad-free. If it brightened your day, a cup of coffee keeps new free oracles coming.',
      supportBtn: 'Buy Me a Coffee', supportBtnPending: 'Support link coming soon',
      footerLine: 'K-Saju Oracle · A free tool for fun and self-reflection — not a substitute for professional advice.',
      footerHome: 'Back to top'
    }
  };

  /* ------------------- Small utilities ------------------- */
  const pad = (n) => String(n).padStart(2, '0');
  const pillIndex = (a, n) => ((a % n) + n) % n;
  const KST_OFFSET_MS = 9 * 3600 * 1000;
  function kstNow() {
    const d = new Date(Date.now() + KST_OFFSET_MS);
    return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate() };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function fmtTime(h, mi) { return `${pad(h)}:${pad(mi)}`; }

  /* ------------------- Saju calculation ------------------- */
  function jdnGregorian(y, m, d) {
    const a = Math.floor((14 - m) / 12);
    const yy = y + 4800 - a;
    const mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }
  function dayCycleIndex(y, m, d) {
    // Reference: 2000-01-01 = 戊午 (index 54) in the 60-cycle.
    return pillIndex(jdnGregorian(y, m, d) + 49, 60);
  }
  const RAD = Math.PI / 180;
  function julianDayKST(y, m, d, hourLocal) {
    const ut = hourLocal - 9; // KST -> UT
    let Y = y, M = m;
    if (M <= 2) { Y -= 1; M += 12; }
    const A = Math.floor(Y / 100);
    const B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + d + B - 1524.5 + ut / 24;
  }
  function sunLongitude(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
    const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
    const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * RAD)
            + (0.019993 - 0.000101 * T) * Math.sin(2 * M * RAD)
            + 0.000289 * Math.sin(3 * M * RAD);
    const om = 125.04 - 1934.136 * T;
    return pillIndex(L0 + C - 0.00569 - 0.00478 * Math.sin(om * RAD), 360);
  }
  function computeSaju(input) {
    const { y, m, d, hour, minute, timeKnown } = input;
    const hf = timeKnown ? hour + minute / 60 : 12;
    const jd = julianDayKST(y, m, d, hf);
    const lon = sunLongitude(jd);

    // Year pillar — changes at Ipchun (sun longitude 315°)
    let solarYear = y;
    if (m < 2) solarYear = y - 1;
    else if (m === 2 && lon < 315) solarYear = y - 1;
    const yStem = pillIndex(solarYear - 4, 10);
    const yBranch = pillIndex(solarYear - 4, 12);

    // Month pillar — 寅月 starts at sun longitude 315°, each month is 30°
    const mIdx = Math.floor(pillIndex(lon - 315, 360) / 30) % 12; // 0 = 寅月
    const mBranch = (mIdx + 2) % 12;
    const mStem = ((yStem % 5) * 2 + 2 + mIdx) % 10;

    // Day pillar
    const dCycle = dayCycleIndex(y, m, d);
    const dStem = dCycle % 10;
    const dBranch = dCycle % 12;

    // Hour pillar
    let hStem = null, hBranch = null;
    if (timeKnown) {
      hBranch = Math.floor(((hour + 1) % 24) / 2);
      hStem = (dStem * 2 + hBranch) % 10;
    }

    return {
      y: { s: yStem, b: yBranch },
      m: { s: mStem, b: mBranch },
      d: { s: dStem, b: dBranch },
      h: timeKnown ? { s: hStem, b: hBranch } : null,
      lon: Math.round(lon * 10) / 10
    };
  }
  function analyze(saju) {
    const counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    const ps = [saju.y, saju.m, saju.d];
    if (saju.h) ps.push(saju.h);
    ps.forEach((p) => { counts[STEMS[p.s].el]++; counts[BRANCHES[p.b].el]++; });
    const total = ps.length * 2;
    const pcts = {};
    ELEMENTS.forEach((e) => { pcts[e] = Math.round((counts[e] / total) * 100); });
    const diff = 100 - ELEMENTS.reduce((a, e) => a + pcts[e], 0);
    if (diff !== 0) {
      const big = ELEMENTS.slice().sort((a, b) => counts[b] - counts[a])[0];
      pcts[big] += diff;
    }
    let strongest = ELEMENTS[0], weakest = ELEMENTS[0];
    ELEMENTS.forEach((e) => {
      if (counts[e] > counts[strongest]) strongest = e;
      if (counts[e] < counts[weakest]) weakest = e;
    });
    let yang = 0;
    ps.forEach((p) => {
      if (STEMS[p.s].yang) yang++;
      if (BRANCHES[p.b].yang) yang++;
    });
    return { counts, pcts, total, strongest, weakest, yang, yin: total - yang };
  }
  function computeToday(analysis, birthKey) {
    const t = kstNow();
    const cycle = dayCycleIndex(t.y, t.m, t.d);
    const ts = cycle % 10, tb = cycle % 12;
    const todayEl = STEMS[ts].el;
    const weakEl = analysis.weakest;
    let rel;
    if (todayEl === weakEl) rel = 'same';
    else if (GEN[todayEl] === weakEl) rel = 'feeds';
    else if (GEN[weakEl] === todayEl) rel = 'drains';
    else if (CTRL[todayEl] === weakEl) rel = 'pressure';
    else rel = 'control';
    const seed = hashStr(`${t.y}-${t.m}-${t.d}|${weakEl}|${birthKey}`);
    const meta = EL_META[weakEl];
    const number = meta.nums[seed % 2];
    return { date: t, ts, tb, todayEl, rel, luckyEl: weakEl, number };
  }
  function luckDirection(saju, gender) {
    if (gender !== 'female' && gender !== 'male') return null;
    const yearYang = STEMS[saju.y.s].yang;
    const isMale = gender === 'male';
    const forward = (isMale && yearYang) || (!isMale && !yearYang);
    return forward ? 'forward' : 'reverse';
  }

  /* ------------------- State ------------------- */
  const state = { lang: 'ko', result: null, toastTimer: null };

  /* ------------------- Radar SVG (result DOM) ------------------- */
  function radarSVG(pcts, lang) {
    const cx = 170, cy = 162, R = 100, LR = 126;
    const angle = (i) => (-90 + i * 72) * RAD;
    const pt = (i, r) => [cx + Math.cos(angle(i)) * r, cy + Math.sin(angle(i)) * r];
    const maxPct = Math.max.apply(null, ELEMENTS.map((k) => pcts[k]));
    const scale = Math.max(40, Math.ceil(maxPct / 10) * 10);
    let rings = '';
    [0.25, 0.5, 0.75, 1].forEach((k) => {
      const pts = ELEMENTS.map((_, i) => pt(i, R * k).map((v) => v.toFixed(1)).join(',')).join(' ');
      rings += `<polygon points="${pts}" fill="none" stroke="rgba(231,200,115,${k === 1 ? 0.35 : 0.13})" stroke-width="${k === 1 ? 1.3 : 1}"/>`;
    });
    let axes = '';
    ELEMENTS.forEach((_, i) => {
      const p = pt(i, R);
      axes += `<line x1="${cx}" y1="${cy}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="rgba(231,200,115,0.16)" stroke-width="1"/>`;
    });
    const dataPts = ELEMENTS.map((k, i) => pt(i, R * pcts[k] / scale));
    const poly = dataPts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
    const dots = ELEMENTS.map((k, i) =>
      `<circle cx="${dataPts[i][0].toFixed(1)}" cy="${dataPts[i][1].toFixed(1)}" r="4.5" fill="${EL_META[k].color}" stroke="#0b0f1a" stroke-width="1.5"/>`
    ).join('');
    const labels = ELEMENTS.map((k, i) => {
      const p = pt(i, LR);
      const anchor = Math.abs(p[0] - cx) < 8 ? 'middle' : (p[0] > cx ? 'start' : 'end');
      const nm = lang === 'ko' ? EL_META[k].ko : EL_META[k].en;
      return `<text x="${p[0].toFixed(1)}" y="${(p[1] - 2).toFixed(1)}" text-anchor="${anchor}" fill="${EL_META[k].color}" font-size="14" font-weight="700">${nm}</text>`
           + `<text x="${p[0].toFixed(1)}" y="${(p[1] + 14).toFixed(1)}" text-anchor="${anchor}" fill="#9aa3b5" font-size="12">${pcts[k]}%</text>`;
    }).join('');
    return `<svg viewBox="0 0 340 320" role="img" aria-label="Five elements radar chart" xmlns="http://www.w3.org/2000/svg">${rings}${axes}<polygon points="${poly}" fill="rgba(231,200,115,0.16)" stroke="#e7c873" stroke-width="2.2" stroke-linejoin="round"/>${dots}${labels}</svg>`;
  }

  /* ------------------- Render result (DOM) ------------------- */
  function renderResult() {
    const res = state.result;
    if (!res) return;
    const lang = state.lang;
    const L = I18N[lang];
    const saju = res.saju, an = res.analysis;
    const elWord = (k) => lang === 'ko' ? `${EL_META[k].ko}(${EL_META[k].hanja})` : `${EL_META[k].en} (${EL_META[k].hanja})`;
    const dmStemIdx = saju.d.s;
    const dmEl = STEMS[dmStemIdx].el;
    const dm = DAY_MASTER[dmStemIdx];
    const dmStem = STEMS[dmStemIdx];
    const dmPolar = lang === 'ko'
      ? `${dmStem.yang ? '양' : '음'}${EL_META[dmEl].ko}(${EL_META[dmEl].hanja})`
      : `${dmStem.yang ? 'Yang' : 'Yin'} ${EL_META[dmEl].en}`;
    const dmName = lang === 'ko' ? dm.ko : dm.en;
    const dmTitle = lang === 'ko' ? dm.titleKo : dm.titleEn;
    const dmKw = lang === 'ko' ? dm.kwKo : dm.kwEn;
    const dmDesc = lang === 'ko' ? dm.descKo : dm.descEn;
    const z = ZODIAC[res.zodiacIdx];
    const zBranch = BRANCHES[res.zodiacIdx];
    const genderTxt = res.gender === 'female' ? L.optFemale : res.gender === 'male' ? L.optMale : L.optNone;
    const timeTxt = res.timeKnown ? fmtTime(res.hour, res.minute) : L.lblUnknown;
    const birthChip = `${res.y}.${pad(res.m)}.${pad(res.d)} · ${genderTxt} · ${timeTxt}`;

    // Pillars
    const mkPillar = (key, p) => {
      const labelMain = L.pillarMain[key];
      const labelSub = L.pillarSub[key];
      const labelHtml = lang === 'ko' ? `${labelMain}<small>${labelSub}</small>` : `${labelMain}<small>${labelSub}</small>`;
      if (!p) {
        return `<div class="pillar is-unknown"><span class="pillar-label">${labelHtml}</span><div class="pillar-chars"><span class="ch ch-unknown">?</span><span class="ch ch-unknown">?</span></div><span class="pillar-sub">${L.hourUnknownShort}</span></div>`;
      }
      const s = STEMS[p.s], b = BRANCHES[p.b];
      const sub = lang === 'ko' ? `${s.ko}${EL_META[s.el].ko} · ${b.ko}${EL_META[b.el].ko}` : `${s.roman} · ${b.roman}`;
      return `<div class="pillar"><span class="pillar-label">${labelHtml}</span><div class="pillar-chars">`
        + `<span class="ch" style="color:${EL_META[s.el].color};text-shadow:0 0 18px ${EL_META[s.el].soft}">${s.hanja}</span>`
        + `<span class="ch" style="color:${EL_META[b.el].color};text-shadow:0 0 18px ${EL_META[b.el].soft}">${b.hanja}</span>`
        + `</div><span class="pillar-sub">${sub}</span></div>`;
    };
    const pillarsHtml = mkPillar('year', saju.y) + mkPillar('month', saju.m) + mkPillar('day', saju.d) + mkPillar('hour', saju.h);

    // Element bars
    const bars = ELEMENTS.map((e) => {
      const m = EL_META[e];
      const nm = `${m.ko === m.en ? m.en : (lang === 'ko' ? m.ko : m.en)}<small>${m.hanja}</small>`;
      return `<div class="el-row"><span class="el-name" style="color:${m.color}">${nm}</span>`
        + `<div class="el-track"><i style="width:${an.pcts[e]}%;background:${m.color};box-shadow:0 0 12px ${m.soft}"></i></div>`
        + `<span class="el-pct">${an.pcts[e]}%</span></div>`;
    }).join('');
    const elSummary = `<div class="el-summary">`
      + `<div class="el-chip"><span class="k">${L.strongest}</span><span class="v" style="color:${EL_META[an.strongest].color}">${elWord(an.strongest)} · ${an.pcts[an.strongest]}%</span></div>`
      + `<div class="el-chip"><span class="k">${L.weakest}</span><span class="v" style="color:${EL_META[an.weakest].color}">${elWord(an.weakest)} · ${an.pcts[an.weakest]}%</span></div>`
      + `</div>`
      + `<p class="el-advice"><strong>${elWord(an.strongest)}</strong> ${STRONG_NOTE[an.strongest][lang]}<br><strong>${elWord(an.weakest)}</strong> ${ADVICE[an.weakest][lang]}</p>`;

    const yangPct = Math.round((an.yang / an.total) * 100);
    const yyKey = yangPct >= 60 ? 'yang' : yangPct <= 40 ? 'yin' : 'bal';
    const dirLine = res.luckDir ? `<p class="yy-extra">${LUCK_DIR[res.luckDir][lang]}</p>` : '';
    const yyHtml = `<div class="yinyang"><div class="bar"><i class="yang" style="width:${yangPct}%"></i><i class="yin" style="width:${100 - yangPct}%"></i></div>`
      + `<div class="lbl"><span>${L.yang} ${yangPct}%</span><span>${L.yin} ${100 - yangPct}%</span></div>`
      + `<p>${YINYANG_NOTE[yyKey][lang]}</p>${dirLine}</div>`;

    // Year cards
    const nowY = kstNow().y;
    const yearCards = [2026, 2027].map((yr) => {
      const meta = YEAR_META[yr];
      const f = FORTUNE[yr][dmEl];
      const kw = lang === 'ko' ? f.kwKo : f.kwEn;
      const desc = lang === 'ko' ? f.descKo : f.descEn;
      const ganji = lang === 'ko' ? `${meta.ganjiKo}년 · ${meta.animalKo}의 해` : `${meta.roman} · Year of the ${meta.animalEn}`;
      const tag = yr === nowY ? (lang === 'ko' ? '올해' : 'This year') : (yr === nowY + 1 ? (lang === 'ko' ? '내년' : 'Next year') : '');
      return `<article class="year-card">`
        + `<div class="year-top"><div><span class="year-num">${yr}</span><span class="year-ganji">${ganji}</span></div>${tag ? `<span class="year-tag">${tag}</span>` : ''}</div>`
        + `<div class="year-score"><span class="score-num">${f.score}</span><span class="score-unit">/100</span></div>`
        + `<div class="chips">${kw.map((k) => `<span class="chip">${k}</span>`).join('')}</div>`
        + `<p class="desc">${desc}</p>`
        + `<div class="score-track"><i style="width:${f.score}%"></i></div>`
        + `</article>`;
    }).join('');

    // Today card
    const ti = res.todayInfo;
    const lm = EL_META[ti.luckyEl];
    const luckyColorName = lang === 'ko' ? lm.colorKo : lm.colorEn;
    const luckyDir = lang === 'ko' ? lm.dirKo : lm.dirEn;
    const dateDisp = lang === 'ko'
      ? `${ti.date.y}.${pad(ti.date.m)}.${pad(ti.date.d)}`
      : new Date(Date.UTC(ti.date.y, ti.date.m - 1, ti.date.d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
    const iljinKo = `${STEMS[ti.ts].ko}${BRANCHES[ti.tb].ko}`;
    const iljinHanja = `${STEMS[ti.ts].hanja}${BRANCHES[ti.tb].hanja}`;
    const iljinLine = lang === 'ko'
      ? `${L.iljinLabel} ${iljinKo}(${iljinHanja})일`
      : `${L.iljinLabel} ${STEMS[ti.ts].roman}-${BRANCHES[ti.tb].roman} (${iljinHanja}) day`;

    const html = `
      <div class="res-head"><h2>${L.resTitle}</h2><span class="birth-chip">${birthChip}</span></div>
      <section class="card"><div class="pillars">${pillarsHtml}</div></section>
      <section class="card">
        <div class="card-title"><h3>${L.elTitle}</h3><small>${L.elEyebrow}</small></div>
        <div class="elements-grid">
          <div class="radar-wrap">${radarSVG(an.pcts, lang)}</div>
          <div><div class="el-bars">${bars}</div>${elSummary}</div>
        </div>
        ${yyHtml}
      </section>
      <div class="duo">
        <article class="card info-card">
          <p class="eyebrow">${L.dmEyebrow}</p>
          <div class="dm-line"><h3>${dmName}</h3><span class="dm-polar">${dmPolar}</span></div>
          <p class="epithet">“${dmTitle}”</p>
          <div class="chips">${dmKw.map((k) => `<span class="chip">${k}</span>`).join('')}</div>
          <p class="desc">${dmDesc}</p>
        </article>
        <article class="card info-card">
          <p class="eyebrow">${L.zodiacEyebrow}</p>
          <div class="dm-line"><h3>${lang === 'ko' ? z.ko + L.zodiacSuffix : z.en}</h3><span class="dm-polar">${zBranch.hanja} · ${res.zodiacIdx >= 0 ? (lang === 'ko' ? `${z.ko}${L.zodiacBorn}` : `${zBranch.roman}${L.zodiacBorn}`) : ''}</span></div>
          <p class="epithet">“${lang === 'ko' ? z.titleKo : z.titleEn}”</p>
          <p class="desc">${lang === 'ko' ? z.descKo : z.descEn}</p>
        </article>
      </div>
      <section class="card">
        <div class="card-title"><h3>${L.yearsTitle}</h3><small>${L.yearsSub(dmEl)}</small></div>
        <div class="years">${yearCards}</div>
      </section>
      <section class="card">
        <div class="today-head">
          <h3>${L.todayTitle}<small>${L.todayEn}</small></h3>
          <span class="today-date">${dateDisp} · ${iljinLine}</span>
        </div>
        <div class="lucky-grid">
          <div class="lucky-tile"><span class="lucky-label">${L.luckyColor}</span><span class="lucky-val"><i class="swatch" style="background:${lm.hex};color:${lm.hex}"></i>${luckyColorName}</span></div>
          <div class="lucky-tile"><span class="lucky-label">${L.luckyNumber}</span><span class="lucky-val big">${ti.number}</span></div>
          <div class="lucky-tile"><span class="lucky-label">${L.luckyDirection}</span><span class="lucky-val">${luckyDir}</span></div>
        </div>
        <p class="vibe">${DAILY_VIBE[ti.rel][lang]}<small>${L.luckyBasis(ti.luckyEl)}</small></p>
      </section>
      <div class="actions">
        <button type="button" class="btn btn-primary" id="btn-save">${L.btnSave}</button>
        <button type="button" class="btn btn-ghost" id="btn-copy">${L.btnCopy}</button>
        <button type="button" class="btn btn-ghost" id="btn-share">${L.btnShare}</button>
        <button type="button" class="btn btn-text" id="btn-again">${L.btnAgain}</button>
      </div>
      <div class="share-preview">
        <canvas id="share-canvas" width="1080" height="1350" aria-label="${L.previewAria}"></canvas>
        <span class="cap">${L.previewCap}</span>
      </div>`;

    const el = document.getElementById('result');
    el.innerHTML = html;
    const saveBtn = el.querySelector('#btn-save');
    const copyBtn = el.querySelector('#btn-copy');
    const shareBtn = el.querySelector('#btn-share');
    const againBtn = el.querySelector('#btn-again');
    if (saveBtn) saveBtn.addEventListener('click', saveImage);
    if (copyBtn) copyBtn.addEventListener('click', copyReport);
    if (shareBtn) shareBtn.addEventListener('click', shareReport);
    if (againBtn) againBtn.addEventListener('click', () => {
      const formEl = document.getElementById('saju-form');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const bd = document.getElementById('birthdate');
      if (bd) bd.focus({ preventScroll: true });
    });

    drawCard();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { if (state.result === res && state.lang === lang) drawCard(); });
    }
  }

  /* ------------------- Canvas share card ------------------- */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const tokens = [];
    words.forEach((w) => {
      if (ctx.measureText(w).width <= maxW) { tokens.push(w); return; }
      let rest = w;
      while (rest.length > 0) {
        let cut = rest.length;
        while (cut > 1 && ctx.measureText(rest.slice(0, cut)).width > maxW) cut--;
        tokens.push(rest.slice(0, cut));
        rest = rest.slice(cut);
        if (rest.length) tokens.push('\n');
      }
    });
    const lines = [];
    let line = '';
    tokens.forEach((tk) => {
      if (tk === '\n') { if (line) lines.push(line); line = ''; return; }
      const test = line ? line + ' ' + tk : tk;
      if (ctx.measureText(test).width <= maxW) { line = test; }
      else { if (line) lines.push(line); line = tk; }
    });
    if (line) lines.push(line);
    let out = lines;
    if (out.length > maxLines) {
      out = out.slice(0, maxLines);
      let last = out[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + '…').width > maxW) last = last.slice(0, -1);
      out[maxLines - 1] = last.replace(/[\s,.;:]+$/, '') + '…';
    }
    out.forEach((ln, i) => ctx.fillText(ln, x, y + i * lineH));
    return out;
  }

  function drawCard() {
    const res = state.result;
    if (!res) return;
    const cv = document.getElementById('share-canvas');
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const W = 1080, H = 1350;
    const lang = state.lang;
    const L = I18N[lang];
    const an = res.analysis, saju = res.saju;
    const dmStemIdx = saju.d.s;
    const dmEl = STEMS[dmStemIdx].el;

    ctx.clearRect(0, 0, W, H);
    // Background
    let g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b1020'); g.addColorStop(0.55, '#0e1426'); g.addColorStop(1, '#151a2e');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    let rg = ctx.createRadialGradient(540, 90, 10, 540, 90, 620);
    rg.addColorStop(0, 'rgba(231,200,115,0.22)'); rg.addColorStop(1, 'rgba(231,200,115,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    rg = ctx.createRadialGradient(900, 1200, 10, 900, 1200, 520);
    rg.addColorStop(0, 'rgba(72,104,220,0.16)'); rg.addColorStop(1, 'rgba(72,104,220,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    // Stars
    const seed = hashStr(res.key || 'ksaju');
    for (let i = 0; i < 42; i++) {
      const sx = hashStr(seed + 'x' + i) % W;
      const sy = hashStr(seed + 'y' + i) % H;
      const sr = ((hashStr(seed + 'r' + i) % 3) + 1) * 0.7;
      ctx.fillStyle = 'rgba(255,244,214,' + (0.1 + (i % 5) * 0.06).toFixed(2) + ')';
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }
    // Frame
    roundRect(ctx, 36, 36, W - 72, H - 72, 44); ctx.strokeStyle = 'rgba(231,200,115,0.45)'; ctx.lineWidth = 2; ctx.stroke();
    roundRect(ctx, 52, 52, W - 104, H - 104, 34); ctx.strokeStyle = 'rgba(231,200,115,0.14)'; ctx.lineWidth = 1; ctx.stroke();

    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    // Brand
    ctx.fillStyle = '#c9a35a'; ctx.font = `700 22px ${SANS}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '6px';
    ctx.fillText('✦  K - S A J U   O R A C L E  ✦', W / 2 + 3, 108);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    // Title
    ctx.fillStyle = '#fbf4e2';
    ctx.font = lang === 'ko' ? `800 52px ${SERIF}` : `700 44px ${SERIF}`;
    ctx.fillText(lang === 'ko' ? '2026 · 2027 신년 사주 리포트' : '2026 · 2027 Saju & Five Elements Report', W / 2, 176);
    // Birth line
    ctx.fillStyle = '#a9b1c4'; ctx.font = `500 24px ${SANS}`;
    const gt = res.gender === 'female' ? L.optFemale : res.gender === 'male' ? L.optMale : L.optNone;
    const tt = res.timeKnown ? fmtTime(res.hour, res.minute) : L.lblUnknown;
    ctx.fillText(`${res.y}.${pad(res.m)}.${pad(res.d)}  ·  ${gt}  ·  ${tt}`, W / 2, 218);

    // Pillars
    const pillarList = [
      { key: 'year', p: saju.y }, { key: 'month', p: saju.m }, { key: 'day', p: saju.d }, { key: 'hour', p: saju.h }
    ];
    pillarList.forEach((it, i) => {
      const x = 102 + i * 224, y = 246, w = 204, h = 188;
      roundRect(ctx, x, y, w, h, 22);
      ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fill();
      if (!it.p) { ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(231,200,115,0.28)'; }
      else { ctx.setLineDash([]); ctx.strokeStyle = 'rgba(231,200,115,0.3)'; }
      ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#b79c66'; ctx.font = `700 19px ${SANS}`;
      ctx.fillText(L.pillarMain[it.key], x + w / 2, y + 36);
      if (!it.p) {
        ctx.fillStyle = '#5d667c'; ctx.font = `800 52px ${SERIF}`;
        ctx.fillText('?  ?', x + w / 2, y + 112);
        ctx.fillStyle = '#7b8498'; ctx.font = `500 19px ${SANS}`;
        ctx.fillText(L.hourUnknownShort, x + w / 2, y + 158);
      } else {
        const s = STEMS[it.p.s], b = BRANCHES[it.p.b];
        ctx.font = `800 56px ${SERIF}`;
        ctx.fillStyle = EL_META[s.el].color; ctx.fillText(s.hanja, x + w / 2 - 34, y + 114);
        ctx.fillStyle = EL_META[b.el].color; ctx.fillText(b.hanja, x + w / 2 + 34, y + 114);
        ctx.fillStyle = '#a9b1c4'; ctx.font = `500 19px ${SANS}`;
        const sub = lang === 'ko' ? `${s.ko}${EL_META[s.el].ko} · ${b.ko}${EL_META[b.el].ko}` : `${s.roman} · ${b.roman}`;
        ctx.fillText(sub, x + w / 2, y + 158);
      }
    });

    // Day master (left)
    const dm = DAY_MASTER[dmStemIdx];
    const stem = STEMS[dmStemIdx];
    ctx.textAlign = 'left';
    ctx.fillStyle = '#b79c66'; ctx.font = `700 18px ${SANS}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
    ctx.fillText(lang === 'ko' ? '일간 · DAY MASTER' : 'DAY MASTER', 84, 494);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    ctx.fillStyle = '#fbf4e2'; ctx.font = `800 44px ${SERIF}`;
    const dmName = lang === 'ko' ? dm.ko : dm.en;
    ctx.fillText(dmName, 84, 550);
    const nameW = ctx.measureText(dmName).width;
    ctx.fillStyle = '#8b93a6'; ctx.font = `500 20px ${SANS}`;
    const polar = lang === 'ko'
      ? `${stem.yang ? '양' : '음'}${EL_META[stem.el].ko}(${EL_META[stem.el].hanja})`
      : `${stem.yang ? 'Yang' : 'Yin'} ${EL_META[stem.el].en}`;
    ctx.fillText(polar, 84 + nameW + 14, 548);
    ctx.fillStyle = '#e7c873'; ctx.font = `600 25px ${SERIF}`;
    ctx.fillText(lang === 'ko' ? `“${dm.titleKo}”` : `“${dm.titleEn}”`, 84, 594);
    ctx.fillStyle = '#c8ccd8'; ctx.font = `500 21px ${SANS}`;
    ctx.fillText((lang === 'ko' ? dm.kwKo : dm.kwEn).join('  ·  '), 84, 634);
    ctx.fillStyle = '#d9d4c6'; ctx.font = `400 19px ${SANS}`;
    const strongTxt = lang === 'ko'
      ? `가장 강한 기운은 ${EL_META[an.strongest].ko}(${EL_META[an.strongest].hanja}) ${an.pcts[an.strongest]}%, 보완이 필요한 기운은 ${EL_META[an.weakest].ko}(${EL_META[an.weakest].hanja}) ${an.pcts[an.weakest]}%예요.`
      : `Strongest: ${EL_META[an.strongest].en} ${an.pcts[an.strongest]}% · To balance: ${EL_META[an.weakest].en} ${an.pcts[an.weakest]}%`;
    wrapText(ctx, strongTxt, 84, 670, 540, 26, 2);

    // Radar (right)
    {
      const cx = 840, cy = 600, R = 104, LR = 134;
      const maxPct = Math.max.apply(null, ELEMENTS.map((k) => an.pcts[k]));
      const scale = Math.max(40, Math.ceil(maxPct / 10) * 10);
      const ang = (i) => (-90 + i * 72) * RAD;
      const pt = (i, r) => [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r];
      [0.25, 0.5, 0.75, 1].forEach((k) => {
        ctx.beginPath();
        ELEMENTS.forEach((_, i) => { const p = pt(i, R * k); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
        ctx.closePath();
        ctx.strokeStyle = k === 1 ? 'rgba(231,200,115,0.35)' : 'rgba(231,200,115,0.13)';
        ctx.lineWidth = k === 1 ? 1.4 : 1; ctx.stroke();
      });
      ELEMENTS.forEach((_, i) => {
        const p = pt(i, R);
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p[0], p[1]);
        ctx.strokeStyle = 'rgba(231,200,115,0.16)'; ctx.lineWidth = 1; ctx.stroke();
      });
      ctx.beginPath();
      ELEMENTS.forEach((k, i) => { const p = pt(i, R * an.pcts[k] / scale); if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath(); ctx.fillStyle = 'rgba(231,200,115,0.18)'; ctx.fill();
      ctx.strokeStyle = '#e7c873'; ctx.lineWidth = 2.4; ctx.stroke();
      ELEMENTS.forEach((k, i) => {
        const p = pt(i, R * an.pcts[k] / scale);
        ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, Math.PI * 2);
        ctx.fillStyle = EL_META[k].color; ctx.fill();
      });
      ELEMENTS.forEach((k, i) => {
        const p = pt(i, LR);
        const isMid = Math.abs(p[0] - cx) < 8;
        ctx.textAlign = isMid ? 'center' : (p[0] > cx ? 'left' : 'right');
        ctx.fillStyle = EL_META[k].color; ctx.font = `700 19px ${SANS}`;
        ctx.fillText(lang === 'ko' ? EL_META[k].ko : EL_META[k].en, p[0], p[1] + 2);
        ctx.fillStyle = '#8b93a6'; ctx.font = `500 16px ${SANS}`;
        ctx.fillText(an.pcts[k] + '%', p[0], p[1] + 22);
      });
    }

    // Divider
    ctx.beginPath(); ctx.moveTo(84, 764); ctx.lineTo(996, 764);
    ctx.strokeStyle = 'rgba(231,200,115,0.16)'; ctx.lineWidth = 1; ctx.stroke();

    // Year cards
    [2026, 2027].forEach((yr, i) => {
      const x = 90 + i * 462, y = 790, w = 438, h = 260;
      roundRect(ctx, x, y, w, h, 22);
      ctx.fillStyle = 'rgba(231,200,115,0.07)'; ctx.fill();
      ctx.strokeStyle = 'rgba(231,200,115,0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
      const meta = YEAR_META[yr];
      const f = FORTUNE[yr][dmEl];
      const kw = lang === 'ko' ? f.kwKo : f.kwEn;
      const desc = lang === 'ko' ? f.descKo : f.descEn;
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fbf4e2'; ctx.font = `700 44px ${SERIF}`;
      ctx.fillText(String(yr), x + 26, y + 58);
      ctx.fillStyle = '#b79c66';
      const ganji = lang === 'ko' ? `${meta.ganjiKo}년 · ${meta.animalKo}의 해` : `${meta.roman} · ${meta.animalEn}`;
      let gSize = 19;
      const gMax = (x + w - 108) - (x + 146);
      ctx.font = `500 ${gSize}px ${SANS}`;
      while (gSize > 12 && ctx.measureText(ganji).width > gMax) { gSize--; ctx.font = `500 ${gSize}px ${SANS}`; }
      ctx.fillText(ganji, x + 146, y + 56);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#e7c873'; ctx.font = `700 36px ${SERIF}`;
      ctx.fillText(String(f.score), x + w - 60, y + 58);
      ctx.fillStyle = '#8b93a6'; ctx.font = `500 16px ${SANS}`;
      ctx.fillText('/100', x + w - 24, y + 58);
      // chips
      ctx.textAlign = 'left';
      let cx = x + 26;
      const cy = y + 82;
      ctx.font = `600 18px ${SANS}`;
      kw.forEach((kwTxt) => {
        const tw = ctx.measureText(kwTxt).width + 24;
        roundRect(ctx, cx, cy, tw, 30, 15);
        ctx.fillStyle = 'rgba(231,200,115,0.12)'; ctx.fill();
        ctx.strokeStyle = 'rgba(231,200,115,0.3)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = '#f4dea6'; ctx.fillText(kwTxt, cx + 12, cy + 21);
        cx += tw + 8;
      });
      ctx.fillStyle = '#d9d4c6'; ctx.font = `400 18px ${SANS}`;
      wrapText(ctx, desc, x + 26, y + 138, w - 52, 25, 4);
      // score track
      const tx = x + 26, ty = y + h - 26, tw2 = w - 52;
      roundRect(ctx, tx, ty, tw2, 6, 3); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill();
      roundRect(ctx, tx, ty, tw2 * f.score / 100, 6, 3); ctx.fillStyle = '#e7c873'; ctx.fill();
    });

    // Lucky strip
    {
      const x = 90, y = 1072, w = 900, h = 144;
      roundRect(ctx, x, y, w, h, 22);
      ctx.fillStyle = 'rgba(255,255,255,0.035)'; ctx.fill();
      ctx.strokeStyle = 'rgba(231,200,115,0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#b79c66'; ctx.font = `700 17px ${SANS}`;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '2px';
      ctx.fillText(lang === 'ko' ? "오늘의 행운 · TODAY'S LUCK" : "TODAY'S LUCK", x + 28, y + 36);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      const ti = res.todayInfo;
      const lm = EL_META[ti.luckyEl];
      const colX = [x + 28, x + 320, x + 590];
      const labels = [L.luckyColor, L.luckyNumber, L.luckyDirection];
      labels.forEach((lb, i) => { ctx.fillStyle = '#8b93a6'; ctx.font = `500 17px ${SANS}`; ctx.fillText(lb, colX[i], y + 70); });
      ctx.beginPath(); ctx.arc(colX[0] + 15, y + 100, 15, 0, Math.PI * 2);
      ctx.fillStyle = lm.hex; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#fbf4e2'; ctx.font = `700 25px ${SANS}`;
      ctx.fillText(lang === 'ko' ? lm.colorKo : lm.colorEn, colX[0] + 42, y + 109);
      ctx.fillStyle = '#fbf4e2'; ctx.font = `700 40px ${SERIF}`;
      ctx.fillText(String(ti.number), colX[1], y + 114);
      ctx.fillStyle = '#fbf4e2'; ctx.font = `700 25px ${SANS}`;
      ctx.fillText(lang === 'ko' ? lm.dirKo : lm.dirEn, colX[2], y + 109);
    }

    // Footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#c9a35a'; ctx.font = `600 20px ${SANS}`;
    ctx.fillText('bokchii.github.io/k-saju-oracle', W / 2, 1254);
    ctx.fillStyle = '#6f788b'; ctx.font = `400 16px ${SANS}`;
    ctx.fillText(lang === 'ko' ? '오락과 자기성찰을 위한 무료 도구 · 자유롭게 공유해 보세요' : 'A free tool for fun & self-reflection · Share it freely', W / 2, 1282);
  }

  /* ------------------- Report text / copy / share / save ------------------- */
  function buildReportText() {
    const res = state.result;
    if (!res) return '';
    const lang = state.lang;
    const L = I18N[lang];
    const saju = res.saju, an = res.analysis;
    const dmStemIdx = saju.d.s;
    const dmEl = EL_META[STEMS[dmStemIdx].el];
    const dm = DAY_MASTER[dmStemIdx];
    const z = ZODIAC[res.zodiacIdx];
    const p = (pl, lab) => pl
      ? `${lab} ${STEMS[pl.s].ko}${BRANCHES[pl.b].ko}(${STEMS[pl.s].hanja}${BRANCHES[pl.b].hanja})`
      : `${lab} ${L.hourUnknownShort}`;
    const gt = res.gender === 'female' ? L.optFemale : res.gender === 'male' ? L.optMale : L.optNone;
    const lines = [];
    lines.push(lang === 'ko' ? '✦ 2026·2027 K-Saju Oracle — 신년 사주 리포트 ✦' : '✦ 2026·2027 K-Saju Oracle — New Year Saju Report ✦');
    lines.push(`${res.y}.${pad(res.m)}.${pad(res.d)} · ${gt} · ${res.timeKnown ? fmtTime(res.hour, res.minute) : L.lblUnknown}`);
    lines.push('');
    lines.push(`[${lang === 'ko' ? '사주 원국' : 'Four Pillars'}] ${p(saju.y, L.pillarMain.year)} · ${p(saju.m, L.pillarMain.month)} · ${p(saju.d, L.pillarMain.day)} · ${p(saju.h, L.pillarMain.hour)}`);
    lines.push(`[${lang === 'ko' ? '오행' : 'Five Elements'}] ${ELEMENTS.map((e) => `${lang === 'ko' ? EL_META[e].ko : EL_META[e].en} ${an.pcts[e]}%`).join(' · ')}`);
    lines.push(`[${lang === 'ko' ? '일간' : 'Day Master'}] ${lang === 'ko' ? dm.ko : dm.en} — ${lang === 'ko' ? dm.titleKo : dm.titleEn} (${(lang === 'ko' ? dm.kwKo : dm.kwEn).join(', ')})`);
    lines.push(lang === 'ko' ? dm.descKo : dm.descEn);
    lines.push(`[${lang === 'ko' ? '띠' : 'Zodiac'}] ${lang === 'ko' ? z.ko + '띠' : z.en} — ${lang === 'ko' ? z.titleKo : z.titleEn}`);
    lines.push('');
    [2026, 2027].forEach((yr) => {
      const meta = YEAR_META[yr];
      const f = FORTUNE[yr][STEMS[dmStemIdx].el];
      const head = lang === 'ko' ? `${yr} ${meta.ganjiKo}년 · ${meta.animalKo}의 해` : `${yr} ${meta.roman} · Year of the ${meta.animalEn}`;
      lines.push(`[${head}] ${(lang === 'ko' ? f.kwKo : f.kwEn).join(', ')} (${f.score}/100)`);
      lines.push(lang === 'ko' ? f.descKo : f.descEn);
    });
    const ti = res.todayInfo;
    const lm = EL_META[ti.luckyEl];
    lines.push('');
    lines.push(`[${lang === 'ko' ? '오늘의 행운' : "Today's Luck"}] ${lang === 'ko' ? lm.colorKo : lm.colorEn} · ${lang === 'ko' ? '숫자' : 'Number'} ${ti.number} · ${lang === 'ko' ? lm.dirKo : lm.dirEn}`);
    lines.push(DAILY_VIBE[ti.rel][lang]);
    lines.push('');
    lines.push(CONFIG.siteUrl);
    return lines.join('\n');
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.top = '0'; ta.style.left = '0'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (!ok) throw new Error('copy failed');
  }
  async function copyReport() {
    const L = I18N[state.lang];
    const text = buildReportText();
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else fallbackCopy(text);
      toast(L.toastCopied);
    } catch (e) {
      try { fallbackCopy(text); toast(L.toastCopied); }
      catch (e2) { toast(L.toastCopyFail); }
    }
  }
  async function shareReport() {
    const L = I18N[state.lang];
    const text = buildReportText();
    if (navigator.share) {
      try { await navigator.share({ title: 'K-Saju Oracle', text: text, url: CONFIG.siteUrl }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else fallbackCopy(text);
      toast(L.toastShareFallback);
    } catch (e) { toast(L.toastCopyFail); }
  }
  function saveImage() {
    const cv = document.getElementById('share-canvas');
    if (!cv) return;
    const L = I18N[state.lang];
    const res = state.result;
    const fname = `k-saju-oracle-${res.y}${pad(res.m)}${pad(res.d)}.png`;
    const download = (href, revoke) => {
      const a = document.createElement('a');
      a.href = href; a.download = fname;
      document.body.appendChild(a); a.click(); a.remove();
      if (revoke) setTimeout(() => URL.revokeObjectURL(href), 5000);
    };
    try {
      if (cv.toBlob) {
        cv.toBlob((blob) => {
          if (!blob) { toast(L.toastSaveFail); return; }
          download(URL.createObjectURL(blob), true);
          toast(L.toastSaved);
        }, 'image/png');
      } else {
        download(cv.toDataURL('image/png'), false);
        toast(L.toastSaved);
      }
    } catch (e) { toast(L.toastSaveFail); }
  }
  function toast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ------------------- Language switching ------------------- */
  function updateSupport() {
    const L = I18N[state.lang];
    const btn = document.getElementById('support-link');
    if (!btn) return;
    if (CONFIG.supportUrl) {
      btn.href = CONFIG.supportUrl;
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.classList.remove('is-placeholder');
      btn.removeAttribute('aria-disabled');
      btn.textContent = L.supportBtn;
    } else {
      btn.href = '#';
      btn.classList.add('is-placeholder');
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = L.supportBtnPending;
    }
  }
  function setLang(lang) {
    if (!I18N[lang]) lang = 'ko';
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = I18N[lang].docTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', I18N[lang].metaDesc);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (typeof val === 'string') el.textContent = val;
    });
    document.querySelectorAll('.lang-btn').forEach((b) => {
      const on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    try { localStorage.setItem('ksaju_lang', lang); } catch (e) { /* ignore */ }
    updateSupport();
    const errEl = document.getElementById('form-error');
    if (errEl && !errEl.hidden) errEl.hidden = true;
    if (state.result) renderResult();
  }

  /* ------------------- Build result ------------------- */
  function buildAndRender(input) {
    const saju = computeSaju(input);
    const analysis = analyze(saju);
    const birthKey = `${input.y}-${input.m}-${input.d}-${input.gender}-${input.timeKnown ? input.hour + ':' + input.minute : 'x'}`;
    const todayInfo = computeToday(analysis, birthKey);
    const luckDir = luckDirection(saju, input.gender);
    state.result = {
      y: input.y, m: input.m, d: input.d,
      hour: input.hour, minute: input.minute, timeKnown: input.timeKnown, gender: input.gender,
      saju: saju, analysis: analysis, todayInfo: todayInfo, luckDir: luckDir,
      zodiacIdx: saju.y.b, key: birthKey
    };
    const el = document.getElementById('result');
    el.hidden = false;
    renderResult();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ------------------- Init ------------------- */
  function init() {
    const today = kstNow();
    const todayStr = `${today.y}-${pad(today.m)}-${pad(today.d)}`;
    const bd = document.getElementById('birthdate');
    const bt = document.getElementById('birthtime');
    const tUnknown = document.getElementById('time-unknown');
    const form = document.getElementById('saju-form');
    const errEl = document.getElementById('form-error');
    if (bd) { bd.min = '1900-01-01'; bd.max = todayStr; }

    if (tUnknown && bt) {
      tUnknown.addEventListener('change', () => { bt.disabled = tUnknown.checked; });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const L = I18N[state.lang];
        const showErr = (msg) => { if (errEl) { errEl.textContent = msg; errEl.hidden = false; } };
        const dateVal = bd ? bd.value : '';
        if (!dateVal) { showErr(L.errDate); if (bd) bd.focus(); return; }
        const partsD = dateVal.split('-').map(Number);
        const yy = partsD[0], mm = partsD[1], dd = partsD[2];
        const valUTC = Date.UTC(yy, mm - 1, dd);
        if (valUTC < Date.UTC(1900, 0, 1)) { showErr(L.errRange); return; }
        if (valUTC > Date.UTC(today.y, today.m - 1, today.d)) { showErr(L.errFuture); return; }
        const timeKnown = !(tUnknown && tUnknown.checked) && !!(bt && bt.value);
        let hh = 0, mi = 0;
        if (timeKnown) {
          const partsT = bt.value.split(':').map(Number);
          hh = partsT[0] || 0; mi = partsT[1] || 0;
        }
        if (errEl) errEl.hidden = true;
        const gEl = form.querySelector('input[name="gender"]:checked');
        const gender = gEl ? gEl.value : 'none';
        buildAndRender({ y: yy, m: mm, d: dd, hour: hh, minute: mi, timeKnown: timeKnown, gender: gender });
      });
    }

    const supportBtn = document.getElementById('support-link');
    if (supportBtn) {
      supportBtn.addEventListener('click', (e) => {
        if (!CONFIG.supportUrl) {
          e.preventDefault();
          toast(I18N[state.lang].toastSupportSoon);
        }
      });
    }

    document.querySelectorAll('.lang-btn').forEach((b) => {
      b.addEventListener('click', () => setLang(b.getAttribute('data-lang')));
    });

    // Initial language: saved preference > browser language > Korean
    let saved = null;
    try { saved = localStorage.getItem('ksaju_lang'); } catch (e) { /* ignore */ }
    const navLang = (navigator.language || 'ko').toLowerCase();
    const initial = (saved === 'ko' || saved === 'en') ? saved : (navLang.indexOf('ko') === 0 ? 'ko' : 'en');
    setLang(initial);
  }

  // Expose for debugging / tests
  window.KSaju = {
    computeSaju: computeSaju,
    analyze: analyze,
    computeToday: computeToday,
    dayCycleIndex: dayCycleIndex,
    sunLongitude: sunLongitude,
    state: state
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
