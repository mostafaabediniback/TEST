import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/context/LocaleContext";
import DateRangeFilter from "@/components/DateRangeFilter";
import FilterInput from "./FilterInput";
import ShipNameDropdown from "@/components/ShipNameDropdown";
import PortNameDropdown from "@/components/PortNameDropdown";
import VesselTypeDropdown from "@/components/ships/VesselTypeDropdown";

export default function VoyagesFilters({
  filters,
  departureRange,
  arrivalRange,
  updateFilter,
  setDepartureRange,
  setArrivalRange,
  handleSearch,
  handleReset,
}) {
  const { t } = useLocale();

  return (
    <Card className="p-4">
      <form onSubmit={handleSearch} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Input
            value={filters.search ?? ""}
            onChange={(event) => updateFilter("search", event.target.value)}
            placeholder="Search"
            aria-label="Search"
          />
          {/* <FilterInput
            label="Voyage ID"
            value={filters.id}
            onChange={(value) => updateFilter("id", value)}
          /> */}
          <FilterInput
            label="vessel IMO"
            value={filters.vessel_imo}
            onChange={(value) => updateFilter("vessel_imo", value)}
          />

          <ShipNameDropdown
            selectedId={filters.vessel_id}
            onChange={(shipId) => updateFilter("vessel_id", shipId)}
          />

          <PortNameDropdown
            selectedId={filters.departure_port_id}
            onChange={(value) => updateFilter("departure_port_id", value)}
            placeholder={t("departurePortId", {
              defaultValue: "Select departure port",
            })}
          />

          <PortNameDropdown
            selectedId={filters.arrival_port_id}
            onChange={(value) => updateFilter("arrival_port_id", value)}
            placeholder={t("arrivalPortId", {
              defaultValue: "Select arrival port",
            })}
          />

          <VesselTypeDropdown
            selected={filters.vessel_subtype ?? []}
            onChange={(value) => updateFilter("vessel_subtype", value)}
          />
        </div>

        <div className="flex flex-wrap items-start gap-3">
          <div
            className={`min-w-full max-w-full sm:min-w-[calc((100%-0.75rem)/2)] lg:min-w-[calc((100%-2.25rem)/4)] ${
              departureRange?.from ? "w-max" : "w-0"
            }`}
          >
            <DateRangeFilter
              className="min-w-full"
              label="Departure time"
              dateRange={departureRange}
              onDateRangeChange={setDepartureRange}
            />
          </div>

          <div
            className={`min-w-full max-w-full sm:min-w-[calc((100%-0.75rem)/2)] lg:min-w-[calc((100%-2.25rem)/4)] ${
              arrivalRange?.from ? "w-max" : "w-0"
            }`}
          >
            <DateRangeFilter
              className="min-w-full"
              label="Arrival time"
              dateRange={arrivalRange}
              onDateRangeChange={setArrivalRange}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="submit">
            <Search aria-hidden="true" />
            Search
          </Button>

          <Button type="button" variant="outline" onClick={handleReset}>
            Reset filters
          </Button>
        </div>
      </form>
    </Card>
  );
}
