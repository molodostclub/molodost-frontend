import { FC } from 'react';

import * as styles from './WhatWeEatBaikal.css';

const MEALS = [
	{ label: 'Завтрак', time: '9:00 – 12:00' },
	{ label: 'Обед', time: '14:00 – 17:00' },
	{ label: 'Ужин', time: '20:00 – 22:30' },
] as const;

export const WhatWeEatBaikal: FC = () => {
	return (
		<section className={styles.root} aria-labelledby="baikal-what-we-eat-title">
			<p className={styles.sectionLabel}>Что мы едим</p>
			<h2 id="baikal-what-we-eat-title" className={styles.mainTitle}>
				Дом приемов
			</h2>

			<div className={styles.body}>
				<p className={styles.paragraph}>
					В&nbsp;&laquo;Доме приёмов&raquo;&nbsp;&mdash; местная кухня: омуль и&nbsp;местные специалитеты. Формат подачи
					такой&nbsp;же, как на&nbsp;Алтае: общий стол, без классического меню.
				</p>
			</div>

			<div className={styles.schedule}>
				{MEALS.map(({ label, time }) => (
					<div key={label} className={styles.scheduleItem}>
						<span className={styles.mealLabel}>{label}</span>
						<span className={styles.mealTime}>{time}</span>
					</div>
				))}
			</div>
		</section>
	);
};
