import { FC } from 'react';
import cn from 'classnames';

import { ListIco } from '@core/PravilaZhizni/PravilaZhizni';
import * as styles from '@core/PravilaZhizni/PravilaZhizni.css';

export const EnRules: FC = () => (
	<main className={styles.content}>
		<h1 className={styles.pageTitle}>The Rules of Life</h1>
		<div className={styles.block1TitleRow}>
			<ListIco />
			<p className={styles.block1Title}>
				WE ARE A CULTURAL TRAVEL LODGE CLASSIFIED AS “NO STARS”. OUR STARS ARE OUR GUESTS AND OUR TEAM.
			</p>
		</div>
		<div className={styles.block1Intro}>
			<p className={styles.block1IntroPFirst}>
				We are an open club “for our kind of people”. Please take a moment to read our rules so you know what to
				expect from us, what not to expect, and what we expect from you.
			</p>
			<p className={styles.block1IntroP}>
				We spent three years writing, rewriting, refining and discussing these rules together. Before paying a
				deposit, please at least skim through them — it will take five to seven minutes. We want every surprise at
				Molodost to be a pleasant one. And the most interesting part, of course, is almost at the very end.
			</p>
		</div>
		<div className={styles.block2}>
			<h2 className={styles.block2Title}>Rule No. 1: Plan for tomorrow – you will find out tomorrow</h2>
			<div className={styles.block2Body}>
				<p className={styles.block2ParagraphFirst}>
					This principle is entirely consistent with the second law of thermodynamics: entropy increases in a
					closed system. Our event organisers, chefs, travel designers, bathhouse masters and trackers adjust the
					day’s plans every day, taking into account the weather, the freshness of market produce, newly discovered
					opportunities, and our guests’ individual needs and moods.
				</p>
				<p className={styles.block2Paragraph}>
					Trust our experience and you will get more out of your trip to Molodost than you expected. We will show
					you the Altai we know and love.
				</p>
			</div>
			<div className={styles.block2BottomLine} />
		</div>
		<div className={styles.block3}>
			<div className={styles.block3HeaderRow}>
				<ListIco />
				<div className={styles.block3Body}>
					<p>
						For us, “just enough” is more than a slogan. We try to make use of what is already available on our
						construction sites: renovating existing buildings, buying wind-felled timber and collecting driftwood
						along local rivers. In this way, we have already saved 3,000 trees from being cut down.
					</p>
					<p className={cn(styles.block3Paragraph)}>
						We try to save your money, our own effort and Altai’s natural resources. That is why many things are
						provided on request or on a self-service basis, rather than as compulsory services paid for in advance.
					</p>
				</div>
			</div>
			<div className={styles.block3BottomLine} />
		</div>
	</main>
);
