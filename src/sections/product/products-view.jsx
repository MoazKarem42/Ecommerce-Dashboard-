import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import FilterBtn from 'src/components/shared/filter-btn';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import ProductsListView from './view/products-list-view';
import ProductsGridView from './view/products-grid-view';
import ProductsPopups from './products-popup';
import ProductConfirmDialogs from './product-confirm-dialog';
import useProductsView from 'src/hooks/products/use-products-view';

export default function ProductsView() {
  const settings = useSettingsContext();
  const {
    t,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    filters,
    handleFilterChange,
    handleClearFilters,
    hasActiveFilters,
    sort,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    deleteProductHandler,
  } = useProductsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title={t('products.title') || 'Product Management'} />

        <Stack direction="row" spacing={2} alignItems="center">
          <ViewToggle view={view} setView={setView} />
          <Button
            variant="contained"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={() => openModal('create')}
                        sx={{ width: '150px' }}
            
          >
            {t('products.add_product') || 'Add Product'}
          </Button>
        </Stack>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {/* Search Bar & Filter Button */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('products.search_placeholder') || 'Search products by title...'}
          sx={{ width: { xs: '100%', sm: 350 } }}
        />
        <FilterBtn onClick={() => openModal('filter')} />
      </Stack>

      {/* Views */}
      {view === 'list' ? (
        <ProductsListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          filters={filters}
          onEdit={(product) => openModal('edit', product)}
          onViewDetails={(product) => openModal('details', product)}
          onDelete={(product) => openConfirm('delete', product)}
        />
      ) : (
        <ProductsGridView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          filters={filters}
          sort={sort}
          onEdit={(product) => openModal('edit', product)}
          onViewDetails={(product) => openModal('details', product)}
          onDelete={(product) => openConfirm('delete', product)}
        />
      )}

      {/* Popups (Create / Edit / Details / Filter) */}
      <ProductsPopups
        modal={modal}
        closeModal={closeModal}
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Confirm Dialogs */}
      <ProductConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteProductHandler}
      />
    </Container>
  );
}
