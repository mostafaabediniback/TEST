import { useState } from "react";

import { toUnixSeconds } from "@/lib/dateTime";
import StatisticsFilters from "@/components/ports/statistics/StatisticsFilters";
import StatisticsSection from "@/components/ports/statistics/StatisticsSection";

import {
  usePortArrivalDeparturePorts,
  usePortArrivalFlags,
  usePortArrivalSubtypes,
  usePortArrivalTypes,
  usePortDepartureArrivalPorts,
  usePortDepartureFlags,
  usePortDepartureSubtypes,
  usePortDepartureTypes,
} from "@/hooks/usePortStats";

const STAT_CONFIG = [
  {
    key: "arrival-departure-ports",
    title: "Arrival · Departure ports",
    field: "departure_port",
    hook: usePortArrivalDeparturePorts,
    portQueryParam: "departure_port_id",
    currentPortQueryParam: "arrival_port_id",
  },
  {
    key: "arrival-flags",
    title: "Arrival · Vessel flags",
    field: "flag",
    hook: usePortArrivalFlags,
  },
  {
    key: "arrival-subtypes",
    title: "Arrival · Vessel subtypes",
    field: "subtype",
    hook: usePortArrivalSubtypes,
  },
  // {
  //   key: "arrival-types",
  //   title: "Arrival · Vessel types",
  //   field: "type",
  //   hook: usePortArrivalTypes,
  // },
  // {
  //   key: "departure-types",
  //   title: "Departure · Vessel types",
  //   field: "type",
  //   hook: usePortDepartureTypes,
  // },
  {
    key: "departure-arrival-ports",
    title: "Departure · Arrival ports",
    field: "arrival_port",
    hook: usePortDepartureArrivalPorts,
    portQueryParam: "arrival_port_id",
    currentPortQueryParam: "departure_port_id",
  },
  {
    key: "departure-flags",
    title: "Departure · Vessel flags",
    field: "flag",
    hook: usePortDepartureFlags,
  },
  {
    key: "departure-subtypes",
    title: "Departure · Vessel subtypes",
    field: "subtype",
    hook: usePortDepartureSubtypes,
  },
];

const SECTIONS = [
  {
    title: "Arrivals",
    description: "Vessels arriving at this port.",
    configs: STAT_CONFIG.slice(0, 3),
  },
  {
    title: "Departures",
    description: "Vessels departing from this port.",
    configs: STAT_CONFIG.slice(3),
  },
];

export default function StatisticsTab({ portId }) {
  const [dateRange, setDateRange] = useState();
  const [appliedDateRange, setAppliedDateRange] = useState();
  const [pageSize, setPageSize] = useState(5);

  const dateOptions = {
    start: toUnixSeconds(appliedDateRange?.from),
    end: toUnixSeconds(appliedDateRange?.to),
  };

  function handleSearch(event) {
    event.preventDefault();
    setAppliedDateRange(dateRange);
  }

  function handleReset() {
    setDateRange(undefined);
    setAppliedDateRange(undefined);
  }

  return (
    <div className="space-y-2">
      <div>
        {/* <h2 className="text-xl font-semibold text-slate-900">
          Port statistics
        </h2> */}
        <p className="mt-1 text-sm text-slate-500">
          Arrival and departure breakdowns for this port.
        </p>
      </div>

      <StatisticsFilters
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <div className="space-y-8">
        {SECTIONS.map((section) => (
          <StatisticsSection
            key={section.title}
            section={section}
            portId={portId}
            dateOptions={dateOptions}
            pageSize={pageSize}
          />
        ))}
      </div>
    </div>
  );
}