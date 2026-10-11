import { useMemo, useState, useEffect } from 'react';

import { useTranslate } from 'src/locales';
import { useGetAllCoupons } from 'src/services/coupon/queries';

export default function useCouponList(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue } = props;

  const [page, setPage] = useState(1);
  const rowsPerPage = 10;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('coupons.table.name') || 'Coupon Code', width: 220 },
      { id: 'discount', label: t('coupons.table.discount') || 'Discount', width: 140 },
      { id: 'expire', label: t('coupons.table.expire') || 'Expiry Date', width: 200 },
      { id: 'status', label: t('coupons.table.status') || 'Status', width: 160 },
      { id: 'createdAt', label: t('coupons.table.created_at') || 'Created Date', width: 180 },
      { id: '', width: 88 },
    ],
    [t]
  );

  // Reset to page 1 whenever search query changes
  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue]);

  const couponsQuery = useGetAllCoupons({
    page,
    limit: rowsPerPage,
    search: debouncedSearchValue?.trim() || undefined,
  });

  const tableData = useMemo(() => {
    const rawData = couponsQuery?.data;
    if (Array.isArray(rawData?.data)) {
      return rawData.data;
    }
    if (Array.isArray(rawData)) {
      return rawData;
    }
    return [];
  }, [couponsQuery?.data]);

  const isNextDisabled = tableData.length < rowsPerPage || couponsQuery.isLoading;
  const isPrevDisabled = page <= 1 || couponsQuery.isLoading;

  const handlePrevPage = () => {
    setPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setPage((prev) => prev + 1);
  };

  const denseHeight = 64;

  return {
    t,
    TABLE_HEAD,
    page,
    setPage,
    rowsPerPage,
    tableData,
    denseHeight,
    couponsQuery,
    isNextDisabled,
    isPrevDisabled,
    handlePrevPage,
    handleNextPage,
  };
}
