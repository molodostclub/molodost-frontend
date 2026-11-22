import { FC } from 'react';

import { HouseCarousel } from '@/core/WhereWeLive/Housing/HouseCarousel';
import * as styles from '@/core/WhereWeLive/Housing/Housing.css';

type Props = {
	title: string;
	text: string;
	pictures?: string[];
	meta?: string;
};

export const EnStayCard: FC<Props> = ({ title, text, pictures = [], meta }) => (
	<div className={styles.container}>
		{pictures.length > 0 ? <HouseCarousel pictures={pictures} /> : null}
		<div className={styles.cardContent}>
			<h3 className={styles.title}>{title}</h3>
			<p className={styles.description}>{text}</p>
			{meta ? <p className={styles.areaInfo}>{meta}</p> : null}
		</div>
	</div>
);
