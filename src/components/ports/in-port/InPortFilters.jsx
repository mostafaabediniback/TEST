import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import { Card } from "@/components/ui/card";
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
  const handleEnter = (event) => {
    if (event.key === "Enter") onSearch();
  };

  return (
    <Card className="space-y-4 p-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Search</span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleEnter}
              placeholder="Search "
              aria-label="Search "
              className="h-8 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel name</span>
          <input
            value={vesselName}
            onChange={(event) => setVesselName(event.target.value)}
            onKeyDown={handleEnter}
            placeholder="Search vessel name"
            aria-label="Search vessels in port"
            className="h-8 rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm">
          <span className="font-medium text-slate-700">Vessel IMO</span>
          <input
            value={vesselImo}
            onChange={(event) => setVesselImo(event.target.value)}
            onKeyDown={handleEnter}
            placeholder="Search IMO"
            aria-label="Search by vessel IMO"
            className="h-8 rounded-lg border bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-600"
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
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50 p-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onReset}
          className="h-10 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Reset filters
        </button>

        <button
          type="button"
          onClick={onSearch}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 text-sm font-medium text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2"
        >
          <Search className="size-4" />
          Search
        </button>
      </div>
    </Card>
  );
}
