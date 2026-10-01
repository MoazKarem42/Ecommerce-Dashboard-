import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import BrandsView from 'src/sections/brand/brands-view';

// ----------------------------------------------------------------------

export default function BrandListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.brand_list_title') || 'Dashboard: Brand List'}</title>
      </Helmet>

      <BrandsView />
    </>
  );
}
