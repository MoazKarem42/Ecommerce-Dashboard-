import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import CategoriesView from 'src/sections/category/categories-view';

// ----------------------------------------------------------------------

export default function CategoryListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.category_list_title') || 'Dashboard: Category List'}</title>
      </Helmet>

      <CategoriesView />
    </>
  );
}
