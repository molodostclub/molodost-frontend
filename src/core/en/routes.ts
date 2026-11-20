import type { MenuItem } from '@shared/components/InnerPageHeader/MenuOverlay/MenuOverlay.constants';

export const LOGO_ALT = 'Molodost Travel Club';

export const EN_PHONE_DISPLAY = '+7 964 700 21 12';
export const EN_PHONE_TEL = '+79647002112';
export const EN_EMAIL = 'reservation@clubmolodost.ru';
export const EN_ADDRESS =
	'LLC Molodost, Building 1, Molodost Territory, Souzga Village, Maiminsky District, Altai Republic, 649115, Russia.';
export const EN_OFFER_NOTE = 'The website notes that listed prices do not constitute a public offer.';

export const EN_MAX_HOME = 'https://max.ru/u/f9LHodD0cOKMOAmtNE7HT3Ds2oN6CPjVH4_4JX-sASCTqXc_EaK3iSZtlEQ';
export const EN_MAX_CONTACTS = 'https://max.ru/molodostturclub';
export const EN_TELEGRAM = 'https://t.me/molodostturclub';

export const EN_HEADER_MENU = [
	{ id: 1, label: 'The Altai Ecosystem', href: '/en/nasha-ekosistema' },
	{ id: 2, label: 'Molodost on Lake Baikal', href: '/en/baikal' },
] as const;

const baikal = '/en/baikal';

export const EN_OVERLAY: MenuItem[] = [
	{ label: 'Home page', href: '/en' },
	{
		label: 'The Altai Ecosystem',
		href: '/en/nasha-ekosistema',
		subItems: [
			{ label: 'The Altai Ecosystem', href: '/en/nasha-ekosistema' },
			{ label: 'Molodost in Manzherok', href: '/en/manjerok' },
			{ label: 'The Shelter on Mars', href: '/en/mars' },
		],
	},
	{
		label: 'Molodost on Lake Baikal',
		href: baikal,
		subItems: [
			{ label: 'Location', href: baikal, anchorId: 'location' },
			{ label: 'Our Base', href: baikal, anchorId: 'our-base' },
			{ label: 'Spaces', href: baikal, anchorId: 'spaces' },
			{ label: 'Accommodation', href: baikal, anchorId: 'accommodation' },
			{ label: 'What We Eat', href: baikal, anchorId: 'what-we-eat' },
			{ label: 'How We Travel', href: baikal, anchorId: 'how-we-travel' },
			{ label: 'Travel Bureau and Car Rental: The Seasoned Ranger', href: baikal, anchorId: 'travel-bureau' },
			{ label: 'Blagodat Bathhouse Complex', href: baikal, anchorId: 'blagodat' },
		],
	},
	{ label: 'Our Festival', href: '/en/nash-festival' },
	{ label: 'About Us', href: '/en/o-nas' },
	{ label: 'The Rules of Life', href: '/en/pravila-zhizni' },
	{ label: 'Booking and Contacts', href: '/en/nashi-kontakty' },
];

export const EN_FOOTER = {
	navLinks: [
		{ label: 'The Altai Ecosystem', href: '/en/nasha-ekosistema' },
		{ label: 'Molodost on Lake Baikal', href: '/en/baikal' },
	],
	centerLinks: [
		{ label: 'The Rules of Life', href: '/en/pravila-zhizni' },
		{ label: 'Our Festival', href: '/en/nash-festival', bold: true },
		{ label: 'Booking and Contacts', href: '/en/nashi-kontakty' },
	],
	address: EN_ADDRESS,
	disclaimer: EN_OFFER_NOTE,
	email: EN_EMAIL,
	phoneDisplay: EN_PHONE_DISPLAY,
	phoneNumber: EN_PHONE_TEL,
};
