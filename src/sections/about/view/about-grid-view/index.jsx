import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid2';

import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import AboutCard from './about-card';
import useAboutGridView from 'src/hooks/about/use-grid-view';

const AboutGridView = ({
  searchValue,
  debouncedSearchValue,
  onEdit,
  onViewDetails,
  onDelete,
}) => {
  const { t, resultsToShow, isLoading, isFetching } = useAboutGridView({
    searchValue,
    debouncedSearchValue,
  });

  return (
    <Grid spacing={2.5} container>
      {isLoading && !isFetching && (
        <Grid size={12}>
          <LoaderOverlay height="240px" />
        </Grid>
      )}

      {!isLoading &&
        resultsToShow?.length > 0 &&
        resultsToShow.map((row) => (
          <Grid key={row._id} size={{ xs: 12, sm: 6, md: 4 }}>
            <AboutCard
              row={row}
              onEdit={onEdit}
              onViewDetails={onViewDetails}
              onDelete={onDelete}
            />
          </Grid>
        ))}

      {resultsToShow?.length === 0 && !isLoading && !isFetching && (
        <Grid size={12}>
          <NoDataFound title={t('about.not_found') || 'No about documents found'} />
        </Grid>
      )}
    </Grid>
  );
};

AboutGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};

export default AboutGridView;
