import { PageContainer } from '@core/Home';

import { EnLayout, homeCrumb } from '@/core/en/EnLayout';
import { EnMars } from '@/core/en/EnMars';

export default function EnglishMars() {
	return (
		<EnLayout title="The Shelter on Mars" cover="/images/mars/main.webp" crumbs={[homeCrumb, { label: 'The Shelter on Mars' }]}>
			<PageContainer>
				<EnMars />
			</PageContainer>
		</EnLayout>
	);
}
