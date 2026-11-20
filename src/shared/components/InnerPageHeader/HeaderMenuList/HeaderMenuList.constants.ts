interface HeaderMenuList {
  id: number
  label: string
  href: string
  openInNewWindow?: boolean
}

export const HEADER_MENU_LIST: HeaderMenuList[] = [
  {
    id: 1,
    label: 'АЛТАЙ',
    href: '/ru/nasha-ekosistema',
  },
  {
    id: 2,
    label: 'БАЙКАЛ',
    href: '/ru/baikal',
  },
  {
    id: 3,
    label: 'КУРИЛЫ',
    href: '/ru/kurily',
  },
];
