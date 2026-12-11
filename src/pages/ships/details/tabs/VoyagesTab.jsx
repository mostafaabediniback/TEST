import { Input } from "@/components/ui/input";
import TableFilters from "@/components/shared/TableFilters";
import DataTable from "@/components/shared/DataTable";
import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Ship } from "lucide-react";

import { Card } from "@/components/ui/card";
import { TableCell, TableHead, TableRow } from "@/components/ui/table";
import PortsPagination from "@/components/ports/PortsPagination";
import DateRangeFilter from "@/components/DateRangeFilter";
import PortNameDropdown from "@/components/PortNameDropdown";
import { useLocale } from "@/context/LocaleContext";
import { formatTimestamp, toUnixSeconds } from "@/lib/dateTime";
import { useShipVoyages } from "@/hooks/useShipVoyages";

const FILTER_PARAMS = [
  "search",
  "voyage_id",
  "departure_port_id",
  "arrival_port_id",
  "departure_time_from",
  "departure_time_to",
  "arrival_time_from",
  "arrival_time_to",
];

const createEmptyFilters = () => ({
  search: "",
  id: "",
  departure_port_id: "",
  arrival_port_id: "",
  departureRange: {},
  arrivalRange: {},
});

function optionalNumber(value) {
  if (value === "" || value == null) return undefined;

  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function positiveInteger(value, fallback) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 ? number : fallback;
}

function dateFromUnix(value) {
  const seconds = optionalNumber(value);
  return seconds == null ? undefined : new Date(seconds * 1000);
}

function getFiltersFromParams(params) {
  return {
    search: params.get("search") ?? "",
    id: params.get("voyage_id") ?? "",
    departure_port_id: params.get("departure_port_id") ?? "",
    arrival_port_id: params.get("arrival_port_id") ?? "",
    departureRange: {
      from: dateFromUnix(params.get("departure_time_from")),
      to: dateFromUnix(params.get("departure_time_to")),
    },
    arrivalRange: {
      from: dateFromUnix(params.get("arrival_time_from")),
      to: dateFromUnix(params.get("arrival_time_to")),
    },
  };
}

function getAppliedFilters(params) {
  const values = {
    search: params.get("search")?.trim() || undefined,
    id: optionalNumber(params.get("voyage_id")),
    departure_port_id: optionalNumber(params.get("departure_port_id")),
    arrival_port_id: optionalNumber(params.get("arrival_port_id")),
    departure_time_from: optionalNumber(params.get("departure_time_from")),
    departure_time_to: optionalNumber(params.get("departure_time_to")),
    arrival_time_from: optionalNumber(params.get("arrival_time_from")),
    arrival_time_to: optionalNumber(params.get("arrival_time_to")),
  };

  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => value != null),
  );
}

export default function VoyagesTab({ voyage }) {
  const { formatNumber } = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();
  const { state: navigationState } = useLocation();

  const shipId = voyage?.vessel_id ?? voyage?.id;
  const page = positiveInteger(searchParams.get("page"), 1);
  const pageSize = positiveInteger(searchParams.get("page_size"), 20);
  const appliedFilters = getAppliedFilters(searchParams);

  const [filters, setFilters] = useState(() =>
    getFiltersFromParams(searchParams),
  );

  // Keep the form in sync with URL changes, including browser back/forward.
  useEffect(() => {
    setFilters(getFiltersFromParams(searchParams));
  }, [searchParams]);

  const { data, isPending, isError, error } = useShipVoyages({
    shipId,
    page,
    page_size: pageSize,
    sort_by: "id",
    sort_order: "desc",
    ...appliedFilters,
  });

  const rows = data?.items ?? [];
  const total = data?.total ?? 0;
  const pageCount = Math.max(1, data?.pages ?? Math.ceil(total / pageSize));

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function applyFilters(event) {
    event.preventDefault();

    const nextFilters = {
      search: filters.search.trim() || undefined,
      voyage_id: optionalNumber(filters.id),
      departure_port_id: optionalNumber(filters.departure_port_id),
      arrival_port_id: optionalNumber(filters.arrival_port_id),
      departure_time_from: toUnixSeconds(filters.departureRange?.from),
      departure_time_to: toUnixSeconds(filters.departureRange?.to),
      arrival_time_from: toUnixSeconds(filters.arrivalRange?.from),
      arrival_time_to: toUnixSeconds(filters.arrivalRange?.to),
    };

    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);

        FILTER_PARAMS.forEach((key) => next.delete(key));

        Object.entries(nextFilters).forEach(([key, value]) => {
          if (value != null) next.set(key, String(value));
        });

        next.set("page", "1");
        return next;
      },
      { replace: true, state: navigationState },
    );
  }

  function resetFilters() {
    setFilters(createEmptyFilters());

    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);

        FILTER_PARAMS.forEach((key) => next.delete(key));
        next.set("page", "1");

        return next;
      },
      { replace: true, state: navigationState },
    );
  }

  function changePage(nextPage) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("page", String(nextPage));
        return next;
      },
      { replace: true, state: navigationState },
    );
  }

  function changePageSize(size) {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("page_size", String(size));
        next.set("page", "1");
        return next;
      },
      { replace: true, state: navigationState },
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">Voyages</h2>
        <p className="mt-1 text-sm text-slate-500">
          Departure and arrival details for this vessel.
        </p>
      </div>

<TableFilters onSearch={applyFilters} onReset={resetFilters} gridClassName="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Search</span>
              <Input value={filters.search} onChange={(event) => updateFilter("search", event.target.value)} placeholder="Search" aria-label="Search" className="w-full" />
            </label>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Voyage ID</span>
              <Input
                type="number"
                value={filters.id}
                onChange={(event) => updateFilter("id", event.target.value)}
                className="w-full"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Departure port</span>
              <PortNameDropdown
                selectedId={filters.departure_port_id}
                onChange={(id) => updateFilter("departure_port_id", id)}
                placeholder="Select a departure port"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Arrival port</span>
              <PortNameDropdown
                selectedId={filters.arrival_port_id}
                onChange={(id) => updateFilter("arrival_port_id", id)}
                placeholder="Select an arrival port"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">
                Departure date and time
              </span>
              <DateRangeFilter
                className="w-full"
                dateRange={filters.departureRange}
                onDateRangeChange={(range) =>
                  updateFilter("departureRange", range)
                }
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">
                Arrival date and time
              </span>
              <DateRangeFilter
                className="w-full"
                dateRange={filters.arrivalRange}
                onDateRangeChange={(range) =>
                  updateFilter("arrivalRange", range)
                }
              />
            </label>
    </TableFilters>

      <Card className="py-0">
        <DataTable
          rows={rows}
          headers={<>
                  <TableHead>
                    Voyage ID
                  </TableHead>
                  <TableHead>
                    Departure port
                  </TableHead>
                  <TableHead>
                    Departure time
                  </TableHead>
                  <TableHead>
                    Arrival port
                  </TableHead>
                  <TableHead>
                    Arrival time
                  </TableHead>
                </>}
          columnCount={5}
          isPending={isPending}
          isError={isError}
          error={error}
          loadingText={"Loading voyages…"}
          errorText={"Could not load voyages."}
          emptyText={"No voyages found"}
          className="min-w-[760px]"
        >
          
                {rows.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium text-slate-900">
                      {row.id}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {row.departure_port_name ??"—"}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {row.departure_time
                        ? formatTimestamp(row.departure_time)
                        :"—"}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {row.arrival_port_name ??"—"}
                    </TableCell>
                    <TableCell className="text-slate-600">
                      {row.arrival_time
                        ? formatTimestamp(row.arrival_time)
                        :"—"}
                    </TableCell>
                  </TableRow>
                ))}
              
        </DataTable>
      </Card>

      <PortsPagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        total={formatNumber(total)}
        isPending={isPending}
        onPageChange={changePage}
        onPageSizeChange={changePageSize}
      />
    </div>
  );
}
