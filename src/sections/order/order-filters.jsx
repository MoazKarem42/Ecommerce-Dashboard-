import PropTypes from 'prop-types';
import Stack from '@mui/material/Stack';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';

import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export default function OrderFilters({
  currentTab,
  onTabChange,
  filters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters = false,
}) {
  const { t } = useTranslate();

  return (
    <Box sx={{ mb: 3 }}>
      {/* Quick Status Tabs */}
      <Tabs
        value={currentTab}
        onChange={onTabChange}
        sx={{
          mb: 2.5,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Tab
          value="all"
          label={t('orders.status.all') || 'All Orders'}
          icon={<Iconify icon="solar:bill-list-bold" width={20} />}
          iconPosition="start"
        />
        <Tab
          value="pending"
          label={t('orders.status.pending') || 'Pending Delivery'}
          icon={<Iconify icon="solar:clock-circle-bold" width={20} />}
          iconPosition="start"
        />
        <Tab
          value="delivered"
          label={t('orders.status.delivered') || 'Delivered'}
          icon={<Iconify icon="solar:check-circle-bold" width={20} />}
          iconPosition="start"
        />
        <Tab
          value="cancelled"
          label={t('orders.status.cancelled') || 'Cancelled'}
          icon={<Iconify icon="solar:close-circle-bold" width={20} />}
          iconPosition="start"
        />
      </Tabs>

      {/* Dropdown Filters Toolbar */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        flexWrap="wrap"
      >
        {/* Delivery Status Select */}
        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel>{t('orders.filters.delivery_status') || 'Delivery Status'}</InputLabel>
          <Select
            value={filters.isDelivered}
            label={t('orders.filters.delivery_status') || 'Delivery Status'}
            onChange={(e) => onFilterChange('isDelivered', e.target.value)}
          >
            <MenuItem value="">
              <em>{t('orders.filters.all') || 'All'}</em>
            </MenuItem>
            <MenuItem value="true">{t('orders.filters.only_delivered') || 'Delivered'}</MenuItem>
            <MenuItem value="false">{t('orders.filters.only_not_delivered') || 'Not Delivered'}</MenuItem>
          </Select>
        </FormControl>

        {/* Payment Status Select */}
        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel>{t('orders.filters.payment_status') || 'Payment Status'}</InputLabel>
          <Select
            value={filters.isPaid}
            label={t('orders.filters.payment_status') || 'Payment Status'}
            onChange={(e) => onFilterChange('isPaid', e.target.value)}
          >
            <MenuItem value="">
              <em>{t('orders.filters.all') || 'All'}</em>
            </MenuItem>
            <MenuItem value="true">{t('orders.filters.only_paid') || 'Paid'}</MenuItem>
            <MenuItem value="false">{t('orders.filters.only_unpaid') || 'Unpaid'}</MenuItem>
          </Select>
        </FormControl>

        {/* Cancellation Status Select */}
        <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 180 } }}>
          <InputLabel>{t('orders.filters.cancellation_status') || 'Cancellation Status'}</InputLabel>
          <Select
            value={filters.isCancelled}
            label={t('orders.filters.cancellation_status') || 'Cancellation Status'}
            onChange={(e) => onFilterChange('isCancelled', e.target.value)}
          >
            <MenuItem value="">
              <em>{t('orders.filters.all') || 'All'}</em>
            </MenuItem>
            <MenuItem value="false">{t('orders.filters.only_active') || 'Active (Not Cancelled)'}</MenuItem>
            <MenuItem value="true">{t('orders.filters.only_cancelled') || 'Cancelled'}</MenuItem>
          </Select>
        </FormControl>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <Button
            color="error"
            variant="text"
            size="small"
            startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
            onClick={onClearFilters}
            sx={{ height: 40 }}
          >
            {t('orders.filters.clear_filters') || 'Clear Filters'}
          </Button>
        )}
      </Stack>
    </Box>
  );
}

OrderFilters.propTypes = {
  currentTab: PropTypes.string.isRequired,
  onTabChange: PropTypes.func.isRequired,
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  hasActiveFilters: PropTypes.bool,
};
