import { useEffect, useState, useMemo } from 'react';

import { useGetAllUsers } from 'src/services/user/queries';

import { useTranslate } from 'src/locales';

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 9,
};

export default function useUsersGridView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters, sort } = props || {};

  const [pagination, setPagination] = useState(DEFAULT_PAGINATION);
  const [resultsToShow, setResultsToShow] = useState([]);
  const [internalFilters, setInternalFilters] = useState(filters);

  useEffect(() => {
    setInternalFilters(filters);
    setPagination({ ...DEFAULT_PAGINATION });
    setResultsToShow([]);
  }, [filters]);

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPagination({ ...DEFAULT_PAGINATION });
    }
  }, [searchValue]);

  useEffect(() => {
    setPagination({ ...DEFAULT_PAGINATION });
    setResultsToShow([]);
  }, [sort?.by, sort?.dir]);

  const cleanedFilters = useMemo(() => {
    if (!internalFilters) return {};

    const filtered = {};

    Object.keys(internalFilters).forEach((key) => {
      const value = internalFilters[key];

      if (value !== '' && value !== null && value !== undefined) {
        filtered[key] = value;
      }
    });

    return filtered;
  }, [internalFilters]);

  const search =
    typeof debouncedSearchValue === 'string' &&
    debouncedSearchValue.trim() !== ''
      ? debouncedSearchValue
      : undefined;

  const queryPage = search ? 1 : pagination.page;

  const {
    isLoading,
    isFetching,
    data: usersData,
  } = useGetAllUsers({
    page: queryPage,
    limit: pagination.limit,
    search,
    ...cleanedFilters,
  });

  useEffect(() => {
    if (!usersData?.data) return;

    const rawData = usersData.data;
    const list = Array.isArray(rawData) ? rawData : rawData.data || [];

    if (search || pagination.page === 1) {
      setResultsToShow(list);
    } else {
      setResultsToShow((prev) => {
        const ids = new Set(prev.map((u) => u._id));
        const newUsers = list.filter((u) => !ids.has(u._id));

        return [...prev, ...newUsers];
      });
    }
  }, [usersData, search, pagination.page]);

  const handleLoadMore = () => {
    const totalPages =
      usersData?.data?.pagination?.totalPages ||
      usersData?.meta?.totalPages ||
      1;

    if (!isLoading && totalPages > pagination.page) {
      setPagination((prev) => ({
        ...prev,
        page: prev.page + 1,
      }));
    }
  };

  return {
    t,
    filters: internalFilters,
    setFilters: setInternalFilters,
    pagination,
    setPagination,
    resultsToShow,
    isLoading,
    isFetching,
    usersData,
    handleLoadMore,
  };
}