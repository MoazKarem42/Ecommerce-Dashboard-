import PropTypes from 'prop-types';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

import { useTranslate } from 'src/locales';

import Iconify from 'src/components/iconify';

export default function CouponTablePagination({
  page,
  isPrevDisabled,
  isNextDisabled,
  onPrevPage,
  onNextPage,
  sx,
  ...other
}) {
  const { t } = useTranslate();
  const theme = useTheme();
  const isRtl = theme.direction === 'rtl';

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        p: 2,
        borderTop: `1px solid ${theme.palette.divider}`,
        ...sx,
      }}
      {...other}
    >
      {/* Current page indicator - NO total count or total pages shown */}
      <Typography variant="body2" color="text.secondary">
        {t('coupons.pagination.page', { page }) || `Page ${page}`}
      </Typography>

      {/* Prev / Next buttons */}
      <Stack direction="row" spacing={1.5}>
        <Button
          size="small"
          variant="outlined"
          color="inherit"
          disabled={isPrevDisabled}
          onClick={onPrevPage}
          startIcon={
            <Iconify
              icon={isRtl ? 'eva:arrow-ios-forward-fill' : 'eva:arrow-ios-back-fill'}
              width={18}
            />
          }
        >
          {t('coupons.pagination.previous') || 'Previous'}
        </Button>

        <Button
          size="small"
          variant="outlined"
          color="inherit"
          disabled={isNextDisabled}
          onClick={onNextPage}
          endIcon={
            <Iconify
              icon={isRtl ? 'eva:arrow-ios-back-fill' : 'eva:arrow-ios-forward-fill'}
              width={18}
            />
          }
        >
          {t('coupons.pagination.next') || 'Next'}
        </Button>
      </Stack>
    </Stack>
  );
}

CouponTablePagination.propTypes = {
  page: PropTypes.number.isRequired,
  isPrevDisabled: PropTypes.bool.isRequired,
  isNextDisabled: PropTypes.bool.isRequired,
  onPrevPage: PropTypes.func.isRequired,
  onNextPage: PropTypes.func.isRequired,
  sx: PropTypes.object,
};
