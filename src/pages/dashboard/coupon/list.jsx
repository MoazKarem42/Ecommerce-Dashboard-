import { Helmet } from 'react-helmet-async';

import { useTranslate } from 'src/locales';

import CouponsView from 'src/sections/coupon/coupons-view';

export default function CouponListPage() {
  const { t } = useTranslate();

  return (
    <>
      <Helmet>
        <title>{t('pages.coupon_list_title') || 'Dashboard: Coupon List'}</title>
      </Helmet>

      <CouponsView />
    </>
  );
}
