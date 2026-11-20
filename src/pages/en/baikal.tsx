import { PageContainer } from '@core/Home';

import { EnBaikal } from '@/core/en/EnBaikal';
import { EnLayout, homeCrumb } from '@/core/en/EnLayout';

export default function EnglishBaikal() {
	return (
		<EnLayout
			title="Molodost on Lake Baikal"
			cover="/images/baikal/main.webp"
			crumbs={[homeCrumb, { label: 'Molodost on Lake Baikal' }]}
		>
			<PageContainer>
				<EnBaikal />
			</PageContainer>
		</EnLayout>
	);
}
