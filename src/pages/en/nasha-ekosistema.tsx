import { EnEcosystem } from '@/core/en/EnEcosystem';
import { EnLayout, homeCrumb } from '@/core/en/EnLayout';

export default function EnglishEcosystem() {
	return (
		<EnLayout
			title="The Altai Ecosystem"
			cover="/images/ecosystem/ecosystem-new.webp"
			crumbs={[homeCrumb, { label: 'The Altai Ecosystem' }]}
		>
			<EnEcosystem />
		</EnLayout>
	);
}
