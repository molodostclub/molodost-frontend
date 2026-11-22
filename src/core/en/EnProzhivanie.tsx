import { FC } from 'react';
import cn from 'classnames';

import housesData from '@/content/houses.json';
import { Description, PageHeading } from '@/uikit';
import { indent } from '@/styles';
import type { HouseModel } from '@shared/types';
import * as live from '@/core/WhereWeLive/WhereWeLive.css';

import { EnStayCard } from './EnStayCard';

const houses = housesData as HouseModel[];

function picturesFor(id: number): string[] {
	return houses.find((house) => house.id === id)?.pictures ?? [];
}

type Stay = {
	title: string;
	text: string;
	meta: string;
	houseId: number;
};

const INTRO =
	"All houses are rebuilt according to an individual project, the interior of each bedroom has an original design. You live in wooden houses with all amenities. It's easy to breathe here and it's quiet here. In short, these are the usual living conditions in a dacha, just not near a metropolis, but with a picturesque view of Katun river and rocky hills.";

const ROOMS: Stay[] = [
	{
		title: 'GOOD BEDROOM',
		text: 'A comfortable room with a double bed and own bathroom',
		meta: '24 m²/ from 18\u00a0000 ₽',
		houseId: 1,
	},
	{
		title: 'WONDERFUL BEDROOM',
		text: 'Spacious bedroom with a double bed and bathroom',
		meta: '28 m²/ from 26 000 ₽',
		houseId: 2,
	},
	{
		title: 'AMAZING BEDROOM',
		text: 'Cozy room with two bedrooms, living room and bathroom',
		meta: '28 m²/ from 33 000 ₽',
		houseId: 3,
	},
];

const HOUSES: Stay[] = [
	{
		title: 'BIG SHUKSHINSKY',
		text: 'A two -story house with an area of 110 m2. Common area with a spacious living room. Own terrace overlooking the katun river. Three bedrooms with double beds. One twin bedroom. It is possible to additionally put the cribs in three bedrooms.',
		meta: '110 m²/ from 90 000 ₽',
		houseId: 5,
	},
	{
		title: 'SMALL SHUKSHINSKY HOUSE',
		text: 'A two-story house with an area of 70 m2. Own terrace overlooking the katun river. A bedroom-living room with a double bed on the ground floor, a separate bedroom on the second',
		meta: '70 m²/ from 60 000 ₽',
		houseId: 6,
	},
	{
		title: 'BARNHOUSE',
		text: 'One-story house with an area of 68 m2.\nShared living room. Own terrace. One double bed and one and a half bed',
		meta: '68 m²/ from 50 000 ₽',
		houseId: 7,
	},
	{
		title: 'HOUSE WITH WOOD BURNING STOVE',
		text: 'One-story house with an area of 38 m2. Own terrace and attic floor. One double bed',
		meta: '38 m²/ from 45 000 ₽',
		houseId: 8,
	},
	{
		title: 'HOUSE ON THE HILL',
		text: 'A two-story house with an area of 150 m2 with a living room and four bedrooms. Common area with a spacious living room. In each room: A double bed and a bathroom. Two bedrooms have a separate entrance',
		meta: '150 m²/ from 90 000 ₽',
		houseId: 10,
	},
	{
		title: 'KARAHOUSE',
		text: 'A two-story house with an area of 120 m2. Common area with a spacious living room. On the ground floor there are two bedrooms with double beds and a common bathroom. On the second floor - a bedroom with a double bed and a bathroom',
		meta: '120 m²/ from 80 000 ₽',
		houseId: 11,
	},
	{
		title: 'FAMILY HOUSE',
		text: 'One-story house with an area of 100 m2. Common area with a spacious living room.Two bedrooms contain double beds, in the third one mattress can be separated into two',
		meta: '100 m²/ from 60 000 ₽',
		houseId: 12,
	},
	{
		title: 'FLUFFY HOUSE',
		text: 'One-story house with an area of 43 m2. A one-bedroom house with a panoramic terrace.',
		meta: '43 m²/ from 45 000 ₽',
		houseId: 13,
	},
];

const StayGrid: FC<{ stays: Stay[] }> = ({ stays }) => (
	<div className={live.housingBlock}>
		{stays.map((stay) => (
			<EnStayCard
				key={stay.title}
				title={stay.title}
				text={stay.text}
				meta={stay.meta}
				pictures={picturesFor(stay.houseId)}
			/>
		))}
	</div>
);

export const EnProzhivanie: FC = () => (
	<main className={live.main}>
		<div className={live.content}>
			<div className={live.titleWrapper}>
				<PageHeading>WHERE WE LIVE?</PageHeading>
			</div>
			<Description>{INTRO}</Description>
		</div>
		<div className={live.content}>
			<h2 className={cn(live.heading, indent.mt_6, indent.tablet_mt_10)}>ROOMS ACCOMMODATION</h2>
		</div>
		<StayGrid stays={ROOMS} />
		<div className={live.content}>
			<h2 className={cn(live.heading, indent.mt_6, indent.tablet_mt_10)}>HOUSE ACCOMMODATION</h2>
		</div>
		<StayGrid stays={HOUSES} />
	</main>
);
