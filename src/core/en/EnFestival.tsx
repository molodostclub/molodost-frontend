import { FC } from 'react';

import { SectionHeading } from '@uikit';
import * as styles from '@core/Festival/Festival.css';

const INTRO_LIST = [
	'Light the Altai Burning Man bonfire and enormous pioneer-style campfires.',
	'Dance like wild things to DJ sets.',
	'Roast a whole farm-raised lamb on a spit and eat together on the banks of the Katun or Lake Baikal.',
	'Listen to authentic throat singing, as well as concerts of folk and singer-songwriter music.',
	'Take part in yoga, singing-bowl sessions and nail-standing practices.',
];

export const EnFestival: FC = () => (
	<div className={styles.content}>
		<div className={styles.headingWrapper}>
			<SectionHeading>Our Festival</SectionHeading>
		</div>
		<p className={styles.paragraph}>
			The Altai base operates almost all year round, while our Baikal location welcomes guests from June to October.
			Festival time is something special at our travel club. It is when we:
		</p>
		<ul className={styles.list}>
			{INTRO_LIST.map((item) => (
				<li key={item} className={styles.listItem}>
					{item}
				</li>
			))}
		</ul>
	</div>
);
