import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import CategoryCard from './category-card';
import useCategoryGridView from 'src/hooks/categories/use-grid-view';

const CategoriesGridView = ({
  searchValue,
  debouncedSearchValue,
  sort,
  onEdit,
  onViewDetails,
  onViewSubCategories,
  onDelete,
}) => {
  const theme = useTheme();

  const { t, resultsToShow, isLoading, isFetching, categoriesData, handleLoadMore } =
    useCategoryGridView({
      searchValue,
      debouncedSearchValue,
      sort,
    });

  const rawData = categoriesData?.data;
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
              <CategoryCard
                row={row}
                onEdit={onEdit}
                onViewDetails={onViewDetails}
                onViewSubCategories={onViewSubCategories}
                onDelete={onDelete}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <Grid size={12}>
            <NoDataFound title={t('categories.not_found') || 'No categories found'} />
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

CategoriesGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  sort: PropTypes.object,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onViewSubCategories: PropTypes.func,
  onDelete: PropTypes.func,
};

export default CategoriesGridView;
