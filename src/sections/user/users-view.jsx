import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';

import UsersGridView from './view/users-grid-view';
import UsersListView from './view/users-list-view';
import UsersPopups from './users-popup';
import UsersConfirmDialogs from './user-confirm-dialog';
import { useUsersView } from './hooks/use-users-view';
import { Button } from '@mui/material';

// ----------------------------------------------------------------------

export default function UsersView() {
  const settings = useSettingsContext();
  const {
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    filters,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    updateFilters,
    handleClearFilters,
    deactivateUserHandler,
    deleteUserHandler,
    reactivateUserHandler,
  } = useUsersView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title="User Management" />

        <Stack direction="row" spacing={2} alignItems="center">
          <ViewToggle view={view} setView={setView} />
          {/* <Button variant="contained" onClick={() => openModal('create')} sx={{ width: '100px' }}>
            Add User
          </Button> */}
        </Stack>
      </Stack>
      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search users by name..."
          sx={{ width: { xs: '100%', sm: 350 } }}
        />
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <UsersListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(user) => openModal('edit', user)}
          onViewDetails={(user) => openModal('details', user)}
          onDelete={(user) => openConfirm('delete', user)}
        />
      ) : (
        <UsersGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          filters={filters}
          onEdit={(user) => openModal('edit', user)}
          onViewDetails={(user) => openModal('details', user)}
          onDelete={(user) => openConfirm('delete', user)}
        />
      )}

      {/* Modals */}
      <UsersPopups
        modal={modal}
        closeModal={closeModal}
        onFiltersChange={updateFilters}
        handleClearFilters={handleClearFilters}
      />

      {/* Confirm Dialogs */}
      <UsersConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteUserHandler}
        onDeactivate={deactivateUserHandler}
        onReactivate={reactivateUserHandler}
      />
    </Container>
  );
}
