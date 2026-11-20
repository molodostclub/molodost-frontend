import { FC } from 'react';
import Image from 'next/image';

import * as styles from './WhatWeEatBaikalGrid.css';

const PHOTOS = [
	{ src: '/images/baikal/chto-edim1.webp', alt: 'Гриль, стейки на огне' },
	{ src: '/images/baikal/chto-edim2.webp', alt: 'Интерьер общего пространства Дома приёмов' },
	{ src: '/images/baikal/chto-edim3.webp', alt: 'Терраса с видом на Байкал' },
	{ src: '/images/baikal/chto-edim4.webp', alt: 'Завтрак и сервировка' },
] as const;

export const WhatWeEatBaikalGrid: FC<{ alt?: string }> = ({ alt: altOverride }) => {
	return (
		<div className={styles.grid}>
			{PHOTOS.map(({ src, alt }) => (
				<div key={src} className={styles.cell}>
					<Image src={src} alt={altOverride ?? alt} fill sizes="(max-width: 768px) 50vw, 50vw" className={styles.image} />
				</div>
			))}
		</div>
	);
};
