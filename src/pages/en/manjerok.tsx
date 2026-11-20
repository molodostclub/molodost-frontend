import { EnLayout, homeCrumb } from '@/core/en/EnLayout';
import { EnManjerok } from '@/core/en/EnManjerok';

export default function EnglishManjerok() {
	return (
		<EnLayout
			title="Molodost in Manzherok"
			cover="/images/main-cover2.webp"
			crumbs={[homeCrumb, { label: 'The Altai Ecosystem', href: '/en/nasha-ekosistema' }, { label: 'Molodost in Manzherok' }]}
		>
			<EnManjerok />
		</EnLayout>
	);
}
