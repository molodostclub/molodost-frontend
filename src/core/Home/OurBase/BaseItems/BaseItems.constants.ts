export type BaseSpaceItem = {
  imageSrc: string;
  title: string;
  description: string;
  href?: string;
};

export const OUR_BASE_ITEMS: BaseSpaceItem[] = [
  {
    imageSrc: '/images/baza/baza-1.webp',
    title: 'Конторский дом',
    description: 'Конторский дом с ресепшн и лаунж-зоной.',
  },
  {
    imageSrc: '/images/our-altay/what-we-eat.webp',
    title: 'Довольный дракон',
    description: 'Гастро-трактир локальной кухни.',
  },
  {
    imageSrc: '/images/baza/trikster.webp',
    title: 'Трикстер',
    description: 'Кофейня и концепт стор.',
  },
  {
    imageSrc: '/images/baza/blagodat.webp',
    title: 'Банный комплекс «БЛАГОДАТЪ»',
    description:
      '2 кедровые бани с печами из нефрита и спа-центр с массажными кабинетами.',
  },
  {
    imageSrc: '/images/manjerok/teplica.webp',
    title: 'Творческая мастерская «теплица»',
    description:
      'Пространство для творчества, уюта и уединения.',
  },
  {
    imageSrc: '/images/odissey-card.webp',
    title: 'Спортивный зал «Одиссей»',
    description:
      'Спортивный зал «Одиссей» с тренажерами Life Fitness и workout-площадкой на свежем воздухе.',
  },
  {
    imageSrc: '/images/our-altay/mongol-yurta.webp',
    title: 'Монгольская юрта',
    description:
      'Настоящая юрта из войлока, в которой мы проводим лекции, чайные церемонии, стоим на гвоздях и даже слушаем концерты. ',
  },
  {
    imageSrc: '/images/our-altay/club-srub.webp',
    title: 'Клуб «Сруб»',
    description:
      'Клуб «Сруб», где мы иногда танцуем как чертяки, а иногда проводим медитации и конференции.',
  },
];

const MANJEROK_MORE_LINKS: Record<string, string> = {
  'Довольный дракон': '/ru/chto-my-edim',
  'Банный комплекс «БЛАГОДАТЪ»': '/ru/laboratoriya-tepla',
  'Спортивный зал «Одиссей»': '/ru/zozh-i-zom',
};

export const MANJEROK_BASE_ITEMS: BaseSpaceItem[] = OUR_BASE_ITEMS.map((item) => {
  const href = MANJEROK_MORE_LINKS[item.title];
  return href ? { ...item, href } : item;
});
