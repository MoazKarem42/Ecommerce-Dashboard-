import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';

import useCouponList from 'src/hooks/coupons/use-coupon-list';

import Iconify from 'src/components/iconify';
import Scrollbar from 'src/components/scrollbar';
import EmptyContent from 'src/components/empty-content';
import {
  emptyRows,
  TableNoData,
  TableSkeleton,
  TableEmptyRows,
  TableHeadCustom,
} from 'src/components/table';

import CouponTableRow from './coupon-table-row';
import CouponTablePagination from './coupon-table-pagination';

export default function CouponsListView(props) {
  const { onEdit, onDelete, onAddCoupon, debouncedSearchValue } = props;

  const {
    t,
    TABLE_HEAD,
    page,
    rowsPerPage,
    tableData,
    denseHeight,
    couponsQuery,
    isNextDisabled,
    isPrevDisabled,
    handlePrevPage,
    handleNextPage,
  } = useCouponList(props);

  const isInitialEmpty =
    !couponsQuery.isLoading &&
    !couponsQuery.isError &&
    tableData.length === 0 &&
    !debouncedSearchValue &&
    page === 1;

  return (
    <>
      {couponsQuery.isError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {couponsQuery.error?.message ||
            t('common.error_occurred') ||
            'Failed to load coupons. Please try again.'}
        </Alert>
      )}

      {isInitialEmpty ? (
        <Box sx={{ py: 6, bgcolor: 'background.paper', borderRadius: 2 }}>
          <EmptyContent
            title={t('coupons.empty.title') || 'No coupons yet'}
            description={
              t('coupons.empty.description') ||
              'Create promotional coupons to offer discounts to your customers.'
            }
            action={
              <Button
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
                onClick={onAddCoupon}
                sx={{ mt: 3 }}
              >
                {t('coupons.empty.cta') || 'Create your first coupon'}
              </Button>
            }
          />
        </Box>
      ) : (
        <TableContainer
          sx={{
            position: 'relative',
            overflow: 'unset',
            bgcolor: 'background.paper',
            borderRadius: 2,
          }}
        >
          <Scrollbar>
            <Table size="medium" sx={{ minWidth: 720 }}>
              <TableHeadCustom
                headLabel={TABLE_HEAD}
                rowCount={tableData.length}
              />

              <TableBody>
                {couponsQuery.isLoading ? (
                  [...Array(rowsPerPage)].map((_, index) => (
                    <TableSkeleton key={index} sx={{ height: denseHeight }} />
                  ))
                ) : (
                  <>
                    {tableData.map((row) => (
                      <CouponTableRow
                        key={row._id}
                        row={row}
                        onEdit={onEdit}
                        onDelete={onDelete}
                      />
                    ))}
                  </>
                )}

                <TableEmptyRows
                  height={denseHeight}
                  emptyRows={emptyRows(tableData.length < 1)}
                />

                {tableData.length === 0 && !couponsQuery.isLoading && (
                  <TableNoData
                    notFound={tableData.length < 1}
                    title={t('coupons.not_found') || 'No coupons found matching your search'}
                  />
                )}
              </TableBody>
            </Table>
          </Scrollbar>

          {/* Previous / Next pagination controls */}
          {!couponsQuery.isLoading && (tableData.length > 0 || page > 1) && (
            <CouponTablePagination
              page={page}
              isPrevDisabled={isPrevDisabled}
              isNextDisabled={isNextDisabled}
              onPrevPage={handlePrevPage}
              onNextPage={handleNextPage}
            />
          )}
        </TableContainer>
      )}
    </>
  );
}

CouponsListView.propTypes = {
  debouncedSearchValue: PropTypes.string,
  onAddCoupon: PropTypes.func,
  onDelete: PropTypes.func,
  onEdit: PropTypes.func,
};
