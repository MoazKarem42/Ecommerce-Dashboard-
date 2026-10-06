import { useEffect, useMemo } from 'react';
import { useGetAllAbout } from 'src/services/about/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useAboutList(props = {}) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'title', label: t('about.table.title') || 'Title', width: 240 },
      { id: 'description', label: t('about.table.description') || 'Description', width: 400 },
      { id: 'createdAt', label: t('about.table.created_at') || 'Created At', width: 180 },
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
    defaultOrderBy: 'title',
    defaultRowsPerPage: 10,
  });

  const denseHeight = dense ? 60 : 72;

  const aboutQuery = useGetAllAbout();

  useEffect(() => {
    const rawData = aboutQuery?.data;
    if (rawData) {
      let items = Array.isArray(rawData?.data)
        ? rawData.data
        : Array.isArray(rawData)
        ? rawData
        : [];

      if (debouncedSearchValue) {
        const query = debouncedSearchValue.toLowerCase();
        items = items.filter(
          (item) =>
            item.title?.toLowerCase().includes(query) ||
            item.description?.toLowerCase().includes(query)
        );
      }

      setTableData(items);
      setPaginationData({
        count: items.length,
        total_pages: Math.ceil(items.length / rowsPerPage) || 1,
      });
    }
  }, [aboutQuery?.data, debouncedSearchValue, rowsPerPage, setPaginationData, setTableData]);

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
    aboutQuery,
  };
}
