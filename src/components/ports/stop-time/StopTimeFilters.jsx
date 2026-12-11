import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import TypeDropdown from "@/components/TypeDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const inputClassName =
  "h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20";

function MultiSelectFilter({ id, label, options, value = [], onChange }) {
  return (
    <fieldset className="min-w-44">
      <legend className="mb-1.5 text-sm font-medium text-slate-700">
        {label}
      </legend>

      <div className="flex max-h-32 flex-col gap-2 overflow-y-auto rounded-lg border border-input p-3">
        {options.map((option) => (
          <label key={option} className="flex items-center gap-2 text-sm">
            <input
              id={`${id}-${option}`}
              type="checkbox"
              checked={value.includes(option)}
              onChange={(event) => {
                const nextValue = event.target.checked
                  ? [...value, option]
                  : value.filter((item) => item !== option);

                onChange(nextValue);
              }}
              className="size-4 rounded border-slate-300 accent-emerald-800"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function StopTimeFilters({
  filters = {},
  onChange,
  dateRange,
  onDateRangeChange,
  onSearch,
  onReset,
}) {
  return (
    <form onSubmit={onSearch}>
      <Card className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-end gap-4">
          <label className="flex min-w-48 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Search</span>
            <input value={filters.search ?? ""} onChange={(event) => onChange("search", event.target.value)} placeholder="Search" aria-label="Search" className={inputClassName} />
          </label>
          <label className="flex min-w-48 flex-col gap-1.5 text-sm">
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Vessel name
              </span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={filters.vesselName ?? ""}
                  onChange={(event) =>
                    onChange("vesselName", event.target.value)
                  }
                  placeholder="Search vessel name"
                  aria-label="Filter by vessel name"
                  className={`${inputClassName} pl-9`}
                />
              </div>
            </label>

            {/* <span className="font-medium text-slate-700">Vessel name</span>
            <input
              type="text"
              value={filters.vesselName ?? ""}
              onChange={(event) => onChange("vesselName", event.target.value)}
              className="h-10 rounded-lg border border-input bg-background px-3"
            /> */}
          </label>

          <div className="flex min-w-48 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">
              Date and time range
            </span>
            <DateRangeFilter
              dateRange={dateRange}
              onDateRangeChange={onDateRangeChange}
            />
          </div>

          <div className="flex min-w-48 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Vessel type</span>
            <VesselTypeDropdown
              selected={filters.vesselType ?? []}
              onChange={(selected) => onChange("vesselType", selected)}
            />
          </div>

          <div className="flex min-w-48 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Vessel status</span>
            <TypeDropdown
              multiple
              selectedValue={filters.vesselStatus ?? []}
              onChange={(selected) => onChange("vesselStatus", selected)}
              placeholder="Select statuses"
            />
          </div>

          {/* <div className="flex min-w-48 flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">Vessel flag</span>
            <CountryDropdown
              selected={filters.vesselFlag ?? []}
              onChange={(country) => onChange("vesselFlag", country)}
            />
          </div> */}

          <div className="ml-auto flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onReset}
              className="h-10"
            >
              Reset filters
            </Button>

            <Button
              type="submit"
              className="h-10 bg-emerald-900 text-white hover:bg-emerald-800"
            >
              <Search className="mr-2 size-4" />
              Search
            </Button>
          </div>
        </div>
      </Card>
    </form>
  );
}
