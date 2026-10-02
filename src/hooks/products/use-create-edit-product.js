import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useEffect, useMemo, useState, useCallback, useRef } from 'react';

import ProductApiEndpoints from 'src/services/product/api';
import SubCategoryApiEndpoints from 'src/services/sub-category/api';
import { useGetAllCategories } from 'src/services/category/queries';
import { useGetAllBrands } from 'src/services/brand/queries';
import { queryClient } from 'src/utils/react-query';
import { handleApiError } from 'src/utils/api-error';
import { useTranslate } from 'src/locales';

export default function useCreateEditProduct({ handleClose, open, data }) {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(false);
  const [fetchingDetails, setFetchingDetails] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [subCategoryOptions, setSubCategoryOptions] = useState([]);
  const [loadingSubCategories, setLoadingSubCategories] = useState(false);
  const { enqueueSnackbar } = useSnackbar();

  const isEdit = Boolean(data && (data._id || data.id));
  const productId = data?._id || data?.id;

  // Track initial category to avoid resetting subcategory during first load of edit mode
  const initialCategoryRef = useRef(null);
  const isInitializingRef = useRef(false);

  // Categories & Brands options
  const categoriesQuery = useGetAllCategories({ limit: 100 });
  const brandsQuery = useGetAllBrands({ limit: 100 });

  const categoryOptions = useMemo(() => {
    const raw = categoriesQuery?.data;
    const list = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
    return list.map((cat) => ({
      value: cat._id || cat.id,
      label: cat.name,
    }));
  }, [categoriesQuery?.data]);

  const brandOptions = useMemo(() => {
    const raw = brandsQuery?.data;
    const list = Array.isArray(raw?.data) ? raw.data : Array.isArray(raw) ? raw : [];
    return list.map((b) => ({
      value: b._id || b.id,
      label: b.name,
    }));
  }, [brandsQuery?.data]);

  // Yup validation schema
  const ProductSchema = useMemo(
    () =>
      Yup.object().shape({
        title: Yup.string()
          .trim()
          .required(t('products.validation.title_required') || 'Product title is required')
          .min(2, t('products.validation.title_min') || 'Product title must be at least 2 characters'),
        description: Yup.string().trim().nullable(),
        quantity: Yup.number()
          .typeError(t('products.validation.quantity_number') || 'Quantity must be a valid number')
          .required(t('products.validation.quantity_required') || 'Quantity is required')
          .min(0, t('products.validation.quantity_min') || 'Quantity cannot be negative'),
        price: Yup.number()
          .typeError(t('products.validation.price_number') || 'Price must be a valid number')
          .required(t('products.validation.price_required') || 'Price is required')
          .min(1, t('products.validation.price_min') || 'Price must be at least 1'),
        priceAfterDiscount: Yup.number()
          .typeError(
            t('products.validation.discount_price_number') ||
              'Price after discount must be a valid number'
          )
          .nullable()
          .transform((v, o) => (o === '' || o === null || o === undefined ? null : v))
          .test(
            'is-lower-than-price',
            t('products.validation.discount_price_lower') ||
              'Price after discount must be lower than price',
            function (value) {
              if (value === null || value === undefined) return true;
              const { price } = this.parent;
              if (price === undefined || price === null || price === '') return true;
              return Number(value) < Number(price);
            }
          )
          .test(
            'min-zero',
            t('products.validation.discount_price_min') ||
              'Price after discount cannot be negative',
            function (value) {
              if (value === null || value === undefined) return true;
              return Number(value) >= 0;
            }
          ),
        category: Yup.string().required(
          t('products.validation.category_required') || 'Category is required'
        ),
        subCategory: Yup.string().required(
          t('products.validation.sub_category_required') || 'Sub-category is required'
        ),
        brand: Yup.string().required(t('products.validation.brand_required') || 'Brand is required'),
        availableColors: Yup.array().of(Yup.string()).nullable(),
        imageCover: isEdit
          ? Yup.mixed().nullable()
          : Yup.mixed()
              .required(
                t('products.validation.image_cover_required') || 'Cover image is required'
              )
              .test(
                'required-file',
                t('products.validation.image_cover_required') || 'Cover image is required',
                (value) => Boolean(value)
              ),
        images: Yup.array()
          .max(5, t('products.validation.max_images_error') || 'Maximum 5 images allowed')
          .nullable(),
      }),
    [t, isEdit]
  );

  const methods = useForm({
    resolver: yupResolver(ProductSchema),
    defaultValues: {
      title: '',
      description: '',
      quantity: '',
      price: '',
      priceAfterDiscount: '',
      category: '',
      subCategory: '',
      brand: '',
      availableColors: [],
      imageCover: null,
      images: [],
    },
  });

  const {
    handleSubmit,
    reset,
    setValue,
    watch,
    setError,
    formState: { errors },
  } = methods;

  const currentCategory = watch('category');
  const currentCover = watch('imageCover');
  const currentImages = watch('images') || [];

  // Function to fetch sub-categories for a category id
  const fetchSubCategories = useCallback(async (categoryId, prefilledSubCat = null) => {
    if (!categoryId) {
      setSubCategoryOptions([]);
      return;
    }

    try {
      setLoadingSubCategories(true);
      const res = await SubCategoryApiEndpoints.getAllSubCategories({
        category: categoryId,
        limit: 100,
      });
      const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
      let options = list.map((item) => ({
        value: item._id || item.id,
        label: item.name,
      }));

      // Ensure prefilled sub-category is in options even if pagination didn't include it
      if (prefilledSubCat && typeof prefilledSubCat === 'object' && prefilledSubCat._id) {
        const exists = options.some((opt) => opt.value === prefilledSubCat._id);
        if (!exists) {
          options = [{ value: prefilledSubCat._id, label: prefilledSubCat.name }, ...options];
        }
      }

      setSubCategoryOptions(options);
    } catch {
      setSubCategoryOptions([]);
    } finally {
      setLoadingSubCategories(false);
    }
  }, []);

  // Initialize/Reset form on open/data change
  useEffect(() => {
    if (!open) return;

    setErrorMsg('');

    if (isEdit && productId) {
      isInitializingRef.current = true;
      setFetchingDetails(true);

      ProductApiEndpoints.getProductById(productId)
        .then((response) => {
          const prod = response.data || response;

          const catId =
            typeof prod.category === 'object' && prod.category
              ? prod.category._id
              : prod.category || '';

          const subCatId =
            typeof prod.subCategory === 'object' && prod.subCategory
              ? prod.subCategory._id
              : prod.subCategory || '';

          const brandId =
            typeof prod.brand === 'object' && prod.brand
              ? prod.brand._id
              : prod.brand || '';

          initialCategoryRef.current = catId;

          // Fetch sub-categories for the initial category
          if (catId) {
            fetchSubCategories(catId, prod.subCategory);
          } else {
            setSubCategoryOptions([]);
          }

          let colorsArray = [];
          if (Array.isArray(prod.availableColors)) {
            colorsArray = prod.availableColors;
          } else if (typeof prod.availableColors === 'string' && prod.availableColors.trim()) {
            colorsArray = prod.availableColors
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean);
          }

          reset({
            title: prod.title || '',
            description: prod.description || '',
            quantity: prod.quantity !== undefined && prod.quantity !== null ? prod.quantity : '',
            price: prod.price !== undefined && prod.price !== null ? prod.price : '',
            priceAfterDiscount:
              prod.priceAfterDiscount !== undefined && prod.priceAfterDiscount !== null
                ? prod.priceAfterDiscount
                : '',
            category: catId,
            subCategory: subCatId,
            brand: brandId,
            availableColors: colorsArray,
            imageCover: prod.imageCover || null,
            images: Array.isArray(prod.images) ? prod.images : [],
          });
        })
        .catch((error) => {
          const msg = handleApiError(error);
          setErrorMsg(msg);
        })
        .finally(() => {
          setFetchingDetails(false);
          // Allow category watcher to take effect on subsequent changes
          setTimeout(() => {
            isInitializingRef.current = false;
          }, 300);
        });
    } else {
      isInitializingRef.current = false;
      initialCategoryRef.current = null;
      setSubCategoryOptions([]);
      reset({
        title: '',
        description: '',
        quantity: '',
        price: '',
        priceAfterDiscount: '',
        category: '',
        subCategory: '',
        brand: '',
        availableColors: [],
        imageCover: null,
        images: [],
      });
    }
  }, [open, isEdit, productId, reset, fetchSubCategories]);

  // Handle dependent Category -> Sub-category change
  const handleCategoryChange = useCallback(
    (newCategoryId) => {
      setValue('category', newCategoryId, { shouldValidate: true });
      setValue('subCategory', '', { shouldValidate: true });
      if (newCategoryId) {
        fetchSubCategories(newCategoryId);
      } else {
        setSubCategoryOptions([]);
      }
    },
    [setValue, fetchSubCategories]
  );

  // Cover Image handlers
  const handleDropCover = useCallback(
    (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const newFile = Object.assign(file, {
          preview: URL.createObjectURL(file),
        });
        setValue('imageCover', newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveCover = useCallback(() => {
    setValue('imageCover', null, { shouldValidate: true });
  }, [setValue]);

  // Gallery Images handlers (up to 5)
  const handleDropImages = useCallback(
    (acceptedFiles) => {
      const currentList = watch('images') || [];
      const remainingSlots = 5 - currentList.length;

      if (remainingSlots <= 0) {
        enqueueSnackbar(
          t('products.fields.max_images_reached') || 'Maximum 5 images allowed',
          { variant: 'warning' }
        );
        return;
      }

      const filesToAdd = acceptedFiles.slice(0, remainingSlots).map((file) =>
        Object.assign(file, {
          preview: URL.createObjectURL(file),
        })
      );

      const updated = [...currentList, ...filesToAdd];
      setValue('images', updated, { shouldValidate: true });
    },
    [setValue, watch, enqueueSnackbar, t]
  );

  const handleRemoveImage = useCallback(
    (targetFile) => {
      const currentList = watch('images') || [];
      const updated = currentList.filter((item) => {
        if (typeof item === 'string' && typeof targetFile === 'string') {
          return item !== targetFile;
        }
        if (item instanceof File && targetFile instanceof File) {
          return item.name !== targetFile.name || item.size !== targetFile.size;
        }
        if (targetFile?.preview && item?.preview) {
          return item.preview !== targetFile.preview;
        }
        return item !== targetFile;
      });
      setValue('images', updated, { shouldValidate: true });
    },
    [setValue, watch]
  );

  // Form Submit
  const onSubmit = handleSubmit(async (formValues) => {
    setLoading(true);
    setErrorMsg('');

    try {
      const payload = {
        title: formValues.title,
        description: formValues.description,
        quantity: Number(formValues.quantity),
        price: Number(formValues.price),
        priceAfterDiscount:
          formValues.priceAfterDiscount !== null &&
          formValues.priceAfterDiscount !== undefined &&
          formValues.priceAfterDiscount !== ''
            ? Number(formValues.priceAfterDiscount)
            : undefined,
        category: formValues.category,
        subCategory: formValues.subCategory,
        brand: formValues.brand,
        availableColors: formValues.availableColors,
        imageCover: formValues.imageCover,
        images: formValues.images,
      };

      if (isEdit && productId) {
        await ProductApiEndpoints.updateProduct(productId, payload);
        enqueueSnackbar(
          t('products.toasts.updated_success') || 'Product updated successfully',
          { variant: 'success' }
        );
        queryClient.invalidateQueries({ queryKey: ['product-details', productId] });
      } else {
        await ProductApiEndpoints.createProduct(payload);
        enqueueSnackbar(
          t('products.toasts.created_success') || 'Product created successfully',
          { variant: 'success' }
        );
      }

      queryClient.invalidateQueries({ queryKey: ['all-products'] });
      handleClose();
    } catch (error) {
      const msg = handleApiError(error, setError);
      setErrorMsg(msg);
      enqueueSnackbar(msg, { variant: 'error' });
    } finally {
      setLoading(false);
    }
  });

  return {
    t,
    isEdit,
    loading,
    fetchingDetails,
    errorMsg,
    methods,
    errors,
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
  };
}
