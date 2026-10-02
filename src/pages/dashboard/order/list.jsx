import { Helmet } from 'react-helmet-async';
import { useTranslate } from 'src/locales';
import OrdersView from 'src/sections/order/orders-view';

// ----------------------------------------------------------------------

export default function OrderListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.order_list_title') || 'Dashboard: Order List'}</title>
      </Helmet>

      <OrdersView />
    </>
  );
}
