import { useEffect, useMemo } from 'react';
import { useGetAllSubCategories } from 'src/services/sub-category/queries';
import { useGetAllCategories } from 'src/services/category/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useSubCategoryList(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, categoryFilter, onCategoryFilterChange } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'name', label: t('sub_categories.table.sub_category'), width: 280 },
      { id: 'category', label: t('sub_categories.table.parent_category'), width: 240 },
      { id: 'slug', label: t('sub_categories.table.slug'), width: 200 },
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

  // Categories list for filter dropdown and mapping
  const categoriesQuery = useGetAllCategories({ limit: 100 });
  const categoriesList = useMemo(() => {
    const raw = categoriesQuery?.data;
    if (Array.isArray(raw?.data)) return raw.data;
    if (Array.isArray(raw)) return raw;
    return [];
  }, [categoriesQuery?.data]);

  // Reset page when search or category filter changes
  useEffect(() => {
    setPage(1);
  }, [searchValue, categoryFilter, setPage]);

  const queryPage = debouncedSearchValue ? 1 : page;

  const subCategoriesData = useGetAllSubCategories({
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || undefined,
    category: categoryFilter || undefined,
  });

  useEffect(() => {
    const rawData = subCategoriesData?.data;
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
  }, [subCategoriesData?.data, setPaginationData, setTableData]);

  // Create lookup dictionary for category names
  const categoryMap = useMemo(() => {
    const map = {};
    categoriesList.forEach((cat) => {
      map[cat._id || cat.id] = cat.name;
    });
    return map;
  }, [categoriesList]);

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
    subCategoriesData,
    categoriesList,
    categoryMap,
    categoryFilter,
    onCategoryFilterChange,
  };
}
