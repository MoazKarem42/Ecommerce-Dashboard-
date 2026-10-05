import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import useProductDetails from 'src/hooks/products/use-product-details';

export default function ProductDetailsPopup({ handleClose, open, data = {} }) {
  const {
    t,
    product,
    isLoading,
    categoryName,
    subCategoryName,
    brandName,
    formatDate,
    formatPrice,
  } = useProductDetails({ open, data });

  const {
    _id,
    title,
    slug,
    description,
    price,
    priceAfterDiscount,
    quantity,
    sold,
    imageCover,
    images = [],
    availableColors = [],
    ratingsAverage,
    ratingsQuantity,
    createdAt,
    updatedAt,
  } = product || {};

  return (
    <PopupModal
      width="large"
      title={t('products.product_details') || 'Product Details'}
      handleClose={handleClose}
      open={open}
    >
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Stack spacing={3} sx={{ pt: 1 }}>
          {/* Header Section */}
          <Stack spacing={2} direction="row" alignItems="center">
            <Avatar
              src={imageCover || undefined}
              alt={title}
              variant="rounded"
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                fontWeight: 700,
                fontSize: '1.75rem',
              }}
            >
              {title ? title.charAt(0).toUpperCase() : <Iconify icon="solar:box-bold" width={40} />}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6">{title || '—'}</Typography>
              <Typography variant="body2" color="text.secondary">
                {t('common.id') || 'ID'}: {_id || '—'}
              </Typography>
              {slug && (
                <Typography variant="caption" color="text.secondary" display="block">
                  {t('products.fields.slug') || 'Slug'}: {slug}
                </Typography>
              )}
            </Box>
          </Stack>

          {/* Gallery Images */}
          {Array.isArray(images) && images.length > 0 && (
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                {t('products.fields.additional_images') || 'Additional Images'}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', py: 0.5 }}>
                {images.map((imgUrl, idx) => (
                  <Box
                    key={idx}
                    component="img"
                    src={imgUrl}
                    alt={`Product image ${idx + 1}`}
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: 1,
                      objectFit: 'cover',
                      border: (theme) => `1px solid ${theme.palette.divider}`,
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          <Divider />

          {/* Detailed Information Grid */}
          <Grid container spacing={2}>
            {/* Price */}
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.price') || 'Price'}
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                {formatPrice(price)}
              </Typography>
            </Grid>

            {/* Discount Price */}
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.price_after_discount') || 'Price After Discount'}
              </Typography>
              <Typography variant="body2" fontWeight={600} color={priceAfterDiscount ? 'error.main' : 'text.primary'}>
                {priceAfterDiscount ? formatPrice(priceAfterDiscount) : '—'}
              </Typography>
            </Grid>

            {/* Quantity / Stock */}
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.quantity') || 'Stock Quantity'}
              </Typography>
              <Box sx={{ mt: 0.5 }}>
                <Chip
                  size="small"
                  label={quantity ?? 0}
                  color={quantity > 0 ? 'success' : 'error'}
                  variant="soft"
                />
              </Box>
            </Grid>

            {/* Sold */}
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.sold') || 'Sold Count'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {sold ?? 0}
              </Typography>
            </Grid>

            {/* Category */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.category') || 'Category'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {categoryName}
              </Typography>
            </Grid>

            {/* Sub-Category */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.sub_category') || 'Sub-Category'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {subCategoryName}
              </Typography>
            </Grid>

            {/* Brand */}
            <Grid item xs={12} sm={6} md={4}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.brand') || 'Brand'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {brandName}
              </Typography>
            </Grid>

            {/* Ratings */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.ratings_average') || 'Average Rating'}
              </Typography>
              <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 0.5 }}>
                <Iconify icon="solar:star-bold" sx={{ color: 'warning.main' }} width={16} />
                <Typography variant="body2" fontWeight={600}>
                  {ratingsAverage ?? '0'} ({ratingsQuantity ?? 0} {t('products.fields.ratings_quantity') || 'ratings'})
                </Typography>
              </Stack>
            </Grid>

            {/* Available Colors */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.available_colors') || 'Available Colors'}
              </Typography>
              <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ mt: 0.5, gap: 0.5 }}>
                {Array.isArray(availableColors) && availableColors.length > 0 ? (
                  availableColors.map((color, idx) => (
                    <Chip key={idx} size="small" label={color} variant="outlined" />
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    —
                  </Typography>
                )}
              </Stack>
            </Grid>

            {/* Description */}
            {description && (
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">
                  {t('products.fields.description') || 'Description'}
                </Typography>
                <Typography variant="body2" sx={{ mt: 0.5, whiteSpace: 'pre-wrap' }}>
                  {description}
                </Typography>
              </Grid>
            )}

            {/* Created At */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.created_at') || 'Created At'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {formatDate(createdAt)}
              </Typography>
            </Grid>

            {/* Updated At */}
            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="text.secondary">
                {t('products.fields.updated_at') || 'Last Updated'}
              </Typography>
              <Typography variant="body2" fontWeight={500}>
                {formatDate(updatedAt)}
              </Typography>
            </Grid>
          </Grid>
        </Stack>
      )}
    </PopupModal>
  );
}

ProductDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};
