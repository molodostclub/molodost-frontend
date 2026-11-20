import { FC } from 'react';
import Image from 'next/image';
import cn from 'classnames';

import { Container, Description, FlexContainer, PageHeading, SectionHeading } from '@uikit';
import { PrebuiltImage } from '@shared/components';
import { GallerySlider } from '@/core/Baikal/baikal';
import { OurBaseCard } from '@/core/Baikal/OurBase';
import { WhatWeEatBaikalGrid } from '@/core/Baikal/WhatWeEatBaikal/WhatWeEatBaikalGrid';
import { indent } from '@/styles';
import * as styles from '@/core/Baikal/baikal.css';
import * as baseStyles from '@/core/Baikal/OurBase/OurBaseSection.css';
import * as eatStyles from '@/core/Baikal/WhatWeEatBaikal/WhatWeEatBaikal.css';
import * as bureauStyles from '@/core/Baikal/TurburoBaikalSection/TurburoBaikalSection.css';

import { EnStayCard } from './EnStayCard';
import { EN_PHONE_DISPLAY, EN_PHONE_TEL } from './routes';

const SPACES = [
	{
		imageSrc: '/images/baikal/dom-priemov.webp',
		imageAlt: 'The Reception House',
		title: 'The Reception House',
		description:
			'a gastro-tavern, coffee shop, concept store with Molodost merchandise and a terrace with a remarkable view.',
	},
	{
		imageSrc: '/images/baikal/srub-dekabristov.webp',
		imageAlt: 'The Decembrists’ Log House',
		title: 'The Decembrists’ Log House',
		description:
			'a fireplace lounge, library, conference room and massage room. A quiet retreat by day; karaoke and concerts by night.',
	},
	{
		imageSrc: '/images/baikal/sport-ploshadki2.webp',
		imageAlt: 'Children’s and Sports Areas',
		title: 'Children’s and Sports Areas',
		description: 'volleyball, padel, table tennis, kite-flying and more.',
	},
	{
		imageSrc: '/images/baikal/dom-zvuka-tishini.webp',
		imageAlt: 'The House of Sound and Silence',
		title: 'The House of Sound and Silence',
		description: 'a peaceful space with panoramic lake views, where we meditate to Tibetan singing bowls.',
	},
	{
		imageSrc: '/images/baikal/rozoviy-flamingo.webp',
		imageAlt: 'Pink Flamingo Beach Club',
		title: 'Pink Flamingo Beach Club',
		description:
			'SUP boards, sun loungers, beach towels and a drinks bar. A certified lifeguard is on duty from 11:00 to 18:00.',
	},
	{
		imageSrc: '/images/baikal/banniy-kompleks.webp',
		imageAlt: 'Blagodat Bathhouse Complex',
		title: 'Blagodat Bathhouse Complex',
		description: 'step straight from the steam room into Lake Baikal, even in the cooler summer months.',
	},
];

const STAYS = [
	{
		title: 'Forest Ger',
		text: '40 m², for 1–2 guests, on the second line. Available as a one-room space with a double bed or a two-room layout with a double bed and a sofa bed. Listed price: RUB 60,000 for two.',
		pictures: [
			'/cms/houses/ger-v-lesu-1.webp',
			'/cms/houses/ger-v-lesu-2.webp',
			'/cms/houses/ger-v-lesu-3.webp',
			'/cms/houses/ger-v-lesu-4.webp',
			'/cms/houses/ger-v-lesu-5.webp',
		],
	},
	{
		title: 'Shore Ger',
		text: '40 m², for 1–2 guests, on the first line. Available in one- or two-room layouts. Listed price: RUB 70,000 for two.',
		pictures: [
			'/cms/houses/ger-na-beregu-1.webp',
			'/cms/houses/ger-na-beregu-2.webp',
			'/cms/houses/ger-na-beregu-3.webp',
			'/cms/houses/ger-na-beregu-4.webp',
			'/cms/houses/ger-na-beregu-5.webp',
		],
	},
	{
		title: 'Single-Cube House',
		text: '24 m², one room with a double bed and wardrobe. Listed price: RUB 24,000 for two.',
		pictures: [
			'/cms/houses/odnospalnyj-kubik-1.webp',
			'/cms/houses/odnospalnyj-kubik-2.webp',
			'/cms/houses/odnospalnyj-kubik-3.webp',
			'/cms/houses/odnospalnyj-kubik-4.webp',
		],
	},
	{
		title: 'Double-Cube House',
		text: '24 m², a family layout with two rooms: one double bed and two single beds. Listed price: RUB 24,000 for two.',
		pictures: [
			'/cms/houses/dvuspalnyj-kubik-1.webp',
			'/cms/houses/dvuspalnyj-kubik-2.webp',
			'/cms/houses/dvuspalnyj-kubik-3.webp',
			'/cms/houses/dvuspalnyj-kubik-4.webp',
		],
	},
	{
		title: 'Luxping',
		text: '20 m², a tent with a double bed and a private shower and toilet. Listed price: RUB 12,345 for two.',
		pictures: ['/cms/houses/lyuksping-1.webp'],
	},
];

const MEALS = [
	['Breakfast', '09:00–12:00'],
	['Lunch', '14:00–17:00'],
	['Dinner', '20:00–22:30'],
] as const;

const TRIPS = [
	'Olkhon — North of the Island: cross the deepest part of Lake Baikal by boat, then travel by UAZ vehicles to the north of the island. Walk to the Three Brothers and Khoboy capes, try omul fish soup and local cedar spirit, and see Dashi Namdakov’s sculpture The Guardian of Baikal. Full day: RUB 40,000 per person.',
	'Chivyrkuisky Bay — Seals Live Here!: travel along the coast in off-road vehicles, hike near Katun village, enjoy home-style potatoes and fried omul, take a boat towards the Ushkany Islands to look for Baikal seals in the wild, and optionally relax in sulphur hot springs. No internet. Full day: RUB 40,000 per person.',
	'Left Turn, All the Way to the End: visit Barguzin and its school museum, head north along the Barguzin Range, stop at a local datsan, walk through the forest to the manifested image of the goddess Yanzhima, and explore the sandy dune in the Horseshoe of Argada valley. Full day: RUB 15,000 per person.',
	'Kayaking on the Turka River: a gentle river route through scenic bends and islands, with chances to spot herons, gulls, ducks, eagles, goats, horses and, if you are lucky, a Baikal seal. Includes a picnic lunch. RUB 9,000 per person.',
	'Ulan-Ude and Airport: visit the datsan on Bald Mountain for panoramic city views, see the world’s largest Lenin head, and explore Ivolginsky Datsan and Buddhist culture. Datsan excursion: RUB 5,000 per person. Transfers are listed separately.',
	'ATVs and Buggies along Baikal: ride through pine forest and sandy tracks, across beaches and scenic trails overlooking the lake. ATVs: RUB 8,000 per person / 60 minutes. Buggies: RUB 11,000 per person / 70 minutes, 25–27 km.',
];

const BLAGODAT_PHOTOS = [
	'/images/baikal/blagodat/1.webp',
	'/images/baikal/blagodat/2.webp',
	'/images/baikal/blagodat/3.webp',
	'/images/baikal/blagodat/4.webp',
	'/images/baikal/blagodat/5.webp',
];

export const EnBaikal: FC = () => (
	<Container className={cn(indent.mt_6, styles.container825)}>
		<PageHeading colorBrand>Molodost on Lake Baikal</PageHeading>
		<Description className={cn(indent.tablet_mt_10, indent.mt_6)}>
			We want city dwellers to immerse themselves in nature and feel like explorers — without giving up psychological
			and everyday comfort, and without having to prove themselves in the wilderness or sleep in tents.
		</Description>
		<Description className={indent.mt_4}>
			We slide down sandy dunes, walk barefoot along the shore, forage for mushrooms, cloudberries and lingonberries.
			We take off-road trips in jeeps, head by boat towards Olkhon Island, meditate to Tibetan singing bowls and
			gather around the fire.
		</Description>
		<Description className={indent.mt_4}>
			We help travellers of all experience levels find their way around — from arrival to departure. Your Molodost
			team.
		</Description>
		<div className={cn(indent.tablet_mt_10, indent.mt_6, styles.imageWrapper)}>
			<GallerySlider imageAlt="Molodost on Lake Baikal" />
		</div>

		<div id="location">
			<SectionHeading>Location</SectionHeading>
			<FlexContainer
				gap={20}
				flexDirection="column"
				desktopFlexDirection="row"
				desktopJustifyContent="between"
				desktopGap={20}
				className={cn(indent.tablet_mt_10, indent.mt_4)}
			>
				<div>
					<Description>
						The Molodost beach resort is on the Buryatia side of Lake Baikal, in the Peski area of the Baikal
						Harbour special economic zone. The drive from Ulan-Ude Airport takes approximately two hours.
					</Description>
				</div>
				<div className={styles.card}>
					<p className={styles.cardTitle}>Coordinates: 52.902, 108.152.</p>
				</div>
			</FlexContainer>
			<div className={cn(styles.imageWrapper, indent.tablet_mt_10, indent.mt_6)}>
				<PrebuiltImage alt="Location" src="/images/baikal/baikal_map.webp" className={styles.image} loading="lazy" />
			</div>
		</div>

		<section id="our-base" className={baseStyles.section} aria-labelledby="our-base-heading">
			<h2 id="our-base-heading" className={baseStyles.heading}>
				Our Base
			</h2>
			<p className={baseStyles.intro}>
				We have created a place for explorers who appreciate a Maldivian feel on Siberian shores. It is for those who
				are happy to walk barefoot on the sand, pick lingonberries right outside the door and sit around a campfire
				beneath some of the brightest stars they have ever seen.
			</p>
			<p className={baseStyles.intro}>
				Our beach resort is more than a tourist base: it is an ecosystem for resetting and recharging. Every night,
				you fall asleep to the sound of Baikal’s waves while enjoying all the comforts of home. Our main rule is
				simple: tomorrow’s plan is revealed tomorrow. Whether the day brings a boat trip to Olkhon, off-road driving
				or a lazy afternoon on the dunes is up to the elements — and your mood.
			</p>
			<h2 id="spaces" className={baseStyles.heading}>
				Spaces
			</h2>
			<div className={baseStyles.grid}>
				{SPACES.map((item) => (
					<OurBaseCard key={item.title} {...item} />
				))}
			</div>
		</section>

		<div id="accommodation" className={cn(styles.block825Outer, indent.tablet_mt_16, indent.mt_14)}>
			<div className={styles.blockContainer825}>
				<SectionHeading>Accommodation</SectionHeading>
				<div className={styles.housingBlock}>
					{STAYS.map((stay) => (
						<EnStayCard key={stay.title} {...stay} />
					))}
				</div>
				<Description className={indent.mt_6}>
					To book accommodation at Molodost, contact us by phone or messenger:{' '}
					<a href={`tel:${EN_PHONE_TEL}`}>{EN_PHONE_DISPLAY}</a>.
				</Description>
			</div>
		</div>

		<div id="what-we-eat" className={cn(styles.block825Outer, indent.tablet_mt_16, indent.mt_14)}>
			<div className={styles.blockContainer825}>
				<section className={eatStyles.root} aria-labelledby="baikal-what-we-eat-title">
					<h2 id="baikal-what-we-eat-title" className={eatStyles.mainTitle}>
						What We Eat
					</h2>
					<div className={eatStyles.body}>
						<p className={eatStyles.paragraph}>
							At Molodost, food is not just about calories. It is a way to feel grounded and experience Baikal
							through taste. We have replaced the traditional à la carte menu with a communal-table format. We
							gather in the Reception House, share stories and enjoy whatever our chef has prepared that day from
							the freshest ingredients.
						</p>
						<p className={eatStyles.paragraph}>
							Come to the Reception House. The kettle is on, and your favourite taiga dessert is waiting.
						</p>
					</div>
					<div className={eatStyles.schedule}>
						{MEALS.map(([label, time]) => (
							<div key={label} className={eatStyles.scheduleItem}>
								<span className={eatStyles.mealLabel}>{label}</span>
								<span className={eatStyles.mealTime}>{time}</span>
							</div>
						))}
					</div>
				</section>
				<div className={cn(indent.tablet_mt_10, indent.mt_8)}>
					<WhatWeEatBaikalGrid alt="What We Eat" />
				</div>
				<Description className={indent.mt_6}>
					For guests staying at the resort, the “Edible Log” meal plan is listed at RUB 8,900 per adult per day and
					RUB 5,500 per child aged 5–12 per day. Separate meal prices are also listed for non-resident guests on the
					website.
				</Description>
			</div>
		</div>

		<div id="how-we-travel" className={cn(styles.block825Outer, indent.tablet_mt_16, indent.mt_14)}>
			<div className={styles.blockContainer825}>
				<SectionHeading>How We Travel</SectionHeading>
				<Description className={indent.mt_6}>
					Our trips depend heavily on the weather and natural conditions, and we reserve the right to change plans
					at short notice. We follow safety rules on all our trips and remind guests that they are responsible for
					their own lives.
				</Description>
				{TRIPS.map((trip) => (
					<Description key={trip} className={indent.mt_4}>
						{trip}
					</Description>
				))}
			</div>
		</div>

		<section id="travel-bureau" className={cn(bureauStyles.section, indent.tablet_mt_16, indent.mt_14)}>
			<h2 className={bureauStyles.heading}>Travel Bureau and Car Rental: The Seasoned Ranger</h2>
			<p className={bureauStyles.introText}>
				Our trackers and drivers are passionate travellers. They will show you Buryatia as they see and love it
				themselves. We can arrange a trip in any direction, on any day. We do not want you to rush, so our
				accompanying guides are booked for no more than six hours per trip.
			</p>
			<p className={bureauStyles.middleText}>
				Tracker / Travel Companion — RUB 3,500 per hour. A member of our team who knows the route, keeps you company
				and is always up for a conversation.
			</p>
			<p className={bureauStyles.middleText}>Driver — RUB 2,000 per hour.</p>
			<Image
				src="/images/baikal/turburo-wide.webp"
				alt="Travel Bureau and Car Rental: The Seasoned Ranger"
				width={1200}
				height={600}
				className={bureauStyles.wideImage}
			/>
			<p className={bureauStyles.middleText}>
				Almost all our trips can be done independently with a rental car. Route maps and local information are
				available from our travel bureau.
			</p>
		</section>

		<div id="blagodat" className={cn(styles.block825Outer, indent.tablet_mt_16, indent.mt_14)}>
			<div className={styles.blockContainer825}>
				<h2 className={styles.blagodatHeading}>Blagodat Bathhouse Complex</h2>
				<Description>
					We spent a long time researching how to build a bathhouse and how to steam properly. We were surprised to
					discover that authentic Siberian steaming is slow rather than scorching, and that jade is among the best
					stones for retaining heat.
				</Description>
				<Description className={cn(indent.tablet_mt_5, indent.mt_6)}>
					A proper Siberian steam session is unhurried. We trained our bathhouse masters to keep guests in the steam
					room for 20–30 minutes. The temperatures are moderate, comfortable to withstand and allow the body to warm
					through.
				</Description>
				<Description className={cn(indent.tablet_mt_5, indent.mt_6)}>
					The website lists the Molodost bathing ceremony from RUB 20,000 per person and massage from RUB 9,000 per
					person per hour.
				</Description>
				<div className={cn(styles.blagodatGalleryBlock, indent.tablet_mt_10, indent.mt_6)}>
					<div className={styles.blagodatGalleryRow1}>
						<PrebuiltImage src={BLAGODAT_PHOTOS[0]} alt="Blagodat Bathhouse Complex" width={600} height={400} className={styles.blagodatPhoto} />
						<PrebuiltImage src={BLAGODAT_PHOTOS[1]} alt="Blagodat Bathhouse Complex" width={600} height={400} className={styles.blagodatPhoto} />
					</div>
					<div className={styles.blagodatGalleryRow2}>
						<PrebuiltImage src={BLAGODAT_PHOTOS[2]} alt="Blagodat Bathhouse Complex" width={400} height={500} className={styles.blagodatPhoto} />
						<PrebuiltImage src={BLAGODAT_PHOTOS[3]} alt="Blagodat Bathhouse Complex" width={600} height={400} className={styles.blagodatPhotoWide} />
						<PrebuiltImage src={BLAGODAT_PHOTOS[4]} alt="Blagodat Bathhouse Complex" width={400} height={500} className={styles.blagodatPhoto} />
					</div>
				</div>
			</div>
		</div>
	</Container>
);
