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

import ProductTableRow from './product-table-row';
import useProductList from 'src/hooks/products/use-product-list';

export default function ProductsListView(props) {
  const { onEdit, onViewDetails, onDelete } = props;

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
    productsData,
    categoryMap,
    brandMap,
  } = useProductList(props);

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
              {productsData?.isLoading ? (
                [...Array(rowsPerPage)].map((_, index) => (
                  <TableSkeleton key={index} sx={{ height: denseHeight }} />
                ))
              ) : (
                <>
                  {tableData &&
                    tableData.length > 0 &&
                    tableData.map((row) => (
                      <ProductTableRow
                        key={row._id}
                        row={row}
                        categoryMap={categoryMap}
                        brandMap={brandMap}
                        onEdit={onEdit}
                        onViewDetails={onViewDetails}
                        onDelete={onDelete}
                      />
                    ))}
                </>
              )}

              <TableEmptyRows
                height={denseHeight}
                emptyRows={emptyRows(tableData?.length < 1)}
              />

              {tableData?.length === 0 && !productsData?.isLoading && (
                <TableNoData
                  notFound={tableData?.length < 1}
                  title={t('products.not_found') || 'No products found'}
                />
              )}
            </TableBody>
          </Table>
        </Scrollbar>
      </TableContainer>

      {!productsData?.isLoading && tableData?.length > 0 && (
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

ProductsListView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  filters: PropTypes.object,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};
