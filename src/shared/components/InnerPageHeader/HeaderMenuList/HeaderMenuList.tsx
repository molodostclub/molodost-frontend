import { FC } from 'react';
import cn from 'classnames';

import { HEADER_MENU_LIST } from './HeaderMenuList.constants'
import * as styles from './HeaderMenuList.css';
import Link from 'next/link';

type MenuLink = (typeof HEADER_MENU_LIST)[number];

type Props = {
  items?: readonly MenuLink[];
  linkClassName?: string;
  wrapLinks?: boolean;
};

export const HeaderMenuList: FC<Props> = ({ items = HEADER_MENU_LIST, linkClassName, wrapLinks = false }) => {
  return (
    <ul className={cn(styles.headerMenu, wrapLinks && styles.headerMenuWrap)}>
      {items.map(item => (
        <li key={item.id}>
          <Link
            className={cn(styles.menuLink, wrapLinks && styles.menuLinkWrap, linkClassName)}
            href={item.href}
            prefetch={false}
            target={item.openInNewWindow ? '_blank' : '_self'}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};
