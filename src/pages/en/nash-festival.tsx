import { EnFestival } from '@/core/en/EnFestival';
import { EnLayout, homeCrumb } from '@/core/en/EnLayout';

export default function EnglishFestival() {
	return (
		<EnLayout
			title="Our Festival"
			cover="/images/festival/beginning.webp"
			crumbs={[homeCrumb, { label: 'Our Festival' }]}
		>
			<EnFestival />
		</EnLayout>
	);
}
