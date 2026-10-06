import PropTypes from 'prop-types';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import Scrollbar from 'src/components/scrollbar';
import {
  emptyRows,
  TableEmptyRows,
  TableHeadCustom,
  TableNoData,
  TablePaginationCustomV2,
  TableSkeleton,
} from 'src/components/table';

import ContactTableRow from './contact-table-row';
import useContactList from 'src/hooks/contacts/use-contact-list';

export default function ContactsListView(props) {
  const { onReply, onViewDetails, onDelete, onUpdateStatus } = props;

  const {
    t,
    TABLE_HEAD,
    dense,
    order,
    page,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    tableData,
    denseHeight,
    contactsData,
  } = useContactList(props);

  return (
    <>
      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        <Scrollbar>
          <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 800 }}>
            <TableHeadCustom
              order={order}
              orderBy={orderBy}
              headLabel={TABLE_HEAD}
              rowCount={tableData.length}
              numSelected={selected.length}
              data={tableData}
            />

            <TableBody>
              {contactsData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData.length > 0 &&
                    tableData.map((row) => (
                      <ContactTableRow
                        key={row._id}
                        row={row}
                        onReply={onReply}
                        onViewDetails={onViewDetails}
                        onDelete={onDelete}
                        onUpdateStatus={onUpdateStatus}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows height={denseHeight} emptyRows={emptyRows(tableData?.length < 1)} />

              {tableData?.length === 0 && !contactsData?.isLoading && (
                <TableNoData notFound={tableData?.length < 1} title={t('contacts.not_found') || 'No contact messages found'} />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {!contactsData?.isLoading && tableData?.length > 0 && (
        <TablePaginationCustomV2
          count={paginationData?.count || tableData?.length}
          page={+page}
          rowsPerPage={rowsPerPage}
          onPageChange={onChangePage}
          onRowsPerPageChange={onChangeRowsPerPage}
        />
      )}
    </>
  );
}

ContactsListView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  statusFilter: PropTypes.string,
  readFilter: PropTypes.string,
  onReply: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};
