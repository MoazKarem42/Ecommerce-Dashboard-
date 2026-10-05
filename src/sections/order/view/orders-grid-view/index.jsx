import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import OrderCard from './order-card';
import useOrderGridView from 'src/hooks/orders/use-grid-view';

const OrdersGridView = ({
  searchValue,
  debouncedSearchValue,
  filters,
  onViewDetails,
  onDeliver,
  onCancel,
  onUpdateStatus,
}) => {
  const theme = useTheme();

  const {
    t,
    resultsToShow,
    isLoading,
    isFetching,
    ordersData,
    handleLoadMore,
  } = useOrderGridView({
    searchValue,
    debouncedSearchValue,
    filters,
  });

  const rawData = ordersData?.data;
  const totalPages = rawData?.pagination?.totalPages || 1;
  const currentPage = rawData?.pagination?.page || 1;

  return (
    <>
      <Grid spacing={2} container>
        {isLoading && !isFetching && (
          <Grid size={12}>
            <LoaderOverlay height="100%" />
          </Grid>
        )}

        {!isLoading &&
          resultsToShow?.length > 0 &&
          resultsToShow.map((row) => (
            <Grid key={row._id} size={{ xs: 12, sm: 6, md: 4 }}>
              <OrderCard
                row={row}
                onViewDetails={onViewDetails}
                onDeliver={onDeliver}
                onCancel={onCancel}
                onUpdateStatus={onUpdateStatus}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <Grid size={12}>
            <NoDataFound title={t('orders.not_found') || 'No orders found'} />
          </Grid>
        )}
      </Grid>

      {totalPages > currentPage && resultsToShow?.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5, mb: 3 }}>
          <Button
            variant="outlined"
            onClick={handleLoadMore}
            sx={{
              gap: 0.5,
              boxShadow: theme.customShadows.primary,
              bgcolor: theme.palette.background.paper,
              borderColor: theme.palette.system?.greyLight || 'divider',
            }}
          >
            {t('common.load_more') || 'Load More'}
            {(isLoading || isFetching) && <Iconify icon="codex:loader" />}
          </Button>
        </Box>
      )}
    </>
  );
};

OrdersGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  filters: PropTypes.object,
  onViewDetails: PropTypes.func,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};

export default OrdersGridView;
