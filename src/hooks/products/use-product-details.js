import { useGetProductById } from 'src/services/product/queries';
import { useTranslate } from 'src/locales';

export default function useProductDetails({ open, data = {} }) {
  const { t } = useTranslate();
  const productId = data?._id || data?.id;

  const productQuery = useGetProductById(productId, Boolean(open && productId));

  // If query returns populated details, use it; otherwise fallback to data passed from table
  const product = productQuery?.data?.data || productQuery?.data || data || {};
  const isLoading = productQuery?.isLoading;

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  const formatPrice = (price) => {
    if (price === undefined || price === null || price === '') return '—';
    return `$${Number(price).toLocaleString()}`;
  };

  // Resolve category name (object or string)
  const categoryName =
    typeof product.category === 'object' && product.category
      ? product.category.name
      : product.category || '—';

  // Resolve sub-category name
  const subCategoryName =
    typeof product.subCategory === 'object' && product.subCategory
      ? product.subCategory.name
      : product.subCategory || '—';

  // Resolve brand name
  const brandName =
    typeof product.brand === 'object' && product.brand
      ? product.brand.name
      : product.brand || '—';

  return {
    t,
    product,
    isLoading,
    categoryName,
    subCategoryName,
    brandName,
    formatDate,
    formatPrice,
  };
}
