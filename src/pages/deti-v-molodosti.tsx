import { ChildrenInYouth } from '@core/ChildrenInYouth';
import { Breadcrumb, Footer, InnerPageHeader, PageCover, PageMeta } from '@shared/components';

export default function DetiVMolodosti() {
  return (
    <>
      <PageMeta title="Дети в молодости" />
      <InnerPageHeader />
      <PageCover src="/images/deti-v-molodosti-cover.webp" />
      <Breadcrumb items={[{ label: 'Главная', href: '/ru' }, { label: 'Дети в Молодости' }]} />
      <ChildrenInYouth />
      <Footer />
    </>
  );
}
