import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { BaseSpaceItem, OUR_BASE_ITEMS } from './BaseItems.constants';
import * as styles from './BaseItems.css';

type Props = {
  items?: readonly BaseSpaceItem[];
};

export const BaseItems: FC<Props> = ({ items = OUR_BASE_ITEMS }) => {
  return (
    <>
      {items.map((item) => {
        return (
          <div key={item.title} className={styles.item}>
            <div className={styles.itemImageWrapper}>
              <Image fill alt="" src={item.imageSrc} className={styles.itemImage} unoptimized />
            </div>
            <span className={styles.itemTitle}>{item.title}</span>
            <p className={styles.itemDescription}>{item.description}</p>
            {item.href ? (
              <Link href={item.href} className={styles.itemMore} prefetch={false}>
                Подробнее
              </Link>
            ) : null}
          </div>
        );
      })}
    </>
  );
};
