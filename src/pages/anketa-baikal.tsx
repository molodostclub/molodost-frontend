import { AnketaPageBaikal } from '@/core/AnketaPage';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function AnketaBaikal() {
  return (
    <>
      <PageMeta title="Анкета Байкал" />
      <InnerPageHeader />
      <PageCover src="/images/anketa/large.webp" />
      <Breadcrumb
        items={[
          { label: 'Главная', href: '/ru' },
          { label: 'Анкета Байкал' },
        ]}
      />
      <AnketaPageBaikal />
      <Footer variant="baikal" />
    </>
  );
}
