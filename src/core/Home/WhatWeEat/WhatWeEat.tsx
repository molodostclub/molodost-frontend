import { FC } from 'react';
import { InfoCard } from '@uikit';
import * as styles from './WhatWeEat.css';

type Props = {
	title?: string;
	text?: string;
};

export const WhatWeEat: FC<Props> = ({
	title = 'Что мы&nbsp;едим и&nbsp;пьем',
	text = 'Все основные продукты нам поставляют местные фермеры, в полях Кош-Агача пасутся наши собственные бараны, а в огороде, где в детстве гулял Василий Шукшин, мы выращиваем свой картофель.',
}) => (

		<InfoCard
			image="/images/what-we-eat-card.webp"
			title={title}
			text={text}
			linkTo="/ru/chto-my-edim"
		/>

);
