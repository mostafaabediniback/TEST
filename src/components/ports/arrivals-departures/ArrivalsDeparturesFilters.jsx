import { Search } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";
import CountryDropdown from "@/components/ships/CountryDropdown";
import TypeDropdown from "@/components/TypeDropdown";
import DateRangeField from "./DateRangeField";

const inputClassName =
  "h-8 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20";

export default function ArrivalsDeparturesFilters({
  movementType,
  onMovementTypeChange,
  search,
  setSearch,
  vesselName,
  setVesselName,
  vesselType,
  setVesselType,
  vesselFlag,
  setVesselFlag,
  vesselStatus,
  setVesselStatus,
  vesselImo,
  setVesselImo,
  arrivalDateFrom,
  setArrivalDateFrom,
  arrivalDateTo,
  setArrivalDateTo,
  departureDateFrom,
  setDepartureDateFrom,
  departureDateTo,
  setDepartureDateTo,
  onSearch,
  onReset,
}) {
  return (
    <Card className="overflow-hidden">
      <form onSubmit={onSearch}>
        <div className="space-y-5 p-4 sm:p-5">
          <div>
            <p className="mb-2 text-sm font-medium text-slate-700">
              Movement type
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all", label: "All movements" },
                { value: "arrival", label: "Arrived" },
                { value: "departure", label: "Departed" },
              ].map(({ value, label }) => (
                <Button
                  key={value}
                  type="button"
                  size="sm"
                  variant={movementType === value ? "default" : "outline"}
                  onClick={() => onMovementTypeChange(value)}
                  aria-pressed={movementType === value}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block min-w-0">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Search
              </span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search"
                  aria-label="Search"
                  className={`${inputClassName} pl-9`}
                />
              </div>
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel name</span>
              <input value={vesselName} onChange={(event) => setVesselName(event.target.value)} placeholder="Search vessel name" aria-label="Filter by vessel name" className={inputClassName} />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel type</span>
              <VesselTypeDropdown
                selected={vesselType}
                onChange={(selected) => setVesselType(selected ?? [])}
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">Vessel flag</span>
              <CountryDropdown
                selected={vesselFlag}
                onChange={(country) => setVesselFlag(country ?? "")}
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">
                Vessel status
              </span>
              <TypeDropdown
                multiple
                selectedValue={vesselStatus}
                onChange={setVesselStatus}
                placeholder="Select statuses"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-1.5 text-sm">
              <span className="font-medium text-slate-700">IMO</span>
              <input
                value={vesselImo}
                onChange={(event) => setVesselImo(event.target.value)}
                placeholder="Search IMO"
                aria-label="Search by vessel IMO"
                className={inputClassName}
              />
            </label>

            {movementType !== "departure" && (
              <DateRangeField
                label="Arrival time"
                from={arrivalDateFrom}
                to={arrivalDateTo}
                onFromChange={setArrivalDateFrom}
                onToChange={setArrivalDateTo}
              />
            )}

            {movementType !== "arrival" && (
              <DateRangeField
                label="Departure time"
                from={departureDateFrom}
                to={departureDateTo}
                onFromChange={setDepartureDateFrom}
                onToChange={setDepartureDateTo}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 sm:flex-row sm:justify-end sm:px-5">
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
      </form>
    </Card>
  );
}