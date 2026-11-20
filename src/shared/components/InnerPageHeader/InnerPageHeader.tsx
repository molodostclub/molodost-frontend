import { FC, useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import cn from 'classnames';

import { LocaleSwitch } from '@shared/components/LocaleSwitch';
import { MenuOverlay } from './MenuOverlay';
import { HeaderMenuList } from './HeaderMenuList';
import { HEADER_MENU_LIST } from './HeaderMenuList/HeaderMenuList.constants';
import { APP_ROUTES, MenuItem } from './MenuOverlay/MenuOverlay.constants';
import * as styles from './InnerPageHeader.css';
import Link from 'next/link';

const lines = Array.from({ length: 3 }).map((_, i) => (
  <div key={i} className={styles.line} />
));

type Props = {
  isMainPage?: boolean;
  homeHref?: string;
  logoAlt?: string;
  menu?: readonly (typeof HEADER_MENU_LIST)[number][];
  menuLinkClassName?: string;
  wrapMenuLinks?: boolean;
  overlayRoutes?: MenuItem[];
};

export const InnerPageHeader: FC<Props> = ({
  isMainPage = false,
  homeHref = '/ru',
  logoAlt = 'Молодость на Алтае',
  menu,
  menuLinkClassName,
  wrapMenuLinks,
  overlayRoutes = APP_ROUTES,
}) => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (opened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [opened]);

  const handleOpen = () => {
    setOpened(true);
  };

  const handleClose = useCallback(() => {
    setOpened(false);
  }, []);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href={homeHref} className={styles.smallLogoWrapper}>
            <Image
              width={175}
              height={150}
              alt={logoAlt}
              src="/icons/logo-dark.svg"
            />
          </Link>

          <div className={styles.headerLeftWrapper}>
            <Link href={homeHref} className={styles.logoWrapper}>
              <Image
                width={168}
                height={146}
                alt={logoAlt}
                src="/icons/logo-white-clean.svg"
                className={styles.logoIcon}
              />
            </Link>

            <div className={cn(styles.headerMenu, styles.indentTop)} >
              <HeaderMenuList items={menu} linkClassName={menuLinkClassName} wrapLinks={wrapMenuLinks} />
            </div>
          </div>

          <div className={styles.headerActions}>
            <LocaleSwitch />
            <button
              type="button"
              aria-label="Open menu button"
              onClick={handleOpen}
              className={styles.button}
            >
              {lines}
            </button>
          </div>
        </div>
        <MenuOverlay opened={opened} onClose={handleClose} routes={overlayRoutes} homeHref={homeHref} />
      </header>
    </>
  );
};
