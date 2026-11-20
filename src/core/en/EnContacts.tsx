import { FC } from 'react';
import Image from 'next/image';

import { descriptionSpacing } from '@styles/uikit.css';
import { Description, SectionHeading } from '@uikit';
import * as styles from '@core/OurContacts/OurContacts.css';

import { EN_EMAIL, EN_MAX_CONTACTS, EN_PHONE_DISPLAY, EN_PHONE_TEL, EN_TELEGRAM, EN_ADDRESS } from './routes';

export const EnContacts: FC = () => (
	<div className={styles.content}>
		<SectionHeading>Booking and Contacts</SectionHeading>
		<div className={descriptionSpacing.short}>
			<Description>
				<b>How to Book</b>
				<br />
				<br />
				To become part of the club and choose the location that appeals to you — from Altai to Lake Baikal — please
				contact us via Telegram or MAX at {EN_PHONE_DISPLAY}. Let us know your arrival date and the number of guests.
			</Description>
			<Description>
				We prefer to speak to people directly. We can arrange a call at a time that suits you and tell you more about
				Molodost, Altai and Lake Baikal. If you would rather start with a form, we will send you the relevant
				questionnaire.
			</Description>
		</div>
		<div className={styles.buttonsRow}>
			<a href={EN_TELEGRAM} target="_blank" rel="noopener noreferrer" className={styles.contactButton}>
				<span className={styles.iconCircle}>
					<Image src="/icons/Telegram.png" alt="" width={36} height={26} className={styles.iconImage} />
				</span>
				Telegram
			</a>
			<a href={EN_MAX_CONTACTS} target="_blank" rel="noopener noreferrer" className={styles.contactButton}>
				<span className={styles.iconCircle}>
					<Image src="/icons/Max.png" alt="" width={24} height={24} />
				</span>
				MAX
			</a>
			<a href={`tel:${EN_PHONE_TEL}`} className={styles.phoneButton}>
				<span className={styles.iconCircle}>
					<Image src="/icons/phone-brand.svg" alt="" width={36} height={26} className={styles.iconImage} />
				</span>
				{EN_PHONE_DISPLAY}
			</a>
		</div>
		<div className={descriptionSpacing.short}>
			<Description>
				<b>Contact Details</b>
				<br />
				<br />
				Email: {EN_EMAIL}
				<br />
				Phone: {EN_PHONE_DISPLAY}
				<br />
				Address: {EN_ADDRESS}
			</Description>
		</div>
	</div>
);
