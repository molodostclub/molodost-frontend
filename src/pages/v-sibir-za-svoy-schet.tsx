import { PricesPage } from '@/core/PricesPage';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function VSibirZaSvoySchet() {
	return (
		<>
			<PageMeta title="В Сибирь за свой счет" />
			<InnerPageHeader />
			<PageCover src="/images/v-sibir-za-svoy-schet-cover.webp" />
			<Breadcrumb items={[{ label: 'Главная', href: '/ru' }, { label: 'Экосистема Алтай', href: '/ru/nasha-ekosistema' }, { label: 'В Сибирь за свой счёт' }]} />
			<PricesPage />
			<Footer />
		</>
	);
}
