import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { uikit } from '@styles';
import { Description, PageHeading } from '@uikit';
import * as styles from '@core/AboutUs/AboutUs.css';

export const EnAbout: FC = () => (
	<div className={styles.content}>
		<div className={styles.navButtons}>
			<Link href="/en/pravila-zhizni" className={styles.navButton} prefetch={false}>
				The Rules of Life
			</Link>
		</div>
		<PageHeading>A Word from Our Creative Director</PageHeading>
		<div className={uikit.descriptionSpacing.short}>
			<Description>
				When I was a child, during the Perestroika years, an adult once asked whether I wanted to go to Disneyland.
				I said I wanted Disneyland to come to us — and to be built somewhere between St Petersburg and Moscow.
			</Description>
			<Description>
				What do I want now, having travelled to 70 countries and fallen in love with Bhutan’s unhurried pace, New
				Zealand’s varied landscapes, the bears of Alaska, the village of José Ignacio in Uruguay, “Joey’s” ribs in
				Kentucky, the spectacle of Skógafoss in Iceland, and the feeling of being at the edge of the world at the
				Cape of Good Hope and in Svalbard?
			</Description>
			<Description>
				The artist Cézanne said he wanted to “astonish Paris with carrots and apples”. I would like to do something
				similar: surprise people in my circle with a simple thought — how lucky we are to have been born in this
				country, and to live in an era when we can travel and enjoy the diversity of our cities, traditions and
				landscapes.
			</Description>
			<Description>
				Molodost is only just beginning. My dream now is to share what we are creating with people who are driven by
				the desire to discover more about themselves, other people and the world around us.
			</Description>
		</div>
		<div className={styles.hudruk}>
			<div className={styles.hudrukImageWrap}>
				<Image
					alt="Alexey Karakhan"
					src="/images/about/hudruk.webp"
					className={styles.hudrukImage}
					width={536}
					height={365}
					sizes="(max-width: 768px) 100vw, 536px"
					unoptimized
				/>
			</div>
			<div className={styles.imageDescription}>
				<p className={styles.imageDescriptionTitle}>Alexey Karakhan</p>
				<p className={styles.imageDescriptionText}>
					CEO of the Molodost Creative Cooperative and Creative Director.
				</p>
			</div>
		</div>
		<div className={styles.comandContainer}>
			<h2 className={styles.comandTitle}>The Molodost Team</h2>
			<p className={styles.comandDescription}>
				Molodost is brought to life by talented people from Kostroma, Bratsk, Novosibirsk, Barnaul, Gorno-Altaysk,
				Khabarovsk, Krasnodar, Rostov, the Chuvash countryside, the Republics of Khakassia and Mari El, St Petersburg
				and Moscow.
				<br />
				We truly love this region and keep discovering more about it as Molodost grows.
			</p>
		</div>
	</div>
);
