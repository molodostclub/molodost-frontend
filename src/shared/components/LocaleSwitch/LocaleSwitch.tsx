import { FC } from 'react';
import cn from 'classnames';
import Link from 'next/link';
import { useRouter } from 'next/router';

import { isEnglishPath, localeHref } from '@shared/localePath';
import * as styles from './LocaleSwitch.css';

type Props = {
	tone?: 'header' | 'menu';
};

export const LocaleSwitch: FC<Props> = ({ tone = 'header' }) => {
	const { asPath } = useRouter();
	const path = asPath.split('?')[0].split('#')[0];
	const isEn = isEnglishPath(path);
	const link = tone === 'menu' ? styles.menuLink : styles.headerLink;
	const active = tone === 'menu' ? styles.menuActive : styles.headerActive;
	const ruHref = localeHref('ru', asPath);
	const enHref = localeHref('en', asPath);

	return (
		<nav className={styles.switcher} aria-label="Language">
			{isEn ? (
				<Link href={ruHref} hrefLang="ru" className={link} prefetch={false}>
					RU
				</Link>
			) : (
				<span className={cn(link, active)}>RU</span>
			)}
			<span className={tone === 'menu' ? styles.menuSep : styles.headerSep} aria-hidden>
				/
			</span>
			{isEn ? (
				<span className={cn(link, active)}>EN</span>
			) : (
				<Link href={enHref} hrefLang="en" className={link} prefetch={false}>
					EN
				</Link>
			)}
		</nav>
	);
};
