import { useMemo } from "react";

export default function useFilter(data, query, filterFn) {
  return useMemo(() => {
    if (!query) return data;

    return data.filter((item) => filterFn(item, query));
  }, [data, query, filterFn]);
}