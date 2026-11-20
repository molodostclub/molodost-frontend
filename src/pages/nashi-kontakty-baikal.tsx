import { OurContactsBaikal } from '@core/OurContacts';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function NashyKontaktyBaikal() {
	return (
		<>
			<PageMeta title="Контакты — Молодость на Байкале" />
			<InnerPageHeader />
			<PageCover src="/images/baikal/main.webp" />
			<Breadcrumb
				items={[
					{ label: 'Главная', href: '/ru' },
					{ label: 'Молодость на Байкале', href: '/ru/baikal' },
					{ label: 'Контакты' },
				]}
			/>
			<OurContactsBaikal />
			<Footer variant="baikal" />
		</>
	);
}
