import { FC } from 'react';

import * as styles from './MobileHeaderMenu.css';
import { HEADER_MENU_LIST } from '../HeaderMenuList/HeaderMenuList.constants';
import { HeaderMenuList } from '../HeaderMenuList';

type MenuLink = (typeof HEADER_MENU_LIST)[number];

type Props = {
  items?: readonly MenuLink[];
  linkClassName?: string;
  wrapLinks?: boolean;
};

export const MobileHeaderMenu: FC<Props> = ({ items, linkClassName, wrapLinks }) => {
  return (
    <div className={styles.mobileHeaderMenu}>
      <HeaderMenuList items={items} linkClassName={linkClassName} wrapLinks={wrapLinks} />
    </div>
  );
};
