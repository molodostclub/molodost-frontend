import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import * as styles from './Footer.css';
import { trimTel, telHref, telegramHref } from '@/utils/contacts.utils';
import { Description } from '@/uikit';

const phoneNumber = '+7 964 700 21 12';
const phoneDisplay = '8 964 700 21 12';
const tel = trimTel(phoneNumber);
const email = 'reservation@clubmolodost.ru';

const NAV_LINKS = [
	{ label: 'АЛТАЙ', href: '/ru/nasha-ekosistema' },
	{ label: 'БАЙКАЛ', href: '/ru/baikal' },
	{ label: 'КУРИЛЫ', href: '/ru/kurily' },
];

const CENTER_LINKS = [
	{ label: 'ПРАВИЛА ЖИЗНИ', href: '/ru/pravila-zhizni', bold: false },
	{ label: 'НАШ ФЕСТИВАЛЬ', href: '/ru/nash-festival', bold: true },
	{ label: 'КОНТАКТЫ', href: '/ru/nashi-kontakty', bold: false },
];

/** Центральные ссылки для варианта Байкал — «Контакты» ведут на общую страницу контактов */
const CENTER_LINKS_BAIKAL = [
	{ label: 'ПРАВИЛА ЖИЗНИ', href: '/ru/pravila-zhizni', bold: false },
	{ label: 'НАШ ФЕСТИВАЛЬ', href: '/ru/nash-festival', bold: true },
	{ label: 'КОНТАКТЫ', href: '/ru/nashi-kontakty', bold: false },
];

const ADDRESS_DEFAULT =
	'ООО «Молодость», 649115, Республика Алтай, Майминский район, с. Соузга, тер. Молодость, зд. 1';

const ADDRESS_BAIKAL =
	'ООО «Молодость. Байкал», 671273, Республика Бурятия, Прибайкальский район, с. Турка, микрорайон Турка, д. 3, офис 21';

const phoneNumberBaikal = '+7 924 014 20 70';
const phoneDisplayBaikal = '8 924 014 20 70';
const telBaikal = trimTel(phoneNumberBaikal);
const emailBaikal = 'molodostbaikal@yandex.ru';

/** Left column of legal links (per Figma) */
const LEGAL_LINKS_LEFT = [
	{ label: 'Порядок бронирования', href: '/docs/poradok_bronirovania_new.docx' },
	{ label: 'Правила предоставления услуг', href: '/docs/rules-order_.docx' },
	{ label: 'Правила пользования сайтом', href: '/docs/rules-for-use-site.docx' },
];

/** Right column of legal links (per Figma) */
const LEGAL_LINKS_RIGHT = [
	{ label: 'Заявление на возврат', href: '/docs/return-blank.pdf' },
	{ label: 'Реквизиты', href: '/ru/pravovie-documenti' },
	{ label: 'Реестровые записи объектов', href: '/docs/reestr-molodost.pdf' },
];

const LEGAL_LINKS_RIGHT_BAIKAL = [
	{ label: 'Заявление на возврат', href: '/docs/return-blank.pdf' },
	{ label: 'Реквизиты', href: '/ru/pravovie-documenti-baikal' },
	{ label: 'Реестровые записи объектов', href: '/docs/reestr-molodost.pdf' },
];

type FooterLink = { label: string; href: string; bold?: boolean };

type Props = {
	variant?: 'default' | 'baikal';
	navLinks?: { label: string; href: string }[];
	centerLinks?: FooterLink[];
	address?: string;
	disclaimer?: string;
	email?: string;
	phoneDisplay?: string;
	phoneNumber?: string;
	showLegal?: boolean;
};

export const Footer: FC<Props> = ({
	variant = 'default',
	navLinks,
	centerLinks: centerLinksOverride,
	address: addressOverride,
	disclaimer = '*цены не являются публичной офертой',
	email: emailOverride,
	phoneDisplay: phoneDisplayOverride,
	phoneNumber: phoneNumberOverride,
	showLegal = true,
}) => {
	const isBaikal = variant === 'baikal';
	const centerLinks = centerLinksOverride ?? (isBaikal ? CENTER_LINKS_BAIKAL : CENTER_LINKS);
	const address = addressOverride ?? (isBaikal ? ADDRESS_BAIKAL : ADDRESS_DEFAULT);
	const footerEmail = emailOverride ?? (isBaikal ? emailBaikal : email);
	const footerPhoneDisplay = phoneDisplayOverride ?? (isBaikal ? phoneDisplayBaikal : phoneDisplay);
	const footerTel = phoneNumberOverride ? trimTel(phoneNumberOverride) : isBaikal ? telBaikal : tel;
	const legalRight = isBaikal ? LEGAL_LINKS_RIGHT_BAIKAL : LEGAL_LINKS_RIGHT;
	const navigation = navLinks ?? NAV_LINKS;

	return (
		<footer className={showLegal ? styles.footer : styles.footerEn}>
			<div className={styles.inner}>
				<div className={styles.navColumn}>
					{navigation.map((link) => (
						<Link key={link.href} href={link.href} className={styles.navLink} prefetch={false}>
							{link.label}
						</Link>
					))}
					<p className={styles.addressText}>{address}</p>
					<p className={styles.addressText}>{disclaimer}</p>
				</div>

				<div className={styles.centerColumn}>
					{centerLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className={link.bold ? styles.centerLinkBold : styles.centerLink}
							prefetch={false}
						>
							{link.label}
						</Link>
					))}
				</div>

				<div className={styles.rightColumn}>
					<div className={styles.rightContent}>
						<div className={styles.emailWrap}>
							<a href={`mailto:${footerEmail}`} className={styles.emailLink}>
								{footerEmail}
							</a>
						</div>

						<a href={telHref(footerTel)} className={styles.phonePill}>
							<span className={styles.phoneIcon}>
								<Image
									src="/icons/phone-brand.svg"
									alt=""
									width={24}
									height={24}
									className={styles.phoneIconImage}
								/>
							</span>
							<span className={styles.phoneLink}>{footerPhoneDisplay}</span>
						</a>

						{showLegal ? <div className={styles.legalRow}>
							<div className={styles.legalColumnLeft}>
								{LEGAL_LINKS_LEFT.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.legalLink}
									>
										{link.label}
									</a>
								))}
							</div>
							<div className={styles.legalSeparator} aria-hidden />
							<div className={styles.legalColumnRight}>
								{legalRight.map((link) => (
									<a
										key={link.href}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										className={styles.legalLink}
									>
										{link.label}
									</a>
								))}
							</div>
						</div> : null}
					</div>

					<div className={styles.socialIcons}>
						<a
							href="https://max.ru/u/f9LHodD0cOKMOAmtNE7HT3Ds2oN6CPjVH4_4JX-sASCTqXc_EaK3iSZtlEQ"
							target="_blank"
							rel="noopener noreferrer"
							className={styles.socialIcon}
						>
							<Image
								src="/icons/Max.png"
								alt="MAX"
								width={45}
								height={45}
								className={styles.socialIconImage}
							/>
						</a>
						<a
							href={telegramHref}
							target="_blank"
							rel="noopener noreferrer"
							className={styles.socialIcon}
						>
							<Image
								src="/icons/Telegram.png"
								alt="Telegram"
								width={45}
								height={45}
								className={styles.socialIconImage}
							/>
						</a>
					</div>
				</div>
				
			</div>
			
		</footer>
	);
};
