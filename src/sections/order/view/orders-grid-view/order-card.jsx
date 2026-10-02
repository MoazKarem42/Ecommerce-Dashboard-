import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import OrderDropdownActions from '../../order-dropdown-actions';
import useOrderCard from 'src/hooks/orders/use-order-card';

const OrderCard = ({
  row,
  onViewDetails,
  onDeliver,
  onCancel,
}) => {
  const {
    _id,
    user,
    totalItemsCount,
    totalOrderPrice,
    paymentMethodType,
    isPaid,
    isDelivered,
    isCancelled,
    createdAt,
    shippingAddress,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    formatPrice,
    formatDate,
  } = useOrderCard({ row });

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2.5}>
      {/* Top Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography
          onClick={() => onViewDetails?.(row)}
          variant="subtitle1"
          sx={{
            fontFamily: 'monospace',
            color: 'primary.main',
            cursor: 'pointer',
            fontWeight: 700,
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          #{_id ? _id.slice(-6).toUpperCase() : '—'}
        </Typography>

        <OrderDropdownActions
          row={row}
          onViewDetails={onViewDetails}
          onDeliver={onDeliver}
          onCancel={onCancel}
          anchorEl={anchorEl}
          mousePos={mousePos}
          handleIconClick={handleIconClick}
          handleClose={handleClose}
        />
      </Stack>

      {/* Customer Info */}
      <Box sx={{ mt: 1.5, cursor: 'pointer' }} onClick={() => onViewDetails?.(row)}>
        <Typography variant="subtitle2" noWrap>
          {user?.name || '—'}
        </Typography>
        <Typography variant="caption" color="text.secondary" noWrap display="block">
          {user?.email || '—'}
        </Typography>
      </Box>

      {/* Price & Items */}
      <Stack direction="row" justifyContent="space-between" alignItems="baseline" mt={2}>
        <Typography variant="h6" fontWeight={700}>
          {formatPrice(totalOrderPrice)}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
        </Typography>
      </Stack>

      {/* Status Chips */}
      <Stack direction="row" spacing={0.75} mt={1.5} flexWrap="wrap">
        {isCancelled ? (
          <Chip size="small" label="Cancelled" color="error" variant="filled" />
        ) : isDelivered ? (
          <Chip size="small" label="Delivered" color="success" variant="filled" />
        ) : (
          <Chip size="small" label="Pending" color="warning" variant="filled" />
        )}

        <Chip
          size="small"
          label={isPaid ? 'Paid' : 'Unpaid'}
          color={isPaid ? 'success' : 'default'}
          variant="outlined"
        />

        <Chip
          size="small"
          label={paymentMethodType === 'cash' ? 'Cash' : 'Card'}
          variant="outlined"
        />
      </Stack>

      <Divider sx={{ my: 1.5 }} />

      {/* Bottom Footer: Date & City */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}
      >
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Iconify icon="circum:calendar-date" width={16} />
          <Typography variant="caption" color="text.secondary">
            {formatDate(createdAt)}
          </Typography>
        </Stack>

        {shippingAddress?.city && (
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Iconify icon="solar:map-point-outline" width={14} />
            <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 100 }}>
              {shippingAddress.city}
            </Typography>
          </Stack>
        )}
      </Stack>
    </Box>
  );
};

OrderCard.propTypes = {
  row: PropTypes.object.isRequired,
  onViewDetails: PropTypes.func,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};

export default OrderCard;
