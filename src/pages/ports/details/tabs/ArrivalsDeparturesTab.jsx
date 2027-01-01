import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { usePortVoyagesList } from "@/hooks/usePortVoyagesList";
import PortsPagination from "@/components/ports/PortsPagination";
import ArrivalsDeparturesFilters from "@/components/ports/arrivals-departures/ArrivalsDeparturesFilters";
import MovementsTable from "@/components/ports/arrivals-departures/MovementsTable";
import { toUnixSeconds } from "@/lib/dateTime";

const FILTER_PARAM_NAMES = [
  "search",
  "vesselName",
  "vesselType",
  "vesselFlag",
  "vesselStatus",
  "vesselImo",
  "arrivalDateFrom",
  "arrivalDateTo",
  "departureDateFrom",
  "departureDateTo",
];

const MOVEMENT_TABS = [
  { value: "all", label: "All movements" },
  { value: "arrival", label: "Arrivals" },
  { value: "departure", label: "Departures" },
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

    // Preserve the inclusive end of the selected day across URL round trips.
    if (value.getHours() || value.getMinutes() || value.getSeconds()) return value.toISOString();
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
    vesselName: params.get("vesselName") ?? "",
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
  const [vesselName, setVesselName] = useState(initialFilters.vesselName);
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
    const nextFilters = readFiltersFromParams(new URLSearchParams(queryString));

    setSearch(nextFilters.search);
    setVesselName(nextFilters.vesselName);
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
    search: appliedFilters.search.trim() || undefined,
    vessel_name: appliedFilters.vesselName.trim() || undefined,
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
      if (vesselName.trim()) params.set("vesselName", vesselName.trim());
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
    setVesselName("");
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

  // One movement row per API record, retaining the API response order.
  // This assumes arrival_port_id identifies the destination port.
  const movements = (data?.items ?? []).map((voyage) => {
    const isArrival = String(voyage.arrival_port_id) === String(portId);

    return {
      id: voyage.id,
      vessel: voyage.ship?.name ?? "Unknown vessel",
      shipId: voyage.ship?.id,
      imo: voyage.ship?.imo,
      vessel_subtype: voyage.ship?.vessel_subtype,
      flag: voyage.ship?.flag,
      status: voyage.navigational_status ?? "—",
      type: isArrival ? "Arrival" : "Departure",
      // timestamp: isArrival ? voyage.arrival_time : voyage.departure_time,
      arrival_time: voyage.arrival_time,
      departure_time: voyage.departure_time,
      route: isArrival
        ? `${voyage.departure_port_name ?? "—"} → ${
            voyage.arrival_port_name ?? port?.name ?? "—"
          }`
        : `${voyage.departure_port_name ?? port?.name ?? "—"} → ${
            voyage.arrival_port_name ?? "—"
          }`,
    };
  });

  return (
    <div className="space-y-2">
      <div>
        {/* <h2 className="text-xl font-semibold text-slate-900">
          Arrivals and departures
        </h2> */}
        <p className=" text-sm text-slate-500">
          Vessel movements{port?.name ? ` at ${port.name}` : ""}.
        </p>
      </div>

      <ArrivalsDeparturesFilters
        movementType={movementType}
        search={search}
        setSearch={setSearch}
        vesselName={vesselName}
        setVesselName={setVesselName}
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

      <div
        role="tablist"
        aria-label="Movement type"
        className="flex gap-1 border-b border-slate-200"
      >
        {MOVEMENT_TABS.map((tab) => {
          const isActive = tab.value === movementType;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              id={`movements-tab-${tab.value}`}
              aria-selected={isActive}
              aria-controls="movements-panel"
              onClick={() => handleMovementTypeChange(tab.value)}
              className={[
                "-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "border-emerald-700 text-emerald-800"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700",
              ].join(" ")}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="movements-panel"
        aria-labelledby={`movements-tab-${movementType}`}
        className="space-y-4"
      >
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
    </div>
  );
}
