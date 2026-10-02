import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import ProductsView from 'src/sections/product/products-view';

// ----------------------------------------------------------------------

export default function ProductListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.product_list_title') || 'Dashboard: Product List'}</title>
      </Helmet>

      <ProductsView />
    </>
  );
}
