import { FC, Fragment, MouseEvent, useEffect, useRef, useState } from 'react';
import cx from 'classnames';
import Link from 'next/link';
import { useRouter } from 'next/router';

import { SmallLogo } from '@uikit';
import { LocaleSwitch } from '@shared/components/LocaleSwitch';
import { barePathname } from '@shared/localePath';
import { useIsFirstRender } from '@shared/hooks';
import { APP_ROUTES, MenuItem } from './MenuOverlay.constants';
import * as styles from './MenuOverlay.css';

type Props = {
	opened: boolean;
	onClose(): void;
	routes?: MenuItem[];
	homeHref?: string;
};

export const MenuOverlay: FC<Props> = ({ opened, onClose, routes = APP_ROUTES, homeHref = '/ru' }) => {
	const isFirstRender = useIsFirstRender();
	const router = useRouter();
	const [openMenu, setOpenMenu] = useState<string | null>(null);
	const timeoutRef = useRef<NodeJS.Timeout | null>(null);

	useEffect(() => {
		return () => {
			// Очистка таймера при размонтировании компонента для предотвращения утечки памяти
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle('menu-overlay-open', opened);

		return () => root.classList.remove('menu-overlay-open');
	}, [opened]);

	const handleClickMenuItem = (event: MouseEvent<HTMLAnchorElement>, item: MenuItem) => {
		if (isCurrentPage(item.href ?? '#')) {
			event.preventDefault();
			onClose();

			const url = new URL(item.href ?? '', window.location.origin);
			const anchor = url.hash.replace('#', '');

			if (anchor) {
				// Очищаем предыдущий таймер, если он существует
				if (timeoutRef.current) {
					clearTimeout(timeoutRef.current);
				}

				window.location.hash = anchor;

				timeoutRef.current = setTimeout(() => {
					history.replaceState(null, '', window.location.pathname + window.location.search);
					timeoutRef.current = null;
				}, 500);
			}
		}
	};

	const currentPath = barePathname(router.asPath);

	const isCurrentPage = (href: string) => barePathname(href) === currentPath;

	const toggleMenu = (id: string) => {
		setOpenMenu((prev) => (prev === id ? null : id)); // Закрывает предыдущее и открывает новое подменю
	};

	const overlay = cx(styles.overlay, {
		[styles.overlayTransition]: !isFirstRender,
		[styles.overlayVisibility.visible]: opened,
		[styles.overlayVisibility.hidden]: !opened,
	});

	return (
		<div className={cx(styles.overlayWrapper, { [styles.opened]: opened })}>
			{/* Полупрозрачный фон */}
			<div className={styles.overlayBackground} onClick={onClose} />

			{/* Меню */}
			<div className={overlay}>
				<div className={styles.content}>
					<div className={styles.header}>
						<Link href={homeHref}>
							<SmallLogo color="white" />
						</Link>
						<LocaleSwitch tone="menu" />
						<button type="button" onClick={onClose} className={styles.cross} />
					</div>

					<nav className={styles.menu}>
						<ul className={styles.menuList}>
							{routes.map((item) => (
								<Fragment key={item.label}>
									<li className={styles.menuItem}>
										{item.subItems ? (
											<>
												{/* Категория с подменю — только toggle, не ссылка */}
												<button
													type="button"
													className={cx(styles.menuLabel, styles.menuButton)}
													onClick={() => toggleMenu(item.label)}
													aria-expanded={openMenu === item.label}
												>
													<span>{item.label}</span>
													{openMenu === item.label ? (
														<svg width="16" height="9" viewBox="0 0 16 9" fill="none" xmlns="http://www.w3.org/2000/svg">
															<g transform="rotate(180, 8, 4.5)">
																<path
																	d="M14.4327 0.946877L14.4326 0.947036L8.00709 6.56343L1.56883 0.946876C1.26793 0.684375 0.791615 0.684375 0.49071 0.946876C0.169763 1.22686 0.169764 1.69746 0.490709 1.97744L7.45527 8.05312C7.60811 8.18646 7.79721 8.25 7.99433 8.25C8.17556 8.25 8.37852 8.18823 8.53339 8.05312L15.4954 1.97966C15.8319 1.70045 15.8326 1.22753 15.5109 0.946876C15.21 0.684375 14.7336 0.684374 14.4327 0.946877Z"
																	fill="white"
																	stroke="white"
																	strokeWidth="0.5"
																/>
															</g>
														</svg>
													) : (
														<svg width="16" height="9" viewBox="0 0 16 9" fill="none" xmlns="http://www.w3.org/2000/svg">
															<path
																d="M14.4327 0.946877L14.4326 0.947036L8.00709 6.56343L1.56883 0.946876C1.26793 0.684375 0.791615 0.684375 0.49071 0.946876C0.169763 1.22686 0.169764 1.69746 0.490709 1.97744L7.45527 8.05312C7.60811 8.18646 7.79721 8.25 7.99433 8.25C8.17556 8.25 8.37852 8.18823 8.53339 8.05312L15.4954 1.97966C15.8319 1.70045 15.8326 1.22753 15.5109 0.946876C15.21 0.684375 14.7336 0.684374 14.4327 0.946877Z"
																fill="white"
																stroke="white"
																strokeWidth="0.5"
															/>
														</svg>
													)}
												</button>
												<div
													className={cx(styles.subMenu, {
														[styles.subMenuOpen]: openMenu === item.label,
													})}
												>
													<ul>
														{item.subItems.map((subItem) => {
															const subHref = subItem.anchorId
																? `${subItem.href ?? '#'}#${subItem.anchorId}`
																: (subItem.href ?? '#');
															return (
																<li key={subItem.label} className={styles.subMenuItem}>
																	<Link
																		href={subHref}
																		onClick={(event) => {
																			handleClickMenuItem(event, { ...subItem, href: subHref });
																			onClose();
																		}}
																		className={styles.subMenuLabel}
																		prefetch={false}
																	>
																		{subItem.label}
																	</Link>
																</li>
															);
														})}
													</ul>
												</div>
											</>
										) : (
											<Link
												href={item.href ?? '#'}
												onClick={(event) => {
													handleClickMenuItem(event, item);
													onClose();
												}}
												className={styles.menuLabel}
												prefetch={false}
											>
												{item.label}
											</Link>
										)}
									</li>
								</Fragment>
							))}
						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};
