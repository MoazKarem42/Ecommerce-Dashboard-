import { useEffect, useState } from 'react';
import { useGetAllAbout } from 'src/services/about/queries';
import { useTranslate } from 'src/locales';

export default function useAboutGridView(props = {}) {
  const { t } = useTranslate();
  const { debouncedSearchValue } = props;

  const [resultsToShow, setResultsToShow] = useState([]);

  const aboutQuery = useGetAllAbout();
  const isLoading = aboutQuery?.isLoading;
  const isFetching = aboutQuery?.isFetching;
  const rawData = aboutQuery?.data;

  useEffect(() => {
    if (rawData) {
      let items = Array.isArray(rawData?.data)
        ? rawData.data
        : Array.isArray(rawData)
        ? rawData
        : [];

      if (debouncedSearchValue) {
        const query = debouncedSearchValue.toLowerCase();
        items = items.filter(
          (item) =>
            item.title?.toLowerCase().includes(query) ||
            item.description?.toLowerCase().includes(query)
        );
      }

      setResultsToShow(items);
    }
  }, [rawData, debouncedSearchValue]);

  return {
    t,
    resultsToShow,
    isLoading,
    isFetching,
    aboutQuery,
  };
}
