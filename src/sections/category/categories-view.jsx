import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';

import ViewToggle from 'src/components/view-toggle';
import PageHeader from '@/components/shared/page-header';
import SearchField from '@/components/shared/search-field';
import Iconify from 'src/components/iconify';
import { useSettingsContext } from 'src/components/settings';

import CategoriesListView from './view/categories-list-view';
import CategoriesGridView from './view/categories-grid-view';
import SubCategoriesListView from './view/sub-categories-list-view';
import CategoriesPopups from './categories-popup';
import CategoryConfirmDialogs from './category-confirm-dialog';
import useCategoriesView from 'src/hooks/categories/use-categories-view';

export default function CategoriesView() {
  const settings = useSettingsContext();
  const {
    t,
    currentTab,
    handleChangeTab,
    view,
    setView,
    searchValue,
    setSearchValue,
    debouncedSearchValue,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    modal,
    confirm,
    loading,
    openModal,
    closeModal,
    openConfirm,
    closeConfirm,
    handleViewSubCategories,
    deleteCategoryHandler,
    deleteSubCategoryHandler,
  } = useCategoriesView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title={t('categories.title') || 'Category Management'} />

        <Stack direction="row" spacing={2} alignItems="center">
          {currentTab === 'categories' && <ViewToggle view={view} setView={setView} />}

          {currentTab === 'categories' ? (
            <Button
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
              onClick={() => openModal('create_category')}
            >
              {t('categories.add_category') || 'Add Category'}
            </Button>
          ) : (
            <Button
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
              onClick={() => openModal('create_sub_category')}
            >
              {t('sub_categories.add_sub_category') || 'Add Sub-Category'}
            </Button>
          )}
        </Stack>
      </Stack>

      {/* Tabs navigation */}
      <Tabs
        value={currentTab}
        onChange={handleChangeTab}
        sx={{
          mt: 2,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Tab
          value="categories"
          label={t('categories.tabs.categories') || 'Categories'}
          icon={<Iconify icon="solar:folder-with-files-bold" width={20} />}
          iconPosition="start"
        />
        <Tab
          value="sub_categories"
          label={t('categories.tabs.sub_categories') || 'Sub-Categories'}
          icon={<Iconify icon="solar:folder-subfolder-bold" width={20} />}
          iconPosition="start"
        />
      </Tabs>

      {/* Search Bar */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" my={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={
            currentTab === 'categories'
              ? t('categories.search_placeholder') || 'Search categories by name...'
              : t('sub_categories.search_placeholder') || 'Search sub-categories by name...'
          }
          sx={{ width: { xs: '100%', sm: 350 } }}
        />
      </Stack>

      {/* Views */}
      {currentTab === 'categories' ? (
        view === 'list' ? (
          <CategoriesListView
            searchValue={searchValue}
            debouncedSearchValue={debouncedSearchValue}
            onEdit={(cat) => openModal('edit_category', cat)}
            onViewDetails={(cat) => openModal('details_category', cat)}
            onViewSubCategories={handleViewSubCategories}
            onDelete={(cat) => openConfirm('delete_category', cat)}
          />
        ) : (
          <CategoriesGridView
            searchValue={searchValue}
            debouncedSearchValue={debouncedSearchValue}
            onEdit={(cat) => openModal('edit_category', cat)}
            onViewDetails={(cat) => openModal('details_category', cat)}
            onViewSubCategories={handleViewSubCategories}
            onDelete={(cat) => openConfirm('delete_category', cat)}
          />
        )
      ) : (
        <SubCategoriesListView
          searchValue={searchValue}
          debouncedSearchValue={debouncedSearchValue}
          categoryFilter={selectedCategoryFilter}
          onCategoryFilterChange={setSelectedCategoryFilter}
          onEdit={(subCat) => openModal('edit_sub_category', subCat)}
          onDelete={(subCat) => openConfirm('delete_sub_category', subCat)}
        />
      )}

      {/* Modals */}
      <CategoriesPopups
        modal={modal}
        closeModal={closeModal}
        defaultCategoryId={selectedCategoryFilter}
      />

      {/* Confirm Dialogs */}
      <CategoryConfirmDialogs
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDeleteCategory={deleteCategoryHandler}
        onDeleteSubCategory={deleteSubCategoryHandler}
      />
    </Container>
  );
}
