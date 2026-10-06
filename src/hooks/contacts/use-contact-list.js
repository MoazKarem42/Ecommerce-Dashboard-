import { useEffect, useMemo } from 'react';
import { useGetAllContacts } from 'src/services/contact/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useContactList(props = {}) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, statusFilter, readFilter } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'sender', label: t('contacts.table.sender') || 'Sender', width: 220 },
      { id: 'subject', label: t('contacts.table.subject') || 'Subject & Message', width: 340 },
      { id: 'status', label: t('contacts.table.status') || 'Status', width: 140 },
      { id: 'isRead', label: t('contacts.table.read_status') || 'Read Status', width: 130 },
      { id: 'createdAt', label: t('contacts.table.date') || 'Date', width: 160 },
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

  const denseHeight = dense ? 60 : 72;

  useEffect(() => {
    if (searchValue !== null && searchValue !== undefined) {
      setPage(1);
    }
  }, [searchValue, statusFilter, readFilter, setPage]);

  const queryPage = debouncedSearchValue ? 1 : page;

  const isReadParam =
    readFilter === 'unread' ? false : readFilter === 'read' ? true : undefined;

  const contactsData = useGetAllContacts({
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || undefined,
    status: statusFilter && statusFilter !== 'all' ? statusFilter : undefined,
    isRead: isReadParam,
  });

  useEffect(() => {
    const rawData = contactsData?.data;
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
  }, [contactsData?.data, setPaginationData, setTableData]);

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
    contactsData,
  };
}
