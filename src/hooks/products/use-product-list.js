import { useEffect, useMemo } from 'react';
import { useGetAllProducts } from 'src/services/product/queries';
import { useGetAllCategories } from 'src/services/category/queries';
import { useGetAllBrands } from 'src/services/brand/queries';
import { useTranslate } from 'src/locales';
import { useTable } from 'src/components/table';

export default function useProductList(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters } = props;

  const TABLE_HEAD = useMemo(
    () => [
      { id: 'title', label: t('products.table.product') || 'Product', width: 280 },
      { id: 'price', label: t('products.table.price') || 'Price', width: 160 },
      { id: 'category', label: t('products.table.category') || 'Category', width: 160 },
      { id: 'brand', label: t('products.table.brand') || 'Brand', width: 150 },
      { id: 'quantity', label: t('products.table.stock') || 'Stock', width: 120 },
      { id: 'createdAt', label: t('products.table.created_at') || 'Created Date', width: 160 },
      { id: '', width: 88 },
    ],
    [t]
  );

  const {
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
  } = useTable({
    defaultOrderBy: 'title',
    defaultRowsPerPage: 10,
  });

  const denseHeight = dense ? 60 : 72;

  // Categories & Brands lookup data
  const categoriesQuery = useGetAllCategories({ limit: 100 });
  const brandsQuery = useGetAllBrands({ limit: 100 });

  const categoriesList = useMemo(() => {
    const raw = categoriesQuery?.data;
    if (Array.isArray(raw?.data)) return raw.data;
    if (Array.isArray(raw)) return raw;
    return [];
  }, [categoriesQuery?.data]);

  const brandsList = useMemo(() => {
    const raw = brandsQuery?.data;
    if (Array.isArray(raw?.data)) return raw.data;
    if (Array.isArray(raw)) return raw;
    return [];
  }, [brandsQuery?.data]);

  const categoryMap = useMemo(() => {
    const map = {};
    categoriesList.forEach((cat) => {
      map[cat._id || cat.id] = cat.name;
    });
    return map;
  }, [categoriesList]);

  const brandMap = useMemo(() => {
    const map = {};
    brandsList.forEach((b) => {
      map[b._id || b.id] = b.name;
    });
    return map;
  }, [brandsList]);

  // Reset page when search or any filter changes
  useEffect(() => {
    setPage(1);
  }, [
    searchValue,
    filters?.category,
    filters?.brand,
    filters?.minPrice,
    filters?.maxPrice,
    setPage,
  ]);

  const queryPage = debouncedSearchValue ? 1 : page;

  const productsData = useGetAllProducts({
    page: queryPage,
    limit: rowsPerPage,
    search: debouncedSearchValue || undefined,
    category: filters?.category || undefined,
    brand: filters?.brand || undefined,
    minPrice: filters?.minPrice !== '' ? filters?.minPrice : undefined,
    maxPrice: filters?.maxPrice !== '' ? filters?.maxPrice : undefined,
  });

  useEffect(() => {
    const rawData = productsData?.data;
    if (rawData) {
      if (rawData.pagination) {
        setPaginationData({
          count: rawData.pagination.count || 0,
          total_pages: rawData.pagination.totalPages || 1,
        });
      }

      if (Array.isArray(rawData.data)) {
        setTableData(rawData.data);
      } else if (Array.isArray(rawData)) {
        setTableData(rawData);
      } else {
        setTableData([]);
      }
    }
  }, [productsData?.data, setPaginationData, setTableData]);

  return {
    t,
    TABLE_HEAD,
    dense,
    order,
    page,
    setPage,
    orderBy,
    rowsPerPage,
    selected,
    onChangePage,
    onChangeRowsPerPage,
    paginationData,
    setPaginationData,
    tableData,
    setTableData,
    denseHeight,
    productsData,
    categoryMap,
    brandMap,
    categoriesList,
    brandsList,
  };
}
