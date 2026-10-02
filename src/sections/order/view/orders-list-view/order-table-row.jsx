import PropTypes from 'prop-types';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import useOrderTableRow from 'src/hooks/orders/use-table-row';
import OrderDropdownActions from '../../order-dropdown-actions';

export default function OrderTableRow({
  row,
  selected,
  onViewDetails,
  onDeliver,
  onCancel,
}) {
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
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
    formatPrice,
    formatDate,
  } = useOrderTableRow({ row });

  return (
    <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
      {/* Order ID */}
      <TableCell
        sx={{ cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: 'monospace',
            color: 'primary.main',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          #{_id ? _id.slice(-6).toUpperCase() : '—'}
        </Typography>
      </TableCell>

      {/* Customer Info */}
      <TableCell>
        <Box>
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 180 }}>
            {user?.name || '—'}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 180, display: 'block' }}>
            {user?.email || '—'}
          </Typography>
        </Box>
      </TableCell>

      {/* Items count */}
      <TableCell>
        <Typography variant="body2">
          {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'}
        </Typography>
      </TableCell>

      {/* Total Price */}
      <TableCell>
        <Typography variant="subtitle2" fontWeight={700}>
          {formatPrice(totalOrderPrice)}
        </Typography>
      </TableCell>

      {/* Payment Status & Type */}
      <TableCell>
        <Stack spacing={0.5} alignItems="flex-start">
          <Chip
            size="small"
            label={isPaid ? 'Paid' : 'Unpaid'}
            color={isPaid ? 'success' : 'default'}
            variant="soft"
          />
          <Typography variant="caption" color="text.secondary">
            {paymentMethodType === 'cash' ? 'Cash' : 'Card'}
          </Typography>
        </Stack>
      </TableCell>

      {/* Delivery Status */}
      <TableCell>
        <Chip
          size="small"
          label={isDelivered ? 'Delivered' : 'Pending'}
          color={isDelivered ? 'success' : 'warning'}
          variant="soft"
        />
      </TableCell>

      {/* Overall Status */}
      <TableCell>
        {isCancelled ? (
          <Chip size="small" label="Cancelled" color="error" variant="filled" />
        ) : isDelivered ? (
          <Chip size="small" label="Completed" color="success" variant="filled" />
        ) : (
          <Chip size="small" label="In Progress" color="info" variant="filled" />
        )}
      </TableCell>

      {/* Created Date */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </TableCell>

      {/* Dropdown Actions */}
      <TableCell align="right">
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
      </TableCell>
    </TableRow>
  );
}

OrderTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onViewDetails: PropTypes.func,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};
