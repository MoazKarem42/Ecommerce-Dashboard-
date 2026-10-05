import PropTypes from 'prop-types';
import { useState } from 'react';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

import Status from 'src/components/status/Status';
import CustomPopover from 'src/components/custom-popover';
import Iconify from 'src/components/iconify';
import { useTranslate } from 'src/locales';

export const getOrderStatus = (row) => {
  if (row?.isCancelled) return 'cancelled';
  if (row?.isDelivered) return 'delivered';
  if (row?.status) {
    const s = String(row.status).toLowerCase();
    if (s === 'delivered' || s === 'cancelled' || s === 'pending') return s;
    if (s === 'completed') return 'delivered';
    if (s === 'in progress' || s === 'in_progress') return 'pending';
    return s;
  }
  return 'pending';
};

export default function OrderStatusDropdown({ row, onUpdateStatus, sx }) {
  const { t } = useTranslate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [updating, setUpdating] = useState(false);

  const currentStatus = getOrderStatus(row);

  const STATUS_OPTIONS = [
    {
      value: 'pending',
      label: t('orders.status.pending') || 'Pending',
    },
    {
      value: 'delivered',
      label: t('orders.status.delivered') || 'Delivered',
    },
    {
      value: 'cancelled',
      label: t('orders.status.cancelled') || 'Cancelled',
    },
  ];

  const currentOption = STATUS_OPTIONS.find((opt) => opt.value === currentStatus);
  const currentLabel = currentOption ? currentOption.label : currentStatus;

  const handleOpen = (e) => {
    e.stopPropagation();
    if (updating) return;
    setAnchorEl(e.currentTarget);
  };

  const handleClose = (e) => {
    e?.stopPropagation?.();
    setAnchorEl(null);
  };

  const handleSelectStatus = async (newStatus, e) => {
    e?.stopPropagation?.();
    handleClose();
    if (newStatus === currentStatus) return;

    try {
      setUpdating(true);
      const orderId = row?._id || row?.id;
      await onUpdateStatus?.(orderId, newStatus);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Box
      onClick={(e) => e.stopPropagation()}
      sx={{ display: 'inline-flex', alignItems: 'center', position: 'relative', ...sx }}
    >
      <Status
        status={currentStatus}
        statusLabel={
          updating ? (
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <CircularProgress size={12} color="inherit" />
              <span>{currentLabel}</span>
            </Stack>
          ) : (
            currentLabel
          )
        }
        isDropdown
        onClick={handleOpen}
        sx={{
          cursor: updating ? 'wait' : 'pointer',
          opacity: updating ? 0.7 : 1,
          transition: 'all 0.2s ease',
          '&:hover': {
            opacity: 0.85,
            transform: 'scale(1.02)',
          },
        }}
      />

      <CustomPopover
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorEl={anchorEl}
        arrow="top-center"
        sx={{ width: 170, p: 0.75 }}
      >
        <Stack spacing={0.5}>
          {STATUS_OPTIONS.map((option) => {
            const isSelected = option.value === currentStatus;
            return (
              <MenuItem
                key={option.value}
                selected={isSelected}
                onClick={(e) => handleSelectStatus(option.value, e)}
                sx={{
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1,
                  py: 0.75,
                }}
              >
                <Status
                  status={option.value}
                  statusLabel={option.label}
                  isDropdown={false}
                  sx={{ minWidth: '100px', pointerEvents: 'none' }}
                />
                {isSelected && (
                  <Iconify
                    icon="eva:checkmark-fill"
                    width={18}
                    sx={{ color: 'primary.main', ml: 1, flexShrink: 0 }}
                  />
                )}
              </MenuItem>
            );
          })}
        </Stack>
      </CustomPopover>
    </Box>
  );
}

OrderStatusDropdown.propTypes = {
  row: PropTypes.object.isRequired,
  onUpdateStatus: PropTypes.func,
  sx: PropTypes.object,
};
