import { FC, ReactNode, useEffect } from 'react';

import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

import { EN_FOOTER, EN_HEADER_MENU, EN_OVERLAY, LOGO_ALT } from './routes';

type Crumb = { label: string; href?: string };

type Props = {
	title: string;
	cover: string;
	crumbs: Crumb[];
	children: ReactNode;
	priorityCover?: boolean;
};

export const EnLayout: FC<Props> = ({ title, cover, crumbs, children, priorityCover }) => {
	useEffect(() => {
		const previous = document.documentElement.lang;
		document.documentElement.lang = 'en';

		const scrollToHash = () => {
			const hash = window.location.hash;
			if (!hash) return;
			requestAnimationFrame(() => {
				document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
			});
		};

		scrollToHash();
		window.addEventListener('hashchange', scrollToHash);

		return () => {
			document.documentElement.lang = previous || 'ru';
			window.removeEventListener('hashchange', scrollToHash);
		};
	}, []);

	return (
		<>
			<PageMeta exactTitle={title} />
			<InnerPageHeader
				homeHref="/en"
				logoAlt={LOGO_ALT}
				menu={EN_HEADER_MENU}
				wrapMenuLinks
				overlayRoutes={EN_OVERLAY}
			/>
			<PageCover
				src={cover}
				alt={title}
				priority={priorityCover}
				menuItems={EN_HEADER_MENU}
				wrapMenuLinks
			/>
			<Breadcrumb items={crumbs} />
			{children}
			<Footer {...EN_FOOTER} showLegal={false} />
		</>
	);
};

export const homeCrumb = { label: 'Home page', href: '/en' };
