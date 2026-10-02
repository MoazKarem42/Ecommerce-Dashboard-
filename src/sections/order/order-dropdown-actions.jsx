import PropTypes from 'prop-types';
import IconButton from '@mui/material/IconButton';
import MenuItem from '@mui/material/MenuItem';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

const OrderDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onDeliver,
  onCancel,
}) => {
  const { t } = useTranslate();
  const open = Boolean(anchorEl) || Boolean(mousePos);

  const isDelivered = Boolean(row?.isDelivered);
  const isCancelled = Boolean(row?.isCancelled);

  const canDeliver = !isDelivered && !isCancelled;
  const canCancel = !isCancelled;

  return (
    <>
      <IconButton
        color={open ? 'primary' : 'default'}
        onClick={handleIconClick}
        sx={{
          height: 32,
          width: 32,
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <CustomPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorReference={mousePos ? 'anchorPosition' : 'anchorEl'}
        anchorPosition={mousePos ? { top: mousePos.mouseY, left: mousePos.mouseX } : undefined}
        arrow="right-top"
        sx={{ width: 190 }}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            onViewDetails?.(row);
          }}
        >
          <Iconify icon="solar:eye-bold" sx={{ mr: 1 }} />
          {t('common.view_details') || 'View Details'}
        </MenuItem>

        {canDeliver && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDeliver?.(row);
            }}
            sx={{ color: 'success.main' }}
          >
            <Iconify icon="solar:check-circle-bold" sx={{ mr: 1 }} />
            {t('orders.details.mark_as_delivered') || 'Mark as Delivered'}
          </MenuItem>
        )}

        {canCancel && (
          <MenuItem
            onClick={() => {
              handleClose();
              onCancel?.(row);
            }}
            sx={{ color: 'error.main' }}
          >
            <Iconify icon="solar:close-circle-bold" sx={{ mr: 1 }} />
            {t('orders.details.cancel_order') || 'Cancel Order'}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

OrderDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.any,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func,
  onDeliver: PropTypes.func,
  onCancel: PropTypes.func,
};

export default OrderDropdownActions;
