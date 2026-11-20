import { FC } from 'react';
import cn from 'classnames';
import Image from 'next/image';
import Link from 'next/link';

import { PageContainer } from '@core/Home';
import { Description, SectionHeading } from '@/uikit';
import { useIsTablet } from '@/shared/hooks';
import * as introStyles from '@core/Home/TurkClubIntro/TurkClubIntro.css';
import * as joinStyles from '@core/Home/HowToGetHome/HowToGetHome.css';
import * as idolStyles from '@core/Home/OurIdols/OurIdols.css';
import * as postStyles from '@core/Home/Postscriptum/Postscriptum.css';
import * as liveStyles from '@core/Home/ClosingGallery/ClosingGallery.css';

import { EN_MAX_HOME, EN_PHONE_DISPLAY, EN_PHONE_TEL, EN_TELEGRAM } from './routes';

const Join: FC = () => (
	<section id="how-to-join" className={joinStyles.container}>
		<h2 className={joinStyles.heading}>How to Join Us</h2>
		<p className={joinStyles.description}>
			Our booking process is a little different from what you may be used to. We operate as an open club for
			like-minded people, so bookings are not made directly on the website. To plan your trip, simply{' '}
			<Link href="/en/nashi-kontakty" className={joinStyles.accentLink} prefetch={false}>
				get in touch with us
			</Link>{' '}
			or fill in a short questionnaire.
		</p>
		<div className={joinStyles.cardsRow}>
			<div className={joinStyles.card}>
				<div className={joinStyles.cardTitle}>Get in Touch</div>
				<p className={joinStyles.cardText}>
					We are not artificial intelligence, and we are not a chatbot. We enjoy real conversations and would be
					happy to arrange a call whenever it suits you. We can tell you more about Molodost, Altai and Lake
					Baikal, stay in touch and answer any questions you may have.
				</p>
				<div className={cn(joinStyles.cardButtons, joinStyles.cardButtonsEqual)}>
					<a
						href={EN_TELEGRAM}
						target="_blank"
						rel="noopener noreferrer"
						className={cn(joinStyles.cardButton, joinStyles.cardButtonEqual)}
					>
						<span className={joinStyles.btnMain}>Telegram</span>
					</a>
					<a
						href={EN_MAX_HOME}
						target="_blank"
						rel="noopener noreferrer"
						className={cn(joinStyles.cardButton, joinStyles.cardButtonEqual)}
					>
						<span className={joinStyles.btnMain}>MAX</span>
					</a>
					<a
						href={`tel:${EN_PHONE_TEL}`}
						className={cn(joinStyles.cardButton, joinStyles.cardButtonEqual, joinStyles.cardButtonPhone)}
					>
						<span className={joinStyles.btnMain}>{EN_PHONE_DISPLAY}</span>
					</a>
				</div>
			</div>
		</div>
	</section>
);

const Idols: FC = () => {
	const isTablet = useIsTablet();

	return (
		<>
			<div id="our-symbol" className={idolStyles.container.top}>
				<SectionHeading>Our Symbol</SectionHeading>
				<div className={idolStyles.imageWrapper}>
					<Image
						fill
						alt="Our Symbol"
						src={isTablet ? '/images/our-symbol.webp' : '/images/our-symbol-mobile.webp'}
						className={idolStyles.image}
						unoptimized
					/>
				</div>
				<div className={idolStyles.descriptionWrapper}>
					<Description>
						This petroglyph is 5,000 years old — as old as the Egyptian pyramids. It depicts “sun-headed” shamans
						in a state of transcendental ritual and a trickster deity with a dog’s head. The original stone is now
						kept in a museum in Novosibirsk. We take our guests to its ancestral home in the Karakol Valley, just
						a couple of hours from Molodost in Manzherok.
					</Description>
				</div>
			</div>
			<div id="our-inspirations" className={idolStyles.container.bottom}>
				<SectionHeading>Our Inspirations</SectionHeading>
				<div className={idolStyles.imageWrapper}>
					<Image
						fill
						alt="Our Inspirations"
						src={isTablet ? '/images/our-idols.webp' : '/images/our-idols-mobile.webp'}
						className={idolStyles.image}
						unoptimized
					/>
				</div>
				<div className={idolStyles.descriptionWrapper}>
					<Description>
						Pioneers, explorers and trailblazers are the people whose courage and curiosity inspire us. We are
						grateful to them for making it possible for us to enjoy life in Siberia and the taiga in comfort. The
						photograph shows residents of Altai in the early twentieth century (from the archive of the
						Gorno-Altaysk Museum of Local History).
					</Description>
				</div>
			</div>
		</>
	);
};

export const EnHome: FC = () => (
	<>
		<PageContainer>
			<section id="molodost-travel-club" className={introStyles.container}>
				<h2 className={introStyles.heading}>Molodost Travel Club</h2>
				<p className={introStyles.description}>
					“Molodost Travel Club (Altai) is a unique travel project created by traveler Alexey Karakhan and his
					team. It offers an opportunity to explore some of the world’s most fascinating and marvellous places
					while enjoying the comfort people are used to.
				</p>
				<p className={introStyles.description}>
					We help travelers of all experience levels navigate their destinations with confidence, taking care of
					them from the moment they arrive until their departure.
				</p>
			</section>
			<Join />
			<Idols />
		</PageContainer>
		<section className={postStyles.section}>
			<h2 id="plan-for-tomorrow" className={postStyles.heading}>
				Plan for tomorrow You will Find Out Tomorrow.
			</h2>
			<p className={postStyles.text}>
				The first rule of Molodost is fully in keeping with the second law of thermodynamics: entropy increases in
				a closed system.
			</p>
			<p className={postStyles.text}>
				Our event organisers, chefs, travel designers, bathhouse masters and trackers adjust the day’s plans as
				they go — taking the weather, the freshness of market produce, new opportunities, and our guests’
				individual needs and moods into account.
			</p>
			<p className={postStyles.text}>
				Trust our experience and your stay at Molodost may turn out to be even richer than you expected. We will
				show you the world as we know and love it.
			</p>
			<h2 id="mistakes" className={postStyles.heading} style={{ marginTop: 48 }}>
				At Molodost, Even Mistakes Are Made with Love
			</h2>
			<p className={postStyles.text}>
				Our team includes people of different ages from neighbouring villages and from many regions of Russia.
				Supporting the local community and talented people from across the country matters to us.
			</p>
			<p className={postStyles.text}>
				Our staff are not robots trained to follow a rigid service script. What matters most to us is genuine
				hospitality, not rehearsed perfection.
			</p>
			<p className={postStyles.text}>
				We are not looking for customers; we are looking for allies and kindred spirits. GUESTS ARE NOT CUSTOMERS —
				AND THEREFORE THEY ARE NOT ALWAYS RIGHT.
			</p>
		</section>
		<PageContainer>
			<section id="lets-live" className={liveStyles.container}>
				<h2 className={liveStyles.heading}>Let’s Live a Little</h2>
				<p className={liveStyles.description}>
					We are lucky to have been born in Russia and to live in an era when we can travel and enjoy the variety
					of our cities, traditions and landscapes.
				</p>
				<p className={liveStyles.description}>
					At Molodost, we bring together not only some of the most beautiful places on earth, but also places
					where people accustomed to high standards of service and comfort can feel at home.
				</p>
				<p className={liveStyles.description}>
					We have created a special way of travelling that combines the restorative power of landscapes with
					delicious, interesting food and thoughtful service.
				</p>
			</section>
		</PageContainer>
	</>
);
