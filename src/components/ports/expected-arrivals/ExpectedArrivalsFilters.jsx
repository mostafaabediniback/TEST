import { Search } from "lucide-react";

import { Card } from "@/components/ui/card";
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
  const handleEnter = (event) => {
    if (event.key === "Enter") onSearch();
  };

  return (
    <Card className="rounded-xl border border-slate-200 bg-white p-2 sm:p-5">
      <div className="flex flex-wrap items-start gap-4">
        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">Search</span>
          <input
            value={filters.search ?? ""}
            onChange={(event) => updateFilter("search", event.target.value)}
            onKeyDown={handleEnter}
            placeholder="Search"
            aria-label="Search"
            className="h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-blue-600"
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">Vessel name</span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleEnter}
              placeholder="Search vessel name"
              aria-label="Search expected arrivals"
              className="h-8 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">IMO</span>
          <input
            value={vesselImo}
            onChange={(event) => setVesselImo(event.target.value)}
            onKeyDown={handleEnter}
            placeholder="Search IMO"
            aria-label="Search by vessel IMO"
            className="h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </label>

        <label
          className={`flex min-w-full max-w-full flex-col gap-1.5 text-sm sm:min-w-[calc((100%-1rem)/2)] lg:min-w-[calc((100%-3rem)/4)] ${dateRange?.from ? "w-max" : "w-0"}`}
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

        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">Vessel type</span>
          <VesselTypeDropdown
            selected={filters.vessel_type}
            onChange={(selected) => updateFilter("vessel_type", selected)}
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">Vessel flag</span>
          <CountryDropdown
            selected={filters.vessel_flag}
            onChange={(country) => updateFilter("vessel_flag", country)}
          />
        </label>

        <label className="flex w-full flex-col gap-1.5 text-sm sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]">
          <span className="font-medium text-slate-700">Vessel status</span>
          <TypeDropdown
            multiple
            selectedValue={filters.vessel_status}
            onChange={(selected) => updateFilter("vessel_status", selected)}
            placeholder="Select statuses"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row sm:justify-end sm:px-5">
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