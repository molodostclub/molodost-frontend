import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';

import { accentLink } from '@core/Home/HowToGetHome/HowToGetHome.css';

import { BaseItems } from '@core/Home/OurBase/BaseItems';
import { useIsTablet } from '@shared/hooks';
import * as styles from '@core/Manjerok/Manjerok.css';

const SPACES = [
	{
		imageSrc: '/images/baza/baza-1.webp',
		title: 'The Office House',
		description: 'reception and lounge.',
	},
	{
		imageSrc: '/images/our-altay/what-we-eat.webp',
		title: 'The Happy Dragon',
		description: 'a gastro-tavern serving local cuisine.',
	},
	{
		imageSrc: '/images/baza/trikster.webp',
		title: 'Trickster',
		description: 'a coffee shop and concept store.',
	},
	{
		imageSrc: '/images/baza/blagodat.webp',
		title: 'Blagodat Bathhouse Complex',
		description: 'two cedar bathhouses with jade-heated stoves, plus a spa with massage rooms.',
	},
	{
		imageSrc: '/images/manjerok/teplica.webp',
		title: 'The Greenhouse Creative Studio',
		description: 'a space for creativity, comfort and quiet.',
	},
	{
		imageSrc: '/images/odissey-card.webp',
		title: 'Odyssey Gym',
		description: 'Life Fitness equipment and an outdoor workout area.',
	},
	{
		imageSrc: '/images/our-altay/mongol-yurta.webp',
		title: 'Mongolian Yurt',
		description:
			'an authentic felt yurt used for talks, tea ceremonies, nail-standing practices and concerts.',
	},
	{
		imageSrc: '/images/our-altay/club-srub.webp',
		title: 'The Log House Club',
		description: 'a place for dancing, meditation and conferences.',
	},
];

export const EnManjerok: FC = () => {
	const isTablet = useIsTablet();
	const [emblaRef] = useEmblaCarousel({
		align: 'start',
		dragFree: false,
		slidesToScroll: 1,
		containScroll: 'trimSnaps',
		skipSnaps: true,
	});

	return (
		<div className={styles.content}>
			<blockquote className={styles.quoteBlock}>
				<p className={styles.quoteText}>
					“Plan for tomorrow you will find out tomorrow.” This first rule of Molodost is entirely consistent with
					the second law of thermodynamics: entropy increases in a closed system.
				</p>
			</blockquote>

			<section className={styles.ourBaseSection}>
				<p className={styles.ourBaseDescription}>
					The cultural travel lodge Molodost is the heart of our ecosystem. It is on the banks of the Katun River,
					just 15 minutes from Gorno-Altaysk Airport. From here, it is easy to set out on routes in every
					direction. We have four guest houses in some of the most beautiful locations.
				</p>
				<div className={styles.ourBaseWrapper}>
					<div className={styles.ourBaseFeatures}>
						<div className={styles.ourBaseFeatureItem}>
							<Image src="/icons/our-base-air.svg" alt="" width={99} height={79} />
							<span className={styles.ourBaseFeatureTitle}>{'15 minutes\nfrom Gorno-Altaysk\nAirport'}</span>
						</div>
						<div className={styles.ourBaseFeatureItem}>
							<Image src="/icons/our-base-river.svg" alt="" width={90} height={79} />
							<span className={styles.ourBaseFeatureTitle}>{'on the banks\nof the Katun River'}</span>
						</div>
						<div className={styles.ourBaseFeatureItem}>
							<Image src="/icons/our-base-route.svg" alt="" width={99} height={79} />
							<span className={styles.ourBaseFeatureTitle}>{'easy to set out\non routes in every\ndirection'}</span>
						</div>
						<div className={styles.ourBaseFeatureItem}>
							<Image src="/icons/our-base-beauty.svg" alt="" width={99} height={79} />
							<span className={styles.ourBaseFeatureTitle}>{'four guest houses\nin some of the most\nbeautiful locations'}</span>
						</div>
					</div>
				</div>
				<h2 id="spaces" className={styles.sectionTitle}>
					Spaces Around the Lodge
				</h2>
				{!isTablet && (
					<div className={styles.placeListMobile} ref={emblaRef}>
						<div className={styles.placeListContainer}>
							<BaseItems items={SPACES} />
						</div>
					</div>
				)}
				{isTablet && (
					<div className={styles.placeListTablet}>
						<BaseItems items={SPACES} />
					</div>
				)}
			</section>

			<section id="where-we-stay">
				<h2 className={styles.sectionTitle}>Where We Stay</h2>
				<p className={styles.ourBaseDescription}>
					All the houses have been rebuilt to individual designs, and every bedroom has its own interior concept.
					You stay in wooden houses with all the essential amenities. It is peaceful, easy to breathe and feels
					much like a country home — only instead of being near a big city, you wake up to views of the Katun
					River and rocky hills.
				</p>
				<p className={styles.stayPageLink}>
					<Link href="/en/prozhivanie" className={accentLink} prefetch={false}>
						WHERE WE LIVE?
					</Link>
				</p>
			</section>
		</div>
	);
};
