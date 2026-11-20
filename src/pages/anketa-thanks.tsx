import { AnketaThanks } from '@/core/AnketaThanks';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function AnketaThanksPage() {
  return (
    <>
      <PageMeta title="Спасибо!" />
      <InnerPageHeader />
      <PageCover src="/images/main-cover2.webp" />
      <Breadcrumb
        items={[
          { label: 'Главная', href: '/ru' },
          { label: 'Анкета', href: '/ru/anketa' },
          { label: 'Спасибо!' },
        ]}
      />
      <AnketaThanks />
      <Footer />
    </>
  );
}
