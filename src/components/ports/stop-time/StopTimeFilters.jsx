import { Input } from "@/components/ui/input";
import TableFilters from "@/components/shared/TableFilters";
import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";

export default function StopTimeFilters({
  filters = {},
  onChange,
  dateRange,
  onDateRangeChange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>

          <label className="flex min-w-0 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Search</span>
            <Input value={filters.search ?? ""} onChange={(event) => onChange("search", event.target.value)} placeholder="Search" aria-label="Search" />
          </label>
          <div className="flex min-w-0 flex-col gap-1.5 text-sm">
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Vessel name
              </span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={filters.vesselName ?? ""}
                  onChange={(event) =>
                    onChange("vesselName", event.target.value)
                  }
                  placeholder="Search vessel name"
                  aria-label="Filter by vessel name"
                  className="pl-9"
                />
              </div>
            </label>

            
          </div>

          <div className="flex min-w-0 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">
              Date and time range
            </span>
            <DateRangeFilter
              dateRange={dateRange}
              onDateRangeChange={onDateRangeChange}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Vessel type</span>
            <VesselTypeDropdown
              selected={filters.vesselType ?? []}
              onChange={(selected) => onChange("vesselType", selected)}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Vessel status</span>
            <TypeDropdown
              multiple
              selectedValue={filters.vesselStatus ?? []}
              onChange={(selected) => onChange("vesselStatus", selected)}
              placeholder="Select statuses"
            />
          </div>

          
    </TableFilters>
  );
}
