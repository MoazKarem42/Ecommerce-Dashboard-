import { useEffect, useState } from 'react';
import { useGetAllContacts } from 'src/services/contact/queries';
import { useTranslate } from 'src/locales';

export default function useContactGridView(props = {}) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, statusFilter, readFilter } = props;

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
  });

  const [resultsToShow, setResultsToShow] = useState([]);

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPagination((prev) => ({
        ...prev,
        page: 1,
      }));
      setResultsToShow([]);
    }
  }, [searchValue, statusFilter, readFilter]);

  const isReadParam =
    readFilter === 'unread' ? false : readFilter === 'read' ? true : undefined;

  const contactsData = useGetAllContacts({
    page: pagination.page,
    limit: pagination.limit,
    search: debouncedSearchValue || undefined,
    status: statusFilter && statusFilter !== 'all' ? statusFilter : undefined,
    isRead: isReadParam,
  });

  const isLoading = contactsData?.isLoading;
  const isFetching = contactsData?.isFetching;
  const rawData = contactsData?.data;

  useEffect(() => {
    if (rawData) {
      const items = Array.isArray(rawData.data)
        ? rawData.data
        : Array.isArray(rawData)
        ? rawData
        : [];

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
  }, [rawData, pagination.page]);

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
    contactsData,
    handleLoadMore,
  };
}
