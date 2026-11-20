import { HeatLab } from '@core/HeatLab';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function Avtoprokat() {
  return (
    <>
      <PageMeta title="Банный комплекс «Лаборатория тепла»" />
      <InnerPageHeader />
      <PageCover src="/images/baza/blagodat.webp" />
      <Breadcrumb
        items={[
          { label: 'Главная', href: '/ru' },
          { label: 'Экосистема Алтай', href: '/ru/nasha-ekosistema' },
          { label: 'Молодость в Манжероке', href: '/ru/manjerok' },
          { label: 'Банный комплекс' },
        ]}
      />
      <HeatLab />
      <Footer />
    </>
  );
}
