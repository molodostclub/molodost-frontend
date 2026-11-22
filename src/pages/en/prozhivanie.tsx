import { EnLayout, homeCrumb } from '@/core/en/EnLayout';
import { EnProzhivanie } from '@/core/en/EnProzhivanie';

const TITLE = 'WHERE WE LIVE?';

export default function EnglishProzhivanie() {
	return (
		<EnLayout
			title={TITLE}
			cover="/images/gde-zhivem-cover.webp"
			crumbs={[homeCrumb, { label: TITLE }]}
		>
			<EnProzhivanie />
		</EnLayout>
	);
}
