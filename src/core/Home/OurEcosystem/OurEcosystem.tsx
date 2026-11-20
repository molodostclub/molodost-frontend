import { InfoCard } from '@uikit';
import * as styles from './OurEcosystem.css';

export const OurEcosystem = () => {
  return (
    <div className={styles.container}>
      <InfoCard
        image="/images/ecosystem/ecosystem-new.webp"
        title="Наша экосистема"
        linkTo="/ru/nasha-ekosistema"
      />
    </div>
  );
};
