import PropTypes from 'prop-types';

import Chip from '@mui/material/Chip';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Typography from '@mui/material/Typography';

import useCouponTableRow from 'src/hooks/coupons/use-coupon-table-row';

import { getCouponStatus } from 'src/utils/coupon';

import { useLocales, useTranslate } from 'src/locales';

import Label from 'src/components/label';

import CouponDropdownActions from '../../coupon-dropdown-actions';

export default function CouponTableRow({
  row,
  selected,
  onEdit,
  onDelete,
}) {
  const { t } = useTranslate();
  const { currentLang } = useLocales();

  const {
    name,
    discount,
    expire,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useCouponTableRow({ row });

  const status = getCouponStatus(expire);

  const getStatusBadge = () => {
    switch (status) {
      case 'active':
        return (
          <Label color="success" variant="soft">
            {t('coupons.status.active') || 'Active'}
          </Label>
        );
      case 'expires_soon':
        return (
          <Label color="warning" variant="soft">
            {t('coupons.status.expires_soon') || 'Expires soon'}
          </Label>
        );
      case 'expired':
      default:
        return (
          <Label color="error" variant="soft">
            {t('coupons.status.expired') || 'Expired'}
          </Label>
        );
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      const d = new Date(dateString);
      if (Number.isNaN(d.getTime())) return dateString;
      return d.toLocaleDateString(currentLang?.value || undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  return (
    <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
      {/* Coupon Name (Code Chip) */}
      <TableCell>
        <Chip
          label={name || '—'}
          size="small"
          variant="filled"
          sx={{
            fontFamily: 'monospace',
            fontWeight: 700,
            fontSize: '0.8125rem',
            letterSpacing: '0.08em',
            bgcolor: 'action.hover',
            border: (theme) => `1px solid ${theme.palette.divider}`,
            borderRadius: 1,
            py: 0.5,
          }}
        />
      </TableCell>

      {/* Discount with % Suffix */}
      <TableCell>
        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          {discount !== undefined && discount !== null ? `${discount}%` : '—'}
        </Typography>
      </TableCell>

      {/* Expiry Date (Formatted in user's locale) */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(expire)}
        </Typography>
      </TableCell>

      {/* Status Badge */}
      <TableCell>
        {getStatusBadge()}
      </TableCell>

      {/* Created Date */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right">
        <CouponDropdownActions
          row={row}
          onEdit={onEdit}
          onDelete={onDelete}
          anchorEl={anchorEl}
          mousePos={mousePos}
          handleIconClick={handleIconClick}
          handleClose={handleClose}
        />
      </TableCell>
    </TableRow>
  );
}

CouponTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
};
