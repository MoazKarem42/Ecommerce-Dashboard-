import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import BrandsListView from './view/brands-list-view';
import BrandsGridView from './view/brands-grid-view';
import BrandsPopups from './brands-popup';
import BrandsConfirmDialogs from './brand-confirm-dialog';
import useBrandsView from 'src/hooks/brands/use-brands-view';

export default function BrandsView() {
  const settings = useSettingsContext();
  const {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    sort,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteBrandHandler,
  } = useBrandsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title={t('brands.title') || 'Brand Management'} />

        <Stack direction="row" spacing={2} alignItems="center">
          <ViewToggle view={view} setView={setView} />
          <Button
            variant="contained"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={() => openModal('create')}
            sx={{ width: '150px' }}
          >
            {t('brands.add_brand') || 'Add Brand'}
          </Button>
        </Stack>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('brands.search_placeholder') || 'Search brands by name...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <BrandsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          onEdit={(brand) => openModal('edit', brand)}
          onViewDetails={(brand) => openModal('details', brand)}
          onDelete={(brand) => openConfirm('delete', brand)}
        />
      ) : (
        <BrandsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          sort={sort}
          onEdit={(brand) => openModal('edit', brand)}
          onViewDetails={(brand) => openModal('details', brand)}
          onDelete={(brand) => openConfirm('delete', brand)}
        />
      )}

      {/* Popups (Create / Edit / Details) */}
      <BrandsPopups
        modal={modal}
        closeModal={closeModal}
      />

      {/* Confirm Dialogs */}
      <BrandsConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteBrandHandler}
      />
    </Container>
  );
}
