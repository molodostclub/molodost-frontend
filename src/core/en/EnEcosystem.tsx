import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import ecosystemData from '@/content/ecosystem.json';
import { SectionHeading } from '@uikit';
import { resolveCmsPath } from '@utils';
import { EcosystemCard } from '@core/OurEcosystem/EcosystemCard';
import type { EcosystemModel } from '@shared/types';
import * as styles from '@core/OurEcosystem/OurEcosystem.css';

const ecosystem = ecosystemData as EcosystemModel;

const PLACE_COPY: { id: number; name: string; description: string }[] = [
	{
		id: 1,
		name: 'Molodost in Manzherok',
		description:
			'the centre of our world, on the banks of the Katun River, 15 minutes from Gorno-Altaysk Airport. Capacity: up to 100 guests. The site has been home to a tourist lodge since 1958.',
	},
	{
		id: 2,
		name: 'A cultural courtyard in Srostki, the birthplace of Vasily Shukshin.',
		description: 'A village setting shaped around the kind of Russian countryside we love (60 km away).',
	},
	{
		id: 3,
		name: 'The Black Khan’s Camp',
		description:
			'beyond the Oroktoy Bridge, in a spectacular landscape where the Katun, mountains and steppe meet. Horses roam here; their ancestors came with Genghis Khan’s companions. We host Stepniki gatherings with throat singing and the Hot Man DJ parties here (110 km away).',
	},
	{
		id: 7,
		name: 'We Are Altay',
		description:
			'a glamping site run by our friends, near Mount Belukha and a place Roerich described as an entrance to Shambhala (360 km away).',
	},
	{
		id: 4,
		name: 'The Shelter on Mars',
		description:
			'a guesthouse in Tobeler, near the Mongolian border, 450 km from Molodost along the Chuya Highway, named by National Geographic as one of the world’s most beautiful roads.',
	},
	{
		id: 5,
		name: 'Yany V Ine',
		description:
			'a motel and café serving some of Altai’s finest original cuisine, where the Chuya Highway meets history. Opening soon.',
	},
	{
		id: 6,
		name: 'The Mushroom Shelter',
		description: 'beside the Stone Mushrooms natural landmark in the Chulyshman Valley. Opening soon.',
	},
	{
		id: 8,
		name: 'The Princess Shelter',
		description: 'a mountain refuge at 3,000 metres, near the discovery site of the legendary Ukok Princess.',
	},
];

const PLACES = ecosystem.entries.flatMap((entry) => {
	const copy = PLACE_COPY.find((place) => place.id === entry.id);
	if (!copy) return [];
	return [{ cover: entry.cover ?? '', name: copy.name, description: copy.description }];
});

export const EnEcosystem: FC = () => (
	<div className={styles.content}>
		<div className={styles.navButtonsWrapper}>
			<div className={styles.navButtons}>
				<Link href="/en/manjerok" className={styles.navButton} prefetch={false}>
					Molodost in Manzherok
				</Link>
				<Link href="/en/mars" className={styles.navButton} prefetch={false}>
					The Shelter on Mars
				</Link>
			</div>
		</div>
		<div className={styles.headingWrapper}>
			<SectionHeading>The Altai Ecosystem</SectionHeading>
		</div>
		<div className={styles.introBlock}>
			<p className={styles.paragraph}>
				Altai is the geographical heart of Eurasia and one of the most beautiful and meaningful places on Earth.
			</p>
			<p className={styles.paragraph}>
				The sheer variety of landscapes, layers of human history and traces left by different civilisations can
				make your head spin — much like a visit to the Metropolitan Museum of Art or the Venice Biennale.
			</p>
			<p className={styles.paragraph}>
				At the heart of our ecosystem is the cultural travel lodge Molodost in Manzherok. It stands on the site of
				Yunost, one of the country’s first tourist bases, opened in 1958. An important part of what we do is build
				connections between past and present, local traditions and the way we live and think today.
			</p>
			<p className={styles.paragraph}>
				We look for ways to engage with the heritage left in Altai by writer Vasily Shukshin, artist Nicholas
				Roerich, Genghis Khan’s allies, the Scythians and even Denisovans — contemporaries of the Neanderthals.
			</p>
			<p className={styles.paragraph}>
				Our delicious, welcoming celebration of life and youth unfolds on the banks of the Katun River and in
				authentic villages, fields, steppes and mountains. We love Altai and want to share with our guests what we
				have found here.
			</p>
		</div>
		<div className={styles.mapImageWrap}>
			<Image src="/images/ecosystem/map-ru.webp" alt="" width={1480} height={1075} className={styles.mapImage} unoptimized />
		</div>
		<div className={styles.headingWrapper}>
			<SectionHeading>Places in Our Ecosystem</SectionHeading>
		</div>
		<ul className={styles.list}>
			{PLACES.map((place) => (
				<li key={place.cover}>
					<EcosystemCard
						cover={resolveCmsPath(place.cover)}
						name={place.name}
						description={place.description}
					/>
				</li>
			))}
		</ul>
	</div>
);
