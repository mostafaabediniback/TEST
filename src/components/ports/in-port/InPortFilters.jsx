import { Input } from "@/components/ui/input";
import TableFilters from "@/components/shared/TableFilters";
import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";

export default function InPortFilters({
  search,
  setSearch,
  vesselName,
  setVesselName,
  vesselImo,
  setVesselImo,
  vesselFlag,
  setVesselFlag,
  vesselSubtype,
  setVesselSubtype,
  vesselStatus,
  setVesselStatus,
  arrivalRange,
  setArrivalRange,
  onSearch,
  onReset,
}) {
  return (
    <TableFilters onSearch={onSearch} onReset={onReset}>

        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Search</span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search "
              aria-label="Search "
              className="pl-9"
            />
          </div>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel name</span>
          <Input
            value={vesselName}
            onChange={(event) => setVesselName(event.target.value)}
            placeholder="Search vessel name"
            aria-label="Search vessels in port"
            className="w-full"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel IMO</span>
          <Input
            value={vesselImo}
            onChange={(event) => setVesselImo(event.target.value)}
            placeholder="Search IMO"
            aria-label="Search by vessel IMO"
            className="w-full"
          />
        </label>

        <label className="flex min-w-0 flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel flag</span>
          <CountryDropdown
            selected={vesselFlag}
            onChange={(country) => setVesselFlag(country ?? "")}
          />
        </label>

        <div className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">
            Vessel type/subtype
          </span>
          <VesselTypeDropdown
            selected={vesselSubtype}
            onChange={setVesselSubtype}
          />
        </div>

        <div className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel status</span>
          <TypeDropdown
            multiple
            selectedValue={vesselStatus}
            onChange={setVesselStatus}
            placeholder="Select statuses"
          />
        </div>

        <div className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Arrival time</span>
          <DateRangeFilter
            mode="range"
            dateRange={arrivalRange}
            onDateRangeChange={setArrivalRange}
            label="Select arrival range"
            className="w-full"
          />
        </div>
    </TableFilters>
  );
}
