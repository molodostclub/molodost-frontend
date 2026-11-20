import Link from 'next/link';
import { useRouter } from 'next/router';

import { isEnglishPath } from '@shared/localePath';

export default function NotFound() {
	const { asPath } = useRouter();
	const isEn = isEnglishPath(asPath);

	return (
		<main style={{ padding: '4rem 1rem', textAlign: 'center' }}>
			<h1 style={{ fontSize: '3rem', margin: 0 }}>404</h1>
			{isEn ? (
				<Link href="/en" style={{ display: 'inline-block', marginTop: '1rem' }}>
					Home page
				</Link>
			) : (
				<>
					<p style={{ marginTop: '0.5rem' }}>Страница не найдена</p>
					<Link href="/ru" style={{ display: 'inline-block', marginTop: '1rem' }}>
						На главную
					</Link>
				</>
			)}
			<meta name="robots" content="noindex,nofollow" />
		</main>
	);
}
