import { LegalDocuments } from '@/core/LegalDocuments';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function ChtoMyEdim() {
  return (
    <>
      <PageMeta title="Правовые документы" />
      <InnerPageHeader />
      <PageCover src="/images/main-cover2.webp" />
      <Breadcrumb items={[{ label: 'Главная', href: '/ru' }, { label: 'Реквизиты' }]} />
      <LegalDocuments />
      <Footer />
    </>
  );
}
