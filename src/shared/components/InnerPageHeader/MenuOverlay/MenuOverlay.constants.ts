export type MenuItem = {
	label: string;
	href?: string;
	anchorId?: string;
	subItems?: MenuItem[];
};

export const APP_ROUTES: MenuItem[] = [
	{ label: 'НАШ ФЕСТИВАЛЬ', href: '/ru/nash-festival' },
	{
		label: 'ЭКОСИСТЕМА АЛТАЙ',
		subItems: [
			{ label: '— НАША ЭКОСИСТЕМА', href: '/ru/nasha-ekosistema' },
			{ label: '— «МОЛОДОСТЬ» В МАНЖЕРОКЕ', href: '/ru/manjerok' },
			{ label: '— ПРИЮТ НА МАРСЕ', href: '/ru/mars' },
			{ label: '— В СИБИРЬ ЗА СВОЙ СЧЕТ', href: '/ru/v-sibir-za-svoy-schet' },
			{ label: '— КАТАЛКА 2027', href: '/ru/katalka' },
		],
	},
	{
		label: '«МОЛОДОСТЬ» НА БАЙКАЛЕ',
		subItems: [
			{ label: '— МОЛОДОСТЬ НА БАЙКАЛЕ', href: '/ru/baikal' },
			{ label: '— КАК МЫ ЖИВЕМ', href: '/ru/baikal', anchorId: 'roomsOnBaikal' },
			{ label: '— Что мы едим', href: '/ru/baikal', anchorId: 'baikal-what-we-eat-title' },
			{ label: '— Как мы путешествуем', href: '/ru/baikal', anchorId: 'kak-my-puteshestvuem' },
			{ label: '— В СИБИРЬ ЗА СВОЙ СЧЕТ', href: '/ru/v-sibir-za-svoy-schet-baikal' },
		],
	},
	{ label: 'КУРИЛЫ', href: '/ru/kurily' },
	{
		label: 'О НАС',
		subItems: [
			{ label: '— ТВОРЧЕСКИЙ КООПЕРАТИВ', href: '/ru/o-nas' },
			{ label: '— О НАС ГОВОРЯТ', href: '/ru/pro-nas-govoryat' },
			{ label: '— ПРАВИЛА ЖИЗНИ', href: '/ru/pravila-zhizni' },
		],
	},
	{ label: 'ЗАБРОНИРОВАТЬ', href: '/ru/booking' },
	{ label: 'КОНТАКТЫ', href: '/ru/nashi-kontakty' },
];
