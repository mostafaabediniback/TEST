import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { usePortVoyagesList } from "@/hooks/usePortVoyagesList";
import PortsPagination from "@/components/ports/PortsPagination";
import ArrivalsDeparturesFilters from "@/components/ports/arrivals-departures/ArrivalsDeparturesFilters";
import MovementsTable from "@/components/ports/arrivals-departures/MovementsTable";
import { toUnixSeconds } from "@/lib/dateTime";

const FILTER_PARAM_NAMES = [
  "search",
  "vesselType",
  "vesselFlag",
  "vesselStatus",
  "vesselImo",
  "arrivalDateFrom",
  "arrivalDateTo",
  "departureDateFrom",
  "departureDateTo",
];

function dateFromUrl(value) {
  if (!value) return undefined;

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (dateOnly) {
    return new Date(
      Number(dateOnly[1]),
      Number(dateOnly[2]) - 1,
      Number(dateOnly[3]),
    );
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function dateToUrl(value) {
  if (!value) return "";

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return "";

    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  return String(value);
}

function readFiltersFromParams(params) {
  return {
    search: params.get("search") ?? "",
    vesselType: params.getAll("vesselType"),
    vesselFlag: params.get("vesselFlag") ?? "",
    vesselStatus: params.getAll("vesselStatus"),
    vesselImo: params.get("vesselImo") ?? "",
    arrivalDateFrom: dateFromUrl(params.get("arrivalDateFrom")),
    arrivalDateTo: dateFromUrl(params.get("arrivalDateTo")),
    departureDateFrom: dateFromUrl(params.get("departureDateFrom")),
    departureDateTo: dateFromUrl(params.get("departureDateTo")),
  };
}

export function ArrivalsDeparturesTab({ port, portId }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryString = searchParams.toString();

  const rawMovementType = searchParams.get("movementType");
  const movementType = ["all", "arrival", "departure"].includes(rawMovementType)
    ? rawMovementType
    : "all";

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const pageSize = Math.max(1, Number(searchParams.get("pageSize")) || 20);

  const initialFilters = readFiltersFromParams(searchParams);

  const [search, setSearch] = useState(initialFilters.search);
  const [vesselType, setVesselType] = useState(initialFilters.vesselType);
  const [vesselFlag, setVesselFlag] = useState(initialFilters.vesselFlag);
  const [vesselStatus, setVesselStatus] = useState(initialFilters.vesselStatus);
  const [vesselImo, setVesselImo] = useState(initialFilters.vesselImo);
  const [arrivalDateFrom, setArrivalDateFrom] = useState(
    initialFilters.arrivalDateFrom,
  );
  const [arrivalDateTo, setArrivalDateTo] = useState(
    initialFilters.arrivalDateTo,
  );
  const [departureDateFrom, setDepartureDateFrom] = useState(
    initialFilters.departureDateFrom,
  );
  const [departureDateTo, setDepartureDateTo] = useState(
    initialFilters.departureDateTo,
  );

  useEffect(() => {
    const nextFilters = readFiltersFromParams(
      new URLSearchParams(queryString),
    );

    setSearch(nextFilters.search);
    setVesselType(nextFilters.vesselType);
    setVesselFlag(nextFilters.vesselFlag);
    setVesselStatus(nextFilters.vesselStatus);
    setVesselImo(nextFilters.vesselImo);
    setArrivalDateFrom(nextFilters.arrivalDateFrom);
    setArrivalDateTo(nextFilters.arrivalDateTo);
    setDepartureDateFrom(nextFilters.departureDateFrom);
    setDepartureDateTo(nextFilters.departureDateTo);
  }, [queryString]);

  const appliedFilters = readFiltersFromParams(searchParams);

  const queryFilters = {
    page,
    page_size: pageSize,
    port_type: movementType,
    ...(movementType !== "departure" && { arrival_type: "arrived" }),
    vessel_name: appliedFilters.search || undefined,
    vessel_type: appliedFilters.vesselType.length
      ? appliedFilters.vesselType
      : undefined,
    vessel_flag: appliedFilters.vesselFlag || undefined,
    vessel_status: appliedFilters.vesselStatus.length
      ? appliedFilters.vesselStatus
      : undefined,
    vessel_imo: appliedFilters.vesselImo || undefined,
    ...(movementType !== "departure" && {
      arrival_time_from: toUnixSeconds(appliedFilters.arrivalDateFrom),
      arrival_time_to: toUnixSeconds(appliedFilters.arrivalDateTo),
    }),
    ...(movementType !== "arrival" && {
      departure_time_from: toUnixSeconds(appliedFilters.departureDateFrom),
      departure_time_to: toUnixSeconds(appliedFilters.departureDateTo),
    }),
    sort_by: "id",
    sort_order: "asc",
  };

  const { data, isPending, isError, error } = usePortVoyagesList(
    portId,
    queryFilters,
  );

  const total = data?.total ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  function updateUrl(updater) {
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      updater(nextParams);
      return nextParams;
    });
  }

  function handlePageChange(nextPage) {
    const pageNumber = Number(nextPage);
    if (!Number.isFinite(pageNumber) || pageNumber < 1) return;

    updateUrl((params) => {
      params.set("page", String(Math.floor(pageNumber)));
    });
  }

  function handlePageSizeChange(nextPageSize) {
    const size = Number(nextPageSize);
    if (!Number.isFinite(size) || size < 1) return;

    updateUrl((params) => {
      params.set("pageSize", String(Math.floor(size)));
      params.set("page", "1");
    });
  }

  function handleMovementTypeChange(value) {
    updateUrl((params) => {
      params.set("movementType", value);
      params.set("page", "1");
    });
  }

  function handleSearch(event) {
    event.preventDefault();

    updateUrl((params) => {
      FILTER_PARAM_NAMES.forEach((name) => params.delete(name));

      const trimmedSearch = search.trim();
      const trimmedFlag = vesselFlag.trim();
      const trimmedImo = vesselImo.trim();

      if (trimmedSearch) params.set("search", trimmedSearch);
      if (trimmedFlag) params.set("vesselFlag", trimmedFlag);
      if (trimmedImo) params.set("vesselImo", trimmedImo);

      vesselType.forEach((type) => {
        if (type) params.append("vesselType", type);
      });

      vesselStatus.forEach((status) => {
        if (status) params.append("vesselStatus", status);
      });

      const dateFilters = {
        arrivalDateFrom,
        arrivalDateTo,
        departureDateFrom,
        departureDateTo,
      };

      Object.entries(dateFilters).forEach(([name, value]) => {
        const urlValue = dateToUrl(value);
        if (urlValue) params.set(name, urlValue);
      });

      params.set("page", "1");
    });
  }

  function handleReset() {
    setSearch("");
    setVesselType([]);
    setVesselFlag("");
    setVesselStatus([]);
    setVesselImo("");
    setArrivalDateFrom(undefined);
    setArrivalDateTo(undefined);
    setDepartureDateFrom(undefined);
    setDepartureDateTo(undefined);

    updateUrl((params) => {
      FILTER_PARAM_NAMES.forEach((name) => params.delete(name));
      params.set("page", "1");
    });
  }

  const movements = (data?.items ?? [])
    .flatMap((voyage) => {
      const common = {
        vessel: voyage.ship?.name ?? "Unknown vessel",
        shipId: voyage.ship?.id,
        imo: voyage.ship?.imo,
        flag: voyage.ship?.flag,
        status: voyage.navigational_status ?? "—",
      };

      const rows = [];

      if (
        (movementType === "all" || movementType === "arrival") &&
        voyage.arrival_time != null
      ) {
        rows.push({
          ...common,
          id: `arrival-${voyage.id}`,
          type: "Arrival",
          timestamp: voyage.arrival_time,
          route: `${voyage.departure_port_name ?? "—"} → ${
            voyage.arrival_port_name ?? port?.name ?? "—"
          }`,
        });
      }

      if (
        (movementType === "all" || movementType === "departure") &&
        voyage.departure_time != null
      ) {
        rows.push({
          ...common,
          id: `departure-${voyage.id}`,
          type: "Departure",
          timestamp: voyage.departure_time,
          route: `${voyage.departure_port_name ?? port?.name ?? "—"} → ${
            voyage.arrival_port_name ?? "—"
          }`,
        });
      }

      return rows;
    })
    .sort((a, b) => Number(b.timestamp) - Number(a.timestamp));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Arrivals and departures
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Vessel movements{port?.name ? ` at ${port.name}` : ""}.
        </p>
      </div>

      <ArrivalsDeparturesFilters
        movementType={movementType}
        onMovementTypeChange={handleMovementTypeChange}
        search={search}
        setSearch={setSearch}
        vesselType={vesselType}
        setVesselType={setVesselType}
        vesselFlag={vesselFlag}
        setVesselFlag={setVesselFlag}
        vesselStatus={vesselStatus}
        setVesselStatus={setVesselStatus}
        vesselImo={vesselImo}
        setVesselImo={setVesselImo}
        arrivalDateFrom={arrivalDateFrom}
        setArrivalDateFrom={setArrivalDateFrom}
        arrivalDateTo={arrivalDateTo}
        setArrivalDateTo={setArrivalDateTo}
        departureDateFrom={departureDateFrom}
        setDepartureDateFrom={setDepartureDateFrom}
        departureDateTo={departureDateTo}
        setDepartureDateTo={setDepartureDateTo}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <MovementsTable
        movements={movements}
        isPending={isPending}
        isError={isError}
        error={error}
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
}