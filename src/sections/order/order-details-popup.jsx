import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import useOrderDetails from 'src/hooks/orders/use-order-details';

export default function OrderDetailsPopup({
  handleClose,
  open,
  data = {},
  onDeliver,
  onCancel,
}) {
  const {
    t,
    isLoading,
    _id,
    user,
    cartItems,
    shippingAddress,
    taxPrice,
    shippingPrice,
    totalOrderPrice,
    subtotal,
    paymentMethodType,
    isPaid,
    paidAt,
    isDelivered,
    deliveredAt,
    isCancelled,
    cancelledAt,
    createdAt,
    canDeliver,
    canCancel,
    formatPrice,
    formatDate,
  } = useOrderDetails({ open, data });

  return (
    <PopupModal
      width="md"
      title={`${t('orders.order_details') || 'Order Details'} #${_id ? _id.slice(-6).toUpperCase() : ''}`}
      handleClose={handleClose}
      open={open}
    >
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Stack spacing={3} sx={{ pt: 1 }}>
          {/* Header Status Bar */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1.5}
            sx={{
              p: 2,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
            }}
          >
            <Box>
              <Typography variant="caption" color="text.secondary" display="block">
                {t('orders.table.order_id') || 'Order ID'}
              </Typography>
              <Typography variant="subtitle2" sx={{ fontFamily: 'monospace' }}>
                {_id || '—'}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1} flexWrap="wrap">
              {/* Cancellation status */}
              {isCancelled ? (
                <Chip
                  size="small"
                  label={t('orders.status.cancelled') || 'Cancelled'}
                  color="error"
                  variant="filled"
                />
              ) : isDelivered ? (
                <Chip
                  size="small"
                  label={t('orders.status.delivered') || 'Delivered'}
                  color="success"
                  variant="filled"
                />
              ) : (
                <Chip
                  size="small"
                  label={t('orders.status.pending') || 'Pending'}
                  color="warning"
                  variant="filled"
                />
              )}

              {/* Payment status */}
              <Chip
                size="small"
                label={isPaid ? t('orders.status.paid') || 'Paid' : t('orders.status.unpaid') || 'Unpaid'}
                color={isPaid ? 'success' : 'default'}
                variant="outlined"
              />

              {/* Payment method */}
              <Chip
                size="small"
                label={
                  paymentMethodType === 'cash'
                    ? t('orders.details.cash_on_delivery') || 'Cash on Delivery'
                    : t('orders.details.card_payment') || 'Card'
                }
                variant="outlined"
              />
            </Stack>
          </Stack>

          {/* Customer & Shipping Information Grid */}
          <Grid container spacing={2}>
            {/* Customer Information */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: 1.5 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                    <Iconify icon="solar:user-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2">
                      {t('orders.details.customer_info') || 'Customer Information'}
                    </Typography>
                  </Stack>

                  <Typography variant="body2" fontWeight={600}>
                    {user?.name || '—'}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {user?.email || '—'}
                  </Typography>

                  {shippingAddress?.phone && (
                    <Typography variant="body2" color="text.secondary">
                      {t('orders.details.phone') || 'Phone'}: {shippingAddress.phone}
                    </Typography>
                  )}
                </Stack>
              </Paper>
            </Grid>

            {/* Shipping Address */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: 1.5 }}>
                <Stack spacing={1}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                    <Iconify icon="solar:map-point-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2">
                      {t('orders.details.shipping_address') || 'Shipping Address'}
                    </Typography>
                  </Stack>

                  <Typography variant="body2" fontWeight={500}>
                    {shippingAddress?.details || '—'}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    {shippingAddress?.city || '—'}
                    {shippingAddress?.postalCode ? ` - ${shippingAddress.postalCode}` : ''}
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          {/* Cart Items Table */}
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              {t('orders.details.order_items') || 'Order Items'} ({cartItems.length})
            </Typography>

            <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1.5 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>{t('orders.details.product') || 'Product'}</TableCell>
                    <TableCell align="center">{t('orders.details.item_color') || 'Color'}</TableCell>
                    <TableCell align="center">{t('orders.details.quantity') || 'Qty'}</TableCell>
                    <TableCell align="right">{t('orders.details.unit_price') || 'Unit Price'}</TableCell>
                    <TableCell align="right">{t('orders.details.line_total') || 'Total'}</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {cartItems.map((item, index) => {
                    const itemProduct = item.product || {};
                    const itemTitle = itemProduct.title || 'Product';
                    const itemCover = itemProduct.imageCover || '';
                    const itemPrice = item.price || 0;
                    const itemCount = item.count || 1;
                    const itemTotal = itemPrice * itemCount;

                    return (
                      <TableRow key={index}>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Avatar
                              src={itemCover || undefined}
                              alt={itemTitle}
                              variant="rounded"
                              sx={{ width: 44, height: 44 }}
                            >
                              {itemTitle.charAt(0)}
                            </Avatar>
                            <Box sx={{ minWidth: 0 }}>
                              <Typography variant="subtitle2" noWrap sx={{ maxWidth: 240 }}>
                                {itemTitle}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>

                        <TableCell align="center">
                          {item.color ? (
                            <Chip size="small" label={item.color} variant="outlined" />
                          ) : (
                            '—'
                          )}
                        </TableCell>

                        <TableCell align="center">
                          <Typography variant="body2">{itemCount}</Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Typography variant="body2">{formatPrice(itemPrice)}</Typography>
                        </TableCell>

                        <TableCell align="right">
                          <Typography variant="subtitle2">{formatPrice(itemTotal)}</Typography>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* Summary & Timelines */}
          <Grid container spacing={2}>
            {/* Timeline */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: 1.5 }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                  {t('orders.details.timestamps') || 'Order Timeline'}
                </Typography>

                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      {t('orders.details.created_at') || 'Placed At'}
                    </Typography>
                    <Typography variant="caption" fontWeight={500}>
                      {formatDate(createdAt)}
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      {t('orders.details.paid_at') || 'Paid At'}
                    </Typography>
                    <Typography variant="caption" fontWeight={500}>
                      {paidAt ? formatDate(paidAt) : t('orders.details.not_yet') || 'Not yet'}
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      {t('orders.details.delivered_at') || 'Delivered At'}
                    </Typography>
                    <Typography variant="caption" fontWeight={500}>
                      {deliveredAt ? formatDate(deliveredAt) : t('orders.details.not_yet') || 'Not yet'}
                    </Typography>
                  </Stack>

                  {isCancelled && (
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="caption" color="error.main">
                        {t('orders.details.cancelled_at') || 'Cancelled At'}
                      </Typography>
                      <Typography variant="caption" color="error.main" fontWeight={600}>
                        {cancelledAt ? formatDate(cancelledAt) : '—'}
                      </Typography>
                    </Stack>
                  )}
                </Stack>
              </Paper>
            </Grid>

            {/* Financial Summary */}
            <Grid item xs={12} sm={6}>
              <Paper variant="outlined" sx={{ p: 2, height: '100%', borderRadius: 1.5 }}>
                <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                  {t('orders.details.order_summary') || 'Order Summary'}
                </Typography>

                <Stack spacing={1}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {t('orders.details.subtotal') || 'Items Subtotal'}
                    </Typography>
                    <Typography variant="body2">{formatPrice(subtotal)}</Typography>
                  </Stack>

                  {taxPrice > 0 && (
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        {t('orders.details.tax') || 'Tax'}
                      </Typography>
                      <Typography variant="body2">{formatPrice(taxPrice)}</Typography>
                    </Stack>
                  )}

                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {t('orders.details.shipping') || 'Shipping Fee'}
                    </Typography>
                    <Typography variant="body2">{formatPrice(shippingPrice)}</Typography>
                  </Stack>

                  <Divider sx={{ my: 0.5 }} />

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1" fontWeight={700}>
                      {t('orders.details.total_price') || 'Total Order Price'}
                    </Typography>
                    <Typography variant="h6" color="primary.main" fontWeight={700}>
                      {formatPrice(totalOrderPrice)}
                    </Typography>
                  </Stack>
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          {/* Action Buttons in Modal Bottom */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent="space-between"
            alignItems="center"
            sx={{ pt: 2, borderTop: (theme) => `1px solid ${theme.palette.divider}` }}
          >
            <Stack direction="row" spacing={1.5}>
              {canDeliver && (
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<Iconify icon="solar:check-circle-bold" />}
                  onClick={() => {
                    handleClose();
                    onDeliver?.(data);
                  }}
                >
                  {t('orders.details.mark_as_delivered') || 'Mark as Delivered'}
                </Button>
              )}

              {canCancel && (
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<Iconify icon="solar:close-circle-bold" />}
                  onClick={() => {
                    handleClose();
                    onCancel?.(data);
                  }}
                >
                  {t('orders.details.cancel_order') || 'Cancel Order'}
                </Button>
              )}
            </Stack>

            <Button onClick={handleClose} variant="outlined" color="inherit">
              {t('common.close') || 'Close'}
            </Button>
          </Stack>
        </Stack>
      )}
    </PopupModal>
  );
}

OrderDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};
