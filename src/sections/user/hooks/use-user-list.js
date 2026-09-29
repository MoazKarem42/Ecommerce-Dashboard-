import { useEffect, useMemo, useState } from 'react';

// services
import { useGetAllUsers } from 'src/services/user/queries';

// components
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useUsersListView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters } = props;
  const [internalFilters, setInternalFilters] = useState(filters);

  useEffect(() => {
    setInternalFilters(filters);
    setPage(1);
  }, [filters]);

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: 'User', width: 220 },
      { id: 'email', label: 'Email', width: 200 },
      { id: 'phone', label: 'Phone', width: 160 },
      { id: 'role', label: 'Role', width: 150 },
      { id: 'status', label: 'Status', width: 130 },
      { id: '', width: 88 },
    ],
    []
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
    defaultOrderBy: 'name',
    defaultRowsPerPage: 10,
  });

  const denseHeight = dense ? 60 : 72;

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue, setPage]);

  const queryPage = debouncedSearchValue ? 1 : page;

  const usersData = useGetAllUsers({
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || undefined,
  });

  useEffect(() => {
    const rawData = usersData?.data;
    if (rawData) {
      if (rawData.pagination) {
        setPaginationData({
          count: rawData.pagination.count || 0,
          total_pages: rawData.pagination.totalPages || 1,
        });
      }

      if (Array.isArray(rawData.data)) {
        setTableData(rawData.data);
      } else if (Array.isArray(rawData)) {
        setTableData(rawData);
      } else {
        setTableData([]);
      }
    }
  }, [usersData?.data, setPaginationData, setTableData]);

  return {
    t,
    filters: internalFilters,
    setFilters: setInternalFilters,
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
    usersData,
  };
}
