import { useEffect, useMemo } from 'react';
import { useGetAllAdminOrders } from 'src/services/order/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useOrderList(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: '_id', label: t('orders.table.order_id') || 'Order ID', width: 150 },
      { id: 'user', label: t('orders.table.customer') || 'Customer', width: 220 },
      { id: 'cartItems', label: t('orders.table.items') || 'Items', width: 120 },
      { id: 'totalOrderPrice', label: t('orders.table.total') || 'Total', width: 140 },
      { id: 'isPaid', label: t('orders.table.payment') || 'Payment', width: 130 },
      { id: 'isDelivered', label: t('orders.table.delivery') || 'Delivery', width: 130 },
      { id: 'status', label: t('orders.table.status') || 'Status', width: 130 },
      { id: 'createdAt', label: t('orders.table.date') || 'Date', width: 150 },
      { id: '', width: 88 },
    ],
    [t]
  );

  const {
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
  } = useTable({
    defaultOrderBy: 'createdAt',
    defaultRowsPerPage: 10,
  });

  const denseHeight = dense ? 60 : 76;

  // Reset page when search or any filter changes
  useEffect(() => {
    setPage(1);
  }, [
    searchValue,
    filters?.isDelivered,
    filters?.isPaid,
    filters?.isCancelled,
    setPage,
  ]);

  const ordersData = useGetAllAdminOrders({
    page,
    limit: rowsPerPage,
    isDelivered: filters?.isDelivered || undefined,
    isPaid: filters?.isPaid || undefined,
    isCancelled: filters?.isCancelled || undefined,
  });

  useEffect(() => {
    const rawData = ordersData?.data;
    if (rawData) {
      if (rawData.pagination) {
        setPaginationData({
          count: rawData.pagination.count || 0,
          total_pages: rawData.pagination.totalPages || 1,
        });
      }

      let items = [];
      if (Array.isArray(rawData.data)) {
        items = rawData.data;
      } else if (Array.isArray(rawData)) {
        items = rawData;
      }

      // Optional client-side search refinement (Order ID, Customer name/email, City)
      if (debouncedSearchValue) {
        const query = debouncedSearchValue.toLowerCase();
        items = items.filter((orderItem) => {
          const idMatch = (orderItem._id || '').toLowerCase().includes(query);
          const nameMatch = (orderItem.user?.name || '').toLowerCase().includes(query);
          const emailMatch = (orderItem.user?.email || '').toLowerCase().includes(query);
          const cityMatch = (orderItem.shippingAddress?.city || '').toLowerCase().includes(query);
          return idMatch || nameMatch || emailMatch || cityMatch;
        });
      }

      setTableData(items);
    }
  }, [ordersData?.data, debouncedSearchValue, setPaginationData, setTableData]);

  return {
    t,
    TABLE_HEAD,
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
    denseHeight,
    ordersData,
  };
}
