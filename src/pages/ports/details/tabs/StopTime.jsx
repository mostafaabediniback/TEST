import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { toUnixSeconds } from "@/lib/dateTime";
import { usePortShipsTimeline } from "@/hooks/usePortShipsTimeline";

import StopTimeFilters from "@/components/ports/stop-time/StopTimeFilters";
import StopTimeTable from "@/components/ports/stop-time/StopTimeTable";

const DEFAULT_PORT_ID = 22333;
const DEFAULT_PAGE_SIZE = 20;

const DEFAULT_FILTERS = {
  search: "",
  portType: "all",
  arrivalType: "all",
  status: [],
  vesselType: [],
  vesselFlag: [],
  vesselStatus: [],
  vesselName: "",
  vesselImo: "",
  vesselImoLike: "",
  vesselSpeedMin: "",
  vesselSpeedMax: "",
  departurePortId: "",
  arrivalPortId: "",
  arrivalDateFrom: undefined,
  arrivalDateTo: undefined,
  departureDateFrom: undefined,
  departureDateTo: undefined,
};

function positiveInteger(value, fallback) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function optionalInteger(value) {
  if (value === "" || value == null) return undefined;

  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : undefined;
}

function parseDate(value) {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function readFilters(params) {
  return {
    ...DEFAULT_FILTERS,
    search: params.get("search") ?? "",
    portType: params.get("port_type") ?? DEFAULT_FILTERS.portType,
    arrivalType: params.get("arrival_type") ?? DEFAULT_FILTERS.arrivalType,
    status: params.getAll("status"),
    vesselType: params.getAll("vessel_type"),
    vesselFlag: params.getAll("vessel_flag"),
    vesselStatus: params.getAll("vessel_status"),
    vesselName: params.get("vessel_name") ?? "",
    vesselImo: params.get("vessel_imo") ?? "",
    vesselImoLike: params.get("vessel_imo_like") ?? "",
    vesselSpeedMin: params.get("vessel_speed_min") ?? "",
    vesselSpeedMax: params.get("vessel_speed_max") ?? "",
    departurePortId: params.get("departure_port_id") ?? "",
    arrivalPortId: params.get("arrival_port_id") ?? "",
    arrivalDateFrom: parseDate(params.get("arrival_time_from")),
    arrivalDateTo: parseDate(params.get("arrival_time_to")),
    departureDateFrom: parseDate(params.get("departure_time_from")),
    departureDateTo: parseDate(params.get("departure_time_to")),
  };
}

function toDateParam(date) {
  if (!date) return "";
  return date instanceof Date ? date.toISOString() : String(date);
}

export default function StopTime({ portId = DEFAULT_PORT_ID }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryString = searchParams.toString();

  const page = positiveInteger(searchParams.get("page"), 1);
  const pageSize = Math.min(
    100,
    positiveInteger(searchParams.get("page_size"), DEFAULT_PAGE_SIZE),
  );

  const initialFilters = readFilters(new URLSearchParams(queryString));

  const [filters, setFilters] = useState(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState(initialFilters);
  const [dateRange, setDateRange] = useState(
    initialFilters.arrivalDateFrom || initialFilters.arrivalDateTo
      ? {
          from: initialFilters.arrivalDateFrom,
          to: initialFilters.arrivalDateTo,
        }
      : undefined,
  );

  useEffect(() => {
    const nextFilters = readFilters(new URLSearchParams(queryString));

    setFilters(nextFilters);
    setAppliedFilters(nextFilters);
    setDateRange(
      nextFilters.arrivalDateFrom || nextFilters.arrivalDateTo
        ? {
            from: nextFilters.arrivalDateFrom,
            to: nextFilters.arrivalDateTo,
          }
        : undefined,
    );
  }, [queryString]);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  const dateOptions = useMemo(
    () => ({
      arrival_time_from: toUnixSeconds(appliedFilters.arrivalDateFrom),
      arrival_time_to: toUnixSeconds(appliedFilters.arrivalDateTo),
      departure_time_from: toUnixSeconds(appliedFilters.departureDateFrom),
      departure_time_to: toUnixSeconds(appliedFilters.departureDateTo),
    }),
    [appliedFilters],
  );

  const queryFilters = useMemo(() => {
    const result = {
      page,
      page_size: pageSize,
      port_type: appliedFilters.portType,
      arrival_type: appliedFilters.arrivalType,
      sort_by: "id",
      sort_order: "asc",
      ...dateOptions,
    };

    if (appliedFilters.status.length) {
      result.status = appliedFilters.status;
    }

    if (appliedFilters.vesselType.length) {
      result.vessel_type = appliedFilters.vesselType;
    }

    if (appliedFilters.vesselFlag.length) {
      result.vessel_flag = appliedFilters.vesselFlag;
    }

    if (appliedFilters.vesselStatus.length) {
      result.vessel_status = appliedFilters.vesselStatus;
    }

    const vesselImo = optionalInteger(appliedFilters.vesselImo);
    const speedMin = optionalInteger(appliedFilters.vesselSpeedMin);
    const speedMax = optionalInteger(appliedFilters.vesselSpeedMax);
    const departurePortId = optionalInteger(appliedFilters.departurePortId);
    const arrivalPortId = optionalInteger(appliedFilters.arrivalPortId);

    if (appliedFilters.search.trim()) result.search = appliedFilters.search.trim();

    if (appliedFilters.vesselName.trim()) {
      result.vessel_name = appliedFilters.vesselName.trim();
    }

    if (vesselImo !== undefined && vesselImo > 0) {
      result.vessel_imo = vesselImo;
    }

    if (appliedFilters.vesselImoLike.trim()) {
      result.vessel_imo_like = appliedFilters.vesselImoLike.trim();
    }

    if (speedMin !== undefined) result.vessel_speed_min = speedMin;
    if (speedMax !== undefined) result.vessel_speed_max = speedMax;

    if (departurePortId !== undefined && departurePortId > 0) {
      result.departure_port_id = departurePortId;
    }

    if (arrivalPortId !== undefined && arrivalPortId > 0) {
      result.arrival_port_id = arrivalPortId;
    }

    if (
      result.vessel_speed_min !== undefined &&
      result.vessel_speed_max !== undefined &&
      result.vessel_speed_min > result.vessel_speed_max
    ) {
      delete result.vessel_speed_min;
      delete result.vessel_speed_max;
    }

    return result;
  }, [appliedFilters, dateOptions, page, pageSize]);

  const { data, isPending, isError, error } = usePortShipsTimeline(
    portId,
    queryFilters,
  );

  function handleSearch(event) {
    event.preventDefault();

    const nextFilters = {
      ...filters,
      arrivalDateFrom: dateRange?.from,
      arrivalDateTo: dateRange?.to,
    };

    const minSpeed = optionalInteger(nextFilters.vesselSpeedMin);
    const maxSpeed = optionalInteger(nextFilters.vesselSpeedMax);

    if (
      minSpeed !== undefined &&
      maxSpeed !== undefined &&
      minSpeed > maxSpeed
    ) {
      return;
    }

    setAppliedFilters(nextFilters);

    setSearchParams((current) => {
      const params = new URLSearchParams(current);

      [
        "status",
        "vessel_type",
        "vessel_flag",
        "vessel_status",
        "search",
        "vessel_name",
        "vessel_imo",
        "vessel_imo_like",
        "vessel_speed_min",
        "vessel_speed_max",
        "departure_port_id",
        "arrival_port_id",
        "arrival_time_from",
        "arrival_time_to",
        "departure_time_from",
        "departure_time_to",
      ].forEach((key) => params.delete(key));

      params.set("port_type", nextFilters.portType);
      params.set("arrival_type", nextFilters.arrivalType);

      const arrayParams = [
        ["status", nextFilters.status],
        ["vessel_type", nextFilters.vesselType],
        ["vessel_flag", nextFilters.vesselFlag],
        ["vessel_status", nextFilters.vesselStatus],
      ];

      arrayParams.forEach(([key, values]) => {
        values.forEach((value) => params.append(key, value));
      });

      const scalarParams = {
        search: nextFilters.search.trim(),
        vessel_name: nextFilters.vesselName.trim(),
        vessel_imo: optionalInteger(nextFilters.vesselImo),
        vessel_imo_like: nextFilters.vesselImoLike.trim(),
        vessel_speed_min: minSpeed,
        vessel_speed_max: maxSpeed,
        departure_port_id: optionalInteger(nextFilters.departurePortId),
        arrival_port_id: optionalInteger(nextFilters.arrivalPortId),
        arrival_time_from: toDateParam(nextFilters.arrivalDateFrom),
        arrival_time_to: toDateParam(nextFilters.arrivalDateTo),
      };

      Object.entries(scalarParams).forEach(([key, value]) => {
        if (value !== undefined && value !== "") {
          params.set(key, String(value));
        }
      });

      params.set("page", "1");
      params.set("page_size", String(pageSize));
      return params;
    });
  }

  function handleReset() {
    setFilters({ ...DEFAULT_FILTERS });
    setAppliedFilters({ ...DEFAULT_FILTERS });
    setDateRange(undefined);

    setSearchParams((current) => {
      const params = new URLSearchParams(current);

      [
        "status",
        "vessel_type",
        "vessel_flag",
        "vessel_status",
        "search",
        "vessel_name",
        "vessel_imo",
        "vessel_imo_like",
        "vessel_speed_min",
        "vessel_speed_max",
        "departure_port_id",
        "arrival_port_id",
        "arrival_time_from",
        "arrival_time_to",
        "departure_time_from",
        "departure_time_to",
      ].forEach((key) => params.delete(key));

      params.set("port_type", "all");
      params.set("arrival_type", "all");
      params.set("page", "1");
      params.set("page_size", String(pageSize));
      return params;
    });
  }

  function handlePageChange(nextPage) {
    const validPage = positiveInteger(nextPage, 1);

    setSearchParams((current) => {
      const params = new URLSearchParams(current);
      params.set("page", String(validPage));
      return params;
    });
  }

  function handlePageSizeChange(nextSize) {
    const validSize = Math.min(
      100,
      positiveInteger(nextSize, DEFAULT_PAGE_SIZE),
    );

    setSearchParams((current) => {
      const params = new URLSearchParams(current);
      params.set("page_size", String(validSize));
      params.set("page", "1");
      return params;
    });
  }

  return (
    <div className="space-y-5">
      <div>
        {/* <h2 className="text-xl font-semibold text-slate-900">Stop time</h2> */}
        <p className=" text-sm text-slate-500">
          Vessel status periods and durations at this port.
        </p>
      </div>

      <StopTimeFilters
        filters={filters}
        onChange={updateFilter}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        pageSize={pageSize}
        onPageSizeChange={handlePageSizeChange}
        onSearch={handleSearch}
        onReset={handleReset}
      />

<StopTimeTable
  data={data}
  isPending={isPending}
  isError={isError}
  error={error}
  page={page}
  pageSize={pageSize}
  onPageChange={handlePageChange}
  onPageSizeChange={handlePageSizeChange}
/>
    </div>
  );
}