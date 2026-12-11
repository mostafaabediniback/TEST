import { Input } from "@/components/ui/input";
import TableFilters from "@/components/shared/TableFilters";
import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function ExpectedArrivalsFilters({
  search,
  setSearch,
  vesselImo,
  setVesselImo,
  dateRange,
  setDateRange,
  filters,
  updateFilter,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Search</span>
          <Input
            value={filters.search ?? ""}
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Search"
            aria-label="Search"
            className="w-full"
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel name</span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search vessel name"
              aria-label="Search expected arrivals"
              className="pl-9"
            />
          </div>
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">IMO</span>
          <Input
            value={vesselImo}
            onChange={(event) => setVesselImo(event.target.value)}
            placeholder="Search IMO"
            aria-label="Search by vessel IMO"
            className="w-full"
          />
        </label>

        <label
          className="flex min-w-0 flex-col gap-1.5 text-sm lg:col-span-2"
        >
          <span className="block font-medium text-slate-700">
            Arrival date and time
          </span>
          <DateRangeFilter
            className="min-w-full"
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel type</span>
          <VesselTypeDropdown
            selected={filters.vessel_type}
            onChange={(selected) => updateFilter("vessel_type", selected)}
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel flag</span>
          <CountryDropdown
            selected={filters.vessel_flag}
            onChange={(country) => updateFilter("vessel_flag", country)}
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel status</span>
          <TypeDropdown
            multiple
            selectedValue={filters.vessel_status}
            onChange={(selected) => updateFilter("vessel_status", selected)}
            placeholder="Select statuses"
          />
        </label>
    </TableFilters>
  );
}
