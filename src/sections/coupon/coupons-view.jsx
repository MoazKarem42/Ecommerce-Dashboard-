import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import useCouponsView from 'src/hooks/coupons/use-coupons-view';

import Iconify from 'src/components/iconify';
import PageHeader from 'src/components/shared/page-header';
import { useSettingsContext } from 'src/components/settings';
import SearchField from 'src/components/shared/search-field';

import CouponsPopups from './coupons-popup';
import CouponsListView from './view/coupons-list-view';
import CouponConfirmDialog from './coupon-confirm-dialog';

export default function CouponsView() {
  const settings = useSettingsContext();
  const {
    t,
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
    deleteCouponHandler,
  } = useCouponsView();

  return (
    <Container maxWidth={settings.themeStretch ? false : 'lg'}>
      {/* Top Header */}
      <Stack alignItems="flex-start" direction="row" justifyContent="space-between">
        <PageHeader title={t('coupons.title') || 'Coupon Management'} />

        <Button
          variant="contained"
          startIcon={<Iconify icon="mingcute:add-line" />}
          onClick={() => openModal('create')}
          sx={{ width: '160px' }}
        >
          {t('coupons.add_coupon') || 'Add Coupon'}
        </Button>
      </Stack>

      <Box my={3} sx={{ width: '100%', height: '1px', bgcolor: 'divider' }} />

      {/* Search Input Bar */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <SearchField
          searchValue={searchValue}
          onSearchChange={(e) => setSearchValue(e.target.value)}
          placeholder={t('coupons.search_placeholder') || 'Search coupons by name...'}
          sx={{ width: { xs: '100%', sm: 360 } }}
        />
      </Stack>

      {/* Main Table View */}
      <CouponsListView
        searchValue={searchValue}
        debouncedSearchValue={debouncedSearchValue}
        onEdit={(coupon) => openModal('edit', coupon)}
        onDelete={(coupon) => openConfirm('delete', coupon)}
        onAddCoupon={() => openModal('create')}
      />

      {/* Popups (Create / Edit) */}
      <CouponsPopups
        modal={modal}
        closeModal={closeModal}
      />

      {/* Confirm Dialog (Delete) */}
      <CouponConfirmDialog
        confirm={confirm}
        loading={loading}
        closeConfirm={closeConfirm}
        onDelete={deleteCouponHandler}
      />
    </Container>
  );
}
