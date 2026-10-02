import { useEffect, useMemo, useState } from 'react';
import { useGetAllProducts } from 'src/services/product/queries';
import { useGetAllCategories } from 'src/services/category/queries';
import { useGetAllBrands } from 'src/services/brand/queries';
import { useTranslate } from 'src/locales';

export default function useProductGridView(props) {
  const { t } = useTranslate();
  const { searchValue, debouncedSearchValue, filters } = props;

  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
  });

  const [resultsToShow, setResultsToShow] = useState([]);

  // Categories & Brands lookup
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

  useEffect(() => {
    setPagination((prev) => ({
      ...prev,
      page: 1,
    }));
    setResultsToShow([]);
  }, [
    searchValue,
    filters?.category,
    filters?.brand,
    filters?.minPrice,
    filters?.maxPrice,
  ]);

  const productsData = useGetAllProducts({
    page: pagination.page,
    limit: pagination.limit,
    search: debouncedSearchValue || undefined,
    category: filters?.category || undefined,
    brand: filters?.brand || undefined,
    minPrice: filters?.minPrice !== '' ? filters?.minPrice : undefined,
    maxPrice: filters?.maxPrice !== '' ? filters?.maxPrice : undefined,
  });

  const isLoading = productsData?.isLoading;
  const isFetching = productsData?.isFetching;
  const rawData = productsData?.data;

  useEffect(() => {
    if (rawData) {
      const items = Array.isArray(rawData.data)
        ? rawData.data
        : Array.isArray(rawData)
        ? rawData
        : [];

      if (pagination.page === 1) {
        setResultsToShow(items);
      } else {
        setResultsToShow((prev) => {
          const existingIds = new Set(prev.map((i) => i._id));
          const newItems = items.filter((i) => !existingIds.has(i._id));
          return [...prev, ...newItems];
        });
      }
    }
  }, [rawData, pagination.page]);

  const totalPages = rawData?.pagination?.totalPages || 1;

  const handleLoadMore = () => {
    if (!isLoading && totalPages > pagination.page) {
      setPagination((prev) => ({
        ...prev,
        page: prev.page + 1,
      }));
    }
  };

  return {
    t,
    pagination,
    setPagination,
    resultsToShow,
    isLoading,
    isFetching,
    productsData,
    categoryMap,
    brandMap,
    handleLoadMore,
  };
}
