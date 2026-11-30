import { Search } from "lucide-react";

import DateRangeFilter from "@/components/DateRangeFilter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function StatisticsFilters({
  dateRange,
  onDateRangeChange,
  pageSize,
  onPageSizeChange,
  onSearch,
  onReset,
}) {
  return (
    <form onSubmit={onSearch}>
      <Card className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex max-w-full flex-col gap-1.5 text-sm">
            <span className="font-medium text-slate-700">
              Date and time range
            </span>
            <DateRangeFilter
              dateRange={dateRange}
              onDateRangeChange={onDateRangeChange}
            />
          </label>

          <div className="flex flex-col gap-1.5 text-sm">
            <label
              htmlFor="statistics-page-size"
              className="font-medium text-slate-700"
            >
              Rows per page
            </label>
            <select
              id="statistics-page-size"
              value={pageSize}
              onChange={(event) =>
                onPageSizeChange(Number(event.target.value))
              }
              className="h-8 rounded-lg border border-input bg-background px-3 text-sm"
            >
              {[5, 10, 20, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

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