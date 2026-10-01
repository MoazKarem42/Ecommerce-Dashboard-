import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import BrandCard from './brand-card';
import useBrandGridView from 'src/hooks/brands/use-grid-view';

const BrandsGridView = ({
  searchValue,
  debouncedSearchValue,
  sort,
  onEdit,
  onViewDetails,
  onDelete,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, brandsData, handleLoadMore } =
    useBrandGridView({
      searchValue,
      debouncedSearchValue,
      sort,
    });

  const rawData = brandsData?.data;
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
              <BrandCard
                row={row}
                onEdit={onEdit}
                onViewDetails={onViewDetails}
                onDelete={onDelete}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <Grid size={12}>
            <NoDataFound title={t('brands.not_found') || 'No brands found'} />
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

BrandsGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  sort: PropTypes.object,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};

export default BrandsGridView;
