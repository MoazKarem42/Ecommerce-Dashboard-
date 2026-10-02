import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';

import Iconify from 'src/components/iconify';
import { mainCardStyle } from 'src/shared';
import ProductDropdownActions from '../../product-dropdown-actions';
import useProductCard from 'src/hooks/products/use-product-card';

const ProductCard = ({
  row,
  categoryMap = {},
  brandMap = {},
  onEdit,
  onViewDetails,
  onDelete,
}) => {
  const {
    title,
    slug,
    price,
    priceAfterDiscount,
    quantity,
    imageCover,
    category,
    brand,
    createdAt,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useProductCard({ row });

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  const formatPrice = (val) => {
    if (val === undefined || val === null || val === '') return '—';
    return `$${Number(val).toLocaleString()}`;
  };

  const categoryId = typeof category === 'object' ? category?._id : category;
  const brandId = typeof brand === 'object' ? brand?._id : brand;

  const categoryName = (typeof category === 'object' && category?.name) || categoryMap[categoryId] || categoryId || '—';
  const brandName = (typeof brand === 'object' && brand?.name) || brandMap[brandId] || brandId || '—';

  return (
    <Box onContextMenu={handleContextMenu} sx={mainCardStyle} p={2.5}>
      <Stack direction="row" justifyContent="space-between" spacing={2}>
        <Stack
          onClick={() => onViewDetails?.(row)}
          direction="row"
          spacing={2}
          sx={{ flex: 1, cursor: 'pointer', alignItems: 'center' }}
        >
          <Avatar
            variant="rounded"
            sx={{
              width: 56,
              height: 56,
              borderRadius: 1.5,
              bgcolor: 'primary.lighter',
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '1.25rem',
            }}
            src={imageCover || undefined}
          >
            {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:box-bold" width={28} />}
          </Avatar>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="subtitle1" noWrap sx={{ fontWeight: 600 }}>
              {title || '—'}
            </Typography>
            <Typography variant="body2" color="text.secondary" noWrap sx={{ fontSize: 13 }}>
              {categoryName} • {brandName}
            </Typography>
          </Box>
        </Stack>

        <ProductDropdownActions
          row={row}
          onEdit={onEdit}
          onViewDetails={onViewDetails}
          onDelete={onDelete}
          anchorEl={anchorEl}
          mousePos={mousePos}
          handleIconClick={handleIconClick}
          handleClose={handleClose}
        />
      </Stack>

      <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2}>
        {/* Price display */}
        <Box>
          {priceAfterDiscount ? (
            <Stack direction="row" spacing={1} alignItems="baseline">
              <Typography variant="subtitle1" color="error.main" fontWeight={700}>
                {formatPrice(priceAfterDiscount)}
              </Typography>
              <Typography
                variant="caption"
                color="text.disabled"
                sx={{ textDecoration: 'line-through' }}
              >
                {formatPrice(price)}
              </Typography>
            </Stack>
          ) : (
            <Typography variant="subtitle1" fontWeight={700}>
              {formatPrice(price)}
            </Typography>
          )}
        </Box>

        {/* Stock status */}
        <Chip
          size="small"
          label={quantity > 0 ? `${quantity} in stock` : 'Out of stock'}
          color={quantity > 0 ? 'success' : 'error'}
          variant="soft"
        />
      </Stack>

      <Divider sx={{ my: 1.5 }} />

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}
      >
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <Iconify icon="circum:calendar-date" width={16} />
          <Typography variant="caption" color="text.secondary">
            {formatDate(createdAt)}
          </Typography>
        </Stack>

        {slug && (
          <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 120 }}>
            {slug}
          </Typography>
        )}
      </Stack>
    </Box>
  );
};

ProductCard.propTypes = {
  row: PropTypes.object.isRequired,
  categoryMap: PropTypes.object,
  brandMap: PropTypes.object,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};

export default ProductCard;
