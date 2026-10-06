import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import AboutListView from './view/about-list-view';
import AboutGridView from './view/about-grid-view';
import AboutPopups from './about-popup';
import AboutConfirmDialogs from './about-confirm-dialog';
import useAboutView from 'src/hooks/about/use-about-view';
import { useGetAllAbout } from 'src/services/about/queries';

export default function AboutView() {
  const settings = useSettingsContext();
  const {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteAboutHandler,
  } = useAboutView();

  const { data: aboutQueryData } = useGetAllAbout();
  const allItems = Array.isArray(aboutQueryData?.data)
    ? aboutQueryData.data
    : Array.isArray(aboutQueryData)
    ? aboutQueryData
    : [];

  const count = allItems.length;
  const isMaxReached = count >= 3;

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      <Stack
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        spacing={2}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <PageHeader title={t('about.title') || 'About Page Management'} />
          <Chip
            size="small"
            color={isMaxReached ? 'warning' : 'primary'}
            variant="soft"
            label={`${count} / 3 ${t('about.sections_count') || 'Sections'}`}
            sx={{ fontWeight: 600 }}
          />
        </Stack>

        <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
          <ViewToggle view={view} setView={setView} />

          <Button
            variant="outlined"
            color="inherit"
            startIcon={<Iconify icon="solar:pen-new-square-bold" />}
            onClick={() => openModal('batch', allItems)}
          >
            {t('about.batch_replace') || 'Batch Replace All'}
          </Button>

          <Tooltip
            title={
              isMaxReached
                ? t('about.max_reached_tip') || 'Maximum of 3 About documents reached. Edit existing documents or use Batch Replace.'
                : ''
            }
          >
            <span>
              <Button
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
                onClick={() => openModal('create')}
                disabled={isMaxReached}
                sx={{ minWidth: '140px' }}
              >
                {t('about.add_about') || 'Add Document'}
              </Button>
            </span>
          </Tooltip>
        </Stack>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('about.search_placeholder') || 'Search sections by title or description...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <AboutListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          onEdit={(about) => openModal('edit', about)}
          onViewDetails={(about) => openModal('details', about)}
          onDelete={(about) => openConfirm('delete', about)}
        />
      ) : (
        <AboutGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          onEdit={(about) => openModal('edit', about)}
          onViewDetails={(about) => openModal('details', about)}
          onDelete={(about) => openConfirm('delete', about)}
        />
      )}

      {/* Popups (Create / Edit / Batch / Details) */}
      <AboutPopups
        modal={modal}
        closeModal={closeModal}
        allItems={allItems}
      />

      {/* Confirm Dialogs */}
      <AboutConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteAboutHandler}
      />
    </Container>
  );
}
