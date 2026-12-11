import { useMemo } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getPorts } from "@/api/ports";
import { getShips } from "@/api/ships";

const PAGE_SIZE = 8;

export function getSearchRows(data) {
  const rows = Array.isArray(data)
    ? data
    : data?.items ?? data?.results ?? data?.data;
  return Array.isArray(rows) ? rows : [];
}

export function getNextSearchPage(lastPage, lastPageParam) {
  const rows = getSearchRows(lastPage);
  if (!rows.length) return undefined;

  const totalPages = lastPage?.pages ?? lastPage?.total_pages;
  if (totalPages != null && Number.isFinite(Number(totalPages))) {
    return lastPageParam < Number(totalPages) ? lastPageParam + 1 : undefined;
  }

  const total = lastPage?.total;
  if (total != null && Number.isFinite(Number(total))) {
    return lastPageParam * PAGE_SIZE < Number(total) ? lastPageParam + 1 : undefined;
  }

  return rows.length >= PAGE_SIZE ? lastPageParam + 1 : undefined;
}

export function mergeSearchPages(pages, type) {
  const seen = new Set();
  return (pages ?? []).flatMap(getSearchRows).filter((item) => {
    const id = type === "port" ? item?.id ?? item?.port_id : item?.id;
    if (id == null || seen.has(String(id))) return false;
    seen.add(String(id));
    return true;
  });
}

export function useAppSearch({ query, type, enabled }) {
  const isShip = type === "ship";
  const isImoSearch = isShip && /^\d+$/.test(query);
  const search = useInfiniteQuery({
    queryKey: ["app-search", type, enabled ? query : ""],
    initialPageParam: 1,
    enabled: enabled && Boolean(query),
    queryFn: ({ pageParam, signal }) => {
      const params = {
        page: pageParam,
        page_size: PAGE_SIZE,
        sort_by: "id",
        sort_order: isShip ? "desc" : "asc",
        ...(isImoSearch ? { imo_like: Number(query) } : { name: query }),
      };

      return isShip ? getShips(params, { signal }) : getPorts(params, { signal });
    },
    getNextPageParam: getNextSearchPage,
    staleTime: 60_000,
    gcTime: 120_000,
    refetchOnWindowFocus: false,
    retry: false,
  });

  const items = useMemo(
    () => mergeSearchPages(search.data?.pages, type),
    [search.data?.pages, type],
  );

  function showMore() {
    if (enabled && search.hasNextPage && !search.isFetching) {
      search.fetchNextPage({ cancelRefetch: false });
    }
  }

  return {
    items,
    loading: enabled && search.isPending && search.isFetching,
    loadingMore: search.isFetchingNextPage,
    hasMore: search.hasNextPage,
    isError: search.isError,
    showMore,
    retry: () => search.isFetchNextPageError ? search.fetchNextPage({ cancelRefetch: false }) : search.refetch(),
  };
}
