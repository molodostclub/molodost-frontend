import { FC } from 'react';
import Image from 'next/image';
import cn from 'classnames';

import { Container, Description, FlexContainer, PageHeading, SectionHeading } from '@uikit';
import { Video } from '@/shared/components/Video';
import { indent } from '@/styles';
import * as styles from '@core/Mars/mars.css';

import { EnStayCard } from './EnStayCard';

const RETREAT = [
	['The Office House', 'a shared space to relax, eat and watch films on a big screen.'],
	['The Babylon Tiger’s Den', 'a large room with a stove in a separate building.'],
	['The Cell', 'a spacious standalone room with a terrace and steppe views.'],
	['Motel Bedrooms', 'seven guest bedrooms.'],
	['Bathhouse', 'a small cedar sauna.'],
	['Hot Tub', 'with views across the endless open landscape.'],
	['An art space featuring original works by graffiti artist Grisha Dubinov.', ''],
] as const;

const STAYS = [
	{
		title: 'Wonderful Bedroom',
		text: '20 m², for 1–2 guests, with views of the steppe.',
		pictures: [
			'/cms/houses/zamechatelnaya-spalnya-1.webp',
			'/cms/houses/zamechatelnaya-spalnya-2.webp',
			'/cms/houses/zamechatelnaya-spalnya-3.webp',
		],
	},
	{
		title: 'Good Bedroom',
		text: '12 m², for 1–2 guests, a small, cosy room without steppe views.',
		pictures: [
			'/cms/houses/horoshaya-spalnya-1-2.webp',
			'/cms/houses/horoshaya-spalnya-2-2.webp',
			'/cms/houses/horoshaya-spalnya-3-2.webp',
		],
	},
	{
		title: 'The Babylon Tiger’s Den',
		text: '24 m², for 1–2 guests, a large room with a stove in a separate building.',
		pictures: [
			'/cms/houses/logovo-vavilonskogo-tigra-1.webp',
			'/cms/houses/logovo-vavilonskogo-tigra-2.webp',
			'/cms/houses/logovo-vavilonskogo-tigra-3.webp',
			'/cms/houses/logovo-vavilonskogo-tigra-4.webp',
		],
	},
	{
		title: 'The Cell',
		text: '24 m², for 1–2 guests, a spacious standalone room with a terrace and steppe views.',
		pictures: [
			'/cms/houses/kel-ya-1.webp',
			'/cms/houses/kel-ya-2.webp',
			'/cms/houses/kel-ya-3.webp',
			'/cms/houses/kel-ya-4.webp',
		],
	},
];

export const EnMars: FC = () => (
	<Container className={indent.mt_6}>
		<PageHeading colorBrand>The Shelter on Mars</PageHeading>
		<Description className={cn(indent.tablet_mt_10, indent.mt_6)}>
			When we first dreamed up our ecosystem in Altai, creating a guesthouse on Mars was one of Alexey Karakhan’s
			greatest geographical ambitions. Alexey is the founder and creative director of Molodost.
		</Description>
		<Description className={indent.mt_4}>
			It was not easy, but we managed to create a cosy designer retreat with a bathhouse in the permafrost zone, at
			an altitude of 1,758 metres — a place for travellers with a taste for the extraordinary.
		</Description>
		<div className={cn(indent.tablet_mt_10, indent.mt_6, styles.imageWrapper)}>
			<Image fill alt="" src="/images/house-on-mars-cover-new.webp" className={styles.image} unoptimized />
		</div>
		<FlexContainer
			gap={20}
			flexDirection="column"
			desktopFlexDirection="row"
			desktopJustifyContent="between"
			desktopGap={20}
			className={cn(indent.tablet_mt_4, indent.mt_4)}
		>
			<div className={styles.halfWidthInTablet}>
				<div className={styles.imageWrapper}>
					<Image fill alt="" src="/images/mars/grid-1.webp" className={styles.image} unoptimized />
				</div>
			</div>
			<div className={styles.halfWidthInTablet}>
				<div className={styles.imageWrapper}>
					<Image fill alt="" src="/images/mars/grid-2.webp" className={styles.image} unoptimized />
				</div>
			</div>
		</FlexContainer>
		<div className={cn(indent.tablet_mt_16, indent.mt_6, styles.imageWrapper)}>
			<Image fill alt="" src="/images/mars/views.webp" className={styles.image} unoptimized />
		</div>

		<div id="the-retreat" className={cn(styles.blockContainer, indent.tablet_mt_16, indent.mt_14)}>
			<SectionHeading>The Retreat</SectionHeading>
			<div className={cn(indent.tablet_mt_10, indent.mt_4, styles.mapGrid)}>
				<ul className={styles.mapList}>
					{RETREAT.map(([title, description], index) => (
						<li key={title} className={styles.mapListItem}>
							<div className={styles.mapListNumber}>{index + 1}</div>
							<div className={styles.mapListText}>
								<span>{title}</span>
								{description ? <span className={styles.mapListDescription}>{description}</span> : null}
							</div>
						</li>
					))}
				</ul>
				<div className={styles.imageWrapper}>
					<Image fill alt="" src="/images/mars/map.webp" className={cn(styles.image, styles.imageContain)} unoptimized />
				</div>
			</div>
		</div>

		<div id="office-house" className={cn(styles.blockContainer, indent.tablet_mt_16, indent.mt_14)}>
			<SectionHeading>The Office House and Food</SectionHeading>
			<Description className={cn(indent.tablet_mt_10, indent.mt_6)}>
				The Office House is our communal living and dining space, where we also watch films on a big screen. Our
				brand chef Alexey Fedin and his team have created a menu inspired by the steppe but familiar to city
				dwellers: seasonal vegetables, fruit, greens and meat dishes, including lamb from Kosh-Agach.
			</Description>
			<div className={cn(indent.tablet_mt_10, indent.mt_6, styles.imageWrapper)}>
				<Image fill alt="The Office House" src="/images/mars/kont-dom.webp" className={styles.image} unoptimized />
			</div>
			<div className={cn(indent.tablet_mt_10, styles.foodGrid)}>
				<Video videoSrc="/video/food.mov" poster="/images/mars/video-poster.webp" />
			</div>
		</div>

		<div className={cn(styles.blockContainer, indent.tablet_mt_16, indent.mt_14)}>
			<div className={styles.border}>&nbsp;</div>
			<Description className={cn(indent.tablet_mt_8, indent.mt_6, styles.attentionRed, styles.apercu16)}>
				We believe that water and air in Altai should be free, and we do not want to sell either.
			</Description>
			<Description className={cn(indent.mt_4, styles.apercu16)}>
				At the same time, we spend millions of roubles every year on drinking water and recycling the plastic we
				transport to Novosibirsk.
			</Description>
			<div className={cn(styles.border, indent.tablet_mt_8, indent.mt_6)}>&nbsp;</div>
		</div>

		<div id="bathhouse" className={cn(indent.tablet_mt_16, indent.mt_14)}>
			<SectionHeading>The Bathhouse</SectionHeading>
			<Description className={cn(indent.tablet_mt_8, indent.mt_6)}>
				What would a high-altitude retreat be without a bathhouse? Ours looks like a barrel: just the place to warm
				up after a trip across the steppe, then soak in a hot tub overlooking the South Chuya Range beneath an
				extraordinary starry sky.
			</Description>
			<FlexContainer
				gap={30}
				flexDirection="column"
				desktopFlexDirection="row"
				desktopJustifyContent="between"
				desktopGap={20}
				className={cn(indent.tablet_mt_10, indent.mt_6)}
			>
				<div className={styles.halfWidthInTablet}>
					<div className={styles.imageWrapper}>
						<Image fill alt="Bathhouse" src="/images/mars/bana1.webp" className={styles.image} unoptimized />
					</div>
					<p className={cn(styles.foodItemTitle, indent.mt_4)}>Bathhouse</p>
				</div>
				<div className={styles.halfWidthInTablet}>
					<div className={styles.imageWrapper}>
						<Image fill alt="Hot Tub" src="/images/mars/chan.webp" className={styles.image} unoptimized />
					</div>
					<p className={cn(styles.foodItemTitle, indent.mt_4)}>Hot Tub</p>
				</div>
			</FlexContainer>
		</div>

		<div id="accommodation" className={cn(styles.blockContainer, indent.tablet_mt_16, indent.mt_14)}>
			<SectionHeading>Accommodation</SectionHeading>
			<div className={styles.housingBlock}>
				{STAYS.map((stay) => (
					<EnStayCard key={stay.title} {...stay} />
				))}
			</div>
		</div>

		<div id="signature-tour" className={cn(styles.blockContainer, indent.tablet_mt_16, indent.mt_14)}>
			<SectionHeading>Signature Tour: Mission to Mars</SectionHeading>
			<div className={cn(indent.tablet_mt_10, indent.mt_6, styles.imageWrapper)}>
				<Image fill alt="" src="/images/mars/sphere.webp" className={styles.image} unoptimized />
			</div>
			<Description className={cn(indent.tablet_mt_10, indent.mt_6)}>
				If you are looking for an unusual adventure, join our signature Mission to Mars tour. The route can be
				tailored to your preferences, with extra days and visits to unique locations added along the way.
			</Description>
		</div>
	</Container>
);
