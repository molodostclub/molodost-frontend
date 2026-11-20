import { EnContacts } from '@/core/en/EnContacts';
import { EnLayout, homeCrumb } from '@/core/en/EnLayout';

export default function EnglishContacts() {
	return (
		<EnLayout
			title="Booking and Contacts"
			cover="/images/our-contacts-cover.webp"
			crumbs={[homeCrumb, { label: 'Booking and Contacts' }]}
		>
			<EnContacts />
		</EnLayout>
	);
}
