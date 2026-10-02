import { useEffect, useState } from 'react';
import { useGetAllAdminOrders } from 'src/services/order/queries';
import { useTranslate } from 'src/locales';

export default function useOrderGridView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters } = props;

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
  });

  const [resultsToShow, setResultsToShow] = useState([]);

  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
    setResultsToShow([]);
  }, [
    searchValue,
    filters?.isDelivered,
    filters?.isPaid,
    filters?.isCancelled,
  ]);

  const ordersData = useGetAllAdminOrders({
    page: pagination.page,
    limit: pagination.limit,
    isDelivered: filters?.isDelivered || undefined,
    isPaid: filters?.isPaid || undefined,
    isCancelled: filters?.isCancelled || undefined,
  });

  const isLoading = ordersData?.isLoading;
  const isFetching = ordersData?.isFetching;
  const rawData = ordersData?.data;

  useEffect(() => {
    if (rawData) {
      let items = Array.isArray(rawData.data)
        ? rawData.data
        : Array.isArray(rawData)
        ? rawData
        : [];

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

      if (pagination.page === 1) {
        setResultsToShow(items);
      } else {
        setResultsToShow((prev) => {
          const existingIds = new Set(prev.map((i) => i._id));
          const newItems = items.filter((i) => !existingIds.has(i._id));
          return [...prev, ...newItems];
        });
      }
    }
  }, [rawData, pagination.page, debouncedSearchValue]);

  const totalPages = rawData?.pagination?.totalPages || 1;

  const handleLoadMore = () => {
    if (!isLoading && totalPages > pagination.page) {
      setPagination((prev) => ({
        ...prev,
        page: prev.page + 1,
      }));
    }
  };

  return {
    t,
    pagination,
    setPagination,
    resultsToShow,
    isLoading,
    isFetching,
    ordersData,
    handleLoadMore,
  };
}
