import { useState } from "react";

import { toUnixSeconds } from "@/lib/dateTime";
import StatisticsFilters from "@/components/ports/statistics/StatisticsFilters";
import StatisticsSection from "@/components/ports/statistics/StatisticsSection";

import {
  usePortArrivalDeparturePorts,
  usePortArrivalFlags,
  usePortArrivalSubtypes,
  usePortDepartureArrivalPorts,
  usePortDepartureFlags,
  usePortDepartureSubtypes,
} from "@/hooks/usePortStats";

const STAT_CONFIG = [
  {
    key: "arrival-departure-ports",
    direction: "arrival",
    title: "Departure ports",
    field: "departure_port",
    hook: usePortArrivalDeparturePorts,
    portQueryParam: "departure_port_id",
    currentPortQueryParam: "arrival_port_id",
  },
  {
    key: "arrival-flags",
    direction: "arrival",
    title: "Vessel flags",
    field: "flag",
    hook: usePortArrivalFlags,
    isFlag: true,
  },
  {
    key: "arrival-subtypes",
    direction: "arrival",
    title: "Vessel type",
    field: "subtype",
    hook: usePortArrivalSubtypes,
  },
  {
    key: "departure-arrival-ports",
    direction: "departure",
    title: "Arrival ports",
    field: "arrival_port",
    hook: usePortDepartureArrivalPorts,
    portQueryParam: "arrival_port_id",
    currentPortQueryParam: "departure_port_id",
  },
  {
    key: "departure-flags",
    direction: "departure",
    title: "Vessel flags",
    field: "flag",
    hook: usePortDepartureFlags,
    isFlag: true,
  },
  {
    key: "departure-subtypes",
    direction: "departure",
    title: "Vessel types",
    field: "subtype",
    hook: usePortDepartureSubtypes,
  },
];

const TABS = [
  {
    key: "arrival",
    label: "Arrivals",
    description: "Vessels arriving at this port.",
  },
  {
    key: "departure",
    label: "Departures",
    description: "Vessels departing from this port.",
  },
];

export default function StatisticsTab({ portId }) {
  const [dateRange, setDateRange] = useState();
  const [appliedDateRange, setAppliedDateRange] = useState();
  const [pageSize, setPageSize] = useState(5);
  const [activeTab, setActiveTab] = useState("arrival");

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

  const activeSection = TABS.find((tab) => tab.key === activeTab) ?? TABS[0];
  const activeConfigs = STAT_CONFIG.filter(
    (config) => config.direction === activeTab,
  );

  return (
    <div className="space-y-2">
      <div>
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

      <div
        role="tablist"
        aria-label="Port statistics direction"
        className="flex gap-1 border-b border-slate-200"
      >
        {TABS.map((tab) => {
          const isActive = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              id={`statistics-tab-${tab.key}`}
              aria-selected={isActive}
              aria-controls={`statistics-panel-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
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
        id={`statistics-panel-${activeTab}`}
        aria-labelledby={`statistics-tab-${activeTab}`}
        className="space-y-8"
      >
        <StatisticsSection
          key={activeTab}
          section={{
            title: activeSection.label,
            description: activeSection.description,
            configs: activeConfigs,
          }}
          direction={activeTab}
          portId={portId}
          dateOptions={dateOptions}
          pageSize={pageSize}
        />
      </div>
    </div>
  );
}
