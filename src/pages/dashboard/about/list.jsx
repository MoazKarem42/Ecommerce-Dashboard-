import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import AboutView from 'src/sections/about/about-view';

// ----------------------------------------------------------------------

export default function AboutListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.about_list_title') || 'Dashboard: About Page'}</title>
      </Helmet>

      <AboutView />
    </>
  );
}
