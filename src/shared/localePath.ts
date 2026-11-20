const EN_PAGES = new Set([
	'/',
	'/nasha-ekosistema',
	'/manjerok',
	'/mars',
	'/baikal',
	'/nash-festival',
	'/o-nas',
	'/pravila-zhizni',
	'/nashi-kontakty',
]);

export function splitAsPath(asPath: string): { pathname: string; search: string; hash: string } {
	const hashIndex = asPath.indexOf('#');
	const beforeHash = hashIndex >= 0 ? asPath.slice(0, hashIndex) : asPath;
	const hash = hashIndex >= 0 ? asPath.slice(hashIndex) : '';
	const queryIndex = beforeHash.indexOf('?');
	const pathname = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
	const search = queryIndex >= 0 ? beforeHash.slice(queryIndex) : '';
	return { pathname, search, hash };
}

export function barePathname(pathname: string): string {
	const path = pathname.split('?')[0].split('#')[0];
	if (path === '/ru' || path === '/en') return '/';
	if (path.startsWith('/ru/')) return path.slice(3);
	if (path.startsWith('/en/')) return path.slice(3);
	return path || '/';
}

export function localeHref(locale: 'ru' | 'en', asPath: string): string {
	const { pathname, search, hash } = splitAsPath(asPath);
	const bare = barePathname(pathname);
	if (locale === 'en' && !EN_PAGES.has(bare)) {
		return '/en';
	}
	const base = bare === '/' ? `/${locale}` : `/${locale}${bare}`;
	return `${base}${search}${locale === 'en' && !EN_PAGES.has(bare) ? '' : hash}`;
}

export function isEnglishPath(pathname: string): boolean {
	const path = pathname.split('?')[0].split('#')[0];
	return path === '/en' || path.startsWith('/en/');
}
