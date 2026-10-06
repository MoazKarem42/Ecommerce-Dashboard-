import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import SettingsView from 'src/sections/settings/settings-view';

// ----------------------------------------------------------------------

export default function SettingsPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.settings_title') || 'Dashboard: Store Settings'}</title>
      </Helmet>

      <SettingsView />
    </>
  );
}
