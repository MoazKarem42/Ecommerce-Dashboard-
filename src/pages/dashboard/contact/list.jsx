import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import ContactsView from 'src/sections/contact/contacts-view';

// ----------------------------------------------------------------------

export default function ContactListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.contact_list_title') || 'Dashboard: Contact Messages'}</title>
      </Helmet>

      <ContactsView />
    </>
  );
}
