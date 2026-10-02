import PropTypes from 'prop-types';
import Avatar from '@mui/material/Avatar';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

import Iconify from 'src/components/iconify';
import useProductTableRow from 'src/hooks/products/use-table-row';
import ProductDropdownActions from '../../product-dropdown-actions';

export default function ProductTableRow({
  row,
  selected,
  categoryMap = {},
  brandMap = {},
  onEdit,
  onViewDetails,
  onDelete,
}) {
  const {
    _id,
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
  } = useProductTableRow({ row });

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
    <TableRow onContextMenu={handleContextMenu} hover selected={selected}>
      {/* Product Column (Thumbnail + Title + Slug) */}
      <TableCell
        sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        onClick={() => onViewDetails?.(row)}
      >
        <Avatar
          alt={title}
          src={imageCover || undefined}
          variant="rounded"
          sx={{
            mr: 2,
            width: 48,
            height: 48,
            borderRadius: 1,
            bgcolor: 'primary.lighter',
            color: 'primary.main',
            fontWeight: 600,
          }}
        >
          {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:box-bold" width={24} />}
        </Avatar>
        <Box sx={{ cursor: 'pointer' }}>
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 200 }}>
            {title || '—'}
          </Typography>
          {slug && (
            <Typography variant="caption" color="text.secondary" noWrap sx={{ maxWidth: 200, display: 'block' }}>
              {slug}
            </Typography>
          )}
        </Box>
      </TableCell>

      {/* Price */}
      <TableCell>
        {priceAfterDiscount ? (
          <Stack spacing={0.25}>
            <Typography variant="subtitle2" color="error.main">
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
          <Typography variant="subtitle2">{formatPrice(price)}</Typography>
        )}
      </TableCell>

      {/* Category */}
      <TableCell>
        <Typography variant="body2">{categoryName}</Typography>
      </TableCell>

      {/* Brand */}
      <TableCell>
        <Typography variant="body2">{brandName}</Typography>
      </TableCell>

      {/* Stock Quantity */}
      <TableCell>
        <Chip
          size="small"
          label={quantity > 0 ? `${quantity} in stock` : 'Out of stock'}
          color={quantity > 0 ? 'success' : 'error'}
          variant="soft"
        />
      </TableCell>

      {/* Created At */}
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {formatDate(createdAt)}
        </Typography>
      </TableCell>

      {/* Actions */}
      <TableCell align="right">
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
      </TableCell>
    </TableRow>
  );
}

ProductTableRow.propTypes = {
  row: PropTypes.object.isRequired,
  selected: PropTypes.bool,
  categoryMap: PropTypes.object,
  brandMap: PropTypes.object,
  onEdit: PropTypes.func,
  onViewDetails: PropTypes.func,
  onDelete: PropTypes.func,
};
