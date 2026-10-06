import PropTypes from 'prop-types';
import Grid from '@mui/material/Grid2';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material';

import Iconify from '@/components/iconify';
import NoDataFound from '@/components/shared/no-data-found';
import LoaderOverlay from '@/components/shared/LoaderOverlay';
import ContactCard from './contact-card';
import useContactGridView from 'src/hooks/contacts/use-grid-view';

const ContactsGridView = ({
  searchValue,
  debouncedSearchValue,
  statusFilter,
  readFilter,
  onReply,
  onViewDetails,
  onDelete,
  onUpdateStatus,
}) => {
  const theme = useTheme();

  const {
    t,
    resultsToShow,
    isLoading,
    isFetching,
    contactsData,
    handleLoadMore,
  } = useContactGridView({
    searchValue,
    debouncedSearchValue,
    statusFilter,
    readFilter,
  });

  const rawData = contactsData?.data;
  const totalPages = rawData?.pagination?.totalPages || 1;
  const currentPage = rawData?.pagination?.page || 1;

  return (
    <>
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
              <ContactCard
                row={row}
                onReply={onReply}
                onViewDetails={onViewDetails}
                onDelete={onDelete}
                onUpdateStatus={onUpdateStatus}
              />
            </Grid>
          ))}

        {resultsToShow?.length === 0 && !isLoading && !isFetching && (
          <Grid size={12}>
            <NoDataFound title={t('contacts.not_found') || 'No contact messages found'} />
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

ContactsGridView.propTypes = {
  searchValue: PropTypes.string,
  debouncedSearchValue: PropTypes.string,
  statusFilter: PropTypes.string,
  readFilter: PropTypes.string,
  onReply: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
  onUpdateStatus: PropTypes.func,
};

export default ContactsGridView;
