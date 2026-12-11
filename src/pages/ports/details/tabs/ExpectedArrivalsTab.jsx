import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import { toUnixSeconds } from "@/lib/dateTime";
import { usePortVoyagesList } from "@/hooks/usePortVoyagesList";
import PortsPagination from "@/components/ports/PortsPagination";
import ExpectedArrivalsFilters from "@/components/ports/expected-arrivals/ExpectedArrivalsFilters";
import ExpectedArrivalsTable from "@/components/ports/expected-arrivals/ExpectedArrivalsTable";

const EMPTY_FILTERS = {
  search: "",
  departure_time_from: "",
  departure_time_to: "",
  vessel_type: [],
  vessel_flag: "",
  vessel_status: [],
  vessel_imo: "",
};

function parseUrlDate(value) {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function dateToUrl(value) {
  if (!value) return undefined;

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

const ExpectedArrivalsTab = ({ port, portId }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [page, setPage] = useState(
    Math.max(1, Number(searchParams.get("page")) || 1),
  );
  const [pageSize, setPageSize] = useState(
    Math.max(1, Number(searchParams.get("page_size")) || 20),
  );

  const initialSearch = searchParams.get("vessel_name") ?? "";
  const [search, setSearch] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);

  const initialVesselImo = searchParams.get("vessel_imo") ?? "";
  const [vesselImo, setVesselImo] = useState(initialVesselImo);
  const [appliedVesselImo, setAppliedVesselImo] = useState(initialVesselImo);

  const initialDateRange = {
    from: parseUrlDate(searchParams.get("arrival_from")),
    to: parseUrlDate(searchParams.get("arrival_to")),
  };
  const [dateRange, setDateRange] = useState(initialDateRange);
  const [appliedDateRange, setAppliedDateRange] = useState(initialDateRange);

  const initialFilters = {
    ...EMPTY_FILTERS,
    search: searchParams.get("search") ?? "",
    departure_time_from: searchParams.get("departure_time_from") ?? "",
    departure_time_to: searchParams.get("departure_time_to") ?? "",
    vessel_type: searchParams.getAll("vessel_type"),
    vessel_flag: searchParams.get("vessel_flag") ?? "",
    vessel_status: searchParams.getAll("vessel_status"),
  };
  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);

  const queryFilters = {
    page,
    page_size: pageSize,
    port_type: "arrival",
    arrival_type: "expected",
    sort_by: "id",
    sort_order: "asc",
    search: appliedFilters.search.trim() || undefined,
    vessel_name: appliedSearch.trim() || undefined,
    vessel_imo: appliedVesselImo.trim() || undefined,
    arrival_time_from: toUnixSeconds(appliedDateRange.from),
    arrival_time_to: toUnixSeconds(appliedDateRange.to),
    departure_time_from: toUnixSeconds(appliedFilters.departure_time_from),
    departure_time_to: toUnixSeconds(appliedFilters.departure_time_to),
    vessel_type: appliedFilters.vessel_type.length
      ? appliedFilters.vessel_type
      : undefined,
    vessel_flag: appliedFilters.vessel_flag || undefined,
    navigational_status: appliedFilters.vessel_status.length
      ? appliedFilters.vessel_status
      : undefined,
  };

  const { data, isPending, isError, error, refetch, isFetching } =
    usePortVoyagesList(portId, queryFilters);

  const voyages = data?.items ?? [];
  const total = data?.total ?? 0;
  const pageCount = Math.max(1, data?.pages ?? Math.ceil(total / pageSize));

  function updateUrl(
    nextPage,
    nextPageSize,
    nextSearch,
    nextVesselImo,
    nextDateRange,
    nextFilters,
  ) {
    const params = new URLSearchParams(searchParams);

    for (const key of [
      "page",
      "page_size",
      "search",
      "vessel_name",
      "vessel_imo",
      "arrival_from",
      "arrival_to",
      "departure_time_from",
      "departure_time_to",
      "vessel_type",
      "vessel_flag",
      "vessel_status",
    ]) {
      params.delete(key);
    }

    const generalSearch = nextFilters.search.trim();
    if (generalSearch) params.set("search", generalSearch);

    const trimmedSearch = nextSearch.trim();
    if (trimmedSearch) params.set("vessel_name", trimmedSearch);

    const trimmedImo = nextVesselImo.trim();
    if (trimmedImo) params.set("vessel_imo", trimmedImo);

    const arrivalFrom = dateToUrl(nextDateRange.from);
    const arrivalTo = dateToUrl(nextDateRange.to);
    if (arrivalFrom) params.set("arrival_from", arrivalFrom);
    if (arrivalTo) params.set("arrival_to", arrivalTo);

    if (nextFilters.departure_time_from) {
      params.set("departure_time_from", nextFilters.departure_time_from);
    }
    if (nextFilters.departure_time_to) {
      params.set("departure_time_to", nextFilters.departure_time_to);
    }

    (nextFilters.vessel_type ?? []).forEach((type) =>
      params.append("vessel_type", type),
    );

    if (nextFilters.vessel_flag) {
      params.set("vessel_flag", nextFilters.vessel_flag);
    }

    (nextFilters.vessel_status ?? []).forEach((status) =>
      params.append("vessel_status", status),
    );

    params.set("page", String(nextPage));
    params.set("page_size", String(nextPageSize));
    setSearchParams(params);
  }

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function handleSearch() {
    const nextDateRange = { ...dateRange };
    const nextFilters = { ...filters, search: filters.search.trim() };
    setFilters(nextFilters);

    setAppliedSearch(search);
    setAppliedVesselImo(vesselImo);
    setAppliedDateRange(nextDateRange);
    setAppliedFilters(nextFilters);
    setPage(1);

    updateUrl(
      1,
      pageSize,
      search,
      vesselImo,
      nextDateRange,
      nextFilters,
    );
  }

  function handleResetFilters() {
    const clearedFilters = {
      ...EMPTY_FILTERS,
      vessel_type: [],
      vessel_status: [],
    };

    setFilters(clearedFilters);
    setAppliedFilters(clearedFilters);
    setDateRange({});
    setAppliedDateRange({});
    setSearch("");
    setAppliedSearch("");
    setVesselImo("");
    setAppliedVesselImo("");
    setPage(1);

    updateUrl(1, pageSize, "", "", {}, clearedFilters);
  }

  function handlePageChange(nextPage) {
    const resolvedPage =
      typeof nextPage === "function" ? nextPage(page) : Number(nextPage);
    const safePage = Math.max(1, Math.min(resolvedPage, pageCount));

    setPage(safePage);
    updateUrl(
      safePage,
      pageSize,
      appliedSearch,
      appliedVesselImo,
      appliedDateRange,
      appliedFilters,
    );
  }

  function handlePageSizeChange(size) {
    const nextPageSize = Math.max(1, Number(size) || 20);

    setPageSize(nextPageSize);
    setPage(1);
    updateUrl(
      1,
      nextPageSize,
      appliedSearch,
      appliedVesselImo,
      appliedDateRange,
      appliedFilters,
    );
  }

  return (
    <div className="space-y-2">
      <div>
        {/* <h2 className="text-xl font-semibold text-slate-900">
          Expected arrivals
        </h2> */}
        <p className="text-sm text-slate-500">
          Vessels expected to arrive{port?.name ? ` at ${port.name}` : ""}.
        </p>
      </div>

      <ExpectedArrivalsFilters
        search={search}
        setSearch={setSearch}
        vesselImo={vesselImo}
        setVesselImo={setVesselImo}
        dateRange={dateRange}
        setDateRange={setDateRange}
        filters={filters}
        updateFilter={updateFilter}
        onSearch={handleSearch}
        onReset={handleResetFilters}
      />

      <ExpectedArrivalsTable
        voyages={voyages}
        isPending={isPending}
        isError={isError}
        error={error}
        isFetching={isFetching}
        // onRefresh={refetch}
      />

      <PortsPagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        total={total}
        isPending={isPending}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
      />
    </div>
  );
};

export default ExpectedArrivalsTab;