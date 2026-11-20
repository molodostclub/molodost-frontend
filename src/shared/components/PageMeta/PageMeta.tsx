import Head from 'next/head';
import { FC } from 'react';

export const PageMeta: FC<{
	title?: string;
	isMainPage?: boolean;
	exactTitle?: string;
}> = ({ title = '', isMainPage = false, exactTitle }) => {
	const MAIN_PAGE_TITLE = 'Турбаза "Молодость" на Алтае: отдых, цены, номера и условия проживания | Официальный сайт';
	const ANY_PAGE_TITLE = `${title} | Турбаза "Молодость"`;

	const MAIN_PAGE_META_DESCRIPTION = 'Отдых на Алтае на турбазе “Молодость”: условия проживания, цены, варианты размещения. Забронировать проживание на официальном сайте турбазы “Молодость”';
	const ANY_PAGE_META_DESCRIPTION = `${title} | официальный сайт турбазы "Молодость" на Алтае`;

	const documentTitle = exactTitle ?? (isMainPage ? MAIN_PAGE_TITLE : ANY_PAGE_TITLE);
	const description = exactTitle ?? (isMainPage ? MAIN_PAGE_META_DESCRIPTION : ANY_PAGE_META_DESCRIPTION);

	return (
		<>
			<Head>
				<title>{documentTitle}</title>
				<meta name="description" content={description} />

				<meta property="og:title" content={exactTitle ?? 'Молодость'} />
				<meta property="og:description" content={exactTitle ?? 'Турбаза на Алтае'} />
				<meta property="og:image" content="/images/og-image.webp" />
			</Head>
		</>
	);
};
