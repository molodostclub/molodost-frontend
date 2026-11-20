import { useEffect } from 'react';
import { GetStaticProps } from 'next';

import { HowWeTrip } from '@core/HowWeTrip';
import { Breadcrumb, InnerPageHeader, PageCover, Footer, PageCoverSmall, PageMeta } from '@shared/components';
import { TripsSplit, getTripsSplit } from '@utils';
import { TravelBureau } from '@/core/TravelBureau';
import { MovingPricing } from '@/core/MovingPricing';
import { CarRent } from '@/core/CarRent';

type Props = {
	trips: TripsSplit;
};

export default function Home({ trips }: Props) {
	useEffect(() => {
		const handleHashChange = () => {
			const hash = window.location.hash;
			if (hash) {
				// ждём, пока DOM отрисуется (если блок рендерится динамически)
				requestAnimationFrame(() => {
					const element = document.querySelector(hash);
					if (element) {
						element.scrollIntoView({ behavior: 'smooth' });
					}
				});
			}
		};

		// Скролл при монтировании, если уже есть hash
		handleHashChange();

		// Скролл при каждом изменении hash
		window.addEventListener('hashchange', handleHashChange);

		return () => {
			window.removeEventListener('hashchange', handleHashChange);
		};
	}, []);
	return (
		<>
			<PageMeta title="Как мы путешествуем" />
			<InnerPageHeader />
			<PageCover src="/images/how-we-trip-cover.webp" />
			<Breadcrumb items={[{ label: 'Главная', href: '/ru' }, { label: 'Как мы путешествуем' }]} />
			<HowWeTrip trips={trips} />
			<TravelBureau />
			<MovingPricing />
			<PageCoverSmall src="/images/carRent/one.webp" />
			<CarRent />
			<Footer />
		</>
	);
}

export const getStaticProps: GetStaticProps<Props> = () => ({
	props: { trips: getTripsSplit() },
});

