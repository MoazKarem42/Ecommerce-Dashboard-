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

import OrderTableRow from './order-table-row';
import useOrderList from 'src/hooks/orders/use-order-list';

export default function OrdersListView(props) {
  const { onViewDetails, onDeliver, onCancel, onUpdateStatus } = props;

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
    ordersData,
  } = useOrderList(props);

  return (
    <>
      <TableContainer sx={{ position: 'relative', overflow: 'unset' }}>
        <Scrollbar>
          <Table size={dense ? 'small' : 'medium'} sx={{ minWidth: 850 }}>
            <TableHeadCustom
              order={order}
              orderBy={orderBy}
              headLabel={TABLE_HEAD}
              rowCount={tableData.length}
              numSelected={selected.length}
              data={tableData}
            />

            <TableBody>
              {ordersData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData.length > 0 &&
                    tableData.map((row) => (
                      <OrderTableRow
                        key={row._id}
                        row={row}
                        onViewDetails={onViewDetails}
                        onDeliver={onDeliver}
                        onCancel={onCancel}
                        onUpdateStatus={onUpdateStatus}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows
                height={denseHeight}
                emptyRows={emptyRows(tableData?.length < 1)}
              />

              {tableData?.length === 0 && !ordersData?.isLoading && (
                <TableNoData
                  notFound={tableData?.length < 1}
                  title={t('orders.not_found') || 'No orders found'}
                />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {!ordersData?.isLoading && tableData?.length > 0 && (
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

OrdersListView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  filters: PropTypes.object,
  onViewDetails: PropTypes.func,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};
