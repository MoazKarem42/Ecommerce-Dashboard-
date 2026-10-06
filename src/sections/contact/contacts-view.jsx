import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';
import { mainTabsStyle } from 'src/shared';

import ContactsListView from './view/contacts-list-view';
import ContactsGridView from './view/contacts-grid-view';
import ContactPopups from './contact-popup';
import ContactConfirmDialogs from './contact-confirm-dialog';
import useContactsView from 'src/hooks/contacts/use-contacts-view';

export default function ContactsView() {
  const settings = useSettingsContext();
  const {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    statusFilter,
    setStatusFilter,
    readFilter,
    setReadFilter,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteContactHandler,
    updateStatusHandler,
  } = useContactsView();

  const STATUS_TABS = [
    { value: 'all', label: t('contacts.tabs.all') || 'All Messages' },
    { value: 'pending', label: t('contacts.tabs.pending') || 'Pending' },
    { value: 'in-progress', label: t('contacts.tabs.in_progress') || 'In Progress' },
    { value: 'resolved', label: t('contacts.tabs.resolved') || 'Resolved' },
  ];

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        spacing={2}
      >
        <PageHeader title={t('contacts.title') || 'Contact Messages'} />

        <Stack direction="row" spacing={1.5} alignItems="center">
          <ViewToggle view={view} setView={setView} />
          <Button
            variant="contained"
            startIcon={<Iconify icon="solar:letter-bold" />}
            onClick={() => openModal('create')}
            sx={{ minWidth: '150px' }}
          >
            {t('contacts.new_message') || 'New Message'}
          </Button>
        </Stack>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {/* Filter Tabs & Controls */}
      <Stack spacing={2.5} mb={3}>
        <Tabs
          value={statusFilter}
          onChange={(e, val) => setStatusFilter(val)}
          sx={mainTabsStyle}
        >
          {STATUS_TABS.map((tab) => (
            <Tab key={tab.value} value={tab.value} label={tab.label} />
          ))}
        </Tabs>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'stretch', sm: 'center' }}
          spacing={2}
        >
          <SearchField
            searchValue={searchValue}
            onSearchChange={(e) => setSearchValue(e.target.value)}
            placeholder={
              t('contacts.search_placeholder') ||
              'Search by sender, email, subject, or message...'
            }
            sx={{ width: { xs: '100%', sm: 380 } }}
          />

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel id="read-filter-label">{t('contacts.read_status') || 'Read Status'}</InputLabel>
            <Select
              labelId="read-filter-label"
              value={readFilter}
              label={t('contacts.read_status') || 'Read Status'}
              onChange={(e) => setReadFilter(e.target.value)}
            >
              <MenuItem value="all">{t('contacts.all_read') || 'All Messages'}</MenuItem>
              <MenuItem value="unread">{t('contacts.unread_only') || 'Unread Only'}</MenuItem>
              <MenuItem value="read">{t('contacts.read_only') || 'Read Only'}</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <ContactsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          statusFilter={statusFilter}
          readFilter={readFilter}
          onReply={(contact) => openModal('reply', contact)}
          onViewDetails={(contact) => openModal('details', contact)}
          onDelete={(contact) => openConfirm('delete', contact)}
          onUpdateStatus={updateStatusHandler}
        />
      ) : (
        <ContactsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          statusFilter={statusFilter}
          readFilter={readFilter}
          onReply={(contact) => openModal('reply', contact)}
          onViewDetails={(contact) => openModal('details', contact)}
          onDelete={(contact) => openConfirm('delete', contact)}
          onUpdateStatus={updateStatusHandler}
        />
      )}

      {/* Popups (Create / Reply / Details) */}
      <ContactPopups
        modal={modal}
        closeModal={closeModal}
        onReply={(contact) => openModal('reply', contact)}
      />

      {/* Confirm Dialogs */}
      <ContactConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteContactHandler}
      />
    </Container>
  );
}
