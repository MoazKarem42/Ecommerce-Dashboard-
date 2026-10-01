import { useEffect, useMemo } from 'react';
import { useGetAllCategories } from 'src/services/category/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useCategoryList(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('categories.table.category'), width: 280 },
      { id: 'slug', label: t('categories.table.slug'), width: 240 },
      { id: 'createdAt', label: t('categories.table.created_at'), width: 200 },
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

  const categoriesData = useGetAllCategories({
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || undefined,
  });

  useEffect(() => {
    const rawData = categoriesData?.data;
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
  }, [categoriesData?.data, setPaginationData, setTableData]);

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
    categoriesData,
  };
}
