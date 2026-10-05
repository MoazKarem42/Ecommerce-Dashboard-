import PropTypes from 'prop-types';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import { alpha } from '@mui/material/styles';
import { LoadingButton } from '@mui/lab';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import FormProvider, { RHFTextField, RHFSelect, RHFTagInput } from 'src/components/hook-form';
import { RHFUploadBox, UploadBox } from 'src/components/hook-form/rhf-upload';
import Iconify from 'src/components/iconify';
import useCreateEditProduct from 'src/hooks/products/use-create-edit-product';

const ProductCreateEditPopup = ({ handleClose, open, data }) => {
  const {
    t,
    isEdit,
    loading,
    fetchingDetails,
    errorMsg,
    methods,
    categoryOptions,
    brandOptions,
    subCategoryOptions,
    loadingSubCategories,
    currentCategory,
    currentCover,
    currentImages,
    handleCategoryChange,
    handleDropCover,
    handleRemoveCover,
    handleDropImages,
    handleRemoveImage,
    onSubmit,
  } = useCreateEditProduct({
    handleClose,
    open,
    data,
  });

  return (
    <PopupModal
      width="large"
      title={
        isEdit
          ? t('products.edit_product') || 'Edit Product'
          : t('products.add_product') || 'Add Product'
      }
      handleClose={handleClose}
      open={open}
    >
      {fetchingDetails ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <Stack spacing={3} sx={{ pt: 1 }}>
            {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

            {/* Basic Info */}
            <RHFTextField
              name="title"
              label={t('products.fields.title') || 'Product Title'}
              placeholder={t('products.fields.title_placeholder') || 'Enter product title'}
            />

            <RHFTextField
              name="description"
              label={t('products.fields.description') || 'Description'}
              placeholder={
                t('products.fields.description_placeholder') ||
                'Enter product description (optional)'
              }
              multiline
              rows={3}
            />

            {/* Pricing & Stock */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <RHFTextField
                  name="price"
                  type="number"
                  label={t('products.fields.price') || 'Price'}
                  placeholder={t('products.fields.price_placeholder') || 'Enter price'}
                  InputProps={{
                    inputProps: { min: 1, step: 'any' },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <RHFTextField
                  name="priceAfterDiscount"
                  type="number"
                  label={t('products.fields.price_after_discount') || 'Price After Discount'}
                  placeholder={
                    t('products.fields.price_after_discount_placeholder') ||
                    'Enter discounted price'
                  }
                  InputProps={{
                    inputProps: { min: 0, step: 'any' },
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <RHFTextField
                  name="quantity"
                  type="number"
                  label={t('products.fields.quantity') || 'Stock Quantity'}
                  placeholder={
                    t('products.fields.quantity_placeholder') || 'Enter stock quantity'
                  }
                  InputProps={{
                    inputProps: { min: 0, step: 1 },
                  }}
                />
              </Grid>
            </Grid>

            {/* Category, Sub-Category, Brand */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <RHFSelect
                  name="category"
                  label={t('products.fields.category') || 'Category'}
                  placeholder={
                    t('products.fields.category_placeholder') || 'Select category'
                  }
                  options={categoryOptions}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  noSearch
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <RHFSelect
                  name="subCategory"
                  label={t('products.fields.sub_category') || 'Sub-Category'}
                  placeholder={
                    !currentCategory
                      ? t('products.fields.select_category_first') || 'Select category first'
                      : loadingSubCategories
                      ? 'Loading...'
                      : t('products.fields.sub_category_placeholder') || 'Select sub-category'
                  }
                  options={subCategoryOptions}
                  disabled={!currentCategory || loadingSubCategories}
                  helperText={
                    !currentCategory
                      ? t('products.fields.select_category_first') || 'Select a category first'
                      : subCategoryOptions.length === 0 && !loadingSubCategories
                      ? t('products.fields.no_sub_categories') || 'No sub-categories available'
                      : undefined
                  }
                  noSearch
                />
              </Grid>

              <Grid item xs={12} sm={4}>
                <RHFSelect
                  name="brand"
                  label={t('products.fields.brand') || 'Brand'}
                  placeholder={t('products.fields.brand_placeholder') || 'Select brand'}
                  options={brandOptions}
                  noSearch
                />
              </Grid>
            </Grid>

            {/* Available Colors as tag/chip input */}
            <RHFTagInput
              name="availableColors"
              label={t('products.fields.available_colors') || 'Available Colors'}
              placeholder={
                t('products.fields.colors_placeholder') || 'Type color name and press Enter...'
              }
              helperText={
                t('products.fields.colors_helper') ||
                'Add colors one by one (e.g. Red, Blue, Black)'
              }
            />

            {/* Single Cover Image */}
            <Box>
              <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle2">
                  {t('products.fields.image_cover') || 'Cover Image'}
                </Typography>
                {Boolean(currentCover) && (
                  <Button
                    size="small"
                    color="error"
                    startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                    onClick={handleRemoveCover}
                  >
                    {t('products.fields.remove_image_cover') || 'Remove Cover'}
                  </Button>
                )}
              </Stack>

              <RHFUploadBox
                name="imageCover"
                onDrop={handleDropCover}
                accept={{ 'image/*': [] }}
                helperText={
                  t('products.fields.image_cover_help') ||
                  'Click or drag cover image to upload'
                }
              />
            </Box>

            {/* Gallery Images (multiple, up to 5) */}
            <Box>
              <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle2">
                  {t('products.fields.additional_images') || 'Additional Images (Up to 5)'}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {currentImages.length} / 5
                </Typography>
              </Stack>

              {/* Existing / Pending Previews */}
              {currentImages.length > 0 && (
                <Stack direction="row" flexWrap="wrap" gap={1.5} mb={2}>
                  {currentImages.map((fileOrUrl, index) => {
                    const previewSrc =
                      typeof fileOrUrl === 'string'
                        ? fileOrUrl
                        : fileOrUrl?.preview || URL.createObjectURL(fileOrUrl);

                    return (
                      <Box
                        key={index}
                        sx={{
                          position: 'relative',
                          width: 80,
                          height: 80,
                          borderRadius: 1,
                          overflow: 'hidden',
                          border: (theme) => `1px solid ${theme.palette.divider}`,
                          bgcolor: 'background.neutral',
                        }}
                      >
                        <Box
                          component="img"
                          src={previewSrc}
                          alt={`Product gallery ${index + 1}`}
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                          }}
                        />
                        <IconButton
                          size="small"
                          onClick={() => handleRemoveImage(fileOrUrl)}
                          sx={{
                            position: 'absolute',
                            top: 4,
                            right: 4,
                            p: 0.25,
                            color: 'common.white',
                            bgcolor: (theme) => alpha(theme.palette.grey[900], 0.6),
                            '&:hover': {
                              bgcolor: (theme) => alpha(theme.palette.grey[900], 0.8),
                            },
                          }}
                        >
                          <Iconify icon="mingcute:close-line" width={14} />
                        </IconButton>
                      </Box>
                    );
                  })}
                </Stack>
              )}

              {/* UploadBox for adding more gallery images if under 5 */}
              {currentImages.length < 5 ? (
                <UploadBox
                  onDrop={handleDropImages}
                  accept={{ 'image/*': [] }}
                  multiple
                  placeholder={
                    <Stack spacing={0.5} alignItems="center" justifyContent="center">
                      <Iconify icon="eva:cloud-upload-fill" width={28} />
                      <Typography variant="caption" color="text.secondary">
                        {t('products.fields.images_help') ||
                          'Click or drop images (max 5 total)'}
                      </Typography>
                    </Stack>
                  }
                  sx={{
                    width: '100%',
                    height: 90,
                  }}
                />
              ) : (
                <Typography variant="caption" color="text.secondary">
                  {t('products.fields.max_images_reached') ||
                    'Maximum 5 gallery images reached'}
                </Typography>
              )}
            </Box>

            {/* Actions */}
            <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 2 }}>
              <Button onClick={handleClose} variant="outlined" color="inherit">
                {t('common.cancel') || 'Cancel'}
              </Button>
              <LoadingButton loading={loading} variant="contained" type="submit">
                {isEdit
                  ? t('common.save_changes') || 'Save Changes'
                  : t('common.create') || 'Create'}
              </LoadingButton>
            </Stack>
          </Stack>
        </FormProvider>
      )}
    </PopupModal>
  );
};

ProductCreateEditPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
};

export default ProductCreateEditPopup;
