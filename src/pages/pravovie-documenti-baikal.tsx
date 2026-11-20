import { LegalDocumentsBaikal } from '@/core/LegalDocuments';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function PravovieDocumentiBaikal() {
  return (
    <>
      <PageMeta title="Реквизиты — Молодость на Байкале" />
      <InnerPageHeader />
      <PageCover src="/images/baikal/requisits.webp" />
      <Breadcrumb
        items={[
          { label: 'Главная', href: '/ru' },
          { label: 'Молодость на Байкале', href: '/ru/baikal' },
          { label: 'Реквизиты' },
        ]}
      />
      <LegalDocumentsBaikal />
      <Footer variant="baikal" />
    </>
  );
}
