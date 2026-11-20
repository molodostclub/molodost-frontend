import { EnLayout, homeCrumb } from '@/core/en/EnLayout';
import { EnRules } from '@/core/en/EnRules';

export default function EnglishRules() {
	return (
		<EnLayout
			title="The Rules of Life"
			cover="/images/pravila-zhizni/pravila_main.webp"
			crumbs={[homeCrumb, { label: 'The Rules of Life' }]}
		>
			<EnRules />
		</EnLayout>
	);
}
