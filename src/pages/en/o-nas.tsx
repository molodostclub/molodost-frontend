import { EnAbout } from '@/core/en/EnAbout';
import { EnLayout, homeCrumb } from '@/core/en/EnLayout';

export default function EnglishAbout() {
	return (
		<EnLayout title="About Us" cover="/images/o-nas.webp" crumbs={[homeCrumb, { label: 'About Us' }]}>
			<EnAbout />
		</EnLayout>
	);
}
