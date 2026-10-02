import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import { useSettingsContext } from 'src/components/settings';

import OrdersListView from './view/orders-list-view';
import OrdersGridView from './view/orders-grid-view';
import OrderFilters from './order-filters';
import OrdersPopups from './orders-popup';
import OrderConfirmDialogs from './order-confirm-dialog';
import useOrdersView from 'src/hooks/orders/use-orders-view';

export default function OrdersView() {
  const settings = useSettingsContext();
  const {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    currentTab,
    handleTabChange,
    filters,
    handleFilterChange,
    handleClearFilters,
    hasActiveFilters,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deliverOrderHandler,
    cancelOrderHandler,
  } = useOrdersView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title={t('orders.title') || 'Order Management'} />

        <Stack direction="row" spacing={2} alignItems="center">
          <ViewToggle view={view} setView={setView} />
        </Stack>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {/* Search Bar */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('orders.search_placeholder') || 'Search by customer, email, order ID, or city...'}
          sx={{ width: { xs: '100%', sm: 380 } }}
        />
      </Stack>

      {/* Status Tabs & Dropdown Filters */}
      <OrderFilters
        currentTab={currentTab}
        onTabChange={handleTabChange}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Views */}
      {view === 'list' ? (
        <OrdersListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          filters={filters}
          onViewDetails={(order) => openModal('details', order)}
          onDeliver={(order) => openConfirm('deliver', order)}
          onCancel={(order) => openConfirm('cancel', order)}
        />
      ) : (
        <OrdersGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          filters={filters}
          onViewDetails={(order) => openModal('details', order)}
          onDeliver={(order) => openConfirm('deliver', order)}
          onCancel={(order) => openConfirm('cancel', order)}
        />
      )}

      {/* Popups (Details) */}
      <OrdersPopups
        modal={modal}
        closeModal={closeModal}
        onDeliver={(order) => openConfirm('deliver', order)}
        onCancel={(order) => openConfirm('cancel', order)}
      />

      {/* Confirm Dialogs (Deliver / Cancel) */}
      <OrderConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDeliver={deliverOrderHandler}
        onCancel={cancelOrderHandler}
      />
    </Container>
  );
}
