import { EnHome } from '@/core/en/EnHome';
import { EnLayout } from '@/core/en/EnLayout';

export default function EnglishHome() {
	return (
		<EnLayout title="Home page" cover="/images/main-cover2.webp" crumbs={[{ label: 'Home page' }]} priorityCover>
			<EnHome />
		</EnLayout>
	);
}
